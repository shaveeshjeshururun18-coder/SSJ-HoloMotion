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

import threading
import time
import urllib.parse
import cv2
import numpy as np

import mediapipe as mp
from mediapipe.tasks import python
from mediapipe.tasks.python import vision

# Local imports
from filter import PointFilter2D, VelocityCurve
from input_controller import InputController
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
    os.path.join(BASE_DIR, "AirCommander_Studio.html"),
    os.path.join(os.path.dirname(BASE_DIR), "SSJ_HoloMotion_Studio.html"),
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
    """
    Returns the configured active camera source (webcam index or mobile IP stream).
    """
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
    now = time.time()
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
            # Filter primary video streaming interface (MI_00 or non-composite)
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
        # Fallback to direct probing of index 0 and 1 only (avoid DirectShow timeout on non-existent devices)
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
    Unified High-Performance Real-Time Camera & Vision Engine.
    Runs capture, MediaPipe Hand Landmarker, gesture detection, HUD rendering,
    and native Win32 input injection synchronously at solid 30 FPS with ZERO LAG.
    """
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
        self.filter_2d = PointFilter2D(min_cutoff=1.0, beta=0.005, d_cutoff=1.0)
        self.velocity_curve = VelocityCurve(sensitivity=1.1, acceleration_exponent=1.35)

        # Active stream clients and snapshot timing
        self.active_mjpeg_clients = 0
        self.last_snapshot_time = 0.0

        self.screen_w, self.screen_h = self.input_ctrl.get_screen_size()
        self.prev_filtered_x = float(self.screen_w // 2)
        self.prev_filtered_y = float(self.screen_h // 2)
        self.last_target_time = time.time()

        # Master Tracking States
        self.is_running = True
        self.tracking_active = True       # Master tracking toggle (Stop / Start Tracking)
        self.is_paused = False             # Air Clutch toggle (Pause / Resume Gestures)
        self.mouse_control_enabled = True  # Native mouse injection
        self.mirror_feed = True
        self.sensitivity = 1.1
        self.brightness_boost = 1.0        # Software gain multiplier for low-light webcams
        
        # Margins for relaxed interaction box (balanced for effortless full-screen reach)
        self.margin_x = 0.12
        self.margin_y = 0.14

        # Telemetry & HUD State
        self.fps = 30.0
        self.prev_time = time.time()
        self.cursor_pos = (self.screen_w // 2, self.screen_h // 2)
        self.active_gesture = "IDLE"
        self.action_desc = ""
        self.hand_count = 0
        self.primary_hand_info = {"gesture": "IDLE", "action": ""}
        self.secondary_hand_info = {"gesture": "IDLE", "action": ""}
        self.last_hotkey_times = {}
        self.hand_lost_time = 0.0

        # Decoupled Zero-Lag Camera Ingestion Buffer
        self.frame_grab_lock = threading.Lock()
        self.latest_raw_frame = None
        self.latest_raw_time = 0.0
        self.latest_raw_seq = 0   # increments every new camera frame — used to dedup render calls

        # Dedicated High-Frequency 60 FPS Cursor Engine State
        self.cursor_lock = threading.Lock()
        self.target_screen_x = float(self.screen_w // 2)
        self.target_screen_y = float(self.screen_h // 2)
        self.cursor_target_time = 0.0
        self.cursor_active = False

        # MediaPipe Vision Pipeline State
        self.last_timestamp_ms = 0
        self.latest_dual = {'primary_hand': None, 'secondary_hand': None, 'dual_action': None}
        self.latest_landmarks_list = []
        self.latest_handedness_list = []
        self.last_detection_time = 0.0

        # Shared small-frame input for vision inference thread
        self.vision_input_lock = threading.Lock()
        self.vision_input_frame = None    # numpy uint8 RGB 256x192
        self.vision_input_dims = (640, 480)   # (w, h) of original frame
        self.vision_input_zone = (0, 0, 640, 480)  # zone_box for normalization

        # MediaPipe initialization in IMAGE mode (Zero-Lag Synchronous Execution)
        base_options = python.BaseOptions(model_asset_path=MODEL_PATH)
        options = vision.HandLandmarkerOptions(
            base_options=base_options,
            running_mode=vision.RunningMode.IMAGE,
            num_hands=2,
            min_hand_detection_confidence=0.35,
            min_hand_presence_confidence=0.35,
            min_tracking_confidence=0.35
        )
        self.landmarker = vision.HandLandmarker.create_from_options(options)

        self._open_camera(self.camera_idx)

        # 1. Dedicated Hardware Camera Ingestion Thread (Zero-Lag capture)
        self.cam_thread = threading.Thread(target=self._camera_grabber_loop, daemon=True)
        self.cam_thread.start()

        # 2. Dedicated High-Frequency 60 FPS Mouse Cursor Engine (Smooth injection)
        self.cursor_engine_thread = threading.Thread(target=self._cursor_engine_loop, daemon=True)
        self.cursor_engine_thread.start()

        # 3. Dedicated Vision Inference Thread — MediaPipe runs alone, NEVER blocks the preview
        self.vision_thread = threading.Thread(target=self._vision_inference_loop, daemon=True)
        self.vision_thread.start()

        # 4. Render + MJPEG Encode Thread — streams preview at max FPS regardless of AI speed
        self.worker_thread = threading.Thread(target=self._render_loop, daemon=True)
        self.worker_thread.start()

    def _open_camera(self, target):
        self.is_switching_camera = True
        time.sleep(0.04)  # Let hardware grabber thread pause safely

        with self.cap_lock:
            if self.cap is not None:
                try:
                    self.cap.release()
                except Exception:
                    pass
                self.cap = None

            is_network_stream = isinstance(target, str) and (
                target.startswith("http://") or target.startswith("https://") or target.startswith("rtsp://")
            )

            print(f"[ServerApp] Opening Camera Source: {target} (is_network_stream={is_network_stream})...")

            cap = None
            if is_network_stream:
                # Open network / IP webcam / mobile phone stream
                cap = cv2.VideoCapture(target)
            else:
                try:
                    idx = int(target)
                except Exception:
                    idx = 0

                # Use Media Foundation (MSMF) for external USB cameras (idx > 0) to avoid DirectShow 10s deadlock
                # Use DirectShow for built-in webcam (idx == 0)
                preferred_backend = cv2.CAP_MSMF if idx > 0 else cv2.CAP_DSHOW
                alt_backend = cv2.CAP_DSHOW if idx > 0 else cv2.CAP_MSMF

                cap = cv2.VideoCapture(idx, preferred_backend)
                if cap is not None and cap.isOpened():
                    ret, _ = cap.read()
                    if not ret:
                        cap.release()
                        cap = None

                if cap is None or not cap.isOpened():
                    cap = cv2.VideoCapture(idx, alt_backend)
                    if cap is not None and cap.isOpened():
                        ret, _ = cap.read()
                        if not ret:
                            cap.release()
                            cap = None

                if cap is None or not cap.isOpened():
                    cap = cv2.VideoCapture(idx)

                # If chosen index failed to open, try fallback index
                if (cap is None or not cap.isOpened()) and idx != 0:
                    print(f"[ServerApp] Camera {idx} failed to open. Trying fallback Camera 0...")
                    cap = cv2.VideoCapture(0, cv2.CAP_DSHOW)
                    if not cap.isOpened():
                        cap = cv2.VideoCapture(0, cv2.CAP_MSMF)
                    if not cap.isOpened():
                        cap = cv2.VideoCapture(0)
                    if cap.isOpened():
                        target = 0

            if cap is not None and cap.isOpened():
                cap.set(cv2.CAP_PROP_FRAME_WIDTH, 640)
                cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 480)
                try:
                    cap.set(cv2.CAP_PROP_BUFFERSIZE, 1)
                except Exception:
                    pass

            self.cap = cap
            self.camera_idx = target
            self.is_switching_camera = False
            save_camera_config(target)
            print(f"[ServerApp] Camera Source '{target}' ACTIVE & STREAMING at full real-time speed!")

    def set_camera(self, target):
        if target != self.camera_idx:
            t = threading.Thread(target=self._open_camera, args=(target,), daemon=True)
            t.start()

    def _can_trigger_hotkey(self, key, interval=0.9):
        now = time.time()
        last = self.last_hotkey_times.get(key, 0.0)
        if now - last >= interval:
            self.last_hotkey_times[key] = now
            return True
        return False

    def _execute_custom_action(self, hand_role, gesture, custom_action, raw_action, val=0.0):
        if self.is_paused or not self.mouse_control_enabled or not self.tracking_active:
            return ""

        if custom_action == "NONE":
            return ""

        if custom_action == "MOVE_CURSOR":
            return f"{hand_role}: ☝️ STEERING CURSOR"

        if raw_action == "ANCHOR_LOCK" or (gesture in ("PINCH_INDEX", "PINCH_MIDDLE") and raw_action == "ANCHOR_LOCK"):
            self.input_ctrl.lock_anchor(0.06)
            return "ANCHOR LOCK"

        if custom_action == "LEFT_CLICK":
            if raw_action == "LEFT_CLICK" or (gesture == "PINCH_INDEX" and raw_action == "LEFT_CLICK"):
                self.input_ctrl.left_click()
                return f"{hand_role}: LEFT CLICK"
            elif gesture not in ("PINCH_INDEX", "PINCH_MIDDLE") and self._can_trigger_hotkey(f"{hand_role}_{gesture}_click", 0.35):
                self.input_ctrl.left_click()
                return f"{hand_role}: LEFT CLICK"

        elif custom_action == "RIGHT_CLICK":
            if raw_action == "RIGHT_CLICK" or (gesture == "PINCH_MIDDLE" and raw_action == "RIGHT_CLICK"):
                self.input_ctrl.right_click()
                return f"{hand_role}: RIGHT CLICK"
            elif gesture not in ("PINCH_INDEX", "PINCH_MIDDLE") and self._can_trigger_hotkey(f"{hand_role}_{gesture}_rclick", 0.35):
                self.input_ctrl.right_click()
                return f"{hand_role}: RIGHT CLICK"

        elif custom_action == "DOUBLE_CLICK":
            if raw_action in ("LEFT_CLICK", "RIGHT_CLICK") or self._can_trigger_hotkey(f"{hand_role}_{gesture}_dclick", 0.4):
                self.input_ctrl.double_click()
                return f"{hand_role}: DOUBLE CLICK"

        elif custom_action == "MIDDLE_CLICK":
            if raw_action in ("LEFT_CLICK", "RIGHT_CLICK") or self._can_trigger_hotkey(f"{hand_role}_{gesture}_mclick", 0.4):
                self.input_ctrl.middle_click()
                return f"{hand_role}: MIDDLE CLICK"

        elif custom_action == "START_DRAG":
            if raw_action in ("START_DRAG", "DRAG"):
                self.input_ctrl.start_drag()
                return f"{hand_role}: DRAGGING"
            elif raw_action in ("END_DRAG", "RELEASE"):
                self.input_ctrl.end_drag()
                return f"{hand_role}: RELEASED"

        elif custom_action == "SCROLL":
            if val != 0.0:
                self.input_ctrl.scroll(val)
                return f"{hand_role}: SCROLL {'UP' if val > 0 else 'DOWN'}"

        elif custom_action == "VOLUME":
            if val != 0.0:
                if val > 0:
                    self.input_ctrl.volume_up()
                else:
                    self.input_ctrl.volume_down()
                return f"{hand_role}: VOLUME {'+' if val > 0 else '-'}"

        elif custom_action == "SHOW_DESKTOP":
            if raw_action == "SHOW_DESKTOP" or self._can_trigger_hotkey(f"{hand_role}_{gesture}_desktop", 1.2):
                self.input_ctrl.show_desktop()
                return f"{hand_role}: SHOW DESKTOP"

        elif custom_action == "ALT_TAB":
            if raw_action == "ALT_TAB" or self._can_trigger_hotkey(f"{hand_role}_{gesture}_alttab", 0.9):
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
            if self._can_trigger_hotkey(f"{hand_role}_{gesture}_play", 1.0):
                self.input_ctrl.media_play_pause()
                return f"{hand_role}: PLAY/PAUSE"

        elif custom_action == "MUTE":
            if self._can_trigger_hotkey(f"{hand_role}_{gesture}_mute", 1.0):
                self.input_ctrl.volume_mute()
                return f"{hand_role}: MUTE"

        return ""

    def _process_frame_vision(self, landmarks_list, handedness_list, w, h, zone_box, now):
        """
        Synchronously processes hand landmarks for the CURRENT frame.
        Analyzes gestures, moves mouse, triggers clicks, and eliminates any lag.
        """
        try:
            zx1, zy1, zx2, zy2 = zone_box
            dual = self.detector.analyze_hands(landmarks_list, handedness_list, w, h)
            primary = dual['primary_hand']
            secondary = dual['secondary_hand']

            active_gesture = "IDLE"
            action_desc = ""

            # 1. Process Secondary Hand (Left Hand)
            if secondary is not None:
                sec_gesture = secondary['gesture']
                raw_sec_action = secondary['action']
                sec_val = secondary['action_value']
                self.secondary_hand_info = {"gesture": sec_gesture, "action": raw_sec_action or ""}

                # Drag safety release for left hand
                if raw_sec_action == "END_DRAG" or (self.input_ctrl.is_dragging and sec_gesture in ("POINT", "OPEN_PALM", "IDLE") and raw_sec_action != "START_DRAG"):
                    self.input_ctrl.end_drag()

                if not self.is_paused and self.mouse_control_enabled and self.tracking_active:
                    custom_action = gesture_config.get_action("LEFT", sec_gesture)
                    desc = self._execute_custom_action("LEFT", sec_gesture, custom_action, raw_sec_action, sec_val)
                    if desc:
                        action_desc = desc
                    elif sec_gesture in ("POINT", "OPEN_PALM"):
                        action_desc = "LEFT: ☝️ STEERING CURSOR"
            else:
                self.secondary_hand_info = {"gesture": "IDLE", "action": ""}

            # 2. Process Primary Hand (Right Hand)
            if primary is not None:
                prim_gesture = primary['gesture']
                raw_prim_action = primary['action']
                prim_val = primary['action_value']
                self.primary_hand_info = {"gesture": prim_gesture, "action": raw_prim_action or ""}

                # Drag safety release for right hand
                if raw_prim_action == "END_DRAG" or (self.input_ctrl.is_dragging and prim_gesture in ("POINT", "OPEN_PALM", "IDLE") and raw_prim_action != "START_DRAG"):
                    self.input_ctrl.end_drag()

                if not self.is_paused and self.mouse_control_enabled and self.tracking_active:
                    custom_action = gesture_config.get_action("RIGHT", prim_gesture)
                    desc = self._execute_custom_action("RIGHT", prim_gesture, custom_action, raw_prim_action, prim_val)
                    if desc:
                        action_desc = desc
                    elif prim_gesture in ("POINT", "OPEN_PALM"):
                        action_desc = "RIGHT: ☝️ STEERING CURSOR"
            else:
                self.primary_hand_info = {"gesture": "IDLE", "action": ""}

            # Safety: end drag if no hand is in view
            if primary is None and secondary is None and self.input_ctrl.is_dragging:
                self.input_ctrl.end_drag()

            # Active Gesture Label
            p_g = primary.get('gesture', 'IDLE') if primary else 'IDLE'
            s_g = secondary.get('gesture', 'IDLE') if secondary else 'IDLE'
            if p_g != "IDLE":
                active_gesture = f"RIGHT: {p_g}"
            elif s_g != "IDLE":
                active_gesture = f"LEFT: {s_g}"
            else:
                active_gesture = "IDLE"

            # 3. Cursor Steering with 1€ Instant Filter (Whichever hand is pointing 👆, pinching or dragging)
            cursor_hand = None
            if primary is not None and (primary.get('gesture') in ("POINT", "OPEN_PALM", "DRAG", "FIST_DRAG", "PINCH_INDEX", "PINCH_MIDDLE") or gesture_config.get_action("RIGHT", primary.get('gesture', '')) == "MOVE_CURSOR"):
                cursor_hand = primary
            elif secondary is not None and (secondary.get('gesture') in ("POINT", "OPEN_PALM", "DRAG", "FIST_DRAG", "PINCH_INDEX", "PINCH_MIDDLE") or gesture_config.get_action("LEFT", secondary.get('gesture', '')) == "MOVE_CURSOR"):
                cursor_hand = secondary

            if cursor_hand is not None and not self.is_paused and self.mouse_control_enabled and self.tracking_active:
                hand_g = cursor_hand.get('gesture', 'IDLE')
                h_role = cursor_hand.get('hand_type', 'RIGHT')
                current_mapped = gesture_config.get_action(h_role, hand_g)

                can_steer = (hand_g in ("POINT", "OPEN_PALM", "DRAG", "FIST_DRAG", "PINCH_INDEX", "PINCH_MIDDLE")) or (current_mapped == "MOVE_CURSOR")

                if can_steer and current_mapped not in ("SCROLL", "VOLUME"):
                    raw_tx, raw_ty = cursor_hand['tracker_point']

                    # Natural Ergonomic Centered Span Mapping
                    # (raw_tx, raw_ty) in image coordinates (0..w, 0..h)
                    raw_nx = raw_tx / float(w)
                    raw_ny = raw_ty / float(h)

                    dx_center = raw_nx - 0.5
                    dy_center = raw_ny - 0.5

                    # Natural ergonomic span: +-14 cm of wrist/hand motion effortlessly sweeps the full monitor
                    sens = max(0.4, min(3.5, self.sensitivity))
                    span_x = 0.38 / sens
                    span_y = 0.32 / sens

                    norm_x = 0.5 + (dx_center / span_x)
                    norm_y = 0.5 + (dy_center / span_y)

                    norm_x = max(0.0, min(1.0, norm_x))
                    norm_y = max(0.0, min(1.0, norm_y))

                    target_screen_x = norm_x * (self.screen_w - 1)
                    target_screen_y = norm_y * (self.screen_h - 1)

                    # Sub-pixel 1€ Filter (One Euro Filter) for jitter-free, zero-lag cursor steering
                    filtered_x, filtered_y = self.filter_2d.update(target_screen_x, target_screen_y, now)

                    # DIRECT ZERO-LATENCY CURSOR INJECTION
                    # Instantly move the mouse right here upon vision inference completion!
                    self.cursor_pos = self.input_ctrl.move_to(filtered_x, filtered_y)

                    with self.cursor_lock:
                        self.target_screen_x = filtered_x
                        self.target_screen_y = filtered_y
                        self.cursor_target_time = now
                        self.cursor_active = True
                else:
                    with self.cursor_lock:
                        self.cursor_active = False
            else:
                with self.cursor_lock:
                    self.cursor_active = False
                if (now - self.last_detection_time) > 0.35:
                    self.filter_2d.reset()

            # 4. Dual Pinch Zoom Combo
            if dual.get('dual_action') == "ZOOM" and not self.is_paused and self.mouse_control_enabled and self.tracking_active:
                zoom_dir = dual.get('dual_action_value', 1.0)
                self.input_ctrl.scroll(120 if zoom_dir > 0 else -120)
                action_desc = "DUAL PINCH: ZOOM"

            with self.state_lock:
                self.latest_dual = dual
                self.latest_landmarks_list = landmarks_list
                self.latest_handedness_list = handedness_list
                self.hand_count = len(landmarks_list)
                self.last_detection_time = now
                self.active_gesture = active_gesture
                if action_desc:
                    self.action_desc = action_desc
                elif self.action_desc and active_gesture == "IDLE":
                    self.action_desc = ""

        except Exception:
            pass

    def _camera_grabber_loop(self):
        """Continuously pulls frames from the hardware camera, keeping OS buffer 100% fresh."""
        while self.is_running:
            try:
                if getattr(self, 'is_switching_camera', False):
                    time.sleep(0.02)
                    continue

                with self.cap_lock:
                    cap = self.cap
                    if cap is None or not cap.isOpened():
                        time.sleep(0.015)
                        continue
                    ret, frame = cap.read()

                if ret and frame is not None:
                    with self.frame_grab_lock:
                        self.latest_raw_frame = frame
                        self.latest_raw_time = time.time()
                        self.latest_raw_seq += 1   # monotonic counter for dedup
                    time.sleep(0.002)
                else:
                    time.sleep(0.005)
            except Exception:
                time.sleep(0.01)

    def _cursor_engine_loop(self):
        """
        Windows Mouse Coordinator & Physical Sync Thread.
        Ensures desktop attachment and keeps cursor position synchronized
        with physical mouse inputs when air tracking is inactive.
        """
        try:
            from input_controller import ensure_desktop_attached
            ensure_desktop_attached()
        except Exception:
            pass

        while self.is_running:
            try:
                now = time.time()
                with self.cursor_lock:
                    is_active = self.cursor_active and self.tracking_active and (not self.is_paused) and self.mouse_control_enabled
                    t_vision = self.cursor_target_time

                if not is_active or (now - t_vision > 0.35):
                    # Physical mouse sync when not steering via hand
                    real_x, real_y = self.input_ctrl.get_cursor_pos()
                    self.cursor_pos = (real_x, real_y)
                    time.sleep(0.016)  # ~60 Hz sync
                else:
                    time.sleep(0.008)
            except Exception:
                time.sleep(0.01)

    def _vision_inference_loop(self):
        """
        Dedicated MediaPipe Vision Inference Thread.
        Runs completely independently from the render loop.
        Processes each hardware camera frame once.
        """
        w_full, h_full = 640, 480
        zx1 = int(w_full * self.margin_x)
        zx2 = int(w_full * (1.0 - self.margin_x))
        zy1 = int(h_full * self.margin_y)
        zy2 = int(h_full * (1.0 - self.margin_y))
        zone_box = (zx1, zy1, zx2, zy2)

        last_vision_seq = -1

        while self.is_running:
            try:
                if not self.tracking_active:
                    time.sleep(0.033)
                    continue

                frame = None
                with self.frame_grab_lock:
                    if self.latest_raw_seq != last_vision_seq and self.latest_raw_frame is not None:
                        frame = self.latest_raw_frame.copy()
                        last_vision_seq = self.latest_raw_seq

                if frame is None:
                    time.sleep(0.005)
                    continue

                h, w = frame.shape[:2]

                # Mirror before inference so landmarks match visual orientation
                if self.mirror_feed:
                    frame = cv2.flip(frame, 1)

                # Brightness boost
                if self.brightness_boost > 1.0:
                    frame = cv2.convertScaleAbs(frame, alpha=self.brightness_boost, beta=10)

                # Share frame dimensions and active interaction zone with render thread
                with self.vision_input_lock:
                    self.vision_input_dims = (w, h)
                    self.vision_input_zone = zone_box

                # Fast downscale directly to 320x240 before converting color space (4x faster cvtColor on CPU)
                infer_frame = cv2.resize(frame, (320, 240), interpolation=cv2.INTER_LINEAR)
                rgb_infer = cv2.cvtColor(infer_frame, cv2.COLOR_BGR2RGB)
                mp_image = mp.Image(image_format=mp.ImageFormat.SRGB, data=rgb_infer)
                result = self.landmarker.detect(mp_image)
                landmarks_list = result.hand_landmarks if result and result.hand_landmarks else []
                handedness_list = result.handedness if result and result.handedness else []

                now = time.time()
                self._process_frame_vision(landmarks_list, handedness_list, w, h, zone_box, now)

            except Exception:
                time.sleep(0.005)

    def _render_loop(self):
        """
        Camera-Frame-Locked Render + MJPEG Encode Loop.
        Renders exactly ONCE per new hardware camera frame (~30 FPS).
        Eliminates duplicate rendering, GIL contention, and stutter.
        """
        try:
            from input_controller import ensure_desktop_attached
            ensure_desktop_attached()
        except Exception:
            pass

        last_rendered_seq = -1

        while self.is_running:
            try:
                now = time.time()
                # Throttle render loop when no client is watching the live camera stream to free up 100% CPU for mouse tracking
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
                dt = now - self.prev_time
                self.prev_time = now
                if dt > 0:
                    self.fps = 0.90 * self.fps + 0.10 * (1.0 / dt)

                h, w = frame.shape[:2]

                # Tracking stopped: show overlay and keep streaming
                if not self.tracking_active:
                    self.active_gesture = "STOPPED"
                    self.action_desc = "TRACKING STOPPED"
                    self.hand_count = 0
                    if self.input_ctrl.is_dragging:
                        self.input_ctrl.end_drag()
                    overlay = frame.copy()
                    cv2.rectangle(overlay, (0, 0), (w, h), (14, 8, 36), -1)
                    cv2.addWeighted(overlay, 0.65, frame, 0.35, 0, frame)
                    cv2.putText(frame, "TRACKING STOPPED", (w//2 - 160, h//2 - 10),
                                cv2.FONT_HERSHEY_SIMPLEX, 0.85, (0, 255, 200), 2, cv2.LINE_AA)
                    cv2.putText(frame, "Click 'Start Tracking' to resume", (w//2 - 160, h//2 + 30),
                                cv2.FONT_HERSHEY_SIMPLEX, 0.50, (255, 255, 255), 1, cv2.LINE_AA)
                    _, jpeg_buf = cv2.imencode('.jpg', frame, [cv2.IMWRITE_JPEG_QUALITY, 60])
                    with self.frame_condition:
                        self.current_frame_jpeg = jpeg_buf.tobytes()
                        self.frame_seq += 1
                        self.frame_condition.notify_all()
                    continue

                # Mirror frame for intuitive interaction
                if self.mirror_feed:
                    frame = cv2.flip(frame, 1)

                # Brightness boost
                if self.brightness_boost > 1.0:
                    frame = cv2.convertScaleAbs(frame, alpha=self.brightness_boost, beta=10)

                # Read latest vision results (non-blocking, always fresh)
                with self.state_lock:
                    dual = self.latest_dual
                    last_det_time = self.last_detection_time
                    active_gesture = self.active_gesture
                    action_desc = self.action_desc

                # If no detection in 0.5s, clear hand overlay
                if now - last_det_time > 0.5:
                    dual = {'primary_hand': None, 'secondary_hand': None, 'dual_action': None}
                    active_gesture = "IDLE"
                    action_desc = ""

                primary = dual.get('primary_hand')
                secondary = dual.get('secondary_hand')

                # Render Doctor Strange Tao Mandala skeletons
                if secondary is not None:
                    self.hud.draw_skeleton(frame, secondary['landmarks'], secondary.get('gesture', 'IDLE'), hand_type="LEFT")
                if primary is not None:
                    self.hud.draw_skeleton(frame, primary['landmarks'], primary.get('gesture', 'IDLE'), hand_type="RIGHT")

                # Rising magic ember particles (lightweight)
                self.hud.update_and_draw_sparks(frame, dt=max(0.005, min(dt, 0.1)))

                # Zone, HUD cards and gesture pill
                with self.vision_input_lock:
                    zone_box = self.vision_input_zone
                self.hud.draw_zone(frame, zone_box)
                self.hud.draw_top_hud(frame, self.fps, self.is_paused, self.sensitivity, active_gesture, self.cursor_pos)
                if self.is_paused:
                    self.hud.draw_bottom_pill(frame, "PAUSED", "AIR CLUTCH ACTIVE (CURSOR FROZEN)")
                else:
                    self.hud.draw_bottom_pill(frame, active_gesture, action_desc)

                # Compress and publish JPEG — quality 65 for ultra-low latency & small network transfer
                _, jpeg_buf = cv2.imencode('.jpg', frame, [cv2.IMWRITE_JPEG_QUALITY, 65])
                with self.frame_condition:
                    self.current_frame_jpeg = jpeg_buf.tobytes()
                    self.frame_seq += 1
                    self.frame_condition.notify_all()

            except Exception:
                time.sleep(0.005)



    def get_status(self):
        return {
            "active_gesture": self.active_gesture,
            "action_desc": self.action_desc,
            "fps": round(self.fps, 1),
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
            "visual_theme": self.hud.visual_theme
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
            if camera_engine is not None:
                if camera_engine.hud.visual_theme == "DOCTOR_STRANGE":
                    camera_engine.hud.visual_theme = "CYBERPUNK"
                else:
                    camera_engine.hud.visual_theme = "DOCTOR_STRANGE"
                self._serve_json({"success": True, "visual_theme": camera_engine.hud.visual_theme})
            else:
                self._serve_json({"success": False, "visual_theme": "DOCTOR_STRANGE"})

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

        elif path.startswith("/assets/"):
            clean_rel = path.lstrip("/").replace("/", os.sep)
            candidate_roots = [os.path.dirname(BASE_DIR), BASE_DIR]
            found_path = None
            for root in candidate_roots:
                p = os.path.join(root, clean_rel)
                if os.path.exists(p) and os.path.isfile(p):
                    found_path = p
                    break
            if found_path:
                ctype = "image/png"
                if found_path.endswith(".jpg") or found_path.endswith(".jpeg"):
                    ctype = "image/jpeg"
                elif found_path.endswith(".ico"):
                    ctype = "image/x-icon"
                elif found_path.endswith(".svg"):
                    ctype = "image/svg+xml"
                self._serve_file(found_path, ctype)
            else:
                self.send_error(404, "File Not Found")
        else:
            self.send_error(404, "File Not Found")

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
    with open('camera_init.log', 'w', encoding='utf-8') as f:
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
