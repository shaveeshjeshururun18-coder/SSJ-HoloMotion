/**
 * Pure state resolver for the live camera feed HUD border pulse
 * and active gesture indicator pulse states.
 */

const IDLE_GESTURE_TOKENS = new Set(['', 'IDLE', 'NONE', 'WAIT', 'WAITING', 'PAUSED', 'STOPPED']);

/**
 * Normalizes a raw gesture string into a clean uppercase token.
 * @param {unknown} raw
 * @returns {string}
 */
export function normalizeGestureToken(raw) {
  if (typeof raw !== 'string') return 'IDLE';
  const cleaned = raw.trim().toUpperCase();
  return cleaned || 'IDLE';
}

/**
 * Returns true when a gesture string represents an actively engaged hand gesture.
 * @param {unknown} rawGesture
 * @returns {boolean}
 */
export function isActiveGestureToken(rawGesture) {
  const token = normalizeGestureToken(rawGesture);
  return !IDLE_GESTURE_TOKENS.has(token);
}

/**
 * Computes the semantic HUD border pulse mode and active gesture indicator state
 * from live tracking telemetry.
 *
 * @param {object} [params]
 * @param {boolean} [params.isTrackingActive=true]
 * @param {boolean} [params.isPaused=false]
 * @param {string} [params.activeGesture='IDLE']
 * @param {number} [params.handCount=0]
 * @returns {{
 *   hudMode: 'stopped'|'paused'|'active'|'live',
 *   gestureState: 'stopped'|'paused'|'active'|'idle',
 *   isGestureActive: boolean,
 *   gestureToken: string
 * }}
 */
export function resolveHudPulseState({
  isTrackingActive = true,
  isPaused = false,
  activeGesture = 'IDLE',
  handCount = 0,
} = {}) {
  const gestureToken = normalizeGestureToken(activeGesture);

  if (!isTrackingActive) {
    return {
      hudMode: 'stopped',
      gestureState: 'stopped',
      isGestureActive: false,
      gestureToken: 'IDLE',
    };
  }

  if (isPaused) {
    return {
      hudMode: 'paused',
      gestureState: 'paused',
      isGestureActive: false,
      gestureToken,
    };
  }

  const engaged = isActiveGestureToken(gestureToken) || Number(handCount) > 0;
  return {
    hudMode: engaged ? 'active' : 'live',
    gestureState: engaged ? 'active' : 'idle',
    isGestureActive: engaged,
    gestureToken,
  };
}
