"""
SSJ HoloMotion - Precision Dual-Hand Gesture Detector & State Machine.

Key HCI & Computer Vision improvements:
1. Pre-Pinch Approach Stabilizer & Anchor Lock:
   - Tracks the rigid palm/MCP plane offset so index-tip downward curl during pinch
     closure is cancelled before contact (<2 px click drift).
   - Emits ANCHOR_LOCK on pinch approach/engagement and holds the exact pre-pinch
     target pixel until click fires or drag breaks out.
2. Clean Click-vs-Drag Separation (zero double-clicks):
   - Quick pinch release (< DRAG_HOLD_DURATION and < drag breakout movement) emits
     a single LEFT_CLICK at the locked anchor.
   - Holding >= DRAG_HOLD_DURATION (or pulling past breakout distance) promotes
     cleanly into START_DRAG without ever emitting a spurious LEFT_CLICK first.
3. Relative Delta Offset Compensation on FIST_DRAG & Pinch Drag:
   - Switching from index tip to knuckle (landmark 9) or palm anchor computes and
     preserves the exact delta offset, eliminating cursor jumps on gesture changes.
4. Temporal Debouncing & Hysteresis:
   - Multi-frame confirmation for all discrete gestures (2f pinch, 3f fist/scroll/vol,
     5f destructive hotkeys like SPIDERMAN Win+D, THREE_FINGERS Alt+Tab, THUMBS_UP).
   - Edge-triggered hotkeys (must leave gesture + pass cooldown to re-fire).
   - Fixed SPIDERMAN requiring thumb_ext.
   - True OPEN_PALM resting clutch.
5. Handedness + Spatial Track Continuity:
   - Uses MediaPipe's actual handedness_list (accounting for mirror_feed) combined
     with spatial nearest-neighbor track continuity so crossing hands never swap
     LEFT/RIGHT detectors and a solo left hand keeps its true LEFT identity.
6. Clean Dual-Hand Pinch-to-Zoom:
   - Requires BOTH hands actively pinching (never triggers from two pointing hands)
     and emits normalized integer wheel steps (+/-1), not raw 120 multipliers.
"""

from collections import deque
import math
import time


class SingleHandDetector:
    """
    Analyzes 21 MediaPipe hand landmarks for one tracked hand with:
    - Scale-invariant thresholds normalized to wrist-to-middle-MCP distance
    - Pre-pinch stabilization + anchor lock
    - Clean click-vs-drag state machine
    - Relative delta offset compensation across anchor transitions
    - Per-gesture temporal confirmation hysteresis
    """

    # Confirmation frame counts at ~30 FPS
    CONFIRM_FRAMES = {
        "POINT": 1,
        "OPEN_PALM": 2,
        "FIST_DRAG": 3,
        "PEACE_SCROLL": 3,
        "SHAKA_VOLUME": 3,
        "THREE_FINGERS": 5,
        "SPIDERMAN": 5,
        "THUMBS_UP": 5,
        "IDLE": 2,
    }

    def __init__(self, role="RIGHT"):
        self.role = role  # "RIGHT" (Primary) or "LEFT" (Secondary)

        # --- Pinch thresholds (normalized to hand_scale = dist(lm[0], lm[9])) ---
        self.PINCH_APPROACH_THRESH = 0.42   # Enter approach stabilization zone
        self.PINCH_LOCK_THRESH = 0.30       # Pre-contact anchor freeze when closing
        self.PINCH_START_THRESH = 0.24      # Confirmed pinch engagement
        self.PINCH_DEEP_THRESH = 0.17       # Immediate 1-frame snap for decisive pinch
        self.PINCH_RELEASE_THRESH = 0.33    # Hysteresis release threshold
        self.PINCH_WIDE_RELEASE = 0.40      # Immediate 1-frame release on fast open
        self.DRAG_HOLD_DURATION = 0.26      # Hold >= 260ms promotes pinch -> drag
        self.DRAG_BREAKOUT_SCALE = 0.22     # Or pull palm > 22% hand_scale after 90ms
        self.DRAG_MIN_BREAKOUT_TIME = 0.09

        # --- Index Pinch state machine: "OPEN" | "PENDING" | "DRAG" ---
        self.pinch_state = "OPEN"
        self.pinch_confirm_count = 0
        self.pinch_release_count = 0
        self.pinch_start_time = 0.0
        self.pinch_anchor_norm = None       # Locked (nx, ny) in [0, 1] image coords
        self.pinch_start_palm_norm = None   # Rigid palm position at pinch onset
        self.pinch_drag_offset = (0.0, 0.0) # Delta offset from palm anchor to locked cursor
        self.prev_d_thumb_index = 1.0
        self.last_left_click_time = 0.0

        # --- Middle Pinch (Right Click) state ---
        self.pinch_middle_active = False
        self.pinch_middle_confirm = 0
        self.pinch_middle_release = 0
        self.pinch_middle_anchor_norm = None
        self.pinch_middle_start_time = 0.0
        self.last_right_click_time = 0.0

        # --- Pre-pinch rigid palm offset & rolling history ---
        self.palm_to_pointer_offset = None  # (dx, dy) from palm_anchor to index_track
        self.stable_pointer_history = deque(maxlen=5)  # Recent pre-approach (t, nx, ny)
        self.last_output_norm = None        # Last emitted (nx, ny) for zero-jump transitions

        # --- Fist Drag state with relative offset compensation ---
        self.fist_drag_active = False
        self.fist_confirm_count = 0
        self.fist_release_count = 0
        self.fist_offset = (0.0, 0.0)       # (last_output - knuckle) preserved during drag

        # --- Post-drag smooth offset decay when returning to index tip ---
        self.return_offset = (0.0, 0.0)

        # --- Finger extension hysteresis state ---
        self._prev_finger_ext = {
            "thumb": False,
            "index": False,
            "middle": False,
            "ring": False,
            "pinky": False,
        }

        # --- Discrete gesture temporal debouncer ---
        self.stable_gesture = "IDLE"
        self.candidate_gesture = "IDLE"
        self.candidate_frames = 0
        self._hotkey_latched = set()        # Prevents repeat firing while gesture is held

        # --- Scroll & Volume accumulators ---
        self.prev_scroll_y = None
        self.scroll_accum = 0.0
        self.prev_vol_y = None
        self.vol_accum = 0.0

        # --- Cooldown timers ---
        self.last_desktop_toggle_time = 0.0
        self.last_alt_tab_time = 0.0
        self.last_thumbs_up_time = 0.0

    def reset_transient_state(self):
        """Called when this hand has disappeared past the holdover window."""
        was_dragging = (self.pinch_state == "DRAG") or self.fist_drag_active
        self.pinch_state = "OPEN"
        self.pinch_confirm_count = 0
        self.pinch_release_count = 0
        self.pinch_anchor_norm = None
        self.pinch_start_palm_norm = None
        self.pinch_drag_offset = (0.0, 0.0)
        self.pinch_middle_active = False
        self.pinch_middle_confirm = 0
        self.pinch_middle_release = 0
        self.pinch_middle_anchor_norm = None
        self.pinch_middle_start_time = 0.0
        self.fist_drag_active = False
        self.fist_confirm_count = 0
        self.fist_release_count = 0
        self.fist_offset = (0.0, 0.0)
        self.return_offset = (0.0, 0.0)
        self.palm_to_pointer_offset = None
        self.stable_pointer_history.clear()
        self.last_output_norm = None
        self.prev_scroll_y = None
        self.scroll_accum = 0.0
        self.prev_vol_y = None
        self.vol_accum = 0.0
        self.stable_gesture = "IDLE"
        self.candidate_gesture = "IDLE"
        self.candidate_frames = 0
        self._hotkey_latched.clear()
        return was_dragging

    @staticmethod
    def _dist(p1, p2):
        return math.hypot(p1.x - p2.x, p1.y - p2.y)

    def _get_hand_scale(self, landmarks):
        """Scale reference: distance from Wrist (0) to Middle Finger MCP (9)."""
        scale = self._dist(landmarks[0], landmarks[9])
        return max(scale, 0.04)

    @staticmethod
    def _get_palm_anchor(landmarks):
        """Rigid metacarpal palm centroid (immune to finger curl during pinch/fist)."""
        xs = (landmarks[0].x + landmarks[5].x + landmarks[9].x + landmarks[13].x + landmarks[17].x) * 0.2
        ys = (landmarks[0].y + landmarks[5].y + landmarks[9].y + landmarks[13].y + landmarks[17].y) * 0.2
        return (xs, ys)

    def _is_finger_extended(self, landmarks, name, tip_idx, pip_idx, mcp_idx, wrist_idx=0):
        tip = landmarks[tip_idx]
        pip = landmarks[pip_idx]
        mcp = landmarks[mcp_idx]
        wrist = landmarks[wrist_idx]
        d_tip_wrist = self._dist(tip, wrist)
        d_pip_wrist = self._dist(pip, wrist)
        d_tip_mcp = self._dist(tip, mcp)
        d_pip_mcp = self._dist(pip, mcp)

        # Hysteresis: slightly easier to stay extended than to newly extend
        was_ext = self._prev_finger_ext.get(name, False)
        wrist_ratio = 1.02 if was_ext else 1.07
        mcp_ratio = 1.00 if was_ext else 1.04
        ext = (d_tip_wrist > d_pip_wrist * wrist_ratio) and (d_tip_mcp > d_pip_mcp * mcp_ratio)
        if not ext and name == "index":
            # Guard against 2D foreshortening when pointing forward toward the webcam
            z_tip = getattr(tip, "z", 0.0)
            z_pip = getattr(pip, "z", 0.0)
            z_mcp = getattr(mcp, "z", 0.0)
            if abs(z_tip - z_mcp) > 0.03 and z_tip < z_pip and z_tip < z_mcp and d_tip_wrist >= d_pip_wrist * 0.84:
                ext = True
        self._prev_finger_ext[name] = ext
        return ext

    def _is_thumb_extended(self, landmarks, hand_scale):
        thumb_tip = landmarks[4]
        thumb_ip = landmarks[3]
        thumb_mcp = landmarks[2]
        index_mcp = landmarks[5]
        pinky_mcp = landmarks[17]

        was_ext = self._prev_finger_ext.get("thumb", False)
        pinky_ratio = 1.12 if was_ext else 1.18
        index_clearance = 0.28 if was_ext else 0.34

        far_from_pinky = self._dist(thumb_tip, pinky_mcp) > (self._dist(thumb_mcp, pinky_mcp) * pinky_ratio)
        away_from_palm = self._dist(thumb_tip, index_mcp) > (hand_scale * index_clearance)
        straight_tip = self._dist(thumb_tip, pinky_mcp) > self._dist(thumb_ip, pinky_mcp) * 1.01
        ext = far_from_pinky and away_from_palm and straight_tip
        self._prev_finger_ext["thumb"] = ext
        return ext

    def _debounce_gesture(self, raw_gesture):
        """Temporal state confirmation hysteresis for discrete postures."""
        if raw_gesture == self.stable_gesture:
            self.candidate_gesture = raw_gesture
            self.candidate_frames = 0
            return self.stable_gesture

        if raw_gesture == self.candidate_gesture:
            self.candidate_frames += 1
        else:
            self.candidate_gesture = raw_gesture
            self.candidate_frames = 1

        needed = self.CONFIRM_FRAMES.get(raw_gesture, 2)
        if self.candidate_frames >= needed:
            self.stable_gesture = raw_gesture
            self.candidate_frames = 0
        return self.stable_gesture

    def _get_pre_pinch_anchor(self, fallback_norm):
        """
        Picks the stabilized pre-curl anchor from recent non-pinching history
        (looking back ~1-2 frames if pointer moved suddenly downward during curl).
        """
        if self.stable_pointer_history:
            return self.stable_pointer_history[-1][1], self.stable_pointer_history[-1][2]
        if self.last_output_norm is not None:
            return self.last_output_norm
        return fallback_norm

    def _make_result(
        self,
        gesture,
        track_norm,
        img_w,
        img_h,
        action,
        action_value,
        finger_states,
        hand_scale,
        d_thumb_index,
        anchor_locked=False,
        approach_damping=0.0,
    ):
        nx = max(0.0, min(1.0, float(track_norm[0])))
        ny = max(0.0, min(1.0, float(track_norm[1])))
        self.last_output_norm = (nx, ny)
        return {
            "gesture": gesture,
            "role": self.role,
            "tracker_point": (nx * img_w, ny * img_h),
            "tracker_norm": (nx, ny),
            "action": action,
            "action_value": float(action_value),
            "finger_states": finger_states,
            "hand_scale": hand_scale,
            "pinch_dist": d_thumb_index,
            "anchor_locked": bool(anchor_locked),
            "approach_damping": float(approach_damping),
        }

    def analyze(self, landmarks, img_w, img_h, now=None):
        now = time.perf_counter() if now is None else float(now)
        hand_scale = self._get_hand_scale(landmarks)

        # 1. Finger extension states (with hysteresis)
        thumb_ext = self._is_thumb_extended(landmarks, hand_scale)
        index_ext = self._is_finger_extended(landmarks, "index", 8, 6, 5)
        middle_ext = self._is_finger_extended(landmarks, "middle", 12, 10, 9)
        ring_ext = self._is_finger_extended(landmarks, "ring", 16, 14, 13)
        pinky_ext = self._is_finger_extended(landmarks, "pinky", 20, 18, 17)

        finger_states = {
            "thumb": thumb_ext,
            "index": index_ext,
            "middle": middle_ext,
            "ring": ring_ext,
            "pinky": pinky_ext,
        }

        # 2. Key landmarks & scale-invariant distances
        thumb_tip = landmarks[4]
        index_tip = landmarks[8]
        dip_joint = landmarks[7]
        middle_tip = landmarks[12]
        knuckle = landmarks[9]
        palm_norm = self._get_palm_anchor(landmarks)

        d_thumb_index = self._dist(thumb_tip, index_tip) / hand_scale
        d_thumb_middle = self._dist(thumb_tip, middle_tip) / hand_scale
        pinch_closing = d_thumb_index < (self.prev_d_thumb_index - 0.008)
        self.prev_d_thumb_index = d_thumb_index

        # Base pointer in normalized frame coordinates (82% index tip + 18% DIP)
        raw_index_nx = 0.82 * index_tip.x + 0.18 * dip_joint.x
        raw_index_ny = 0.82 * index_tip.y + 0.18 * dip_joint.y

        # Smoothly bleed off any residual return_offset from a previous fist/pinch drag
        if abs(self.return_offset[0]) > 1e-4 or abs(self.return_offset[1]) > 1e-4:
            self.return_offset = (self.return_offset[0] * 0.78, self.return_offset[1] * 0.78)
        else:
            self.return_offset = (0.0, 0.0)

        index_nx = raw_index_nx + self.return_offset[0]
        index_ny = raw_index_ny + self.return_offset[1]

        # 3. Pre-Pinch Approach Stabilizer
        # While thumb & index are clearly apart, record the rigid palm-to-pointer offset
        # and recent stable pointer history. As they approach to pinch, smoothly transfer
        # tracking onto the rigid palm plane so index-tip curl downward dip is cancelled.
        approach_damping = 0.0
        pre_pinch_lock = False
        stabilized_norm = (index_nx, index_ny)

        if d_thumb_index > self.PINCH_APPROACH_THRESH and self.pinch_state == "OPEN" and not self.fist_drag_active:
            cur_offset_x = index_nx - palm_norm[0]
            cur_offset_y = index_ny - palm_norm[1]
            if self.palm_to_pointer_offset is None:
                self.palm_to_pointer_offset = (cur_offset_x, cur_offset_y)
            else:
                # Smoothly track ergonomic posture changes without lagging fast turns
                self.palm_to_pointer_offset = (
                    0.75 * self.palm_to_pointer_offset[0] + 0.25 * cur_offset_x,
                    0.75 * self.palm_to_pointer_offset[1] + 0.25 * cur_offset_y,
                )
            self.stable_pointer_history.append((now, index_nx, index_ny))
        elif self.pinch_state == "OPEN" and not self.fist_drag_active and self.palm_to_pointer_offset is not None:
            # Inside approach zone [PINCH_START_THRESH .. PINCH_APPROACH_THRESH]
            denom = max(1e-4, self.PINCH_APPROACH_THRESH - self.PINCH_START_THRESH)
            t = max(0.0, min(1.0, (self.PINCH_APPROACH_THRESH - d_thumb_index) / denom))
            alpha = t * t * (3.0 - 2.0 * t)  # smoothstep
            palm_proj_x = palm_norm[0] + self.palm_to_pointer_offset[0]
            palm_proj_y = palm_norm[1] + self.palm_to_pointer_offset[1]
            stabilized_norm = (
                (1.0 - alpha) * index_nx + alpha * palm_proj_x,
                (1.0 - alpha) * index_ny + alpha * palm_proj_y,
            )
            approach_damping = 0.65 * alpha
            if d_thumb_index < self.PINCH_LOCK_THRESH and pinch_closing:
                pre_pinch_lock = True

        action = None
        action_value = 0.0

        # =====================================================================
        # 4. ACTIVE PINCH STATE MACHINE (Highest priority when already pinched)
        # =====================================================================
        if self.pinch_state in ("PENDING", "DRAG"):
            # Release hysteresis
            if d_thumb_index > self.PINCH_WIDE_RELEASE:
                self.pinch_release_count = 2
            elif d_thumb_index > self.PINCH_RELEASE_THRESH:
                self.pinch_release_count += 1
            else:
                self.pinch_release_count = 0

            if self.pinch_release_count >= 2:
                prev_state = self.pinch_state
                locked_pos = self.pinch_anchor_norm or stabilized_norm
                self.pinch_state = "OPEN"
                self.pinch_confirm_count = 0
                self.pinch_release_count = 0
                self.pinch_anchor_norm = None
                self.pinch_start_palm_norm = None

                if prev_state == "PENDING":
                    # Clean quick-pinch release -> single LEFT_CLICK at locked anchor!
                    if (now - self.last_left_click_time) > 0.14:
                        action = "LEFT_CLICK"
                        self.last_left_click_time = now
                    # Smoothly hand off from locked anchor back to fingertip
                    self.return_offset = (locked_pos[0] - raw_index_nx, locked_pos[1] - raw_index_ny)
                    return self._make_result(
                        "PINCH_INDEX",
                        locked_pos,
                        img_w,
                        img_h,
                        action,
                        0.0,
                        finger_states,
                        hand_scale,
                        d_thumb_index,
                        anchor_locked=True,
                    )
                else:
                    # Released from DRAG -> END_DRAG with smooth return offset
                    action = "END_DRAG"
                    drag_pos = (
                        palm_norm[0] + self.pinch_drag_offset[0],
                        palm_norm[1] + self.pinch_drag_offset[1],
                    )
                    self.return_offset = (drag_pos[0] - raw_index_nx, drag_pos[1] - raw_index_ny)
                    return self._make_result(
                        "POINT",
                        drag_pos,
                        img_w,
                        img_h,
                        action,
                        0.0,
                        finger_states,
                        hand_scale,
                        d_thumb_index,
                        anchor_locked=False,
                    )
            else:
                # Still pinched! Check PENDING -> DRAG promotion
                hold_duration = now - self.pinch_start_time
                palm_disp = 0.0
                if self.pinch_start_palm_norm is not None:
                    palm_disp = math.hypot(
                        palm_norm[0] - self.pinch_start_palm_norm[0],
                        palm_norm[1] - self.pinch_start_palm_norm[1],
                    )

                if self.pinch_state == "PENDING":
                    should_promote_drag = (hold_duration >= self.DRAG_HOLD_DURATION) or (
                        hold_duration >= self.DRAG_MIN_BREAKOUT_TIME
                        and palm_disp >= (self.DRAG_BREAKOUT_SCALE * hand_scale)
                    )
                    if should_promote_drag:
                        self.pinch_state = "DRAG"
                        anchor = self.pinch_anchor_norm or stabilized_norm
                        # Relative offset compensation: 0 px jump when drag starts!
                        self.pinch_drag_offset = (anchor[0] - palm_norm[0], anchor[1] - palm_norm[1])
                        return self._make_result(
                            "DRAG",
                            anchor,
                            img_w,
                            img_h,
                            "START_DRAG",
                            0.0,
                            finger_states,
                            hand_scale,
                            d_thumb_index,
                            anchor_locked=False,
                        )
                    else:
                        # Stay locked at exact pre-pinch anchor while deciding click vs drag
                        anchor = self.pinch_anchor_norm or stabilized_norm
                        return self._make_result(
                            "PINCH_INDEX",
                            anchor,
                            img_w,
                            img_h,
                            "ANCHOR_LOCK",
                            0.0,
                            finger_states,
                            hand_scale,
                            d_thumb_index,
                            anchor_locked=True,
                        )
                else:
                    # Active PINCH DRAG: track rigid palm + compensated offset
                    drag_pos = (
                        palm_norm[0] + self.pinch_drag_offset[0],
                        palm_norm[1] + self.pinch_drag_offset[1],
                    )
                    return self._make_result(
                        "DRAG",
                        drag_pos,
                        img_w,
                        img_h,
                        None,  # Already started drag; avoid spamming START_DRAG
                        0.0,
                        finger_states,
                        hand_scale,
                        d_thumb_index,
                        anchor_locked=False,
                    )

        # =====================================================================
        # 5. FIST DRAG (All 4 fingers curled tightly into palm, debounced + zero-jump)
        # =====================================================================
        # Distinguish tight closed fist (index tip tucked toward wrist/palm) from an
        # O-ring pinch (index tip meets thumb tip out beyond the index MCP knuckle).
        d_idx_tip_wrist = self._dist(index_tip, landmarks[0])
        d_idx_mcp_wrist = self._dist(landmarks[5], landmarks[0])
        index_tucked_in_fist = (not index_ext) and (d_idx_tip_wrist < d_idx_mcp_wrist * 1.08)
        fist_curled = index_tucked_in_fist and (not middle_ext) and (not ring_ext) and (not pinky_ext)
        if fist_curled:
            self.fist_release_count = 0
            if not self.fist_drag_active:
                self.fist_confirm_count += 1
                if self.fist_confirm_count >= self.CONFIRM_FRAMES["FIST_DRAG"]:
                    self.fist_drag_active = True
                    # Zero-jump relative delta offset compensation!
                    anchor = self.last_output_norm if self.last_output_norm is not None else stabilized_norm
                    self.fist_offset = (anchor[0] - knuckle.x, anchor[1] - knuckle.y)
                    self.prev_scroll_y = None
                    self.prev_vol_y = None
                    return self._make_result(
                        "FIST_DRAG",
                        anchor,
                        img_w,
                        img_h,
                        "START_DRAG",
                        0.0,
                        finger_states,
                        hand_scale,
                        d_thumb_index,
                    )
                else:
                    # Hold steady while confirming fist to avoid pre-fist curl jump
                    hold_pos = self.last_output_norm if self.last_output_norm is not None else stabilized_norm
                    return self._make_result(
                        self.stable_gesture,
                        hold_pos,
                        img_w,
                        img_h,
                        None,
                        0.0,
                        finger_states,
                        hand_scale,
                        d_thumb_index,
                        anchor_locked=True,
                    )
            else:
                # Active fist drag: knuckle + preserved offset -> zero jump!
                fist_pos = (knuckle.x + self.fist_offset[0], knuckle.y + self.fist_offset[1])
                self.prev_scroll_y = None
                self.prev_vol_y = None
                return self._make_result(
                    "FIST_DRAG",
                    fist_pos,
                    img_w,
                    img_h,
                    None,  # Already dragging
                    0.0,
                    finger_states,
                    hand_scale,
                    d_thumb_index,
                )
        else:
            self.fist_confirm_count = 0
            if self.fist_drag_active:
                self.fist_release_count += 1
                if self.fist_release_count >= 2:
                    self.fist_drag_active = False
                    self.fist_release_count = 0
                    action = "END_DRAG"
                    # Smoothly carry offset into fingertip handoff
                    last_fist_pos = (knuckle.x + self.fist_offset[0], knuckle.y + self.fist_offset[1])
                    self.return_offset = (last_fist_pos[0] - raw_index_nx, last_fist_pos[1] - raw_index_ny)
                    stabilized_norm = last_fist_pos
                else:
                    # 1-frame release grace prevents accidental drop from landmark noise
                    fist_pos = (knuckle.x + self.fist_offset[0], knuckle.y + self.fist_offset[1])
                    return self._make_result(
                        "FIST_DRAG",
                        fist_pos,
                        img_w,
                        img_h,
                        None,
                        0.0,
                        finger_states,
                        hand_scale,
                        d_thumb_index,
                    )

        # =====================================================================
        # 6. NEW INDEX PINCH ENGAGEMENT (Debounced 2 frames, or 1 if deep pinch)
        # =====================================================================
        # Avoid triggering pinch when user has all 4 fingers open or is making a fist
        not_open_palm = not (index_ext and middle_ext and ring_ext and pinky_ext)
        if not_open_palm and (not fist_curled) and d_thumb_index < self.PINCH_START_THRESH:
            self.pinch_confirm_count += 2 if d_thumb_index < self.PINCH_DEEP_THRESH else 1
            if self.pinch_confirm_count >= 2:
                self.pinch_state = "PENDING"
                self.pinch_confirm_count = 0
                self.pinch_release_count = 0
                self.pinch_start_time = now
                self.pinch_start_palm_norm = palm_norm
                # Lock cursor to pre-curl stabilized anchor!
                self.pinch_anchor_norm = self._get_pre_pinch_anchor(stabilized_norm)
                self.prev_scroll_y = None
                self.prev_vol_y = None
                return self._make_result(
                    "PINCH_INDEX",
                    self.pinch_anchor_norm,
                    img_w,
                    img_h,
                    "ANCHOR_LOCK",
                    0.0,
                    finger_states,
                    hand_scale,
                    d_thumb_index,
                    anchor_locked=True,
                )
            else:
                # 1st frame of pinch contact: immediately freeze cursor on pre-pinch anchor
                pre_anchor = self._get_pre_pinch_anchor(stabilized_norm)
                return self._make_result(
                    "POINT",
                    pre_anchor,
                    img_w,
                    img_h,
                    "ANCHOR_LOCK",
                    0.0,
                    finger_states,
                    hand_scale,
                    d_thumb_index,
                    anchor_locked=True,
                )
        else:
            self.pinch_confirm_count = 0

        # =====================================================================
        # 7. THUMB + MIDDLE PINCH -> RIGHT CLICK (Debounced + Bounded Click Lock)
        # =====================================================================
        # Guard against normal 1-finger POINT where middle/ring/pinky are tightly curled
        # into the palm and the thumb rests across the curled middle knuckle (d(12,9) < 0.28).
        d_mid_tip_mcp = self._dist(middle_tip, knuckle) / hand_scale
        middle_tucked_in_point = (
            index_ext
            and (not middle_ext)
            and (not ring_ext)
            and (not pinky_ext)
            and (d_mid_tip_mcp < 0.28)
        )
        if self.pinch_middle_active:
            if middle_tucked_in_point or d_thumb_middle > self.PINCH_WIDE_RELEASE:
                self.pinch_middle_release = 2
            elif d_thumb_middle > self.PINCH_RELEASE_THRESH:
                self.pinch_middle_release += 1
            else:
                self.pinch_middle_release = 0

            if self.pinch_middle_release >= 2:
                self.pinch_middle_active = False
                self.pinch_middle_release = 0
                self.pinch_middle_anchor_norm = None
            else:
                # Only freeze cursor briefly around the click; never paralyze steering forever
                lock_click = (now - self.pinch_middle_start_time) < 0.14
                out_pos = (self.pinch_middle_anchor_norm or stabilized_norm) if lock_click else stabilized_norm
                return self._make_result(
                    "PINCH_MIDDLE",
                    out_pos,
                    img_w,
                    img_h,
                    None,
                    0.0,
                    finger_states,
                    hand_scale,
                    d_thumb_index,
                    anchor_locked=lock_click,
                )
        elif (
            not_open_palm
            and (not middle_tucked_in_point)
            and d_thumb_middle < self.PINCH_START_THRESH
            and d_thumb_index > self.PINCH_START_THRESH * 1.15
        ):
            self.pinch_middle_confirm += 2 if d_thumb_middle < self.PINCH_DEEP_THRESH else 1
            if self.pinch_middle_confirm >= 2:
                self.pinch_middle_active = True
                self.pinch_middle_confirm = 0
                self.pinch_middle_release = 0
                self.pinch_middle_start_time = now
                self.pinch_middle_anchor_norm = self._get_pre_pinch_anchor(stabilized_norm)
                rc_action = None
                if (now - self.last_right_click_time) > 0.30:
                    rc_action = "RIGHT_CLICK"
                    self.last_right_click_time = now
                return self._make_result(
                    "PINCH_MIDDLE",
                    self.pinch_middle_anchor_norm,
                    img_w,
                    img_h,
                    rc_action,
                    0.0,
                    finger_states,
                    hand_scale,
                    d_thumb_index,
                    anchor_locked=True,
                )
        else:
            self.pinch_middle_confirm = 0

        # =====================================================================
        # 8. CLASSIFY DISCRETE POSTURES (with temporal debouncing)
        # =====================================================================
        d_index_wrist = self._dist(index_tip, landmarks[0])
        d_middle_wrist = self._dist(middle_tip, landmarks[0])
        is_pointing_posture = index_ext and (not ring_ext) and (not pinky_ext) and (
            (not middle_ext) or (d_index_wrist > d_middle_wrist * 1.14)
        )

        # Fixed SPIDERMAN: explicitly requires thumb_ext + index_ext + pinky_ext!
        is_spiderman = thumb_ext and index_ext and pinky_ext and (not middle_ext) and (not ring_ext)
        is_open_palm = index_ext and middle_ext and ring_ext and pinky_ext
        is_peace = index_ext and middle_ext and (not ring_ext) and (not pinky_ext) and (not is_pointing_posture)
        is_shaka = thumb_ext and pinky_ext and (not index_ext) and (not middle_ext) and (not ring_ext)
        is_three_fingers = index_ext and middle_ext and ring_ext and (not pinky_ext) and (not thumb_ext)
        is_thumbs_up = (
            thumb_ext
            and (not index_ext)
            and (not middle_ext)
            and (not ring_ext)
            and (not pinky_ext)
            and (thumb_tip.y < landmarks[2].y - 0.12 * hand_scale)
        )

        if is_open_palm:
            raw_gesture = "OPEN_PALM"
        elif is_spiderman:
            raw_gesture = "SPIDERMAN"
        elif is_three_fingers:
            raw_gesture = "THREE_FINGERS"
        elif is_shaka:
            raw_gesture = "SHAKA_VOLUME"
        elif is_peace:
            raw_gesture = "PEACE_SCROLL"
        elif is_pointing_posture:
            raw_gesture = "POINT"
        elif is_thumbs_up:
            raw_gesture = "THUMBS_UP"
        else:
            raw_gesture = "IDLE"

        gesture = self._debounce_gesture(raw_gesture)

        # Clear hotkey latches once user exits the respective posture
        for hk in list(self._hotkey_latched):
            if gesture != hk:
                self._hotkey_latched.discard(hk)

        # Reset scroll/volume integrators when not in those gestures
        if gesture != "PEACE_SCROLL":
            self.prev_scroll_y = None
            self.scroll_accum = 0.0
        if gesture != "SHAKA_VOLUME":
            self.prev_vol_y = None
            self.vol_accum = 0.0

        # Emit gesture-specific actions
        if gesture == "PEACE_SCROLL":
            mid_y = (index_tip.y + middle_tip.y) * 0.5
            if self.prev_scroll_y is not None:
                dy = self.prev_scroll_y - mid_y
                if abs(dy) > 0.0025:  # Scroll tremor deadzone
                    self.scroll_accum += dy * 24.0
                    if abs(self.scroll_accum) >= 1.0:
                        steps = int(self.scroll_accum)
                        action = "SCROLL"
                        action_value = float(max(-6, min(6, steps)))
                        self.scroll_accum -= steps
            self.prev_scroll_y = mid_y

        elif gesture == "SHAKA_VOLUME":
            current_y = landmarks[20].y
            if self.prev_vol_y is not None:
                dy = self.prev_vol_y - current_y
                if abs(dy) > 0.003:
                    self.vol_accum += dy * 14.0
                    if abs(self.vol_accum) >= 1.0:
                        steps = int(self.vol_accum)
                        action = "VOLUME"
                        action_value = float(max(-4, min(4, steps)))
                        self.vol_accum -= steps
            self.prev_vol_y = current_y

        elif gesture == "THREE_FINGERS":
            if "THREE_FINGERS" not in self._hotkey_latched and (now - self.last_alt_tab_time) > 1.0:
                action = "ALT_TAB"
                self.last_alt_tab_time = now
                self._hotkey_latched.add("THREE_FINGERS")

        elif gesture == "SPIDERMAN":
            if "SPIDERMAN" not in self._hotkey_latched and (now - self.last_desktop_toggle_time) > 1.2:
                action = "SHOW_DESKTOP"
                self.last_desktop_toggle_time = now
                self._hotkey_latched.add("SPIDERMAN")

        elif gesture == "THUMBS_UP":
            if "THUMBS_UP" not in self._hotkey_latched and (now - self.last_thumbs_up_time) > 1.0:
                action = "PLAY_PAUSE"
                self.last_thumbs_up_time = now
                self._hotkey_latched.add("THUMBS_UP")

        elif gesture == "POINT" and pre_pinch_lock and action is None:
            action = "ANCHOR_LOCK"

        return self._make_result(
            gesture,
            stabilized_norm,
            img_w,
            img_h,
            action,
            action_value,
            finger_states,
            hand_scale,
            d_thumb_index,
            anchor_locked=pre_pinch_lock,
            approach_damping=approach_damping,
        )


class DualHandGestureDetector:
    """
    Manages dual-hand detection with MediaPipe handedness classification +
    spatial track continuity (prevents RIGHT/LEFT swaps when crossing hands)
    and clean dual-hand pinch-to-zoom.
    """
    def __init__(self):
        self.right_detector = SingleHandDetector(role="RIGHT")
        self.left_detector = SingleHandDetector(role="LEFT")
        self.last_track_pos = {
            "RIGHT": None,  # (palm_x, palm_y, last_seen_time)
            "LEFT": None,
        }
        self.track_timeout_s = 0.40
        self.prev_dual_pinch_dist = None
        self.dual_zoom_accum = 0.0

    @staticmethod
    def _extract_handedness_label(handedness_entry, mirror_feed=True):
        """
        Extracts ('RIGHT' | 'LEFT', confidence) from MediaPipe Tasks handedness output.
        MediaPipe's hand landmarker assumes a mirrored/selfie frame:
        - mirror_feed=True:  MediaPipe 'Right' == user's physical RIGHT hand.
        - mirror_feed=False: MediaPipe 'Right' == user's physical LEFT hand (invert).
        """
        if not handedness_entry:
            return None, 0.0

        # Supports both list[Category] and single Category / dict
        cat = handedness_entry[0] if isinstance(handedness_entry, (list, tuple)) else handedness_entry
        if isinstance(cat, dict):
            raw_name = str(cat.get("category_name") or cat.get("display_name") or "").strip().lower()
            score = float(cat.get("score", 0.0))
        else:
            raw_name = str(getattr(cat, "category_name", None) or getattr(cat, "display_name", "")).strip().lower()
            score = float(getattr(cat, "score", 0.0))

        if raw_name not in ("left", "right"):
            return None, 0.0

        is_right = (raw_name == "right")
        if not mirror_feed:
            is_right = not is_right
        return ("RIGHT" if is_right else "LEFT"), score

    @staticmethod
    def _palm_center(landmarks):
        return (
            (landmarks[0].x + landmarks[5].x + landmarks[9].x + landmarks[13].x + landmarks[17].x) * 0.2,
            (landmarks[0].y + landmarks[5].y + landmarks[9].y + landmarks[13].y + landmarks[17].y) * 0.2,
        )

    def _assign_roles(self, hand_landmarks_list, handedness_list, mirror_feed, now):
        """
        Assigns detected hands to physical 'RIGHT' and 'LEFT' slots using
        MediaPipe handedness + spatial track continuity (minimum-cost matching).
        """
        # Expire stale tracks
        for role in ("RIGHT", "LEFT"):
            rec = self.last_track_pos[role]
            if rec is not None and (now - rec[2]) > self.track_timeout_s:
                self.last_track_pos[role] = None

        candidates = []
        for i, lms in enumerate(hand_landmarks_list[:2]):
            h_entry = handedness_list[i] if (handedness_list and i < len(handedness_list)) else None
            label, score = self._extract_handedness_label(h_entry, mirror_feed=mirror_feed)
            px, py = self._palm_center(lms)
            candidates.append({
                "idx": i,
                "lms": lms,
                "label": label,
                "score": score,
                "pos": (px, py),
            })

        assigned = {"RIGHT": None, "LEFT": None}

        if len(candidates) == 1:
            c = candidates[0]
            px, py = c["pos"]

            # 1. Check spatial continuity to active tracks (prevents 1-frame handedness flicker)
            best_track_role = None
            best_track_dist = 0.24
            for role in ("RIGHT", "LEFT"):
                rec = self.last_track_pos[role]
                if rec is not None:
                    d = math.hypot(px - rec[0], py - rec[1])
                    if d < best_track_dist:
                        best_track_dist = d
                        best_track_role = role

            if best_track_role is not None:
                # Only override active track if handedness is very confident AND other slot is unoccupied
                if c["label"] and c["label"] != best_track_role and c["score"] >= 0.92 and best_track_dist > 0.14:
                    role = c["label"]
                else:
                    role = best_track_role
            elif c["label"] is not None and c["score"] >= 0.50:
                role = c["label"]
            else:
                # Fallback if MediaPipe handedness metadata is unavailable
                role = "RIGHT"

            assigned[role] = c
            self.last_track_pos[role] = (px, py, now)
            return assigned

        # Two hands detected: compare the two 1-to-1 assignments
        # Option A: c0 -> LEFT, c1 -> RIGHT
        # Option B: c0 -> RIGHT, c1 -> LEFT
        c0, c1 = candidates[0], candidates[1]

        def assignment_cost(left_c, right_c):
            cost = 0.0
            # Strong spatial continuity weight when tracks exist (handles crossed hands!)
            rec_l = self.last_track_pos["LEFT"]
            rec_r = self.last_track_pos["RIGHT"]
            if rec_l is not None:
                cost += 2.6 * math.hypot(left_c["pos"][0] - rec_l[0], left_c["pos"][1] - rec_l[1])
            if rec_r is not None:
                cost += 2.6 * math.hypot(right_c["pos"][0] - rec_r[0], right_c["pos"][1] - rec_r[1])

            # MediaPipe handedness confidence cost
            if left_c["label"] == "LEFT":
                cost -= 0.75 * left_c["score"]
            elif left_c["label"] == "RIGHT":
                cost += 0.75 * left_c["score"]

            if right_c["label"] == "RIGHT":
                cost -= 0.75 * right_c["score"]
            elif right_c["label"] == "LEFT":
                cost += 0.75 * right_c["score"]

            # Weak anatomical tie-breaker only when neither tracks nor handedness distinguish them
            if rec_l is None and rec_r is None and left_c["label"] == right_c["label"]:
                # In mirrored mode, right hand is usually on the right (higher x)
                if mirror_feed:
                    cost += 0.15 * (left_c["pos"][0] - right_c["pos"][0])
                else:
                    cost += 0.15 * (right_c["pos"][0] - left_c["pos"][0])
            return cost

        if assignment_cost(c0, c1) <= assignment_cost(c1, c0):
            assigned["LEFT"] = c0
            assigned["RIGHT"] = c1
        else:
            assigned["LEFT"] = c1
            assigned["RIGHT"] = c0

        self.last_track_pos["LEFT"] = (assigned["LEFT"]["pos"][0], assigned["LEFT"]["pos"][1], now)
        self.last_track_pos["RIGHT"] = (assigned["RIGHT"]["pos"][0], assigned["RIGHT"]["pos"][1], now)
        return assigned

    def analyze_hands(self, hand_landmarks_list, handedness_list, img_w, img_h, mirror_feed=True, now=None):
        """
        Analyzes 0, 1, or 2 MediaPipe hands and returns structured telemetry:
        {
            'primary_hand': dict | None,    # Physical RIGHT hand
            'secondary_hand': dict | None,  # Physical LEFT hand
            'dual_action': str | None,      # 'ZOOM' when both hands pinch-zoom
            'dual_action_value': float,     # Integer wheel notches (e.g. +1.0 / -1.0)
            'hand_count': int,
            'force_end_drag_roles': list[str]
        }
        """
        now = time.perf_counter() if now is None else float(now)
        results = {
            "primary_hand": None,
            "secondary_hand": None,
            "dual_action": None,
            "dual_action_value": 0.0,
            "hand_count": len(hand_landmarks_list) if hand_landmarks_list else 0,
            "force_end_drag_roles": [],
        }

        if not hand_landmarks_list:
            self.prev_dual_pinch_dist = None
            self.dual_zoom_accum = 0.0
            for role, det in (("RIGHT", self.right_detector), ("LEFT", self.left_detector)):
                rec = self.last_track_pos[role]
                if rec is None or (now - rec[2]) > self.track_timeout_s:
                    if det.reset_transient_state():
                        results["force_end_drag_roles"].append(role)
                    self.last_track_pos[role] = None
            return results

        assigned = self._assign_roles(hand_landmarks_list, handedness_list, mirror_feed, now)

        # Analyze RIGHT (primary) hand
        if assigned["RIGHT"] is not None:
            lms = assigned["RIGHT"]["lms"]
            right_analysis = self.right_detector.analyze(lms, img_w, img_h, now=now)
            right_analysis["hand_type"] = "RIGHT"
            right_analysis["landmarks"] = lms
            results["primary_hand"] = right_analysis
        else:
            rec = self.last_track_pos["RIGHT"]
            if rec is None or (now - rec[2]) > self.track_timeout_s:
                if self.right_detector.reset_transient_state():
                    results["force_end_drag_roles"].append("RIGHT")
                self.last_track_pos["RIGHT"] = None

        # Analyze LEFT (secondary) hand
        if assigned["LEFT"] is not None:
            lms = assigned["LEFT"]["lms"]
            left_analysis = self.left_detector.analyze(lms, img_w, img_h, now=now)
            left_analysis["hand_type"] = "LEFT"
            left_analysis["landmarks"] = lms
            results["secondary_hand"] = left_analysis
        else:
            rec = self.last_track_pos["LEFT"]
            if rec is None or (now - rec[2]) > self.track_timeout_s:
                if self.left_detector.reset_transient_state():
                    results["force_end_drag_roles"].append("LEFT")
                self.last_track_pos["LEFT"] = None

        # Dual-Hand Pinch-to-Zoom (requires BOTH hands actively pinching!)
        p_hand = results["primary_hand"]
        s_hand = results["secondary_hand"]
        if (
            p_hand is not None
            and s_hand is not None
            and p_hand["gesture"] in ("PINCH_INDEX", "DRAG")
            and s_hand["gesture"] in ("PINCH_INDEX", "DRAG")
        ):
            p1 = p_hand["landmarks"][8]
            p2 = s_hand["landmarks"][8]
            dual_dist = math.hypot(p1.x - p2.x, p1.y - p2.y)
            if self.prev_dual_pinch_dist is not None:
                delta = dual_dist - self.prev_dual_pinch_dist
                if abs(delta) > 0.006:  # Smooth tremor deadzone
                    self.dual_zoom_accum += delta * 28.0
                    if abs(self.dual_zoom_accum) >= 1.0:
                        steps = int(self.dual_zoom_accum)
                        results["dual_action"] = "ZOOM"
                        results["dual_action_value"] = float(max(-3, min(3, steps)))
                        self.dual_zoom_accum -= steps
            self.prev_dual_pinch_dist = dual_dist
        else:
            self.prev_dual_pinch_dist = None
            self.dual_zoom_accum = 0.0

        return results


# Backward compatibility alias
HandGestureDetector = DualHandGestureDetector
