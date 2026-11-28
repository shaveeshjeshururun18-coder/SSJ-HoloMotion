import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FINGER_COLORS,
  computeConstellationEdges,
  extractFingertipNodes,
  generateDemoTenFingers,
  smoothFingerNodes,
} from './finger_mesh.mjs';

function makeMockHand(xOffset) {
  return Array.from({ length: 21 }, (_, idx) => ({
    x: xOffset + (idx % 5) * 0.04,
    y: 0.3 + Math.floor(idx / 5) * 0.1,
    z: 0,
  }));
}

test('extractFingertipNodes extracts all 10 fingertips across 2 simultaneous hands', () => {
  const hands = [
    { landmarks: makeMockHand(0.15), handType: 'LEFT' },
    { landmarks: makeMockHand(0.65), handType: 'RIGHT' },
  ];
  const nodes = extractFingertipNodes(hands, 1280, 720, { mirrored: false });
  assert.equal(nodes.length, 10);
  assert.equal(new Set(nodes.map((n) => n.id)).size, 10);
  assert.equal(new Set(nodes.map((n) => n.color)).size, FINGER_COLORS.length);
});

test('computeConstellationEdges builds complete K_n graph (5 fingers = 10, 10 fingers = 45 links)', () => {
  const demo10 = generateDemoTenFingers(1.2, 1280, 720);
  assert.equal(demo10.length, 10);

  const edges5 = computeConstellationEdges(demo10.slice(0, 5), 'complete');
  assert.equal(edges5.length, 10);

  const edges10 = computeConstellationEdges(demo10, 'complete');
  assert.equal(edges10.length, 45);
  assert.ok(edges10.every((e) => e.dist > 0));

  const nearest10 = computeConstellationEdges(demo10, 'nearest');
  assert.ok(nearest10.length > 0 && nearest10.length < edges10.length);
});

test('smoothFingerNodes suppresses sudden jumps while preserving finger identity', () => {
  const frame1 = [{ id: 'LEFT-1', hand: 'LEFT', x: 100, y: 100, color: '#38BDF8', label: 'L·Index' }];
  const s1 = smoothFingerNodes(null, frame1, 0.5);
  assert.equal(s1.nodes[0].x, 100);

  const frame2 = [{ id: 'LEFT-1', hand: 'LEFT', x: 200, y: 140, color: '#38BDF8', label: 'L·Index' }];
  const s2 = smoothFingerNodes(s1.stateMap, frame2, 0.5);
  assert.equal(s2.nodes[0].x, 150);
  assert.equal(s2.nodes[0].y, 120);
});
