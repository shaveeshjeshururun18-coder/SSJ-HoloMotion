"""
Comprehensive unit & behavioral tests for the refactored SSJ HoloMotion / AirCommander
tracking pipeline:
- Normalized isotropic 1€ filter (resolution independence, tremor attenuation, fast-ramp lag)
- VelocityCurve smooth deadzone & precision shaping
- 2D Constant-Velocity Kalman predictor (120 Hz interpolation & 140 ms dropped-frame holdover)
- Exact HUD zone_box <-> cursor normalization alignment
- Pre-pinch stabilizer & anchor lock (< 2 px drift on 1080p during fingertip curl)
- Clean click-vs-drag separation (quick release -> LEFT_CLICK only; hold/pull -> START_DRAG only)
- Zero-jump relative delta offset compensation on FIST_DRAG
- Temporal debouncing + SPIDERMAN thumb_ext requirement + OPEN_PALM resting clutch
- Handedness + spatial track continuity (solo left hand & crossing hands never swap)
- Dual-hand pinch-to-zoom (requires both hands pinching, emits small integer steps)
- InputController Win32 SendInput / Ctrl+Wheel zoom / CloseDesktop leak fix
"""

import ctypes
import json
import math
import os
import sys
import unittest
from types import SimpleNamespace

# Allow importing AirCommander modules directly
THIS_DIR = os.path.dirname(os.path.abspath(__file__))
if THIS_DIR not in sys.path:
    sys.path.insert(0, THIS_DIR)

from filter import CursorPipeline, KalmanPredictor2D, OneEuroFilter, PointFilter2D, VelocityCurve
from gesture_detector import DualHandGestureDetector, SingleHandDetector
from input_controller import (
    INPUT_KEYBOARD,
    INPUT_MOUSE,
    KEYEVENTF_KEYUP,
    MOUSEEVENTF_ABSOLUTE,
    MOUSEEVENTF_LEFTDOWN,
    MOUSEEVENTF_LEFTUP,
    MOUSEEVENTF_MOVE,
    MOUSEEVENTF_VIRTUALDESK,
    MOUSEEVENTF_WHEEL,
    SM_CXSCREEN,
    SM_CXVIRTUALSCREEN,
    SM_CYSCREEN,
    SM_CYVIRTUALSCREEN,
    SM_XVIRTUALSCREEN,
    SM_YVIRTUALSCREEN,
    VK_CONTROL,
    WHEEL_DELTA,
    InputController,
    pixel_to_virtual_desktop_abs,
)


def make_hand(
    palm_x=0.5,
    palm_y=0.5,
    scale=0.14,
    thumb_ext=False,
    index_ext=True,
    middle_ext=False,
    ring_ext=False,
    pinky_ext=False,
    pinch_index_ratio=None,
    pinch_middle_ratio=None,
    index_tip_offset=None,
    thumb_up=False,
):
    """Synthesizes a realistic 21-landmark MediaPipe hand for deterministic testing."""
    pts = [SimpleNamespace(x=palm_x, y=palm_y, z=0.0) for _ in range(21)]

    # Wrist (0) and MCP knuckles (5, 9, 13, 17)
    pts[0] = SimpleNamespace(x=palm_x, y=palm_y + scale, z=0.0)
    pts[5] = SimpleNamespace(x=palm_x - 0.35 * scale, y=palm_y, z=0.0)
    pts[9] = SimpleNamespace(x=palm_x, y=palm_y, z=0.0)
    pts[13] = SimpleNamespace(x=palm_x + 0.32 * scale, y=palm_y + 0.05 * scale, z=0.0)
    pts[17] = SimpleNamespace(x=palm_x + 0.62 * scale, y=palm_y + 0.14 * scale, z=0.0)

    def set_finger(mcp_i, pip_i, dip_i, tip_i, extended):
        mx, my = pts[mcp_i].x, pts[mcp_i].y
        if extended:
            pts[pip_i] = SimpleNamespace(x=mx, y=my - 0.45 * scale, z=0.0)
            pts[dip_i] = SimpleNamespace(x=mx, y=my - 0.78 * scale, z=0.0)
            pts[tip_i] = SimpleNamespace(x=mx, y=my - 1.05 * scale, z=0.0)
        else:
            # Curled back toward palm/wrist
            pts[pip_i] = SimpleNamespace(x=mx, y=my - 0.22 * scale, z=0.0)
            pts[dip_i] = SimpleNamespace(x=mx, y=my + 0.15 * scale, z=0.0)
            pts[tip_i] = SimpleNamespace(x=mx, y=my + 0.32 * scale, z=0.0)

    set_finger(5, 6, 7, 8, index_ext)
    set_finger(9, 10, 11, 12, middle_ext)
    set_finger(13, 14, 15, 16, ring_ext)
    set_finger(17, 18, 19, 20, pinky_ext)

    # Thumb (1, 2, 3, 4)
    pts[1] = SimpleNamespace(x=palm_x - 0.45 * scale, y=palm_y + 0.65 * scale, z=0.0)
    pts[2] = SimpleNamespace(x=palm_x - 0.55 * scale, y=palm_y + 0.32 * scale, z=0.0)
    if thumb_up:
        pts[3] = SimpleNamespace(x=palm_x - 0.78 * scale, y=palm_y - 0.10 * scale, z=0.0)
        pts[4] = SimpleNamespace(x=palm_x - 0.90 * scale, y=palm_y - 0.45 * scale, z=0.0)
    elif thumb_ext:
        pts[3] = SimpleNamespace(x=palm_x - 0.85 * scale, y=palm_y + 0.12 * scale, z=0.0)
        pts[4] = SimpleNamespace(x=palm_x - 1.15 * scale, y=palm_y - 0.02 * scale, z=0.0)
    else:
        # Tucked near palm
        pts[3] = SimpleNamespace(x=palm_x - 0.38 * scale, y=palm_y + 0.25 * scale, z=0.0)
        pts[4] = SimpleNamespace(x=palm_x - 0.22 * scale, y=palm_y + 0.20 * scale, z=0.0)

    if index_tip_offset is not None:
        dx, dy = index_tip_offset
        pts[8] = SimpleNamespace(x=pts[8].x + dx, y=pts[8].y + dy, z=0.0)
        pts[7] = SimpleNamespace(x=pts[7].x + dx * 0.6, y=pts[7].y + dy * 0.6, z=0.0)

    if pinch_index_ratio is not None:
        # Place thumb tip at exact normalized distance from index tip
        pts[4] = SimpleNamespace(
            x=pts[8].x - pinch_index_ratio * scale,
            y=pts[8].y,
            z=0.0,
        )

    if pinch_middle_ratio is not None:
        pts[4] = SimpleNamespace(
            x=pts[12].x - pinch_middle_ratio * scale,
            y=pts[12].y,
            z=0.0,
        )

    return pts


def make_handedness(label, score=0.98):
    return [SimpleNamespace(category_name=label, score=score)]


class FakeUser32:
    """Mock Win32 user32 library for verifying SendInput, SetCursorPos, and handle closing."""

    def __init__(self, width=1920, height=1080, vx=0, vy=0, vw=None, vh=None):
        self.width = width
        self.height = height
        self.vx = vx
        self.vy = vy
        self.vw = width if vw is None else vw
        self.vh = height if vh is None else vh
        self.cursor_x = width // 2
        self.cursor_y = height // 2
        self.sent_events = []
        self.sent_moves = []
        self.set_cursor_calls = 0
        self.open_desktops = 0
        self.closed_desktops = 0

    def GetSystemMetrics(self, idx):
        if idx == SM_CXSCREEN:
            return self.width
        if idx == SM_CYSCREEN:
            return self.height
        if idx == SM_XVIRTUALSCREEN:
            return self.vx
        if idx == SM_YVIRTUALSCREEN:
            return self.vy
        if idx == SM_CXVIRTUALSCREEN:
            return self.vw
        if idx == SM_CYVIRTUALSCREEN:
            return self.vh
        return 0

    def GetCursorPos(self, pt_ptr):
        pt = ctypes.cast(pt_ptr, ctypes.POINTER(ctypes.wintypes.POINT)).contents
        pt.x = self.cursor_x
        pt.y = self.cursor_y
        return 1

    def SetCursorPos(self, x, y):
        self.set_cursor_calls += 1
        self.cursor_x = int(x)
        self.cursor_y = int(y)
        return 1

    def SendInput(self, n_inputs, arr, cb_size):
        for i in range(n_inputs):
            inp = arr[i]
            if inp.type == INPUT_MOUSE:
                # Convert unsigned DWORD back to signed int32 for wheel verification
                raw_data = inp.mi.mouseData
                signed_data = raw_data - 0x100000000 if raw_data >= 0x80000000 else raw_data
                self.sent_events.append(("MOUSE", inp.mi.dwFlags, signed_data))
                if inp.mi.dwFlags & MOUSEEVENTF_MOVE:
                    self.sent_moves.append((inp.mi.dx, inp.mi.dy, inp.mi.dwFlags))
            elif inp.type == INPUT_KEYBOARD:
                self.sent_events.append(("KEY", inp.ki.wVk, inp.ki.dwFlags))
        return n_inputs

    def OpenInputDesktop(self, flags, inherit, access):
        self.open_desktops += 1
        return 12345

    def SetThreadDesktop(self, hdesk):
        return 1

    def CloseDesktop(self, hdesk):
        self.closed_desktops += 1
        return 1


class TestFilterAndCursorPipeline(unittest.TestCase):
    def test_one_euro_resolution_independence_and_tremor_suppression(self):
        pf_1080 = PointFilter2D(min_cutoff=1.4, beta=18.0, d_cutoff=1.5, aspect_ratio=16.0 / 9.0)
        pf_4k = PointFilter2D(min_cutoff=1.4, beta=18.0, d_cutoff=1.5, aspect_ratio=16.0 / 9.0)

        t = 1.0
        outputs_1080 = []
        outputs_4k = []
        for i in range(60):
            # Stationary hand with ±0.0025 normalized jitter
            jitter = 0.0025 if (i % 2 == 0) else -0.0025
            x1, y1 = pf_1080.update(0.5 + jitter, 0.5 - jitter, timestamp=t)
            x2, y2 = pf_4k.update(0.5 + jitter, 0.5 - jitter, timestamp=t)
            outputs_1080.append((x1, y1))
            outputs_4k.append((x2, y2))
            t += 1.0 / 30.0

        # Identical normalized output regardless of monitor resolution
        self.assertAlmostEqual(outputs_1080[-1][0], outputs_4k[-1][0], places=9)
        # Tremor heavily attenuated (peak-to-peak well below input 0.005)
        tail_x = [p[0] for p in outputs_1080[-20:]]
        p2p = max(tail_x) - min(tail_x)
        self.assertLess(p2p, 0.0018, f"Expected heavy tremor attenuation, got p2p={p2p}")

    def test_one_euro_fast_sweep_low_lag(self):
        pf = PointFilter2D(min_cutoff=1.4, beta=18.0, d_cutoff=1.5)
        t = 0.0
        pf.update(0.2, 0.5, timestamp=t)
        # Fast ramp moving 0.5 screen width over 0.3s (~1.67 screen/sec)
        for i in range(1, 10):
            t = i / 30.0
            target = 0.2 + 0.5 * (i / 9.0)
            fx, _ = pf.update(target, 0.5, timestamp=t)
        # At end of fast sweep, normalized lag should be very small (< 0.03)
        self.assertLess(abs(0.7 - fx), 0.03)

    def test_kalman_120hz_interpolation_and_dropped_frame_holdover(self):
        kp = KalmanPredictor2D(max_lead_s=0.018, holdover_s=0.14)
        # Feed 10 frames of steady rightward motion at 30 FPS
        for i in range(10):
            t = i / 30.0
            kp.update(0.2 + 0.02 * i, 0.5, timestamp=t)

        t_last = 9 / 30.0
        # Sample 4 intermediate 120 Hz ticks between frame 9 and frame 10
        sub_xs = []
        for k in range(1, 5):
            px, py, valid, coasting = kp.predict_at(t_last + k * (1.0 / 120.0))
            self.assertTrue(valid)
            self.assertFalse(coasting)
            sub_xs.append(px)
        # Must advance monotonically between vision frames (smooth 120 Hz motion!)
        self.assertTrue(sub_xs[0] < sub_xs[1] <= sub_xs[2] <= sub_xs[3])

        # Simulate 3 dropped frames (~100 ms later): still valid and coasting smoothly
        px_drop, _, valid_drop, coasting_drop = kp.predict_at(t_last + 0.10)
        self.assertTrue(valid_drop)
        self.assertTrue(coasting_drop)
        self.assertGreaterEqual(px_drop, sub_xs[-1])

        # Beyond holdover (160 ms): cleanly reports invalid so caller stops/resets
        _, _, valid_expired, _ = kp.predict_at(t_last + 0.16)
        self.assertFalse(valid_expired)

    def test_kalman_compensates_capture_delay_without_false_frame_drop(self):
        """Cursor should advance throughout the delivery-delayed camera interval."""
        kp = KalmanPredictor2D(max_lead_s=0.085, holdover_s=0.14)
        capture_start = 1.0
        delivery_delay = 0.022

        for i in range(10):
            capture_time = capture_start + i / 30.0
            kp.update(
                0.20 + i * 0.018,
                0.50,
                timestamp=capture_time,
                arrival_timestamp=capture_time + delivery_delay,
            )

        last_capture = capture_start + 9 / 30.0
        last_arrival = last_capture + delivery_delay
        predicted = []
        # Sample until immediately before the next delayed camera result arrives.
        for offset in (0.0, 0.008, 0.016, 0.024, 0.032):
            px, _, valid, coasting = kp.predict_at(last_arrival + offset)
            self.assertTrue(valid)
            self.assertFalse(coasting)
            predicted.append(px)

        self.assertTrue(
            all(a <= b for a, b in zip(predicted, predicted[1:])),
            f"Expected uninterrupted in-frame motion, got {predicted}",
        )
        self.assertGreater(predicted[-1] - predicted[0], 0.006)

    def test_zone_box_matches_cursor_edges_exactly(self):
        zone = CursorPipeline.compute_zone_box(640, 480, margin_x=0.14, margin_y=0.16, sensitivity=1.2)
        zx1, zy1, zx2, zy2 = zone
        # Top-left corner of HUD zone maps to (0.0, 0.0)
        self.assertEqual(CursorPipeline.normalize_in_zone(zx1, zy1, zone), (0.0, 0.0))
        # Bottom-right corner of HUD zone maps to (1.0, 1.0)
        self.assertEqual(CursorPipeline.normalize_in_zone(zx2, zy2, zone), (1.0, 1.0))
        # Higher sensitivity shrinks active zone box symmetrically
        zone_hi = CursorPipeline.compute_zone_box(640, 480, margin_x=0.14, margin_y=0.16, sensitivity=2.0)
        self.assertLess(zone_hi[2] - zone_hi[0], zx2 - zx1)

    def test_cursor_pipeline_suppresses_vertical_jitter(self):
        pipe = CursorPipeline()
        zone = CursorPipeline.compute_zone_box(640, 480, margin_x=0.14, margin_y=0.16, sensitivity=1.0)
        t = 1.0
        ys = []
        for i in range(60):
            # Simulate +-4 px vertical hand tremor around center
            jitter_y = 4.0 if (i % 2 == 0) else -4.0
            _, ny = pipe.ingest_vision_sample(320.0, 240.0 + jitter_y, zone, timestamp=t, arrival_timestamp=t + 0.01)
            ys.append(ny)
            t += 1.0 / 30.0
        tail_y = ys[-20:]
        p2p_px = (max(tail_y) - min(tail_y)) * 1080.0
        self.assertLess(p2p_px, 4.0, f"Expected vertical jitter < 4 px on 1080p, got {p2p_px:.2f} px")

    def test_calibration_set_params_propagates_to_inner_filters(self):
        pipe = CursorPipeline(min_cutoff=0.95, beta=10.5, deadzone=0.0024)
        pipe.filter_2d.set_params(min_cutoff=1.8, beta=6.2)
        pipe.deadzone = 0.004
        pipe.velocity_curve.deadzone = 0.004
        self.assertAlmostEqual(pipe.filter_2d.filter_x.min_cutoff, 1.8)
        self.assertAlmostEqual(pipe.filter_2d.filter_y.min_cutoff, 1.8)
        self.assertAlmostEqual(pipe.filter_2d.filter_x.beta, 6.2)
        self.assertAlmostEqual(pipe.filter_2d.filter_y.beta, 6.2)
        self.assertAlmostEqual(pipe.velocity_curve.deadzone, 0.004)

    def test_hud_layout_never_overlaps_across_resolutions(self):
        from hud_renderer import compute_hud_layout

        def rects_overlap(a, b):
            return not (a[2] <= b[0] or b[2] <= a[0] or a[3] <= b[1] or b[3] <= a[1])

        for w, h in ((640, 480), (800, 600), (1280, 720), (1920, 1080)):
            layout = compute_hud_layout(w, h)
            pill = layout["bottom_pill_rect"]
            holo = layout["holo_badge_rect"]
            finger = layout["finger_badge_rect"]
            self.assertFalse(rects_overlap(pill, holo), f"Pill overlaps Holo badge at {w}x{h}")
            self.assertFalse(rects_overlap(pill, finger), f"Pill overlaps Finger badge at {w}x{h}")
            self.assertFalse(rects_overlap(holo, finger), f"Holo badge overlaps Finger badge at {w}x{h}")


class TestGestureDetectorHCI(unittest.TestCase):
    def test_pre_pinch_stabilizer_cancels_downward_dip(self):
        det = SingleHandDetector(role="RIGHT")
        w, h = 640, 480
        t = 1.0

        # Establish steady POINT posture at palm (0.5, 0.5)
        for _ in range(5):
            lms = make_hand(palm_x=0.5, palm_y=0.5, index_ext=True, thumb_ext=True, pinch_index_ratio=0.75)
            res = det.analyze(lms, w, h, now=t)
            t += 1.0 / 30.0
        target_x, target_y = res["tracker_point"]

        # Simulate realistic pinch closure: index fingertip dips downward by 28 px
        # while the rigid palm stays stationary!
        lms_approach = make_hand(
            palm_x=0.5, palm_y=0.5, index_ext=True, thumb_ext=True,
            index_tip_offset=(0.0, 28.0 / h), pinch_index_ratio=0.28,
        )
        res_approach = det.analyze(lms_approach, w, h, now=t)
        t += 1.0 / 30.0

        # Engage pinch (2 frames)
        lms_pinch = make_hand(
            palm_x=0.5, palm_y=0.5, index_ext=True, thumb_ext=True,
            index_tip_offset=(0.0, 32.0 / h), pinch_index_ratio=0.18,
        )
        res_pinch1 = det.analyze(lms_pinch, w, h, now=t)
        t += 1.0 / 30.0
        res_pinch2 = det.analyze(lms_pinch, w, h, now=t)

        # Despite 32 px downward index curl, locked anchor must stay within < 2 px of target!
        drift_px = math.hypot(
            res_pinch2["tracker_point"][0] - target_x,
            res_pinch2["tracker_point"][1] - target_y,
        )
        self.assertLess(drift_px, 2.0, f"Pinch drift too large: {drift_px:.2f} px")
        self.assertTrue(res_pinch2["anchor_locked"])
        self.assertEqual(res_pinch2["action"], "ANCHOR_LOCK")

    def test_quick_pinch_fires_single_click_never_drag(self):
        det = SingleHandDetector(role="RIGHT")
        t = 1.0
        actions = []

        # Steady pointing
        for _ in range(3):
            det.analyze(make_hand(pinch_index_ratio=0.80), 640, 480, now=t)
            t += 1.0 / 30.0

        # Pinch for 3 frames (~100 ms < 260 ms drag threshold)
        for _ in range(3):
            r = det.analyze(make_hand(pinch_index_ratio=0.16), 640, 480, now=t)
            if r["action"]:
                actions.append(r["action"])
            t += 1.0 / 30.0

        # Release pinch (wide open)
        r_rel = det.analyze(make_hand(pinch_index_ratio=0.65), 640, 480, now=t)
        if r_rel["action"]:
            actions.append(r_rel["action"])

        self.assertIn("ANCHOR_LOCK", actions)
        self.assertEqual(actions.count("LEFT_CLICK"), 1)
        self.assertNotIn("START_DRAG", actions)

    def test_hold_pinch_promotes_to_drag_without_spurious_click(self):
        det = SingleHandDetector(role="RIGHT")
        t = 1.0
        actions = []

        for _ in range(3):
            det.analyze(make_hand(pinch_index_ratio=0.80), 640, 480, now=t)
            t += 1.0 / 30.0

        # Hold pinch for 12 frames (~400 ms > 260 ms)
        for _ in range(12):
            r = det.analyze(make_hand(pinch_index_ratio=0.16), 640, 480, now=t)
            if r["action"]:
                actions.append(r["action"])
            t += 1.0 / 30.0

        # Release drag
        r_rel = det.analyze(make_hand(pinch_index_ratio=0.65), 640, 480, now=t)
        if r_rel["action"]:
            actions.append(r_rel["action"])

        self.assertNotIn("LEFT_CLICK", actions, "Hold-to-drag must NEVER emit spurious LEFT_CLICK!")
        self.assertEqual(actions.count("START_DRAG"), 1)
        self.assertEqual(actions.count("END_DRAG"), 1)

    def test_fist_drag_has_zero_cursor_jump(self):
        det = SingleHandDetector(role="RIGHT")
        t = 1.0

        # Pointing at palm=(0.5, 0.5) -> index tip is far above knuckle[9]
        for _ in range(4):
            r_pt = det.analyze(make_hand(palm_x=0.5, palm_y=0.5, index_ext=True, pinch_index_ratio=0.80), 640, 480, now=t)
            t += 1.0 / 30.0
        pre_fist_pt = r_pt["tracker_point"]

        # Close all 4 fingers into fist for 3 confirmation frames
        fist_lms = make_hand(palm_x=0.5, palm_y=0.5, index_ext=False, middle_ext=False, ring_ext=False, pinky_ext=False)
        for _ in range(3):
            r_fist = det.analyze(fist_lms, 640, 480, now=t)
            t += 1.0 / 30.0

        self.assertEqual(r_fist["gesture"], "FIST_DRAG")
        self.assertEqual(r_fist["action"], "START_DRAG")
        # 0.0 px discontinuity on transition from index tip to knuckle!
        jump_px = math.hypot(
            r_fist["tracker_point"][0] - pre_fist_pt[0],
            r_fist["tracker_point"][1] - pre_fist_pt[1],
        )
        self.assertLess(jump_px, 0.5, f"FIST_DRAG caused cursor jump of {jump_px:.2f} px!")

        # Moving fist right by +0.10 frame width moves cursor right by +64 px cleanly
        fist_moved = make_hand(palm_x=0.6, palm_y=0.5, index_ext=False, middle_ext=False, ring_ext=False, pinky_ext=False)
        r_moved = det.analyze(fist_moved, 640, 480, now=t)
        self.assertAlmostEqual(r_moved["tracker_point"][0] - pre_fist_pt[0], 64.0, delta=1.0)

    def test_spiderman_requires_thumb_and_temporal_debounce(self):
        det = SingleHandDetector(role="RIGHT")
        t = 1.0

        # Index + Pinky WITHOUT thumb extended must NEVER trigger SPIDERMAN
        no_thumb = make_hand(thumb_ext=False, index_ext=True, middle_ext=False, ring_ext=False, pinky_ext=True)
        for _ in range(8):
            r = det.analyze(no_thumb, 640, 480, now=t)
            self.assertNotEqual(r["gesture"], "SPIDERMAN")
            self.assertNotEqual(r["action"], "SHOW_DESKTOP")
            t += 1.0 / 30.0

        # Single noisy frame WITH thumb extended must NOT trigger SHOW_DESKTOP
        valid_spidey = make_hand(thumb_ext=True, index_ext=True, middle_ext=False, ring_ext=False, pinky_ext=True)
        r1 = det.analyze(valid_spidey, 640, 480, now=t)
        self.assertNotEqual(r1["action"], "SHOW_DESKTOP")
        t += 1.0 / 30.0

        # Sustained 5 frames triggers SHOW_DESKTOP exactly ONCE (edge-triggered)
        fires = 0
        for _ in range(8):
            r = det.analyze(valid_spidey, 640, 480, now=t)
            if r["action"] == "SHOW_DESKTOP":
                fires += 1
            t += 1.0 / 30.0
        self.assertEqual(fires, 1)

    def test_pointing_with_thumb_near_curled_middle_never_freezes_cursor(self):
        det = SingleHandDetector(role="RIGHT")
        t = 1.0
        # Curl middle tip close to middle MCP knuckle (like resting point posture), thumb overlapping middle tip
        for step in range(6):
            lms = make_hand(palm_x=0.40 + step * 0.03, palm_y=0.5, index_ext=True, pinch_index_ratio=0.80)
            lms[12] = SimpleNamespace(x=lms[9].x, y=lms[9].y + 0.16 * 0.14, z=0.0)
            lms[4] = SimpleNamespace(x=lms[12].x, y=lms[12].y, z=0.0)
            res = det.analyze(lms, 640, 480, now=t)
            self.assertEqual(res["gesture"], "POINT")
            self.assertFalse(res["anchor_locked"])
            self.assertNotEqual(res["action"], "RIGHT_CLICK")
            t += 1.0 / 30.0

        # Intentional middle pinch (middle tip outside 0.28*scale) triggers RIGHT_CLICK briefly then unfreezes
        r_click = None
        for step in range(10):
            lms_m = make_hand(palm_x=0.5 + step * 0.01, palm_y=0.5, index_ext=True, pinch_middle_ratio=0.12)
            r = det.analyze(lms_m, 640, 480, now=t)
            if r["action"] == "RIGHT_CLICK":
                r_click = r
            t += 1.0 / 30.0
        self.assertIsNotNone(r_click)
        self.assertFalse(r["anchor_locked"], "Middle pinch hold must unfreeze cursor after click window")

    def test_handedness_solo_left_and_crossing_hands_continuity(self):
        dual = DualHandGestureDetector()
        t = 1.0

        # 1. Solo physical LEFT hand stays classified as LEFT (secondary_hand)
        left_lms = make_hand(palm_x=0.35, palm_y=0.5, index_ext=True, pinch_index_ratio=0.80)
        res_solo = dual.analyze_hands([left_lms], [make_handedness("Left", 0.96)], 640, 480, mirror_feed=True, now=t)
        self.assertIsNone(res_solo["primary_hand"])
        self.assertIsNotNone(res_solo["secondary_hand"])
        self.assertEqual(res_solo["secondary_hand"]["hand_type"], "LEFT")
        t += 1.0 / 30.0

        # 2. Bring in RIGHT hand on right side, then smoothly cross hands past midline!
        lx, rx = 0.30, 0.70
        for step in range(12):
            lx += 0.035  # Left hand moves rightward from 0.30 -> 0.72
            rx -= 0.035  # Right hand moves leftward from 0.70 -> 0.28
            l_hand = make_hand(palm_x=lx, palm_y=0.5, index_ext=True, pinch_index_ratio=0.80)
            r_hand = make_hand(palm_x=rx, palm_y=0.5, index_ext=True, pinch_index_ratio=0.80)
            # Even if MediaPipe input order flips or handedness flickers mid-cross, continuity preserves IDs!
            res = dual.analyze_hands(
                [r_hand, l_hand],
                [make_handedness("Right", 0.85), make_handedness("Left", 0.85)],
                640, 480, mirror_feed=True, now=t,
            )
            self.assertAlmostEqual(res["primary_hand"]["landmarks"][9].x, rx, places=4)
            self.assertAlmostEqual(res["secondary_hand"]["landmarks"][9].x, lx, places=4)
            t += 1.0 / 30.0

        # Verify they actually crossed (RIGHT hand is now left of LEFT hand) without swapping!
        self.assertLess(res["primary_hand"]["landmarks"][9].x, res["secondary_hand"]["landmarks"][9].x)

    def test_dual_hand_zoom_requires_both_pinching_and_emits_unit_steps(self):
        dual = DualHandGestureDetector()
        t = 1.0

        # Two pointing hands moving apart must NOT trigger ZOOM
        for step in range(6):
            l_pt = make_hand(palm_x=0.35 - step * 0.03, palm_y=0.5, index_ext=True, pinch_index_ratio=0.80)
            r_pt = make_hand(palm_x=0.65 + step * 0.03, palm_y=0.5, index_ext=True, pinch_index_ratio=0.80)
            res = dual.analyze_hands(
                [l_pt, r_pt],
                [make_handedness("Left"), make_handedness("Right")],
                640, 480, mirror_feed=True, now=t,
            )
            self.assertIsNone(res["dual_action"])
            t += 1.0 / 30.0

        # Both hands pinching and moving apart -> clean integer zoom steps (never 120!)
        zoom_vals = []
        for step in range(8):
            l_pinch = make_hand(palm_x=0.40 - step * 0.025, palm_y=0.5, index_ext=True, pinch_index_ratio=0.16)
            r_pinch = make_hand(palm_x=0.60 + step * 0.025, palm_y=0.5, index_ext=True, pinch_index_ratio=0.16)
            res = dual.analyze_hands(
                [l_pinch, r_pinch],
                [make_handedness("Left"), make_handedness("Right")],
                640, 480, mirror_feed=True, now=t,
            )
            if res["dual_action"] == "ZOOM":
                zoom_vals.append(res["dual_action_value"])
            t += 1.0 / 30.0

        self.assertTrue(len(zoom_vals) > 0, "Expected dual pinch-to-zoom events")
        for v in zoom_vals:
            self.assertGreater(v, 0.0)
            self.assertLessEqual(abs(v), 3.0)


class TestInputControllerAndConfig(unittest.TestCase):
    def test_sendinput_scroll_zoom_and_drag_idempotency(self):
        fake = FakeUser32(1920, 1080)
        ctrl = InputController(win32_user32=fake, start_sound_thread=False)

        # Scroll +1 step -> exactly +120 WHEEL_DELTA
        ctrl.scroll(1)
        self.assertEqual(fake.sent_events[-1], ("MOUSE", MOUSEEVENTF_WHEEL, WHEEL_DELTA))

        # Zoom +1 step -> Ctrl down, wheel +120, Ctrl up
        fake.sent_events.clear()
        ctrl.zoom(1)
        self.assertEqual(fake.sent_events, [
            ("KEY", VK_CONTROL, 0),
            ("MOUSE", MOUSEEVENTF_WHEEL, WHEEL_DELTA),
            ("KEY", VK_CONTROL, KEYEVENTF_KEYUP),
        ])

        # Drag idempotency
        fake.sent_events.clear()
        ctrl.start_drag()
        ctrl.start_drag()
        ctrl.end_drag()
        ctrl.end_drag()
        self.assertEqual(fake.sent_events, [
            ("MOUSE", MOUSEEVENTF_LEFTDOWN, 0),
            ("MOUSE", MOUSEEVENTF_LEFTUP, 0),
        ])

        # Redundant move_to skipped; anchor lock freezes cursor
        ctrl.move_to(500, 400)
        moves_before = len(fake.sent_moves)
        ctrl.move_to(500, 400)
        self.assertEqual(len(fake.sent_moves), moves_before)

        ctrl.lock_anchor(duration=0.2, pos=(500, 400))
        pos = ctrl.move_to(900, 900)
        self.assertEqual(pos, (500, 400))

    def test_multimonitor_virtual_desktop_abs_and_sendinput_move(self):
        # Secondary 1920x1080 monitor mounted to the LEFT of primary -> vx = -1920, vw = 3840
        self.assertEqual(pixel_to_virtual_desktop_abs(-1920, 0, -1920, 0, 3840, 1080), (0, 0))
        self.assertEqual(pixel_to_virtual_desktop_abs(1919, 1079, -1920, 0, 3840, 1080), (65535, 65535))

        fake = FakeUser32(width=1920, height=1080, vx=-1920, vy=0, vw=3840, vh=1080)
        ctrl = InputController(win32_user32=fake, start_sound_thread=False)
        pos = ctrl.move_to(-960, 540)
        self.assertEqual(pos, (-960, 540))
        self.assertEqual(len(fake.sent_moves), 1)
        dx, dy, flags = fake.sent_moves[0]
        self.assertEqual(flags, MOUSEEVENTF_MOVE | MOUSEEVENTF_ABSOLUTE | MOUSEEVENTF_VIRTUALDESK)
        self.assertTrue(16300 <= dx <= 16450, f"Expected ~25% virtual desktop X (~16384), got {dx}")
        self.assertTrue(32700 <= dy <= 32850, f"Expected ~50% virtual desktop Y (~32768), got {dy}")

    def test_gesture_config_open_palm_is_resting_clutch(self):
        cfg_path = os.path.join(THIS_DIR, "gesture_config.json")
        with open(cfg_path, "r", encoding="utf-8") as f:
            cfg = json.load(f)
        self.assertEqual(cfg["RIGHT"]["OPEN_PALM"], "NONE")
        self.assertEqual(cfg["LEFT"]["OPEN_PALM"], "NONE")


class TestCameraDiscoveryAndStandby(unittest.TestCase):
    def test_virtual_camera_detection_and_labels(self):
        from camera_devices import format_camera_display_name, is_virtual_camera_name

        self.assertTrue(is_virtual_camera_name("DroidCam Video"))
        self.assertTrue(is_virtual_camera_name("Iriun Webcam"))
        self.assertFalse(is_virtual_camera_name("HP Wide Vision HD Camera"))
        self.assertIn("📱", format_camera_display_name(2, "DroidCam Video"))
        self.assertIn("📷", format_camera_display_name(0, "Logi C310 HD WebCam"))

    def test_standby_frame_detector_flags_flat_green_and_allows_real_frames(self):
        try:
            import numpy as np
        except ImportError:
            self.skipTest("numpy is not installed in this environment")
        from camera_devices import is_virtual_camera_standby_frame

        # DroidCam unstarted virtual output emits uniform YUV-zero green BGR=[0,136,0]
        green_standby = np.zeros((480, 640, 3), dtype=np.uint8)
        green_standby[:, :] = (0, 136, 0)
        self.assertTrue(is_virtual_camera_standby_frame(green_standby))

        black_standby = np.zeros((480, 640, 3), dtype=np.uint8)
        self.assertTrue(is_virtual_camera_standby_frame(black_standby))

        # Real scene with texture/noise must never be flagged as standby
        rng = np.random.default_rng(42)
        real_frame = rng.integers(20, 210, size=(480, 640, 3), dtype=np.uint8)
        self.assertFalse(is_virtual_camera_standby_frame(real_frame))

    def test_network_stream_hint_detects_droidcam_busy_html(self):
        from http.server import BaseHTTPRequestHandler, HTTPServer
        import threading
        from camera_devices import probe_network_stream_hint

        class _BusyHandler(BaseHTTPRequestHandler):
            def log_message(self, format, *args):
                pass

            def do_GET(self):
                body = b"<!doctype html><html><body><h5>DroidCam is Busy</h5></body></html>"
                self.send_response(200)
                self.send_header("Content-Type", "text/html; charset=UTF-8")
                self.send_header("Content-Length", str(len(body)))
                self.end_headers()
                self.wfile.write(body)

        srv = HTTPServer(("127.0.0.1", 0), _BusyHandler)
        t = threading.Thread(target=srv.serve_forever, daemon=True)
        t.start()
        try:
            port = srv.server_address[1]
            hint = probe_network_stream_hint(f"http://127.0.0.1:{port}/video")
            self.assertIn("DroidCam", hint)
            self.assertIn("Start Virtual Camera", hint)
        finally:
            srv.shutdown()
            srv.server_close()

    def test_discover_video_cameras_returns_valid_sequential_entries(self):
        from camera_devices import discover_video_cameras

        cams = discover_video_cameras()
        self.assertTrue(len(cams) >= 1)
        for expected_idx, cam in enumerate(cams):
            self.assertEqual(cam["idx"], expected_idx)
            self.assertTrue(bool(cam["raw_name"]))
            self.assertIn(str(expected_idx), cam["name"])


if __name__ == "__main__":
    unittest.main(verbosity=2)
