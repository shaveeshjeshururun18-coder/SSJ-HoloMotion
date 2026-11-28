"""
AirCommander Studio - Python Backend Server & OS Controller.
Serves the modern UI, streams live MJPEG video with skeleton overlay,
handles on-the-fly camera switching, and injects native Win32 mouse/keyboard events.
Decoupled camera capture and vision inference architecture for true zero-lag 30+ FPS.
"""

import ctypes
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
import json
import math
import os
import socket
import sys

if hasattr(sys.stdout, 'reconfigure'):
    try:
        sys.stdout.reconfigure(encoding='utf-8')
        sys.stderr.reconfigure(encoding='utf-8')
    except Exception:
        pass

import os
os.environ.setdefault("OPENCV_VIDEOIO_MSMF_ENABLE_HW_TRANSFORMS", "0")

import threading
import time
import urllib.parse
import cv2
import numpy as np

import mediapipe as mp
from mediapipe.tasks import python
from mediapipe.tasks.python import vision

# Local imports
from filter import CursorPipeline, PointFilter2D, VelocityCurve
from input_controller import InputController, ensure_desktop_attached
from gesture_detector import HandGestureDetector
from hud_renderer import ModernHUDRenderer
from gesture_config import gesture_config, AVAILABLE_ACTIONS, AVAILABLE_GESTURES

PORT = 8766

if getattr(sys, 'frozen', False):
    BASE_DIR = getattr(sys, '_MEIPASS', os.path.dirname(sys.executable))
else:
    BASE_DIR = os.path.dirname(os.path.abspath(__file__))

candidate_html_paths = [
    os.path.join(BASE_DIR, "SSJ_HoloMotion_Studio.html"),
    os.path.join(os.path.dirname(BASE_DIR), "SSJ_HoloMotion_Studio.html"),
    os.path.join(BASE_DIR, "AirCommander_Studio.html"),
    os.path.join(os.path.dirname(BASE_DIR), "AirCommander_Studio.html"),
    os.path.join(BASE_DIR, "web_studio", "index.html"),
]
STUDIO_HTML_PATH = next((p for p in candidate_html_paths if os.path.exists(p)), candidate_html_paths[0])

candidate_model_paths = [
    os.path.join(BASE_DIR, "models", "hand_landmarker.task"),
    os.path.join(BASE_DIR, "hand_landmarker.task"),
    os.path.join(os.path.dirname(BASE_DIR), "AirCommander", "models", "hand_landmarker.task")
]
MODEL_PATH = next((p for p in candidate_model_paths if os.path.exists(p)), candidate_model_paths[0])

CAMERA_CONFIG_PATH = os.path.join(BASE_DIR, "camera_config.json")


def load_camera_config():
    if os.path.exists(CAMERA_CONFIG_PATH):
        try:
            with open(CAMERA_CONFIG_PATH, "rb") as f:
                raw = f.read().replace(b"\x00", b"").decode("utf-8", errors="ignore").strip()
            if raw:
                data = json.loads(raw)
                if isinstance(data, dict):
                    if "camera_idx" in data or "camera_url" in data:
                        return data
        except Exception:
            pass
    return {"camera_idx": 0, "camera_url": "", "source_type": "webcam", "auto_detect": True}


def save_camera_config(target):
    try:
        cfg = load_camera_config()
        if isinstance(target, str) and (target.startswith("http://") or target.startswith("https://") or target.startswith("rtsp://")):
            cfg["camera_url"] = target
            cfg["source_type"] = "mobile"
            cfg["camera_idx"] = target
        else:
            try:
                idx_int = int(target)
                cfg["camera_idx"] = idx_int
                cfg["source_type"] = "webcam"
            except (ValueError, TypeError):
                cfg["camera_idx"] = str(target)
        with open(CAMERA_CONFIG_PATH, "w", encoding="utf-8") as f:
            json.dump(cfg, f, indent=2)
    except Exception:
        pass


def probe_best_camera():
    """Returns the configured active camera source (webcam index or mobile IP stream)."""
    cfg = load_camera_config()
    if cfg.get("source_type") == "mobile" and cfg.get("camera_url"):
        pref = cfg["camera_url"]
    else:
        pref = cfg.get("camera_idx", 0)
    print(f"[ServerApp] Using active Camera Source: {pref}")
    return pref


_placeholder_cache = {}


def get_placeholder_jpeg(title="SSJ HOLOMOTION", subtitle="CONNECTING CAMERA..."):
    key = f"{title}_{subtitle}"
    if key in _placeholder_cache:
        return _placeholder_cache[key]
    img = np.zeros((480, 640, 3), dtype=np.uint8)
    img[:] = (20, 12, 36)
    cv2.putText(img, title, (170, 220), cv2.FONT_HERSHEY_DUPLEX, 0.9, (0, 255, 200), 2, cv2.LINE_AA)
    cv2.putText(img, subtitle, (190, 260), cv2.FONT_HERSHEY_SIMPLEX, 0.55, (255, 255, 255), 1, cv2.LINE_AA)
    _, buf = cv2.imencode('.jpg', img, [cv2.IMWRITE_JPEG_QUALITY, 60])
    _placeholder_cache[key] = buf.tobytes()
    return _placeholder_cache[key]


_cached_cameras = []
_last_camera_scan = 0.0


def get_available_cameras(force_refresh=False):
    global _cached_cameras, _last_camera_scan
    now = time.perf_counter()
    if not force_refresh and (now - _last_camera_scan < 5.0) and _cached_cameras:
        return _cached_cameras

    found = []
    names = []

    # 1. Ultra-fast Windows Registry DeviceClass probe (< 2ms)
    try:
        import winreg
        base = r'SYSTEM\CurrentControlSet\Control\DeviceClasses\{65e8773d-8f56-11d0-a3b9-00a0c9223196}'
        k = winreg.OpenKey(winreg.HKEY_LOCAL_MACHINE, base)
        for i in range(winreg.QueryInfoKey(k)[0]):
            sub = winreg.EnumKey(k, i)
            if 'mi_00' in sub.lower() or ('#' in sub and 'mi_' not in sub.lower()):
                sub_k = winreg.OpenKey(k, sub)
                try:
                    dp = winreg.OpenKey(sub_k, r'#GLOBAL\Device Parameters')
                    name, _ = winreg.QueryValueEx(dp, 'FriendlyName')
                    if name and name not in names:
                        names.append(name)
                except Exception:
                    pass
    except Exception:
        pass

    # 2. Fast Fallback to PowerShell PnP if registry query returned nothing
    if not names:
        try:
            import subprocess
            cmd = ['powershell', '-NoProfile', '-Command', 'Get-PnpDevice -Class Camera -Status OK | Select-Object -ExpandProperty FriendlyName | ConvertTo-Json']
            res = subprocess.run(cmd, capture_output=True, text=True, timeout=2.0)
            if res.returncode == 0 and res.stdout.strip():
                data = json.loads(res.stdout.strip())
                if isinstance(data, list):
                    names = [str(x) for x in data if x]
                elif isinstance(data, str):
                    names = [data]
        except Exception:
            pass

    # 3. Build camera list based on verified Windows devices
    if names:
        for idx, raw_name in enumerate(names):
            found.append({
                'idx': idx,
                'name': f'📷 Camera {idx} ({raw_name})',
                'raw_name': raw_name
            })
    else:
        for idx in range(2):
            cap = cv2.VideoCapture(idx, cv2.CAP_DSHOW)
            if not cap.isOpened():
                cap = cv2.VideoCapture(idx, cv2.CAP_MSMF)
            if cap.isOpened():
                found.append({
                    'idx': idx,
                    'name': f'📷 Camera {idx} (Webcam {idx})',
                    'raw_name': f'Webcam {idx}'
                })
                cap.release()

    if not found:
        found.append({'idx': 0, 'name': '📷 Camera 0 (Default Webcam)', 'raw_name': 'Default Webcam'})

    _cached_cameras = found
    _last_camera_scan = now
    return _cached_cameras


class VideoCameraEngine:
    """
    Low-Latency Decoupled Camera, MediaPipe VIDEO-Mode Inference, and 120 Hz Cursor Engine.

    Pipeline:
    1. _camera_grabber_loop: MJPG 640x480 @ 30-60 FPS, BUFFERSIZE=1, monotonic timestamps.
    2. _vision_inference_loop: Full-resolution (up to 640px wide) MediaPipe RunningMode.VIDEO
       with strictly monotonic timestamp_ms -> handedness + temporal gesture state machine ->
       normalized CursorPipeline (isotropic 1€ + VelocityCurve + 2D Kalman).
    3. _cursor_engine_loop: Dedicated 120 Hz Win32 cursor injector bridging 30 FPS vision
       to silky 60-144 Hz motion with bounded lead prediction and 140 ms dropped-frame holdover.
    4. _render_loop: Independent MJPEG HUD preview thread (zero impact on cursor latency).
    """

    CURSOR_TICK_HZ = 120.0
    MAX_INFER_WIDTH = 640
    HAND_HOLDOVER_S = 0.14

    def __init__(self, camera_idx=None):
        if camera_idx is None:
            camera_idx = probe_best_camera()
        self.camera_idx = camera_idx
        self.is_switching_camera = False
        self.cap = None
        self.cap_lock = threading.Lock()
        self.frame_condition = threading.Condition()
        self.current_frame_jpeg = None
        self.frame_seq = 0
        self.state_lock = threading.Lock()

        # Core engines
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
        # Keep backward-compatible attributes
        self.filter_2d = self.cursor_pipeline.filter_2d
        self.velocity_curve = self.cursor_pipeline.velocity_curve

        # Active stream clients and snapshot timing
        self.active_mjpeg_clients = 0
        self.last_snapshot_time = 0.0

        # Master Tracking States
        self.is_running = True
        self.tracking_active = True
        self.is_paused = False
        self.mouse_control_enabled = True
        self.mirror_feed = True
        self.sensitivity = 1.15
        self.brightness_boost = 1.0

        # Ergonomic base margins (used identically for HUD zone_box and cursor normalization)
        self.margin_x = 0.14
        self.margin_y = 0.16

        # Drag ownership safety (prevents non-dragging hand from cancelling active drag)
        self.drag_owner_hand = None

        # Telemetry & Structured Error Logging
        now_mono = time.perf_counter()
        self.fps = 30.0
        self.vision_fps = 30.0
        self.cursor_hz = self.CURSOR_TICK_HZ
        self.inference_ms = 0.0
        self.capture_to_vision_ms = 0.0
        self.e2e_latency_ms = 0.0
        self.prev_render_time = now_mono
        self.prev_vision_time = now_mono
        self.error_count = 0
        self.last_error = ""
        self._error_log_times = {}

        self.cursor_pos = (self.screen_w // 2, self.screen_h // 2)
        self.active_gesture = "IDLE"
        self.action_desc = ""
        self.hand_count = 0
        self.primary_hand_info = {"gesture": "IDLE", "action": ""}
        self.secondary_hand_info = {"gesture": "IDLE", "action": ""}
        self.last_hotkey_times = {}

        # Decoupled Zero-Lag Camera Ingestion Buffer
        self.frame_grab_lock = threading.Lock()
        self.latest_raw_frame = None
        self.latest_raw_time = now_mono
        self.latest_raw_epoch_ms = 0.0
        self.latest_raw_seq = 0
        self.last_processed_frame_epoch_ms = 0.0
        self.last_processed_frame_seq = 0
        self.camera_negotiated_info = ""

        # Dedicated 120 Hz Cursor Engine State
        self.cursor_lock = threading.Lock()
        self.cursor_active = False
        self.cursor_last_vision_time = 0.0

        # MediaPipe VIDEO-Mode Pipeline State
        self.landmarker_lock = threading.Lock()
        self.last_timestamp_ms = 0
        self.latest_dual = {'primary_hand': None, 'secondary_hand': None, 'dual_action': None}
        self.latest_landmarks_list = []
        self.latest_handedness_list = []
        self.last_detection_time = 0.0

        self.vision_input_lock = threading.Lock()
        self.vision_input_dims = (640, 480)
        self.vision_input_zone = CursorPipeline.compute_zone_box(640, 480, self.margin_x, self.margin_y, self.sensitivity)

        # Initialize MediaPipe HandLandmarker in RunningMode.VIDEO with GPU->CPU auto-fallback
        self.active_delegate = "CPU"
        self.landmarker = self._create_landmarker()

        self._open_camera(self.camera_idx)

        # Start dedicated worker threads
        self.cam_thread = threading.Thread(target=self._camera_grabber_loop, name="CameraGrabber", daemon=True)
        self.cam_thread.start()

        self.cursor_engine_thread = threading.Thread(target=self._cursor_engine_loop, name="CursorEngine120Hz", daemon=True)
        self.cursor_engine_thread.start()

        self.vision_thread = threading.Thread(target=self._vision_inference_loop, name="VisionInferenceVIDEO", daemon=True)
        self.vision_thread.start()

        self.worker_thread = threading.Thread(target=self._render_loop, name="HudRenderMJPEG", daemon=True)
        self.worker_thread.start()

    def _create_landmarker(self):
        delegate_pref = os.environ.get("HOLOMOTION_DELEGATE", "auto").strip().lower()
        delegate_enum = getattr(python.BaseOptions, "Delegate", None)

        if delegate_pref in ("auto", "gpu") and delegate_enum is not None and hasattr(delegate_enum, "GPU"):
            try:
                gpu_opts = vision.HandLandmarkerOptions(
                    base_options=python.BaseOptions(
                        model_asset_path=MODEL_PATH,
                        delegate=delegate_enum.GPU,
                    ),
                    running_mode=vision.RunningMode.VIDEO,
                    num_hands=2,
                    min_hand_detection_confidence=0.45,
                    min_hand_presence_confidence=0.45,
                    min_tracking_confidence=0.45,
                )
                landmarker = vision.HandLandmarker.create_from_options(gpu_opts)
                self.active_delegate = "GPU"
                print("[VideoCameraEngine] MediaPipe HandLandmarker initialized with GPU delegate.")
                return landmarker
            except Exception as gpu_exc:
                if delegate_pref == "gpu":
                    print(f"[VideoCameraEngine] GPU delegate unavailable ({gpu_exc}); falling back to CPU.")

        base_options = python.BaseOptions(model_asset_path=MODEL_PATH)
        options = vision.HandLandmarkerOptions(
            base_options=base_options,
            running_mode=vision.RunningMode.VIDEO,
            num_hands=2,
            min_hand_detection_confidence=0.45,
            min_hand_presence_confidence=0.45,
            min_tracking_confidence=0.45,
        )
        self.active_delegate = "CPU"
        return vision.HandLandmarker.create_from_options(options)

    def _log_error(self, stage, exc, min_interval=2.0):
        """Rate-limited structured error logging (never silently swallows vision/input failures)."""
        now = time.perf_counter()
        self.error_count += 1
        msg = f"[{stage}] {type(exc).__name__}: {exc}"
        self.last_error = msg
        last_t = self._error_log_times.get(stage, 0.0)
        if now - last_t >= min_interval:
            self._error_log_times[stage] = now
            print(f"[ServerApp][ERROR] {msg} (total_errors={self.error_count})", file=sys.stderr, flush=True)

    def _configure_capture(self, cap, is_network_stream=False, is_msmf=False):
        """Configures low-latency capture, resolution, FPS, and buffer depth.

        For MSMF (HW_TRANSFORMS=0): Do NOT set FOURCC/FPS/BUFFERSIZE before first
        read — it triggers ReadSample() error -1072875772. Only set after frames flow.
        For DSHOW / network: set MJPG + 640x480 + FPS=60 + BUFFERSIZE=1 as before.
        """
        if not is_network_stream and not is_msmf:
            # Set MJPG FOURCC *before* width/height/FPS so DirectShow selects fast MJPG
            try:
                cap.set(cv2.CAP_PROP_FOURCC, cv2.VideoWriter_fourcc(*'MJPG'))
            except Exception:
                pass
            cap.set(cv2.CAP_PROP_FRAME_WIDTH, 640)
            cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 480)
            cap.set(cv2.CAP_PROP_FPS, 60)
            # Reduce exposure latency where supported by driver
            try:
                cap.set(cv2.CAP_PROP_AUTOFOCUS, 0)
            except Exception:
                pass
            try:
                cap.set(cv2.CAP_PROP_BUFFERSIZE, 1)
            except Exception:
                pass
        elif is_network_stream:
            try:
                cap.set(cv2.CAP_PROP_BUFFERSIZE, 1)
            except Exception:
                pass
        # For MSMF: leave defaults intact — it already delivers 640x480@30fps cleanly.

        actual_w = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH) or 640)
        actual_h = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT) or 480)
        actual_fps = float(cap.get(cv2.CAP_PROP_FPS) or 30.0)
        fourcc_int = int(cap.get(cv2.CAP_PROP_FOURCC) or 0)
        fourcc_str = "".join(chr((fourcc_int >> (8 * i)) & 0xFF) for i in range(4)).strip()
        self.camera_negotiated_info = f"{actual_w}x{actual_h}@{actual_fps:.0f}fps ({fourcc_str or 'RAW'})"
        print(f"[ServerApp] Negotiated capture format: {self.camera_negotiated_info}")

    def _open_camera(self, target):
        self.is_switching_camera = True
        time.sleep(0.04)

        with self.cap_lock:
            if self.cap is not None:
                try:
                    self.cap.release()
                except Exception as exc:
                    self._log_error("camera_release", exc)
                self.cap = None

            is_network_stream = isinstance(target, str) and (
                target.startswith("http://") or target.startswith("https://") or target.startswith("rtsp://")
            )

            print(f"[ServerApp] Opening Camera Source: {target} (is_network_stream={is_network_stream})...")

            cap = None
            if is_network_stream:
                cap = cv2.VideoCapture(target)
            else:
                try:
                    idx = int(target)
                except Exception:
                    idx = 0

                # Try MSMF first (HW_TRANSFORMS=0 is set at module level): read a frame
                # BEFORE any cap.set() calls to avoid ReadSample() error -1072875772.
                # Fall back to DSHOW with MJPG if MSMF fails or gives 0 frames.
                for backend, use_msmf in (
                    (cv2.CAP_MSMF, True),
                    (cv2.CAP_DSHOW, False),
                    (None, False),
                ):
                    cap = cv2.VideoCapture(idx) if backend is None else cv2.VideoCapture(idx, backend)
                    if cap is None or not cap.isOpened():
                        cap = None
                        continue
                    # For MSMF: read first to let driver negotiate, then log format
                    ret, _ = cap.read()
                    if not ret:
                        cap.release()
                        cap = None
                        continue
                    self._configure_capture(cap, is_network_stream=False, is_msmf=use_msmf)
                    break

                if (cap is None or not cap.isOpened()) and idx != 0:
                    print(f"[ServerApp] Camera {idx} failed to open. Trying fallback Camera 0...")
                    for backend, use_msmf in (
                        (cv2.CAP_MSMF, True),
                        (cv2.CAP_DSHOW, False),
                        (None, False),
                    ):
                        cap = cv2.VideoCapture(0) if backend is None else cv2.VideoCapture(0, backend)
                        if cap is None or not cap.isOpened():
                            cap = None
                            continue
                        ret, _ = cap.read()
                        if not ret:
                            cap.release()
                            cap = None
                            continue
                        self._configure_capture(cap, is_network_stream=False, is_msmf=use_msmf)
                        target = 0
                        break
            if is_network_stream and cap is not None and cap.isOpened():
                self._configure_capture(cap, is_network_stream=True, is_msmf=False)

            self.cap = cap
            self.camera_idx = target
            self.is_switching_camera = False
            save_camera_config(target)
            print(f"[ServerApp] Camera Source '{target}' ACTIVE ({self.camera_negotiated_info})")

    def set_camera(self, target):
        if target != self.camera_idx:
            t = threading.Thread(target=self._open_camera, args=(target,), daemon=True)
            t.start()

    def _can_trigger_hotkey(self, key, interval=0.9):
        now = time.perf_counter()
        last = self.last_hotkey_times.get(key, 0.0)
        if now - last >= interval:
            self.last_hotkey_times[key] = now
            return True
        return False

    def _execute_custom_action(self, hand_role, gesture, custom_action, raw_action, val=0.0):
        if self.is_paused or not self.mouse_control_enabled or not self.tracking_active:
            return ""

        # Pre-pinch / pinch-pending anchor lock always protects click accuracy
        if raw_action == "ANCHOR_LOCK":
            self.input_ctrl.lock_anchor(0.08)
            return f"{hand_role}: ANCHOR LOCK"

        # Handle pinch-and-hold drag seamlessly even when PINCH_INDEX is bound to LEFT_CLICK
        if gesture == "DRAG" and custom_action == "NONE":
            custom_action = gesture_config.get_action(hand_role, "PINCH_INDEX")
            if custom_action == "LEFT_CLICK":
                custom_action = "START_DRAG"

        if raw_action == "START_DRAG" and gesture in ("DRAG", "PINCH_INDEX") and custom_action in ("LEFT_CLICK", "START_DRAG"):
            self.input_ctrl.start_drag()
            self.drag_owner_hand = hand_role
            return f"{hand_role}: DRAGGING"

        if raw_action == "END_DRAG" and self.drag_owner_hand in (None, hand_role):
            self.input_ctrl.end_drag()
            self.drag_owner_hand = None
            return f"{hand_role}: RELEASED"

        if custom_action == "NONE":
            return ""

        if custom_action == "MOVE_CURSOR":
            return f"{hand_role}: STEERING CURSOR"

        if custom_action == "LEFT_CLICK":
            if raw_action == "LEFT_CLICK":
                self.input_ctrl.left_click()
                return f"{hand_role}: LEFT CLICK"
            elif gesture not in ("PINCH_INDEX", "PINCH_MIDDLE", "DRAG") and self._can_trigger_hotkey(f"{hand_role}_{gesture}_click", 0.35):
                self.input_ctrl.left_click()
                return f"{hand_role}: LEFT CLICK"

        elif custom_action == "RIGHT_CLICK":
            if raw_action == "RIGHT_CLICK":
                self.input_ctrl.right_click()
                return f"{hand_role}: RIGHT CLICK"
            elif gesture not in ("PINCH_INDEX", "PINCH_MIDDLE", "DRAG") and self._can_trigger_hotkey(f"{hand_role}_{gesture}_rclick", 0.35):
                self.input_ctrl.right_click()
                return f"{hand_role}: RIGHT CLICK"

        elif custom_action == "DOUBLE_CLICK":
            if raw_action in ("LEFT_CLICK", "RIGHT_CLICK") or (
                gesture not in ("PINCH_INDEX", "PINCH_MIDDLE", "DRAG")
                and self._can_trigger_hotkey(f"{hand_role}_{gesture}_dclick", 0.4)
            ):
                self.input_ctrl.double_click()
                return f"{hand_role}: DOUBLE CLICK"

        elif custom_action == "MIDDLE_CLICK":
            if raw_action in ("LEFT_CLICK", "RIGHT_CLICK") or (
                gesture not in ("PINCH_INDEX", "PINCH_MIDDLE", "DRAG")
                and self._can_trigger_hotkey(f"{hand_role}_{gesture}_mclick", 0.4)
            ):
                self.input_ctrl.middle_click()
                return f"{hand_role}: MIDDLE CLICK"

        elif custom_action == "START_DRAG":
            if raw_action == "START_DRAG":
                self.input_ctrl.start_drag()
                self.drag_owner_hand = hand_role
                return f"{hand_role}: DRAGGING"
            elif raw_action in ("END_DRAG", "RELEASE") and self.drag_owner_hand in (None, hand_role):
                self.input_ctrl.end_drag()
                self.drag_owner_hand = None
                return f"{hand_role}: RELEASED"

        elif custom_action == "SCROLL":
            if val != 0.0:
                self.input_ctrl.scroll(val)
                return f"{hand_role}: SCROLL {'UP' if val > 0 else 'DOWN'}"

        elif custom_action == "VOLUME":
            if val != 0.0:
                steps = int(abs(val))
                for _ in range(max(1, min(3, steps))):
                    if val > 0:
                        self.input_ctrl.volume_up()
                    else:
                        self.input_ctrl.volume_down()
                return f"{hand_role}: VOLUME {'+' if val > 0 else '-'}"

        elif custom_action == "SHOW_DESKTOP":
            if raw_action == "SHOW_DESKTOP" or (gesture != "SPIDERMAN" and self._can_trigger_hotkey(f"{hand_role}_{gesture}_desktop", 1.2)):
                self.input_ctrl.show_desktop()
                return f"{hand_role}: SHOW DESKTOP"

        elif custom_action == "ALT_TAB":
            if raw_action == "ALT_TAB" or (gesture != "THREE_FINGERS" and self._can_trigger_hotkey(f"{hand_role}_{gesture}_alttab", 0.9)):
                self.input_ctrl.alt_tab()
                return f"{hand_role}: APP SWITCH"

        elif custom_action == "BROWSER_BACK":
            if self._can_trigger_hotkey(f"{hand_role}_{gesture}_back", 0.8):
                self.input_ctrl.browser_back()
                return f"{hand_role}: BROWSER BACK"

        elif custom_action == "BROWSER_FORWARD":
            if self._can_trigger_hotkey(f"{hand_role}_{gesture}_fwd", 0.8):
                self.input_ctrl.browser_forward()
                return f"{hand_role}: BROWSER FORWARD"

        elif custom_action == "PLAY_PAUSE":
            if raw_action == "PLAY_PAUSE" or (gesture != "THUMBS_UP" and self._can_trigger_hotkey(f"{hand_role}_{gesture}_play", 1.0)):
                self.input_ctrl.media_play_pause()
                return f"{hand_role}: PLAY/PAUSE"

        elif custom_action == "MUTE":
            if self._can_trigger_hotkey(f"{hand_role}_{gesture}_mute", 1.0):
                self.input_ctrl.volume_mute()
                return f"{hand_role}: MUTE"

        return ""

    def _can_hand_steer(self, hand_info, role):
        """
        Determines whether a hand should steer the cursor.
        OPEN_PALM acts as a true resting clutch unless the user explicitly remaps it to MOVE_CURSOR.
        """
        if hand_info is None:
            return False
        g = hand_info.get("gesture", "IDLE")
        mapped = gesture_config.get_action(role, g)
        if g == "OPEN_PALM":
            return mapped == "MOVE_CURSOR"
        if mapped in ("SCROLL", "VOLUME"):
            return False
        return (g in ("POINT", "DRAG", "FIST_DRAG", "PINCH_INDEX", "PINCH_MIDDLE")) or (mapped == "MOVE_CURSOR")

    def _process_frame_vision(self, landmarks_list, handedness_list, w, h, zone_box, now):
        """
        Processes MediaPipe VIDEO-mode landmarks for the current frame:
        - Handedness-aware dual-hand gesture state machine
        - Ownership-safe drag lifecycle
        - Normalized CursorPipeline update (exact HUD zone_box alignment)
        - Clean Ctrl+Wheel dual-hand pinch-to-zoom
        """
        try:
            dual = self.detector.analyze_hands(
                landmarks_list,
                handedness_list,
                w,
                h,
                mirror_feed=self.mirror_feed,
                now=now,
            )
            primary = dual["primary_hand"]
            secondary = dual["secondary_hand"]

            # Safety release if the drag-owning hand disappeared past track timeout
            for expired_role in dual.get("force_end_drag_roles", []):
                if self.input_ctrl.is_dragging and self.drag_owner_hand in (None, expired_role):
                    self.input_ctrl.end_drag()
                    self.drag_owner_hand = None

            active_gesture = "IDLE"
            action_desc = ""

            # Dual-hand zoom supersedes single-hand pinch click/drag while active
            dual_zoom_active = (
                dual.get("dual_action") == "ZOOM"
                and not self.is_paused
                and self.mouse_control_enabled
                and self.tracking_active
            )

            # 1. Process Secondary Hand (Physical LEFT Hand)
            if secondary is not None:
                sec_gesture = secondary["gesture"]
                raw_sec_action = secondary["action"]
                sec_val = secondary["action_value"]
                self.secondary_hand_info = {"gesture": sec_gesture, "action": raw_sec_action or ""}

                if (
                    self.input_ctrl.is_dragging
                    and self.drag_owner_hand == "LEFT"
                    and (raw_sec_action == "END_DRAG" or sec_gesture in ("POINT", "OPEN_PALM", "IDLE"))
                    and raw_sec_action != "START_DRAG"
                ):
                    self.input_ctrl.end_drag()
                    self.drag_owner_hand = None

                if not dual_zoom_active and not self.is_paused and self.mouse_control_enabled and self.tracking_active:
                    custom_action = gesture_config.get_action("LEFT", sec_gesture)
                    desc = self._execute_custom_action("LEFT", sec_gesture, custom_action, raw_sec_action, sec_val)
                    if desc:
                        action_desc = desc
            else:
                self.secondary_hand_info = {"gesture": "IDLE", "action": ""}

            # 2. Process Primary Hand (Physical RIGHT Hand)
            if primary is not None:
                prim_gesture = primary["gesture"]
                raw_prim_action = primary["action"]
                prim_val = primary["action_value"]
                self.primary_hand_info = {"gesture": prim_gesture, "action": raw_prim_action or ""}

                if (
                    self.input_ctrl.is_dragging
                    and self.drag_owner_hand in (None, "RIGHT")
                    and (raw_prim_action == "END_DRAG" or prim_gesture in ("POINT", "OPEN_PALM", "IDLE"))
                    and raw_prim_action != "START_DRAG"
                ):
                    self.input_ctrl.end_drag()
                    self.drag_owner_hand = None

                if not dual_zoom_active and not self.is_paused and self.mouse_control_enabled and self.tracking_active:
                    custom_action = gesture_config.get_action("RIGHT", prim_gesture)
                    desc = self._execute_custom_action("RIGHT", prim_gesture, custom_action, raw_prim_action, prim_val)
                    if desc:
                        action_desc = desc
            else:
                self.primary_hand_info = {"gesture": "IDLE", "action": ""}

            # 3. Dual-Hand Pinch-to-Zoom (Clean Ctrl+Wheel, integer steps)
            if dual_zoom_active:
                zoom_steps = dual.get("dual_action_value", 0.0)
                if zoom_steps != 0.0:
                    self.input_ctrl.zoom(zoom_steps)
                    action_desc = f"DUAL PINCH: ZOOM {'IN' if zoom_steps > 0 else 'OUT'}"

            # Active Gesture Label
            p_g = primary.get("gesture", "IDLE") if primary else "IDLE"
            s_g = secondary.get("gesture", "IDLE") if secondary else "IDLE"
            if p_g != "IDLE":
                active_gesture = f"RIGHT: {p_g}"
            elif s_g != "IDLE":
                active_gesture = f"LEFT: {s_g}"
            else:
                active_gesture = "IDLE"

            # 4. Select Steering Hand (Prefer drag owner -> primary RIGHT -> solo/steering LEFT)
            cursor_hand = None
            if not dual_zoom_active:
                if self.drag_owner_hand == "LEFT" and self._can_hand_steer(secondary, "LEFT"):
                    cursor_hand = secondary
                elif self._can_hand_steer(primary, "RIGHT"):
                    cursor_hand = primary
                elif self._can_hand_steer(secondary, "LEFT"):
                    cursor_hand = secondary

            if cursor_hand is not None and not self.is_paused and self.mouse_control_enabled and self.tracking_active:
                raw_tx, raw_ty = cursor_hand["tracker_point"]
                freeze_anchor = bool(cursor_hand.get("anchor_locked", False))
                approach_damping = float(cursor_hand.get("approach_damping", 0.0))

                with self.cursor_lock:
                    self.cursor_pipeline.ingest_vision_sample(
                        raw_tx,
                        raw_ty,
                        zone_box,
                        timestamp=now,
                        freeze_anchor=freeze_anchor,
                        damping_factor=approach_damping,
                    )
                    self.cursor_active = True
                    self.cursor_last_vision_time = now
                # Release anchor lock immediately when freeze_anchor clears (aborted pinch)
                if not freeze_anchor:
                    self.input_ctrl.unlock_anchor()
            else:
                # If user explicitly opened palm (resting clutch) or paused, stop steering immediately
                explicit_clutch = (
                    (primary is not None and primary.get("gesture") == "OPEN_PALM")
                    or (secondary is not None and secondary.get("gesture") == "OPEN_PALM")
                    or self.is_paused
                )
                with self.cursor_lock:
                    if explicit_clutch:
                        self.cursor_active = False
                        self.cursor_pipeline.reset()
                    elif (now - self.cursor_last_vision_time) > self.HAND_HOLDOVER_S:
                        # Holdover elapsed -> clean reset (no premature reset on 1-frame drop!)
                        self.cursor_active = False
                        self.cursor_pipeline.reset()

            with self.state_lock:
                self.latest_dual = dual
                self.latest_landmarks_list = landmarks_list
                self.latest_handedness_list = handedness_list
                self.hand_count = len(landmarks_list)
                if landmarks_list:
                    self.last_detection_time = now
                self.active_gesture = active_gesture
                if action_desc:
                    self.action_desc = action_desc
                elif self.action_desc and active_gesture == "IDLE":
                    self.action_desc = ""

        except Exception as exc:
            self._log_error("process_frame_vision", exc)

    def _camera_grabber_loop(self):
        """Continuously pulls frames from hardware camera keeping OS buffer 100% fresh."""
        while self.is_running:
            try:
                if getattr(self, 'is_switching_camera', False):
                    time.sleep(0.015)
                    continue

                with self.cap_lock:
                    cap = self.cap
                    if cap is None or not cap.isOpened():
                        time.sleep(0.015)
                        continue
                    ret, frame = cap.read()

                if ret and frame is not None:
                    cap_ts = time.perf_counter()
                    cap_epoch_ms = time.time() * 1000.0
                    with self.frame_grab_lock:
                        self.latest_raw_frame = frame
                        self.latest_raw_time = cap_ts
                        self.latest_raw_epoch_ms = cap_epoch_ms
                        self.latest_raw_seq += 1
                else:
                    time.sleep(0.004)
            except Exception as exc:
                self._log_error("camera_grabber", exc)
                time.sleep(0.01)

    def _cursor_engine_loop(self):
        """
        Dedicated 120 Hz Cursor Interpolation & Win32 Injection Engine.
        Bridges ~30 FPS webcam inference to buttery 60-144 Hz monitor motion using
        the normalized Kalman predictor + bounded lead + 140 ms dropped-frame holdover.
        """
        try:
            ensure_desktop_attached()
        except Exception as exc:
            self._log_error("cursor_desktop_attach", exc)

        tick_period = 1.0 / self.CURSOR_TICK_HZ
        next_tick = time.perf_counter()
        last_tick_time = next_tick

        while self.is_running:
            try:
                now = time.perf_counter()
                dt_tick = now - last_tick_time
                last_tick_time = now
                if dt_tick > 1e-5:
                    self.cursor_hz = 0.95 * self.cursor_hz + 0.05 * (1.0 / dt_tick)

                with self.cursor_lock:
                    can_move = (
                        self.cursor_active
                        and self.tracking_active
                        and (not self.is_paused)
                        and self.mouse_control_enabled
                    )
                    if can_move:
                        sx, sy, is_valid, _ = self.cursor_pipeline.sample_cursor(
                            self.screen_w, self.screen_h, timestamp=now
                        )
                    else:
                        sx, sy, is_valid = None, None, False

                if can_move and is_valid and sx is not None and sy is not None:
                    self.cursor_pos = self.input_ctrl.move_to(sx, sy)
                else:
                    # Sync physical mouse cursor when air steering is inactive
                    real_x, real_y = self.input_ctrl.get_cursor_pos()
                    self.cursor_pos = (real_x, real_y)

                next_tick += tick_period
                sleep_for = next_tick - time.perf_counter()
                if sleep_for > 0.0:
                    time.sleep(sleep_for)
                else:
                    # Resync schedule if OS preempted thread
                    next_tick = time.perf_counter()
            except Exception as exc:
                self._log_error("cursor_engine", exc)
                time.sleep(0.008)

    def _vision_inference_loop(self):
        """
        Dedicated MediaPipe RunningMode.VIDEO Inference Thread.
        Preserves full 640px width fidelity (no destructive 320x240 downscale)
        and passes strictly monotonic timestamps to detect_for_video().
        """
        try:
            ensure_desktop_attached()
        except Exception:
            pass

        last_vision_seq = -1

        while self.is_running:
            try:
                if not self.tracking_active:
                    time.sleep(0.030)
                    continue

                frame = None
                cap_time = 0.0
                cap_epoch_ms = 0.0
                with self.frame_grab_lock:
                    if self.latest_raw_seq != last_vision_seq and self.latest_raw_frame is not None:
                        frame = self.latest_raw_frame.copy()
                        cap_time = self.latest_raw_time
                        cap_epoch_ms = self.latest_raw_epoch_ms
                        last_vision_seq = self.latest_raw_seq

                if frame is None:
                    time.sleep(0.002)
                    continue

                t_vision_start = time.perf_counter()
                h, w = frame.shape[:2]

                # Mirror before inference so landmarks align with displayed HUD
                if self.mirror_feed:
                    frame = cv2.flip(frame, 1)

                if self.brightness_boost > 1.0:
                    frame = cv2.convertScaleAbs(frame, alpha=self.brightness_boost, beta=10)

                # Dynamic zone_box matches actual frame (w, h) & sensitivity 1:1
                zone_box = CursorPipeline.compute_zone_box(
                    w, h, self.margin_x, self.margin_y, self.sensitivity
                )
                with self.vision_input_lock:
                    self.vision_input_dims = (w, h)
                    self.vision_input_zone = zone_box

                # Preserve full 640x480 resolution; only scale down if camera exceeds 640px wide
                if w > self.MAX_INFER_WIDTH:
                    scale = self.MAX_INFER_WIDTH / float(w)
                    infer_w = self.MAX_INFER_WIDTH
                    infer_h = max(1, int(round(h * scale)))
                    infer_frame = cv2.resize(frame, (infer_w, infer_h), interpolation=cv2.INTER_AREA)
                else:
                    infer_frame = frame

                rgb_infer = cv2.cvtColor(infer_frame, cv2.COLOR_BGR2RGB)
                mp_image = mp.Image(image_format=mp.ImageFormat.SRGB, data=rgb_infer)

                # Strictly monotonic timestamp_ms required by MediaPipe RunningMode.VIDEO
                ts_ms = int(t_vision_start * 1000.0)
                if ts_ms <= self.last_timestamp_ms:
                    ts_ms = self.last_timestamp_ms + 1
                self.last_timestamp_ms = ts_ms

                t_infer_start = time.perf_counter()
                with self.landmarker_lock:
                    result = self.landmarker.detect_for_video(mp_image, ts_ms)
                t_infer_end = time.perf_counter()

                landmarks_list = result.hand_landmarks if result and result.hand_landmarks else []
                handedness_list = result.handedness if result and result.handedness else []

                self._process_frame_vision(landmarks_list, handedness_list, w, h, zone_box, t_infer_end)

                # Update exponential moving averages for latency & vision FPS telemetry
                t_done = time.perf_counter()
                dt_v = t_done - self.prev_vision_time
                self.prev_vision_time = t_done
                if dt_v > 1e-4:
                    self.vision_fps = 0.88 * self.vision_fps + 0.12 * (1.0 / dt_v)
                self.inference_ms = 0.85 * self.inference_ms + 0.15 * ((t_infer_end - t_infer_start) * 1000.0)
                if cap_time > 0.0:
                    self.capture_to_vision_ms = 0.85 * self.capture_to_vision_ms + 0.15 * ((t_vision_start - cap_time) * 1000.0)
                    self.e2e_latency_ms = 0.85 * self.e2e_latency_ms + 0.15 * ((t_done - cap_time) * 1000.0)
                if cap_epoch_ms > 0.0:
                    self.last_processed_frame_epoch_ms = cap_epoch_ms
                    self.last_processed_frame_seq = last_vision_seq

            except Exception as exc:
                self._log_error("vision_inference", exc)
                time.sleep(0.005)

    def _render_loop(self):
        """
        Camera-Frame-Locked Render + MJPEG Encode Loop.
        Runs completely decoupled from MediaPipe and cursor injection.
        """
        try:
            ensure_desktop_attached()
        except Exception:
            pass

        last_rendered_seq = -1

        while self.is_running:
            try:
                now = time.perf_counter()
                if self.active_mjpeg_clients <= 0 and (now - self.last_snapshot_time < 0.25):
                    time.sleep(0.015)
                    continue

                frame = None
                with self.frame_grab_lock:
                    if self.latest_raw_seq != last_rendered_seq and self.latest_raw_frame is not None:
                        frame = self.latest_raw_frame.copy()
                        last_rendered_seq = self.latest_raw_seq

                if frame is None:
                    time.sleep(0.005)
                    continue

                self.last_snapshot_time = now
                dt = now - self.prev_render_time
                self.prev_render_time = now
                if dt > 1e-4:
                    self.fps = 0.90 * self.fps + 0.10 * (1.0 / dt)

                h, w = frame.shape[:2]

                if not self.tracking_active:
                    self.active_gesture = "STOPPED"
                    self.action_desc = "TRACKING STOPPED"
                    self.hand_count = 0
                    if self.input_ctrl.is_dragging:
                        self.input_ctrl.end_drag()
                        self.drag_owner_hand = None
                    overlay = frame.copy()
                    cv2.rectangle(overlay, (0, 0), (w, h), (14, 8, 36), -1)
                    cv2.addWeighted(overlay, 0.65, frame, 0.35, 0, frame)
                    cv2.putText(frame, "TRACKING STOPPED", (w // 2 - 160, h // 2 - 10),
                                cv2.FONT_HERSHEY_SIMPLEX, 0.85, (0, 255, 200), 2, cv2.LINE_AA)
                    cv2.putText(frame, "Click 'Start Tracking' to resume", (w // 2 - 160, h // 2 + 30),
                                cv2.FONT_HERSHEY_SIMPLEX, 0.50, (255, 255, 255), 1, cv2.LINE_AA)
                    _, jpeg_buf = cv2.imencode('.jpg', frame, [cv2.IMWRITE_JPEG_QUALITY, 60])
                    with self.frame_condition:
                        self.current_frame_jpeg = jpeg_buf.tobytes()
                        self.frame_seq += 1
                        self.frame_condition.notify_all()
                    continue

                if self.mirror_feed:
                    frame = cv2.flip(frame, 1)

                if self.brightness_boost > 1.0:
                    frame = cv2.convertScaleAbs(frame, alpha=self.brightness_boost, beta=10)

                with self.state_lock:
                    dual = self.latest_dual
                    last_det_time = self.last_detection_time
                    active_gesture = self.active_gesture
                    action_desc = self.action_desc

                if now - last_det_time > 0.45:
                    dual = {'primary_hand': None, 'secondary_hand': None, 'dual_action': None}
                    active_gesture = "IDLE"
                    action_desc = ""

                primary = dual.get('primary_hand')
                secondary = dual.get('secondary_hand')

                if secondary is not None:
                    self.hud.draw_skeleton(frame, secondary['landmarks'], secondary.get('gesture', 'IDLE'), hand_type="LEFT")
                if primary is not None:
                    self.hud.draw_skeleton(frame, primary['landmarks'], primary.get('gesture', 'IDLE'), hand_type="RIGHT")

                self.hud.update_and_draw_sparks(frame, dt=max(0.005, min(dt, 0.1)))

                with self.vision_input_lock:
                    zone_box = self.vision_input_zone
                self.hud.draw_zone(frame, zone_box)
                self.hud.draw_top_hud(frame, self.vision_fps, self.is_paused, self.sensitivity, active_gesture, self.cursor_pos)
                if self.is_paused:
                    self.hud.draw_bottom_pill(frame, "PAUSED", "AIR CLUTCH ACTIVE (CURSOR FROZEN)")
                else:
                    # Pass bare gesture key to HUD pill so hints match properly
                    pill_gesture = active_gesture.split(": ", 1)[-1] if ": " in active_gesture else active_gesture
                    self.hud.draw_bottom_pill(frame, pill_gesture, action_desc)

                _, jpeg_buf = cv2.imencode('.jpg', frame, [cv2.IMWRITE_JPEG_QUALITY, 65])
                with self.frame_condition:
                    self.current_frame_jpeg = jpeg_buf.tobytes()
                    self.frame_seq += 1
                    self.frame_condition.notify_all()

            except Exception as exc:
                self._log_error("render_loop", exc)
                time.sleep(0.005)

    def get_status(self):
        with self.vision_input_lock:
            frame_w, frame_h = self.vision_input_dims
        frame_ts_ms = (
            round(self.last_processed_frame_epoch_ms, 2)
            if (self.tracking_active and self.last_processed_frame_epoch_ms > 0.0)
            else None
        )
        return {
            "active_gesture": self.active_gesture,
            "action_desc": self.action_desc,
            "fps": round(self.vision_fps, 1),
            "render_fps": round(self.fps, 1),
            "cursor_hz": round(self.cursor_hz, 1),
            "inference_ms": round(self.inference_ms, 2),
            "capture_to_vision_ms": round(self.capture_to_vision_ms, 2),
            "e2e_latency_ms": round(self.e2e_latency_ms, 2),
            "server_time_ms": round(time.time() * 1000.0, 2),
            "frame_timestamp_ms": frame_ts_ms,
            "frame_metadata": {
                "timestamp_ms": frame_ts_ms,
                "seq": self.last_processed_frame_seq if frame_ts_ms is not None else 0,
                "width": frame_w,
                "height": frame_h,
                "camera_format": self.camera_negotiated_info,
            },
            "camera_format": self.camera_negotiated_info,
            "delegate": self.active_delegate,
            "error_count": self.error_count,
            "last_error": self.last_error,
            "cursor_pos": list(self.cursor_pos),
            "tracking_active": self.tracking_active,
            "is_paused": self.is_paused,
            "mouse_control_enabled": self.mouse_control_enabled,
            "sensitivity": round(self.sensitivity, 2),
            "brightness_boost": round(self.brightness_boost, 2),
            "camera_idx": self.camera_idx,
            "is_dragging": self.input_ctrl.is_dragging,
            "mirror_feed": self.mirror_feed,
            "sound_enabled": self.input_ctrl.sound_player.enabled,
            "hand_count": self.hand_count,
            "primary_hand": self.primary_hand_info,
            "secondary_hand": self.secondary_hand_info,
            "gesture_mappings": gesture_config.config,
            "visual_theme": self.hud.visual_theme,
        }


camera_engine = None


class StudioRequestHandler(BaseHTTPRequestHandler):
    """Handles static files, API calls, and MJPEG video stream with TCP_NODELAY."""
    
    def log_message(self, format, *args):
        pass

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        query = urllib.parse.parse_qs(parsed.query)

        if path in ("/", "/index.html"):
            self._serve_file(STUDIO_HTML_PATH, "text/html; charset=utf-8")
        elif path in ("/finger-mesh", "/finger_mesh_scene.html"):
            scene_candidates = [
                os.path.join(os.path.dirname(BASE_DIR), "finger_mesh_scene.html"),
                os.path.join(BASE_DIR, "finger_mesh_scene.html"),
            ]
            scene_path = next((p for p in scene_candidates if os.path.exists(p)), scene_candidates[0])
            self._serve_file(scene_path, "text/html; charset=utf-8")
        elif path.startswith("/lib/") and ".." not in path:
            lib_rel = path.lstrip("/")
            lib_candidates = [
                os.path.join(os.path.dirname(BASE_DIR), lib_rel),
                os.path.join(BASE_DIR, lib_rel),
            ]
            lib_path = next((p for p in lib_candidates if os.path.exists(p)), lib_candidates[0])
            self._serve_file(lib_path, "application/javascript; charset=utf-8")
        elif path == "/video_feed":
            self._serve_mjpeg()
        elif path == "/api/status":
            if camera_engine is None:
                self._serve_json({
                    "active_gesture": "STARTING...",
                    "action_desc": "Connecting webcam...",
                    "fps": 30.0,
                    "cursor_pos": [960, 540],
                    "tracking_active": True,
                    "is_paused": False,
                    "mouse_control_enabled": True,
                    "sensitivity": 1.25,
                    "brightness_boost": 1.0,
                    "camera_idx": 0,
                    "is_dragging": False,
                    "mirror_feed": True,
                    "sound_enabled": True,
                    "hand_count": 0,
                    "primary_hand": {"gesture": "IDLE", "action": ""},
                    "secondary_hand": {"gesture": "IDLE", "action": ""},
                    "gesture_mappings": gesture_config.config
                })
            else:
                self._serve_json(camera_engine.get_status())

        elif path == "/api/toggle_tracking":
            if camera_engine is not None:
                camera_engine.tracking_active = not camera_engine.tracking_active
                self._serve_json({"success": True, "tracking_active": camera_engine.tracking_active})
            else:
                self._serve_json({"success": False, "tracking_active": True})

        elif path == "/api/toggle_pause":
            if camera_engine is not None:
                camera_engine.is_paused = not camera_engine.is_paused
                self._serve_json({"success": True, "is_paused": camera_engine.is_paused})
            else:
                self._serve_json({"success": False, "is_paused": False})

        elif path == "/api/toggle_mouse":
            if camera_engine is not None:
                camera_engine.mouse_control_enabled = not camera_engine.mouse_control_enabled
                self._serve_json({"success": True, "mouse_control_enabled": camera_engine.mouse_control_enabled})
            else:
                self._serve_json({"success": False, "mouse_control_enabled": True})

        elif path == "/api/toggle_sound":
            if camera_engine is not None:
                is_on = camera_engine.input_ctrl.toggle_sound()
                self._serve_json({"success": True, "sound_enabled": is_on})
            else:
                self._serve_json({"success": False, "sound_enabled": True})

        elif path == "/api/toggle_mirror":
            if camera_engine is not None:
                camera_engine.mirror_feed = not camera_engine.mirror_feed
                self._serve_json({"success": True, "mirror_feed": camera_engine.mirror_feed})
            else:
                self._serve_json({"success": False, "mirror_feed": True})

        elif path == "/api/toggle_visual_theme":
            themes = ("DOCTOR_STRANGE", "SPIDER_MAN", "IRON_MAN", "BLACK_PANTHER", "CYBERPUNK")
            if camera_engine is not None:
                cur = getattr(camera_engine.hud, "visual_theme", "DOCTOR_STRANGE")
                idx = themes.index(cur) if cur in themes else 0
                camera_engine.hud.visual_theme = themes[(idx + 1) % len(themes)]
                self._serve_json({"success": True, "visual_theme": camera_engine.hud.visual_theme})
            else:
                self._serve_json({"success": False, "visual_theme": "DOCTOR_STRANGE"})

        elif path == "/api/set_visual_theme":
            themes = ("DOCTOR_STRANGE", "SPIDER_MAN", "IRON_MAN", "BLACK_PANTHER", "CYBERPUNK")
            req_theme = str(query.get("theme", ["DOCTOR_STRANGE"])[0]).upper().strip()
            resolved = req_theme if req_theme in themes else "DOCTOR_STRANGE"
            if camera_engine is not None:
                camera_engine.hud.visual_theme = resolved
                self._serve_json({"success": True, "visual_theme": camera_engine.hud.visual_theme})
            else:
                self._serve_json({"success": False, "visual_theme": resolved})

        elif path == "/api/set_camera":
            target = query.get("url", [None])[0] or query.get("target", [None])[0] or query.get("idx", [0])[0]
            if isinstance(target, str) and target.isdigit():
                target = int(target)
            if camera_engine is not None:
                camera_engine.set_camera(target)
            self._serve_json({"success": True, "camera_source": str(target)})

        elif path == "/api/get_camera_config":
            self._serve_json(load_camera_config())

        elif path == "/api/cameras":
            refresh = query.get("refresh", ["0"])[0] == "1"
            cams = get_available_cameras(force_refresh=refresh)
            active = camera_engine.camera_idx if camera_engine else 0
            cfg = load_camera_config()
            self._serve_json({
                "cameras": cams,
                "active": active,
                "config": cfg
            })

        elif path == "/api/set_sensitivity":
            val = float(query.get("val", [1.25])[0])
            if camera_engine is not None:
                camera_engine.sensitivity = max(0.2, min(3.5, val))
                self._serve_json({"success": True, "sensitivity": camera_engine.sensitivity})
            else:
                self._serve_json({"success": True, "sensitivity": val})

        elif path == "/api/set_brightness":
            val = float(query.get("val", [1.0])[0])
            if camera_engine is not None:
                camera_engine.brightness_boost = max(1.0, min(3.0, val))
                self._serve_json({"success": True, "brightness_boost": camera_engine.brightness_boost})
            else:
                self._serve_json({"success": True, "brightness_boost": val})

        elif path == "/api/get_gesture_mappings":
            self._serve_json(gesture_config.get_schema())

        elif path == "/api/set_gesture_mapping":
            hand = query.get("hand", ["RIGHT"])[0].upper()
            gesture = query.get("gesture", [""])[0]
            action = query.get("action", ["NONE"])[0]
            both = query.get("both", ["1"])[0].lower() in ("1", "true", "yes")
            if gesture and action:
                gesture_config.set_mapping(hand, gesture, action, apply_both=both)
                self._serve_json({"success": True, "hand": hand, "gesture": gesture, "action": action, "both": both, "mappings": gesture_config.config})
            else:
                self._serve_json({"success": False, "error": "Missing parameters"})

        elif path == "/api/sync_gesture_mappings":
            source = query.get("source", ["RIGHT"])[0].upper()
            new_cfg = gesture_config.sync_both_hands(source)
            self._serve_json({"success": True, "mappings": new_cfg})

        elif path == "/api/reset_gesture_mappings":
            new_cfg = gesture_config.reset_defaults()
            self._serve_json({"success": True, "mappings": new_cfg})

        elif path == "/api/hotkey":
            action = query.get("action", [""])[0]
            if camera_engine is not None:
                if action == "desktop":
                    camera_engine.input_ctrl.show_desktop()
                elif action == "alttab":
                    camera_engine.input_ctrl.alt_tab()
            self._serve_json({"success": True, "action": action})

        elif path.startswith("/lib/") or path.startswith("/models/") or path.startswith("/assets/"):
            clean_rel = os.path.normpath(path.lstrip("/"))
            if ".." in clean_rel.split(os.sep):
                self.send_error(403, "Forbidden")
                return
            candidate_roots = [os.path.dirname(BASE_DIR), BASE_DIR]
            found_path = None
            for root in candidate_roots:
                p = os.path.join(root, clean_rel)
                if os.path.exists(p) and os.path.isfile(p):
                    found_path = p
                    break
            if found_path:
                ctype = "application/octet-stream"
                if found_path.endswith(".png"):
                    ctype = "image/png"
                elif found_path.endswith(".jpg") or found_path.endswith(".jpeg"):
                    ctype = "image/jpeg"
                elif found_path.endswith(".ico"):
                    ctype = "image/x-icon"
                elif found_path.endswith(".svg"):
                    ctype = "image/svg+xml"
                elif found_path.endswith(".mjs") or found_path.endswith(".js"):
                    ctype = "application/javascript; charset=utf-8"
                self._serve_file(found_path, ctype)
            else:
                self.send_error(404, "File Not Found")
        else:
            self.send_error(404, "File Not Found")

    def do_HEAD(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        if path == "/models/hand_landmarker.task" and os.path.exists(MODEL_PATH):
            size = os.path.getsize(MODEL_PATH)
            self.send_response(200)
            self.send_header("Content-Type", "application/octet-stream")
            self.send_header("Access-Control-Allow-Origin", "*")
            self.send_header("Content-Length", str(size))
            self.end_headers()
            return
        self.send_error(404, "Not Found")

    def _serve_file(self, filepath, content_type):
        try:
            with open(filepath, "rb") as f:
                content = f.read()
            self.send_response(200)
            self.send_header("Content-Type", content_type)
            self.send_header("Access-Control-Allow-Origin", "*")
            self.send_header("Content-Length", str(len(content)))
            self.end_headers()
            self.wfile.write(content)
        except (ConnectionResetError, ConnectionAbortedError, BrokenPipeError, OSError):
            pass
        except Exception as e:
            try:
                self.send_error(500, str(e))
            except Exception:
                pass

    def _serve_json(self, data):
        try:
            payload = json.dumps(data).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Access-Control-Allow-Origin", "*")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)
        except (ConnectionResetError, ConnectionAbortedError, BrokenPipeError, OSError):
            pass

    def _serve_mjpeg(self):
        client_registered = False
        try:
            # Enable TCP_NODELAY to avoid Windows delayed ACK latency
            try:
                self.connection.setsockopt(socket.IPPROTO_TCP, socket.TCP_NODELAY, 1)
            except Exception:
                pass

            self.send_response(200)
            self.send_header("Content-Type", "multipart/x-mixed-replace; boundary=frame")
            self.send_header("Access-Control-Allow-Origin", "*")
            self.send_header("Cache-Control", "no-cache, private, no-store, must-revalidate")
            self.send_header("Pragma", "no-cache")
            self.send_header("Expires", "0")
            self.end_headers()

            if camera_engine is not None:
                camera_engine.active_mjpeg_clients += 1
                client_registered = True

            # Send immediate placeholder so WebView2 / browser immediately displays frame
            initial_placeholder = get_placeholder_jpeg("SSJ HOLOMOTION", "INITIALIZING CAMERA...")
            init_header = f"--frame\r\nContent-Type: image/jpeg\r\nContent-Length: {len(initial_placeholder)}\r\n\r\n".encode("utf-8")
            self.wfile.write(init_header + initial_placeholder + b"\r\n")

            # Wait up to 10 seconds for camera_engine to produce its first frame
            wait_start = time.time()
            while (camera_engine is None or camera_engine.current_frame_jpeg is None) and (time.time() - wait_start < 10.0):
                time.sleep(0.04)

            last_seq = -1
            while True:
                if camera_engine is None:
                    time.sleep(0.04)
                    continue
                if not client_registered:
                    camera_engine.active_mjpeg_clients += 1
                    client_registered = True
                if not camera_engine.is_running:
                    break

                frame_data = None
                with camera_engine.frame_condition:
                    if camera_engine.frame_seq == last_seq:
                        camera_engine.frame_condition.wait(timeout=0.04)
                    if camera_engine.frame_seq != last_seq:
                        frame_data = camera_engine.current_frame_jpeg
                        last_seq = camera_engine.frame_seq

                if frame_data is not None:
                    try:
                        # Single contiguous write prevents Nagle packet splitting
                        header = f"--frame\r\nContent-Type: image/jpeg\r\nContent-Length: {len(frame_data)}\r\n\r\n".encode("utf-8")
                        self.wfile.write(header + frame_data + b"\r\n")
                    except (ConnectionResetError, BrokenPipeError, ConnectionAbortedError, OSError):
                        break
        except Exception:
            return
        finally:
            if client_registered and camera_engine is not None:
                camera_engine.active_mjpeg_clients = max(0, camera_engine.active_mjpeg_clients - 1)


class SilentThreadingHTTPServer(ThreadingHTTPServer):
    allow_reuse_address = True
    def handle_error(self, request, client_address):
        pass


def _init_camera_async():
    global camera_engine
    _log_path = os.path.join(BASE_DIR, 'camera_init.log')
    with open(_log_path, 'w', encoding='utf-8') as f:
        f.write("[ServerApp] Starting _init_camera_async...\n")
        f.flush()
        try:
            best_idx = probe_best_camera()
            f.write(f"[ServerApp] Auto-probed best camera: {best_idx}\n")
            f.flush()
            camera_engine = VideoCameraEngine(camera_idx=best_idx)
            f.write(f"[ServerApp] Camera and vision engine ready! engine={camera_engine}\n")
            f.flush()
        except Exception as e:
            import traceback
            f.write(f"[ServerApp] Camera initialization error: {e}\n")
            f.write(traceback.format_exc())
            f.flush()


def start_server():
    global camera_engine
    print("="*65)
    print("  SSJ HOLOMOTION PRO - FULL STUDIO SERVER")
    print("="*65)

    server_address = ('127.0.0.1', PORT)
    httpd = SilentThreadingHTTPServer(server_address, StudioRequestHandler)
    print(f"\n [READY] Threaded Server listening at http://127.0.0.1:{PORT}")

    cam_thread = threading.Thread(target=_init_camera_async, daemon=True)
    cam_thread.start()

    print("="*65 + "\n")

    try:
        httpd.serve_forever()
    except (KeyboardInterrupt, Exception):
        print("\n[ServerApp] Shutting down gracefully...")
        if camera_engine is not None:
            camera_engine.is_running = False
        try:
            httpd.server_close()
        except Exception:
            pass


if __name__ == "__main__":
    start_server()
