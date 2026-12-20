import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeHostBaseUrl,
  extractSubnetPrefix,
  classifyNearbyTransport,
  buildCandidateTargets,
  mergeNearbyDevices,
  formatNearbySummary,
} from './nearby_discovery.mjs';

test('normalizeHostBaseUrl normalizes bare IP, host:port, and full URLs', () => {
  assert.equal(normalizeHostBaseUrl('192.168.1.42'), 'http://192.168.1.42:8766');
  assert.equal(normalizeHostBaseUrl('192.168.1.42:8766/'), 'http://192.168.1.42:8766');
  assert.equal(normalizeHostBaseUrl('http://localhost:3000/'), 'http://localhost:3000');
  assert.equal(normalizeHostBaseUrl('https://demo.example.com/'), 'https://demo.example.com');
  assert.equal(normalizeHostBaseUrl(''), '');
});

test('extractSubnetPrefix returns /24 prefix for private IPv4 and ignores loopback', () => {
  assert.equal(extractSubnetPrefix('http://192.168.1.24:8766'), '192.168.1');
  assert.equal(extractSubnetPrefix('10.0.0.15:8766'), '10.0.0');
  assert.equal(extractSubnetPrefix('127.0.0.1:8766'), null);
  assert.equal(extractSubnetPrefix('localhost:3000'), null);
});

test('classifyNearbyTransport distinguishes USB ADB vs Wi-Fi LAN', () => {
  assert.equal(classifyNearbyTransport('http://127.0.0.1:8766'), 'USB ADB');
  assert.equal(classifyNearbyTransport('http://localhost:3000'), 'USB ADB');
  assert.equal(classifyNearbyTransport('http://192.168.1.50:8766'), 'Wi-Fi LAN');
  assert.equal(classifyNearbyTransport('http://192.168.1.50:8766', 'USB ADB'), 'USB ADB');
});

test('buildCandidateTargets prioritizes origin, input, saved, extra, and USB loopback without duplicates', () => {
  const targets = buildCandidateTargets({
    currentOrigin: 'http://localhost:3000',
    inputHost: '192.168.1.50',
    savedHost: '192.168.1.50:8766',
    extraHosts: ['192.168.1.77:8766'],
    includeUsbLoopback: true,
  });
  assert.deepEqual(
    targets.map((t) => t.baseUrl),
    [
      'http://localhost:3000',
      'http://192.168.1.50:8766',
      'http://192.168.1.77:8766',
      'http://127.0.0.1:8766',
    ]
  );
  assert.equal(targets[0].transport, 'USB ADB');
  assert.equal(targets[1].transport, 'Wi-Fi LAN');
});

test('mergeNearbyDevices deduplicates, expires stale peers, and sorts connected/lowest RTT first', () => {
  const now = 100_000;
  const existing = [
    { id: 'stale-1', name: 'Old Phone', role: 'mobile', last_seen_ms: now - 40_000, rtt_ms: 5 },
    { id: 'lan-pc', name: 'Studio PC', role: 'desktop', host: 'http://192.168.1.10:8766', last_seen_ms: now - 2_000, rtt_ms: 28 },
  ];
  const incoming = [
    { id: 'usb-pc', name: 'USB Studio', role: 'desktop', host: 'http://127.0.0.1:8766', last_seen_ms: now, rtt_ms: 4 },
    { id: 'lan-pc', name: 'Studio PC Pro', role: 'desktop', host: 'http://192.168.1.10:8766', connected: true, last_seen_ms: now, rtt_ms: 19 },
  ];

  const merged = mergeNearbyDevices(existing, incoming, now, 25_000);
  assert.equal(merged.length, 2);
  assert.equal(merged[0].id, 'lan-pc');
  assert.equal(merged[0].connected, true);
  assert.equal(merged[0].rtt_ms, 19);
  assert.equal(merged[1].id, 'usb-pc');
  assert.equal(merged[1].transport, 'USB ADB');
});

test('formatNearbySummary returns crisp human-readable counts', () => {
  assert.equal(formatNearbySummary([], 'desktop'), 'No nearby desktops found yet');
  assert.equal(formatNearbySummary([{ connected: false }], 'desktop'), '1 nearby desktop ready to connect');
  assert.equal(formatNearbySummary([{ connected: true }, { connected: false }], 'mobile'), '1 connected · 2 nearby mobiles');
});
