/**
 * SSJ HoloMotion — Shared Nearby Device Discovery & Merge Logic
 * Pure, deterministic helpers used by Desktop Studio, Mobile Controller, and Node server.
 */

export const DEFAULT_DESKTOP_PORT = 8766;
export const DEFAULT_NEARBY_TTL_MS = 25_000;

/**
 * Normalize a host string or URL into a clean http(s)://host:port origin.
 */
export function normalizeHostBaseUrl(raw, defaultPort = DEFAULT_DESKTOP_PORT) {
  const value = String(raw || '').trim();
  if (!value) return '';
  let normalized = value.replace(/\/+$/, '');
  if (!/^https?:\/\//i.test(normalized)) {
    normalized = `http://${normalized}`;
  }
  try {
    const parsed = new URL(normalized);
    if (!parsed.hostname) return '';
    if (!parsed.port && defaultPort) {
      // Keep explicit standard ports omitted only for https unless port provided
      const hasExplicitPort = /:\d+$/.test(value.replace(/^https?:\/\//i, '').split('/')[0]);
      if (!hasExplicitPort && parsed.protocol === 'http:') {
        parsed.port = String(defaultPort);
      }
    }
    return `${parsed.protocol}//${parsed.host}`;
  } catch {
    return '';
  }
}

/**
 * Extract IPv4 /24 subnet prefix (e.g. "192.168.1") from a host string or URL.
 * Returns null for loopback, hostnames, or invalid IPs.
 */
export function extractSubnetPrefix(hostOrUrl) {
  const clean = String(hostOrUrl || '')
    .replace(/^https?:\/\//i, '')
    .split('/')[0]
    .split(':')[0]
    .trim();
  const match = clean.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (!match) return null;
  const octets = match.slice(1).map(Number);
  if (octets.some((n) => Number.isNaN(n) || n < 0 || n > 255)) return null;
  if (octets[0] === 127 || octets[0] === 0) return null;
  return `${octets[0]}.${octets[1]}.${octets[2]}`;
}

/**
 * Classify transport label for a nearby endpoint.
 */
export function classifyNearbyTransport(urlOrIp, hint = '') {
  const rawHint = String(hint || '').trim();
  if (rawHint === 'USB ADB' || rawHint === 'Wi-Fi LAN' || rawHint === 'Same Network') {
    return rawHint;
  }
  const s = String(urlOrIp || '').toLowerCase();
  if (s.includes('127.0.0.1') || s.includes('localhost') || s.includes('::1')) {
    return 'USB ADB';
  }
  return 'Wi-Fi LAN';
}

/**
 * Build a prioritized, deduplicated list of fast-check endpoints plus optional LAN scan targets.
 */
export function buildCandidateTargets({
  currentOrigin = '',
  savedHost = '',
  inputHost = '',
  extraHosts = [],
  includeUsbLoopback = true,
  defaultPort = DEFAULT_DESKTOP_PORT,
} = {}) {
  const seen = new Set();
  const priority = [];

  const pushUnique = (raw, source, keepOriginPort = false) => {
    const base = keepOriginPort
      ? normalizeHostBaseUrl(raw, null)
      : normalizeHostBaseUrl(raw, defaultPort);
    if (!base || seen.has(base)) return;
    seen.add(base);
    priority.push({
      baseUrl: base,
      source,
      transport: classifyNearbyTransport(base),
    });
  };

  if (currentOrigin && /^https?:\/\//i.test(currentOrigin)) {
    pushUnique(currentOrigin, 'origin', true);
  }
  if (inputHost) pushUnique(inputHost, 'input', false);
  if (savedHost) pushUnique(savedHost, 'saved', false);
  for (const h of extraHosts) {
    if (h) pushUnique(h, 'discovered', false);
  }
  if (includeUsbLoopback) {
    pushUnique(`127.0.0.1:${defaultPort}`, 'usb_adb', false);
  }

  return priority;
}

/**
 * Merge newly discovered nearby devices into an existing list, deduplicating by id or host,
 * expiring stale entries, and sorting connected -> lowest RTT -> freshest first.
 */
export function mergeNearbyDevices(existing = [], incoming = [], nowMs = Date.now(), ttlMs = DEFAULT_NEARBY_TTL_MS) {
  const byKey = new Map();

  const normalizeEntry = (item) => {
    if (!item || typeof item !== 'object') return null;
    const id = String(item.id || item.device_id || item.baseUrl || item.host || item.ip || '').trim();
    if (!id) return null;
    const lastSeen = Number(item.last_seen_ms ?? item.lastSeenMs ?? nowMs);
    if (!item.connected && !item.pinned && nowMs - lastSeen > ttlMs) {
      return null;
    }
    return {
      id,
      name: String(item.name || item.device || 'SSJ Device').slice(0, 64),
      role: item.role === 'desktop' ? 'desktop' : 'mobile',
      platform: String(item.platform || item.os || (item.role === 'desktop' ? 'Windows PC' : 'Mobile')).slice(0, 48),
      host: String(item.host || item.baseUrl || item.ip || '').trim(),
      ip: String(item.ip || '').trim(),
      transport: classifyNearbyTransport(item.host || item.ip || '', item.transport || ''),
      rtt_ms: typeof item.rtt_ms === 'number' && item.rtt_ms >= 0 ? Math.round(item.rtt_ms) : null,
      resolution: String(item.resolution || '').slice(0, 32),
      capabilities: Array.isArray(item.capabilities) ? item.capabilities.slice(0, 6) : [],
      connected: Boolean(item.connected),
      approved: Boolean(item.approved),
      pinned: Boolean(item.pinned),
      last_seen_ms: lastSeen,
    };
  };

  for (const list of [existing, incoming]) {
    for (const raw of list) {
      const entry = normalizeEntry(raw);
      if (!entry) continue;
      const prev = byKey.get(entry.id);
      if (!prev) {
        byKey.set(entry.id, entry);
      } else {
        byKey.set(entry.id, {
          ...prev,
          ...entry,
          connected: entry.connected ?? prev.connected,
          approved: entry.approved ?? prev.approved,
          rtt_ms: entry.rtt_ms !== null ? entry.rtt_ms : prev.rtt_ms,
          capabilities: entry.capabilities.length ? entry.capabilities : prev.capabilities,
          last_seen_ms: Math.max(prev.last_seen_ms, entry.last_seen_ms),
        });
      }
    }
  }

  return Array.from(byKey.values()).sort((a, b) => {
    if (a.connected !== b.connected) return a.connected ? -1 : 1;
    if (a.approved !== b.approved) return a.approved ? -1 : 1;
    const ra = a.rtt_ms ?? 99999;
    const rb = b.rtt_ms ?? 99999;
    if (ra !== rb) return ra - rb;
    return b.last_seen_ms - a.last_seen_ms;
  });
}

/**
 * Format concise status summary for Nearby Devices header.
 */
export function formatNearbySummary(devices = [], roleLabel = 'device') {
  const count = devices.length;
  if (count === 0) return `No nearby ${roleLabel}s found yet`;
  const connected = devices.filter((d) => d.connected).length;
  if (connected > 0) {
    return `${connected} connected · ${count} nearby ${roleLabel}${count === 1 ? '' : 's'}`;
  }
  return `${count} nearby ${roleLabel}${count === 1 ? '' : 's'} ready to connect`;
}
