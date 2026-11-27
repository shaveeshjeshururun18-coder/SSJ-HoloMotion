"""
SSJ HoloMotion - Advanced Dual-Hand Gesture Detector.
Provides scale-invariant, sub-pixel accurate hand gesture detection for BOTH hands:
- Right Hand (Primary): Cursor steering, Pinch Left Click, Middle Pinch Right Click, Fist Drag.
- Left Hand (Controller): Smooth Scrolling, Master Volume, Zoom, App Switching, Show Desktop.
- Dual-Hand Synergy: Simultaneous cursor tracking + left-hand hotkey navigation & two-handed pinch-to-zoom!
"""

import math
import time


class SingleHandDetector:
    """
    Analyzes 21 MediaPipe hand landmarks for a single hand with adaptive thresholds,
    distance normalization relative to palm width, and anti-jitter hysteresis.
    """
    def __init__(self, role="RIGHT"):
        self.role = role  # "RIGHT" (Cursor dominant) or "LEFT" (Controller)
        
        # Pinch states
        self.pinch_index_active = False
        self.pinch_middle_active = False
        self.pinch_start_time = 0.0
        self.pinch_anchor_xy = None
        self.last_left_click_time = 0.0
        self.last_right_click_time = 0.0
        self.last_double_click_time = 0.0
        
        # Scroll & Zoom tracking
        self.prev_scroll_y = None
        self.scroll_accum = 0.0
        self.prev_zoom_dist = None
        
        # Volume tracking
        self.prev_vol_y = None
        self.vol_accum = 0.0
        
        # Navigation timers
        self.open_palm_start_time = None
        self.last_desktop_toggle_time = 0.0
        self.last_alt_tab_time = 0.0
        
        # Fist drag tracking
        self.fist_drag_active = False
        
        # Thresholds (relative to hand scale)
        self.PINCH_START_THRESH = 0.22
        self.PINCH_RELEASE_THRESH = 0.30
        self.DRAG_HOLD_DURATION = 0.30

    def _dist(self, p1, p2):
        return math.hypot(p1.x - p2.x, p1.y - p2.y)

    def _get_hand_scale(self, landmarks):
        """Scale reference: distance from Wrist (0) to Middle Finger MCP (9)."""
        scale = self._dist(landmarks[0], landmarks[9])
        return max(scale, 0.04)

    def _is_finger_extended(self, landmarks, tip_idx, pip_idx, mcp_idx, wrist_idx=0):
        tip = landmarks[tip_idx]
        pip = landmarks[pip_idx]
        mcp = landmarks[mcp_idx]
        wrist = landmarks[wrist_idx]
        d_tip_wrist = self._dist(tip, wrist)
        d_pip_wrist = self._dist(pip, wrist)
        d_tip_mcp = self._dist(tip, mcp)
        d_pip_mcp = self._dist(pip, mcp)
        # A finger is extended only when the tip extends further from wrist and MCP than the PIP joint
        return (d_tip_wrist > d_pip_wrist * 1.05) and (d_tip_mcp > d_pip_mcp * 1.02)

    def _is_thumb_extended(self, landmarks):
        thumb_tip = landmarks[4]
        thumb_mcp = landmarks[2]
        pinky_mcp = landmarks[17]
        return self._dist(thumb_tip, pinky_mcp) > (self._dist(thumb_mcp, pinky_mcp) * 1.15)

    def analyze(self, landmarks, img_w, img_h):
        now = time.time()
        hand_scale = self._get_hand_scale(landmarks)

        # 1. Finger Extension States
        thumb_ext = self._is_thumb_extended(landmarks)
        index_ext = self._is_finger_extended(landmarks, 8, 6, 5)
        middle_ext = self._is_finger_extended(landmarks, 12, 10, 9)
        ring_ext = self._is_finger_extended(landmarks, 16, 14, 13)
        pinky_ext = self._is_finger_extended(landmarks, 20, 18, 17)

        finger_states = {
            'thumb': thumb_ext,
            'index': index_ext,
            'middle': middle_ext,
            'ring': ring_ext,
            'pinky': pinky_ext
        }

        # 2. Key landmark positions & normalized distances
        thumb_tip = landmarks[4]
        index_tip = landmarks[8]
        middle_tip = landmarks[12]
        dip_joint = landmarks[7]

        d_thumb_index = self._dist(thumb_tip, index_tip) / hand_scale
        d_thumb_middle = self._dist(thumb_tip, middle_tip) / hand_scale

        # Universal Stabilized Index Pointer: 85% tip + 15% DIP joint (landmark 7)
        # Eliminates natural fingertip micro-tremor while keeping 100% 1:1 responsive motion
        raw_track_x = (0.85 * index_tip.x + 0.15 * dip_joint.x) * img_w
        raw_track_y = (0.85 * index_tip.y + 0.15 * dip_joint.y) * img_h

        gesture = "IDLE"
        action = None
        action_value = 0.0

        # 3. Fist Detection (All 4 fingers curled) -> Quick Drag
        fist_curled = (not index_ext) and (not middle_ext) and (not ring_ext) and (not pinky_ext)
        if fist_curled:
            self.fist_drag_active = True
            knuckle = landmarks[9]
            raw_track_x = knuckle.x * img_w
            raw_track_y = knuckle.y * img_h
            gesture = "FIST_DRAG"
            action = "START_DRAG"
            self.prev_scroll_y = None
            self.prev_vol_y = None
            self.open_palm_start_time = None
            return {
                'gesture': gesture,
                'role': self.role,
                'tracker_point': (raw_track_x, raw_track_y),
                'action': action,
                'action_value': action_value,
                'finger_states': finger_states,
                'hand_scale': hand_scale,
                'pinch_dist': d_thumb_index
            }
        elif self.fist_drag_active:
            self.fist_drag_active = False
            action = "END_DRAG"

        # 4. Open Palm Resting (All 4 fingers extended spread) -> Cursor Clutch / Resting
        if index_ext and middle_ext and ring_ext and pinky_ext:
            self.pinch_index_active = False
            self.pinch_anchor_xy = None
            self.prev_scroll_y = None
            self.prev_vol_y = None
            gesture = "OPEN_PALM"
            return {
                'gesture': gesture,
                'role': self.role,
                'tracker_point': (raw_track_x, raw_track_y),
                'action': action,
                'action_value': action_value,
                'finger_states': finger_states,
                'hand_scale': hand_scale,
                'pinch_dist': d_thumb_index
            }

        # 5. Pointing Posture Check (👆 Index extended, Ring & Pinky curled)
        d_index_wrist = self._dist(index_tip, landmarks[0])
        d_middle_wrist = self._dist(landmarks[12], landmarks[0])
        is_pointing_posture = index_ext and (not ring_ext) and (not pinky_ext) and (
            (not middle_ext) or (d_index_wrist > d_middle_wrist * 1.10)
        )

        # 6. Thumb + Index Pinch -> Instant Left Click & Fluid Drag
        if self.pinch_index_active:
            if d_thumb_index > self.PINCH_RELEASE_THRESH or (is_pointing_posture and d_thumb_index > 0.25):
                self.pinch_index_active = False
                hold_duration = now - self.pinch_start_time
                if hold_duration >= self.DRAG_HOLD_DURATION:
                    action = "END_DRAG"
                self.pinch_anchor_xy = None
            else:
                hold_duration = now - self.pinch_start_time
                if hold_duration >= self.DRAG_HOLD_DURATION:
                    gesture = "DRAG"
                    action = "START_DRAG"
                else:
                    gesture = "PINCH_INDEX"
                return {
                    'gesture': gesture,
                    'role': self.role,
                    'tracker_point': (raw_track_x, raw_track_y),
                    'action': action,
                    'action_value': action_value,
                    'finger_states': finger_states,
                    'hand_scale': hand_scale,
                    'pinch_dist': d_thumb_index
                }
        else:
            if d_thumb_index < self.PINCH_START_THRESH:
                self.pinch_index_active = True
                self.pinch_start_time = now
                self.pinch_anchor_xy = (raw_track_x, raw_track_y)
                gesture = "PINCH_INDEX"
                if (now - self.last_left_click_time) > 0.20:
                    action = "LEFT_CLICK"
                    self.last_left_click_time = now
                return {
                    'gesture': gesture,
                    'role': self.role,
                    'tracker_point': (raw_track_x, raw_track_y),
                    'action': action,
                    'action_value': action_value,
                    'finger_states': finger_states,
                    'hand_scale': hand_scale,
                    'pinch_dist': d_thumb_index
                }

        # 7. GUN / L-Shape Gesture 🔫 (Index UP + Thumb OUT, others curled)
        # → Primary cursor steering gesture (as shown in reference photo)
        is_gun_posture = (
            index_ext and thumb_ext and
            (not middle_ext) and (not ring_ext) and (not pinky_ext)
        )
        if is_gun_posture:
            gesture = "POINT"  # maps to same cursor action — no config change needed
            return {
                'gesture': gesture,
                'role': self.role,
                'tracker_point': (raw_track_x, raw_track_y),
                'action': action,
                'action_value': action_value,
                'finger_states': finger_states,
                'hand_scale': hand_scale,
                'pinch_dist': d_thumb_index
            }

        # 7b. Dedicated POINTING FINGER 👆 (Index only extended, steers mouse cursor)
        if is_pointing_posture:
            gesture = "POINT"
            return {
                'gesture': gesture,
                'role': self.role,
                'tracker_point': (raw_track_x, raw_track_y),
                'action': action,
                'action_value': action_value,
                'finger_states': finger_states,
                'hand_scale': hand_scale,
                'pinch_dist': d_thumb_index
            }

        # 8. Thumb + Middle Pinch -> Instant Right Click
        if not self.pinch_middle_active:
            if d_thumb_middle < self.PINCH_START_THRESH and (not self.pinch_index_active):
                self.pinch_middle_active = True
                self.pinch_anchor_xy = (raw_track_x, raw_track_y)
                gesture = "PINCH_MIDDLE"
                if (now - self.last_right_click_time) > 0.30:
                    action = "RIGHT_CLICK"
                    self.last_right_click_time = now
                return {
                    'gesture': gesture,
                    'role': self.role,
                    'tracker_point': (raw_track_x, raw_track_y),
                    'action': action,
                    'action_value': action_value,
                    'finger_states': finger_states,
                    'hand_scale': hand_scale,
                    'pinch_dist': d_thumb_index
                }
        else:
            if d_thumb_middle > self.PINCH_RELEASE_THRESH:
                self.pinch_middle_active = False
                self.pinch_anchor_xy = None
            else:
                gesture = "PINCH_MIDDLE"
                return {
                    'gesture': gesture,
                    'role': self.role,
                    'tracker_point': (raw_track_x, raw_track_y),
                    'action': action,
                    'action_value': action_value,
                    'finger_states': finger_states,
                    'hand_scale': hand_scale,
                    'pinch_dist': d_thumb_index
                }

        # 9. Peace Sign -> Smooth Scrolling (Index & Middle extended)
        if index_ext and middle_ext and (not ring_ext) and (not pinky_ext) and (not self.pinch_index_active):
            gesture = "PEACE_SCROLL"
            mid_y = (index_tip.y + middle_tip.y) * 0.5
            if self.prev_scroll_y is not None:
                dy = self.prev_scroll_y - mid_y
                self.scroll_accum += dy * 24.0
                if abs(self.scroll_accum) >= 1.0:
                    steps = int(self.scroll_accum)
                    action = "SCROLL"
                    action_value = float(steps)
                    self.scroll_accum -= steps
            self.prev_scroll_y = mid_y
            self.prev_vol_y = None
            self.open_palm_start_time = None
            return {
                'gesture': gesture,
                'role': self.role,
                'tracker_point': (raw_track_x, raw_track_y),
                'action': action,
                'action_value': action_value,
                'finger_states': finger_states,
                'hand_scale': hand_scale,
                'pinch_dist': d_thumb_index
            }
        else:
            self.prev_scroll_y = None
            self.scroll_accum = 0.0

        # 10. Shaka Sign -> Master Volume (Thumb & Pinky extended)
        if thumb_ext and pinky_ext and (not index_ext) and (not middle_ext) and (not ring_ext):
            gesture = "SHAKA_VOLUME"
            current_y = landmarks[20].y
            if self.prev_vol_y is not None:
                dy = self.prev_vol_y - current_y
                self.vol_accum += dy * 14.0
                if abs(self.vol_accum) >= 1.0:
                    steps = int(self.vol_accum)
                    action = "VOLUME"
                    action_value = float(steps)
                    self.vol_accum -= steps
            self.prev_vol_y = current_y
            self.open_palm_start_time = None
            return {
                'gesture': gesture,
                'role': self.role,
                'tracker_point': (raw_track_x, raw_track_y),
                'action': action,
                'action_value': action_value,
                'finger_states': finger_states,
                'hand_scale': hand_scale,
                'pinch_dist': d_thumb_index
            }
        else:
            self.prev_vol_y = None
            self.vol_accum = 0.0

        # 11. Three Fingers -> Alt + Tab (Index, Middle, Ring extended)
        if index_ext and middle_ext and ring_ext and (not pinky_ext) and (not thumb_ext):
            gesture = "THREE_FINGERS"
            if (now - self.last_alt_tab_time) > 1.0:
                action = "ALT_TAB"
                self.last_alt_tab_time = now

        # 12. Spider-Man Web Slinger (🤟: Thumb, Index, Pinky extended, Middle & Ring curled) -> Show Desktop
        is_spiderman = index_ext and pinky_ext and (not middle_ext) and (not ring_ext)
        if is_spiderman:
            gesture = "SPIDERMAN"
            if (now - self.last_desktop_toggle_time) > 1.2:
                action = "SHOW_DESKTOP"
                self.last_desktop_toggle_time = now

        # 13. Thumbs Up (Thumb extended upward, all other fingers curled)
        elif thumb_ext and (not index_ext) and (not middle_ext) and (not ring_ext) and (not pinky_ext):
            if thumb_tip.y < landmarks[2].y:
                gesture = "THUMBS_UP"

        return {
            'gesture': gesture,
            'role': self.role,
            'tracker_point': (raw_track_x, raw_track_y),
            'action': action,
            'action_value': action_value,
            'finger_states': finger_states,
            'hand_scale': hand_scale,
            'pinch_dist': d_thumb_index
        }


class DualHandGestureDetector:
    """
    Manages dual-hand detection: classifies hands into Primary (Cursor)
    and Secondary (Controller/Navigator), and detects dual-hand gestures.
    """
    def __init__(self):
        self.right_detector = SingleHandDetector(role="RIGHT")
        self.left_detector = SingleHandDetector(role="LEFT")
        self.prev_dual_pinch_dist = None

    def analyze_hands(self, hand_landmarks_list, handedness_list, img_w, img_h):
        """
        Takes 1 or 2 hands from MediaPipe and returns structured telemetry:
        {
            'primary_hand': {...},    # Controls mouse & precision clicks
            'secondary_hand': {...},  # Controls scroll, hotkeys, volume
            'dual_action': str or None,
            'dual_action_value': float,
            'hand_count': int
        }
        """
        results = {
            'primary_hand': None,
            'secondary_hand': None,
            'dual_action': None,
            'dual_action_value': 0.0,
            'hand_count': len(hand_landmarks_list)
        }

        if not hand_landmarks_list:
            self.prev_dual_pinch_dist = None
            return results

        # In mirrored webcam mode, hand on right of screen is user's right hand
        hands_with_meta = []
        for i, landmarks in enumerate(hand_landmarks_list):
            wrist = landmarks[0]
            screen_x = wrist.x
            # Determine role: Hand further to the right side of frame is Right Hand
            hands_with_meta.append((screen_x, landmarks, i))

        # Sort left to right on screen
        hands_with_meta.sort(key=lambda item: item[0])

        if len(hands_with_meta) == 1:
            # Single hand: acts as primary cursor hand
            _, lms, _ = hands_with_meta[0]
            analysis = self.right_detector.analyze(lms, img_w, img_h)
            analysis['hand_type'] = "RIGHT"
            analysis['landmarks'] = lms
            results['primary_hand'] = analysis
            self.prev_dual_pinch_dist = None
        else:
            # Two hands detected!
            # Left on screen = Left Hand (Secondary Navigator)
            # Right on screen = Right Hand (Primary Cursor)
            _, left_lms, _ = hands_with_meta[0]
            _, right_lms, _ = hands_with_meta[1]

            left_analysis = self.left_detector.analyze(left_lms, img_w, img_h)
            left_analysis['hand_type'] = "LEFT"
            left_analysis['landmarks'] = left_lms

            right_analysis = self.right_detector.analyze(right_lms, img_w, img_h)
            right_analysis['hand_type'] = "RIGHT"
            right_analysis['landmarks'] = right_lms

            results['secondary_hand'] = left_analysis
            results['primary_hand'] = right_analysis

            # Check Dual-Hand Pinch to Zoom
            # If both hands are in pinch or index point mode, track distance delta
            p1 = right_lms[8]
            p2 = left_lms[8]
            dual_dist = math.hypot(p1.x - p2.x, p1.y - p2.y)
            if right_analysis['gesture'] in ("PINCH_INDEX", "POINT") and left_analysis['gesture'] in ("PINCH_INDEX", "POINT"):
                if self.prev_dual_pinch_dist is not None:
                    delta = dual_dist - self.prev_dual_pinch_dist
                    if abs(delta) > 0.025:
                        results['dual_action'] = "ZOOM"
                        results['dual_action_value'] = 1.0 if delta > 0 else -1.0
                self.prev_dual_pinch_dist = dual_dist
            else:
                self.prev_dual_pinch_dist = None

        return results


# Backward compatibility alias
HandGestureDetector = DualHandGestureDetector
