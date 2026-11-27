"""
SSJ HoloMotion - Pure Native Windows In-Air Desktop Gesture Controller.
Standalone native OpenCV + MediaPipe (RunningMode.VIDEO) + 120 Hz Win32 cursor engine.
Matches server_app.py's upgraded precision pipeline:
- MediaPipe RunningMode.VIDEO with monotonic timestamps & MJPG low-latency capture
- Dual-hand handedness + spatial track continuity (fixes legacy detector.analyze crash)
- Normalized isotropic 1€ filter + VelocityCurve + 2D Kalman predictor
- Dedicated 120 Hz cursor interpolation thread with 140 ms dropped-frame holdover
- Pre-pinch anchor lock, clean click-vs-drag separation, zero-jump FIST_DRAG, Ctrl+Wheel zoom
"""

import os
os.environ.setdefault("OPENCV_VIDEOIO_MSMF_ENABLE_HW_TRANSFORMS", "0")
import sys
import threading
import time
import cv2

import mediapipe as mp
from mediapipe.tasks import python
from mediapipe.tasks.python import vision

# Local imports
from filter import CursorPipeline
from input_controller import InputController, ensure_desktop_attached
from gesture_detector import HandGestureDetector
from hud_renderer import ModernHUDRenderer
from gesture_config import gesture_config


def get_windows_camera_names():
    names = {}
    try:
        import winreg
        base = r'SYSTEM\CurrentControlSet\Control\DeviceClasses\{65e8773d-8f56-11d0-a3b9-00a0c9223196}'
        k = winreg.OpenKey(winreg.HKEY_LOCAL_MACHINE, base)
        cams = []
        for i in range(winreg.QueryInfoKey(k)[0]):
            sub = winreg.EnumKey(k, i)
            if 'mi_00' in sub.lower() or ('#' in sub and 'mi_' not in sub.lower()):
                sub_k = winreg.OpenKey(k, sub)
                try:
                    dp = winreg.OpenKey(sub_k, r'#GLOBAL\Device Parameters')
                    name, _ = winreg.QueryValueEx(dp, 'FriendlyName')
                    if name and name not in cams:
                        cams.append(name)
                except Exception:
                    pass
        for i, n in enumerate(cams):
            names[i] = n
    except Exception:
        pass
    if not names:
        names = {0: "HP Wide Vision HD Camera", 1: "Logi C310 HD WebCam"}
    return names


class AirCommanderApp:
    CURSOR_TICK_HZ = 120.0
    MAX_INFER_WIDTH = 640
    HAND_HOLDOVER_S = 0.14

    def __init__(self, camera_idx=0, model_path=None):
        self.camera_idx = camera_idx
        self.camera_names = get_windows_camera_names()

        if model_path is None:
            base_dir = os.path.dirname(os.path.abspath(__file__))
            model_path = os.path.join(base_dir, "models", "hand_landmarker.task")
        self.model_path = model_path

        # Subsystems
        self.input_ctrl = InputController()
        self.detector = HandGestureDetector()
        self.hud = ModernHUDRenderer()

        self.screen_w, self.screen_h = self.input_ctrl.get_screen_size()
        self.cursor_pipeline = CursorPipeline(
            min_cutoff=1.4,
            beta=18.0,
            d_cutoff=1.5,
            deadzone=0.0009,
            max_lead_s=0.018,
            holdover_s=self.HAND_HOLDOVER_S,
            aspect_ratio=float(self.screen_w) / max(1.0, float(self.screen_h)),
        )

        # Control States
        self.is_running = True
        self.is_paused = False
        self.mirror_feed = True
        self.sensitivity = 1.15
        self.margin_x = 0.14
        self.margin_y = 0.16
        self.drag_owner_hand = None

        # High-Hz Cursor Thread State
        self.cursor_lock = threading.Lock()
        self.cursor_active = False
        self.cursor_last_vision_time = 0.0
        self.cursor_pos = (self.screen_w // 2, self.screen_h // 2)

        # Telemetry & Error Logging
        self.fps = 30.0
        self.inference_ms = 0.0
        self.prev_frame_time = time.perf_counter()
        self.last_timestamp_ms = 0
        self.status_notification = ""
        self.status_notify_until = 0.0
        self._error_log_times = {}

        # Initialize MediaPipe HandLandmarker in RunningMode.VIDEO with GPU->CPU auto-fallback
        print(f"[AirCommander] Initializing MediaPipe VIDEO mode with model: {self.model_path}...")
        self.active_delegate = "CPU"
        self.landmarker = None
        delegate_pref = os.environ.get("HOLOMOTION_DELEGATE", "auto").strip().lower()
        delegate_enum = getattr(python.BaseOptions, "Delegate", None)
        if delegate_pref in ("auto", "gpu") and delegate_enum is not None and hasattr(delegate_enum, "GPU"):
            try:
                gpu_opts = vision.HandLandmarkerOptions(
                    base_options=python.BaseOptions(
                        model_asset_path=self.model_path,
                        delegate=delegate_enum.GPU,
                    ),
                    running_mode=vision.RunningMode.VIDEO,
                    num_hands=2,
                    min_hand_detection_confidence=0.45,
                    min_hand_presence_confidence=0.45,
                    min_tracking_confidence=0.45,
                )
                self.landmarker = vision.HandLandmarker.create_from_options(gpu_opts)
                self.active_delegate = "GPU"
                print("[AirCommander] MediaPipe HandLandmarker initialized with GPU delegate.")
            except Exception:
                self.landmarker = None

        if self.landmarker is None:
            base_options = python.BaseOptions(model_asset_path=self.model_path)
            options = vision.HandLandmarkerOptions(
                base_options=base_options,
                running_mode=vision.RunningMode.VIDEO,
                num_hands=2,
                min_hand_detection_confidence=0.45,
                min_hand_presence_confidence=0.45,
                min_tracking_confidence=0.45,
            )
            self.landmarker = vision.HandLandmarker.create_from_options(options)

        # Initialize Camera
        self.cap = None
        self._init_camera(self.camera_idx)

        # Dedicated 120 Hz cursor interpolation thread
        self.cursor_thread = threading.Thread(target=self._cursor_engine_loop, name="AirCommanderCursor120Hz", daemon=True)
        self.cursor_thread.start()

    def _log_error(self, stage, exc, min_interval=2.0):
        now = time.perf_counter()
        if now - self._error_log_times.get(stage, 0.0) >= min_interval:
            self._error_log_times[stage] = now
            print(f"[AirCommander][ERROR][{stage}] {type(exc).__name__}: {exc}", file=sys.stderr, flush=True)

    def _init_camera(self, idx):
        if self.cap is not None:
            try:
                self.cap.release()
            except Exception as exc:
                self._log_error("camera_release", exc)
            self.cap = None

        cam_name = self.camera_names.get(idx, f"Camera {idx}")
        print(f"[AirCommander] Opening {cam_name} (index {idx})...")

        # Try MSMF first (HW_TRANSFORMS=0 set at module level): read a frame BEFORE
        # any cap.set() to avoid ReadSample() error -1072875772 on Windows.
        # Fall back to DSHOW with MJPG/1280x720 if MSMF fails.
        for backend, use_msmf in (
            (cv2.CAP_MSMF, True),
            (cv2.CAP_DSHOW, False),
            (None, False),
        ):
            cap = cv2.VideoCapture(idx) if backend is None else cv2.VideoCapture(idx, backend)
            if cap is None or not cap.isOpened():
                continue
            ret, _ = cap.read()
            if not ret:
                cap.release()
                continue
            if not use_msmf:
                # DSHOW: set MJPG + resolution + FPS after first successful read
                try:
                    cap.set(cv2.CAP_PROP_FOURCC, cv2.VideoWriter_fourcc(*'MJPG'))
                except Exception:
                    pass
                cap.set(cv2.CAP_PROP_FRAME_WIDTH, 1280)
                cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 720)
                cap.set(cv2.CAP_PROP_FPS, 60)
                try:
                    cap.set(cv2.CAP_PROP_BUFFERSIZE, 1)
                except Exception:
                    pass
            # MSMF: leave defaults intact — already delivers 640x480@30fps cleanly
            self.cap = cap
            break

        if self.cap is not None and self.cap.isOpened():
            aw = int(self.cap.get(cv2.CAP_PROP_FRAME_WIDTH) or 0)
            ah = int(self.cap.get(cv2.CAP_PROP_FRAME_HEIGHT) or 0)
            afps = float(self.cap.get(cv2.CAP_PROP_FPS) or 0)
            print(f"[AirCommander] Connected {cam_name}: {aw}x{ah}@{afps:.0f}fps")
            self.notify(f"Connected: {cam_name}")
        else:
            self.notify(f"{cam_name} Failed to Open")

    def notify(self, text, duration=2.5):
        self.status_notification = text
        self.status_notify_until = time.perf_counter() + duration

    def switch_camera(self):
        new_idx = 1 if self.camera_idx == 0 else 0
        self.camera_idx = new_idx
        self._init_camera(self.camera_idx)

    def _cursor_engine_loop(self):
        """Dedicated 120 Hz Kalman-interpolated Win32 cursor mover."""
        try:
            ensure_desktop_attached()
        except Exception as exc:
            self._log_error("cursor_desktop_attach", exc)

        tick_period = 1.0 / self.CURSOR_TICK_HZ
        next_tick = time.perf_counter()

        while self.is_running:
            try:
                now = time.perf_counter()
                with self.cursor_lock:
                    can_move = self.cursor_active and (not self.is_paused)
                    if can_move:
                        sx, sy, is_valid, _ = self.cursor_pipeline.sample_cursor(
                            self.screen_w, self.screen_h, timestamp=now
                        )
                    else:
                        sx, sy, is_valid = None, None, False

                if can_move and is_valid and sx is not None and sy is not None:
                    self.cursor_pos = self.input_ctrl.move_to(sx, sy)
                else:
                    self.cursor_pos = self.input_ctrl.get_cursor_pos()

                next_tick += tick_period
                sleep_for = next_tick - time.perf_counter()
                if sleep_for > 0.0:
                    time.sleep(sleep_for)
                else:
                    next_tick = time.perf_counter()
            except Exception as exc:
                self._log_error("cursor_engine", exc)
                time.sleep(0.008)

    def _can_hand_steer(self, hand_info, role):
        if hand_info is None:
            return False
        g = hand_info.get("gesture", "IDLE")
        mapped = gesture_config.get_action(role, g)
        if g == "OPEN_PALM":
            return mapped == "MOVE_CURSOR"
        if mapped in ("SCROLL", "VOLUME"):
            return False
        return (g in ("POINT", "DRAG", "FIST_DRAG", "PINCH_INDEX", "PINCH_MIDDLE")) or (mapped == "MOVE_CURSOR")

    def _dispatch_hand_action(self, role, hand_info):
        gesture = hand_info["gesture"]
        action = hand_info["action"]
        val = hand_info["action_value"]

        if action == "ANCHOR_LOCK":
            self.input_ctrl.lock_anchor(0.08)
            return f"{role}: ANCHOR LOCK"
        elif action == "LEFT_CLICK":
            self.input_ctrl.left_click()
            return f"{role}: LEFT CLICK"
        elif action == "RIGHT_CLICK":
            self.input_ctrl.right_click()
            return f"{role}: RIGHT CLICK"
        elif action == "START_DRAG":
            self.input_ctrl.start_drag()
            self.drag_owner_hand = role
            return f"{role}: DRAGGING"
        elif action == "END_DRAG" and self.drag_owner_hand in (None, role):
            self.input_ctrl.end_drag()
            self.drag_owner_hand = None
            return f"{role}: RELEASED"
        elif action == "SCROLL" and val != 0.0:
            self.input_ctrl.scroll(val)
            return f"{role}: SCROLL {'UP' if val > 0 else 'DOWN'}"
        elif action == "VOLUME" and val != 0.0:
            for _ in range(max(1, min(3, int(abs(val))))):
                if val > 0:
                    self.input_ctrl.volume_up()
                else:
                    self.input_ctrl.volume_down()
            return f"{role}: VOLUME {'+' if val > 0 else '-'}"
        elif action == "SHOW_DESKTOP":
            self.input_ctrl.show_desktop()
            return f"{role}: SHOW DESKTOP"
        elif action == "ALT_TAB":
            self.input_ctrl.alt_tab()
            return f"{role}: SWITCH APPS (ALT+TAB)"
        elif action == "PLAY_PAUSE":
            self.input_ctrl.media_play_pause()
            return f"{role}: PLAY/PAUSE"

        if (
            self.input_ctrl.is_dragging
            and self.drag_owner_hand == role
            and gesture in ("POINT", "OPEN_PALM", "IDLE")
        ):
            self.input_ctrl.end_drag()
            self.drag_owner_hand = None
        return ""

    def run(self):
        window_name = "SSJ HoloMotion - Native Windows Air Gesture Controller"
        cv2.namedWindow(window_name, cv2.WINDOW_NORMAL)
        cv2.resizeWindow(window_name, 1024, 576)

        print("\n" + "=" * 65)
        print("  SSJ HOLOMOTION PRO - Native Windows Air Gesture Software")
        print("=" * 65)
        print(" Controls:")
        print("  [SPACE]      : Air Clutch (Pause / Resume Tracking)")
        print("  [C]          : Switch Camera")
        print("  [V]          : Toggle Visual Theme (Doctor Strange / Cyberpunk)")
        print("  [F] / [M]    : Toggle Horizontal Mirror Feed")
        print("  [+] / [-]    : Adjust Cursor Sensitivity")
        print("  [S]          : Toggle Audio Beeps on/off")
        print("  [H]          : Toggle On-Screen Cheat Sheet")
        print("  [Q] / [ESC]  : Exit cleanly")
        print("=" * 65 + "\n")

        self.notify("SSJ HoloMotion Active [Press H for Help]", 3.0)

        while self.is_running:
            if cv2.getWindowProperty(window_name, cv2.WND_PROP_VISIBLE) < 1:
                break

            now = time.perf_counter()
            dt = now - self.prev_frame_time
            self.prev_frame_time = now
            if dt > 1e-4:
                self.fps = 0.9 * self.fps + 0.1 * (1.0 / dt)

            if self.cap is None or not self.cap.isOpened():
                time.sleep(0.02)
                continue

            ret, frame = self.cap.read()
            if not ret or frame is None:
                time.sleep(0.01)
                continue

            if self.mirror_feed:
                frame = cv2.flip(frame, 1)

            h, w, _ = frame.shape
            zone_box = CursorPipeline.compute_zone_box(
                w, h, self.margin_x, self.margin_y, self.sensitivity
            )

            # Cap MediaPipe input at 640px wide (aspect-preserving: 640x360 on 720p)
            if w > self.MAX_INFER_WIDTH:
                scale = self.MAX_INFER_WIDTH / float(w)
                infer_frame = cv2.resize(frame, (self.MAX_INFER_WIDTH, max(1, int(round(h * scale)))), interpolation=cv2.INTER_AREA)
            else:
                infer_frame = frame

            rgb_frame = cv2.cvtColor(infer_frame, cv2.COLOR_BGR2RGB)
            mp_image = mp.Image(image_format=mp.ImageFormat.SRGB, data=rgb_frame)

            ts_ms = int(now * 1000.0)
            if ts_ms <= self.last_timestamp_ms:
                ts_ms = self.last_timestamp_ms + 1
            self.last_timestamp_ms = ts_ms

            active_gesture = "IDLE"
            action_desc = ""

            try:
                t_inf0 = time.perf_counter()
                detection_result = self.landmarker.detect_for_video(mp_image, ts_ms)
                t_inf1 = time.perf_counter()
                self.inference_ms = 0.85 * self.inference_ms + 0.15 * ((t_inf1 - t_inf0) * 1000.0)

                landmarks_list = detection_result.hand_landmarks if detection_result and detection_result.hand_landmarks else []
                handedness_list = detection_result.handedness if detection_result and detection_result.handedness else []

                dual = self.detector.analyze_hands(
                    landmarks_list,
                    handedness_list,
                    w,
                    h,
                    mirror_feed=self.mirror_feed,
                    now=t_inf1,
                )
                primary = dual["primary_hand"]
                secondary = dual["secondary_hand"]

                for expired_role in dual.get("force_end_drag_roles", []):
                    if self.input_ctrl.is_dragging and self.drag_owner_hand in (None, expired_role):
                        self.input_ctrl.end_drag()
                        self.drag_owner_hand = None

                # Render glowing skeletons for both hands
                if secondary is not None:
                    self.hud.draw_skeleton(frame, secondary["landmarks"], secondary["gesture"], hand_type="LEFT")
                if primary is not None:
                    self.hud.draw_skeleton(frame, primary["landmarks"], primary["gesture"], hand_type="RIGHT")

                if primary is not None and primary["gesture"] != "IDLE":
                    active_gesture = primary["gesture"]
                elif secondary is not None and secondary["gesture"] != "IDLE":
                    active_gesture = secondary["gesture"]

                dual_zoom = (dual.get("dual_action") == "ZOOM") and (not self.is_paused)

                if not self.is_paused:
                    if dual_zoom:
                        z_steps = dual.get("dual_action_value", 0.0)
                        if z_steps != 0.0:
                            self.input_ctrl.zoom(z_steps)
                            action_desc = f"DUAL PINCH: ZOOM {'IN' if z_steps > 0 else 'OUT'}"
                    else:
                        if secondary is not None:
                            d = self._dispatch_hand_action("LEFT", secondary)
                            if d:
                                action_desc = d
                        if primary is not None:
                            d = self._dispatch_hand_action("RIGHT", primary)
                            if d:
                                action_desc = d

                    # Select steering hand and feed normalized CursorPipeline
                    cursor_hand = None
                    if not dual_zoom:
                        if self.drag_owner_hand == "LEFT" and self._can_hand_steer(secondary, "LEFT"):
                            cursor_hand = secondary
                        elif self._can_hand_steer(primary, "RIGHT"):
                            cursor_hand = primary
                        elif self._can_hand_steer(secondary, "LEFT"):
                            cursor_hand = secondary

                    if cursor_hand is not None:
                        raw_tx, raw_ty = cursor_hand["tracker_point"]
                        with self.cursor_lock:
                            self.cursor_pipeline.ingest_vision_sample(
                                raw_tx,
                                raw_ty,
                                zone_box,
                                timestamp=t_inf1,
                                freeze_anchor=bool(cursor_hand.get("anchor_locked", False)),
                                damping_factor=float(cursor_hand.get("approach_damping", 0.0)),
                            )
                            self.cursor_active = True
                            self.cursor_last_vision_time = t_inf1
                        # Release anchor lock immediately when freeze_anchor clears (aborted pinch)
                        if not cursor_hand.get("anchor_locked", False):
                            self.input_ctrl.unlock_anchor()
                    else:
                        explicit_clutch = (
                            (primary is not None and primary.get("gesture") == "OPEN_PALM")
                            or (secondary is not None and secondary.get("gesture") == "OPEN_PALM")
                        )
                        with self.cursor_lock:
                            if explicit_clutch or (t_inf1 - self.cursor_last_vision_time) > self.HAND_HOLDOVER_S:
                                self.cursor_active = False
                                self.cursor_pipeline.reset()
                else:
                    with self.cursor_lock:
                        self.cursor_active = False
                        self.cursor_pipeline.reset()
            except Exception as exc:
                self._log_error("vision_loop", exc)

            # Render HUD
            self.hud.draw_zone(frame, zone_box)
            self.hud.draw_top_hud(frame, self.fps, self.is_paused, self.sensitivity, active_gesture, self.cursor_pos)

            display_note = action_desc
            if time.perf_counter() < self.status_notify_until:
                display_note = self.status_notification
            self.hud.draw_bottom_pill(frame, active_gesture, display_note)

            self.hud.update_and_draw_sparks(frame, dt=max(0.01, min(dt, 0.05)))
            if self.hud.show_help and hasattr(self.hud, "draw_help_overlay"):
                self.hud.draw_help_overlay(frame)

            cv2.imshow(window_name, frame)

            key = cv2.waitKey(1) & 0xFF
            if key in (27, ord('q'), ord('Q')):
                break
            elif key == ord(' '):
                self.is_paused = not self.is_paused
                self.notify("TRACKING RESUMED" if not self.is_paused else "AIR CLUTCH: PAUSED")
            elif key in (ord('c'), ord('C')):
                self.switch_camera()
            elif key in (ord('v'), ord('V')):
                theme = "CYBERPUNK" if self.hud.visual_theme == "DOCTOR_STRANGE" else "DOCTOR_STRANGE"
                self.hud.visual_theme = theme
                self.notify(f"VFX Theme: {theme}")
            elif key in (ord('h'), ord('H')):
                self.hud.show_help = not self.hud.show_help
            elif key in (ord('s'), ord('S')):
                is_on = self.input_ctrl.toggle_sound()
                self.notify(f"Audio Feedback: {'ON' if is_on else 'MUTED'}")
            elif key in (ord('+'), ord('=')):
                self.sensitivity = min(3.0, round(self.sensitivity + 0.1, 2))
                self.notify(f"Sensitivity: {self.sensitivity:.1f}x")
            elif key in (ord('-'), ord('_')):
                self.sensitivity = max(0.5, round(self.sensitivity - 0.1, 2))
                self.notify(f"Sensitivity: {self.sensitivity:.1f}x")
            elif key in (ord('f'), ord('F'), ord('m'), ord('M')):
                self.mirror_feed = not self.mirror_feed
                self.notify(f"Mirror Feed: {'ON' if self.mirror_feed else 'OFF'}")

        # Clean shutdown
        self.is_running = False
        if self.input_ctrl.is_dragging:
            self.input_ctrl.end_drag()
        if self.cap is not None:
            self.cap.release()
        cv2.destroyAllWindows()
        print("[AirCommander] Application exited cleanly.")
        os._exit(0)


if __name__ == "__main__":
    app = AirCommanderApp(camera_idx=0)
    app.run()
