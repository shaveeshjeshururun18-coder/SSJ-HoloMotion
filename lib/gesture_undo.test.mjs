import test from 'node:test';
import assert from 'node:assert/strict';
import { createGestureUndoStack } from './gesture_undo.mjs';

test('createGestureUndoStack supports push, undo, redo, and immutability', () => {
  const stack = createGestureUndoStack({ maxEntries: 5 });
  assert.equal(stack.getState().canUndo, false);
  assert.equal(stack.getState().canRedo, false);

  const initial = { RIGHT: { PINCH_INDEX: 'CLICK' }, LEFT: { PINCH_INDEX: 'CLICK' } };
  const edit1 = { RIGHT: { PINCH_INDEX: 'DOUBLE_CLICK' }, LEFT: { PINCH_INDEX: 'DOUBLE_CLICK' } };
  const edit2 = { RIGHT: { PINCH_INDEX: 'RIGHT_CLICK' }, LEFT: { PINCH_INDEX: 'DOUBLE_CLICK' } };

  // Identical no-op snapshots are ignored
  assert.equal(stack.push({ prevMappings: initial, nextMappings: initial }), false);
  assert.equal(stack.push({ prevMappings: initial, nextMappings: edit1, label: 'PINCH_INDEX -> DOUBLE_CLICK' }), true);
  assert.equal(stack.push({ prevMappings: edit1, nextMappings: edit2, label: 'RIGHT PINCH_INDEX -> RIGHT_CLICK' }), true);

  // Mutating original object must not corrupt stack history
  edit1.RIGHT.PINCH_INDEX = 'MUTATED';

  const u1 = stack.undo();
  assert.equal(u1.mappings.RIGHT.PINCH_INDEX, 'DOUBLE_CLICK');
  assert.equal(stack.getState().canRedo, true);
  assert.equal(stack.getState().undoCount, 1);

  const r1 = stack.redo();
  assert.equal(r1.mappings.RIGHT.PINCH_INDEX, 'RIGHT_CLICK');
  assert.equal(stack.getState().canRedo, false);

  // Undo twice back to initial, then a new push clears redo stack
  stack.undo();
  const u2 = stack.undo();
  assert.equal(u2.mappings.RIGHT.PINCH_INDEX, 'CLICK');
  assert.equal(stack.getState().canUndo, false);

  stack.push({ prevMappings: initial, nextMappings: { RIGHT: { PINCH_INDEX: 'SCROLL' }, LEFT: { PINCH_INDEX: 'SCROLL' } } });
  assert.equal(stack.getState().canRedo, false);
});

test('createGestureUndoStack enforces maxEntries bound', () => {
  const stack = createGestureUndoStack({ maxEntries: 3 });
  for (let i = 0; i < 6; i++) {
    stack.push({
      prevMappings: { RIGHT: { A: `v${i}` }, LEFT: {} },
      nextMappings: { RIGHT: { A: `v${i + 1}` }, LEFT: {} },
      label: `step ${i}`,
    });
  }
  assert.equal(stack.getState().undoCount, 3);
  const last = stack.undo();
  assert.equal(last.mappings.RIGHT.A, 'v5');
  assert.equal(last.label, 'step 5');
});
