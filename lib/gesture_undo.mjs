/**
 * Bounded Undo/Redo history stack for gesture mapping changes in SSJ HoloMotion Studio.
 * Each entry captures a snapshot of the RIGHT/LEFT mappings before and after an edit.
 */

function cloneMappings(mappings) {
  if (!mappings || typeof mappings !== 'object') {
    return { RIGHT: {}, LEFT: {} };
  }
  return {
    RIGHT: mappings.RIGHT && typeof mappings.RIGHT === 'object' ? { ...mappings.RIGHT } : {},
    LEFT: mappings.LEFT && typeof mappings.LEFT === 'object' ? { ...mappings.LEFT } : {},
  };
}

export function createGestureUndoStack({ maxEntries = 30 } = {}) {
  const limit = Math.max(1, Math.round(Number(maxEntries) || 30));
  let past = [];
  let future = [];

  function push({ prevMappings, nextMappings, label = 'Gesture change' } = {}) {
    if (!prevMappings || !nextMappings) return false;
    const prevClone = cloneMappings(prevMappings);
    const nextClone = cloneMappings(nextMappings);
    if (JSON.stringify(prevClone) === JSON.stringify(nextClone)) return false;

    past.push({
      prevMappings: prevClone,
      nextMappings: nextClone,
      label: String(label || 'Gesture change'),
      timestampMs: Date.now(),
    });
    if (past.length > limit) {
      past = past.slice(past.length - limit);
    }
    future = [];
    return true;
  }

  function undo() {
    if (past.length === 0) return null;
    const entry = past.pop();
    future.push(entry);
    return {
      mappings: cloneMappings(entry.prevMappings),
      label: entry.label,
    };
  }

  function redo() {
    if (future.length === 0) return null;
    const entry = future.pop();
    past.push(entry);
    return {
      mappings: cloneMappings(entry.nextMappings),
      label: entry.label,
    };
  }

  function clear() {
    past = [];
    future = [];
  }

  function getState() {
    return {
      canUndo: past.length > 0,
      canRedo: future.length > 0,
      undoCount: past.length,
      redoCount: future.length,
      nextUndoLabel: past.length > 0 ? past[past.length - 1].label : null,
      nextRedoLabel: future.length > 0 ? future[future.length - 1].label : null,
    };
  }

  return {
    push,
    undo,
    redo,
    clear,
    getState,
  };
}
