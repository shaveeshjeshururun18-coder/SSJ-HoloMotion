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
import secrets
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
try:
    from PIL import ImageGrab
except Exception:
    ImageGrab = None

import mediapipe as mp
from mediapipe.tasks import python
from mediapipe.tasks.python import vision

# Local imports
from filter import CursorPipeline, PointFilter2D, VelocityCurve
from input_controller import InputController, ensure_desktop_attached
from gesture_detector import HandGestureDetector
from hud_renderer import ModernHUDRenderer
from gesture_config import gesture_config, AVAILABLE_ACTIONS, AVAILABLE_GESTURES
from camera_devices import (
    discover_adb_usb_devices,
    discover_video_cameras,
    is_virtual_camera_name,
    is_virtual_camera_standby_frame,
    probe_network_stream_hint,
    resolve_dshow_camera_index,
)

PORT = 8766
_fallback_input_ctrl = None
_fallback_input_lock = threading.Lock()


def _get_input_ctrl():
    """Return active camera_engine.input_ctrl or a lightweight fallback InputController."""
    global _fallback_input_ctrl
    if camera_engine is not None and getattr(camera_engine, "input_ctrl", None) is not None:
        return camera_engine.input_ctrl
    with _fallback_input_lock:
        if _fallback_input_ctrl is None:
            _fallback_input_ctrl = InputController(start_sound_thread=False)
        return _fallback_input_ctrl


def _get_local_ips():
    """Return non-loopback IPv4 addresses for LAN mobile connections."""
    ips = []
    try:
        hostname = socket.gethostname()
        for info in socket.getaddrinfo(hostname, None, socket.AF_INET):
            ip = info[4][0]
            if ip and not ip.startswith("127.") and ip not in ips:
                ips.append(ip)
    except Exception:
        pass
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        if ip and not ip.startswith("127.") and ip not in ips:
            ips.insert(0, ip)
    except Exception:
        pass
    return ips


_pair_lock = threading.Lock()
_pair_state = {
    "code": f"{secrets.randbelow(900000) + 100000}",
    "devices": [],
}


def _get_pair_payload(regenerate=False):
    with _pair_lock:
        if regenerate:
            _pair_state["code"] = f"{secrets.randbelow(900000) + 100000}"
        code = _pair_state["code"]
        devices = list(_pair_state["devices"])
    ips = _get_local_ips()
    primary_ip = ips[0] if ips else "127.0.0.1"
    host = f"{primary_ip}:{PORT}"
    return {
        "success": True,
        "code": code,
        "host": host,
        "ips": ips,
        "port": PORT,
        "pair_url": f"http://{host}/pair?code={code}",
        "mobile_url": f"http://{host}/mobile?code={code}",
        "paired_devices": devices,
    }


def _verify_pair_code(req_code, client_ip="", device_name="Mobile Device"):
    cleaned = str(req_code or "").strip()
    with _pair_lock:
        if cleaned != _pair_state["code"]:
            return False, None
        entry = {
            "ip": client_ip or "unknown",
            "name": (device_name or "Mobile Device")[:40],
            "paired_at": time.strftime("%H:%M:%S"),
        }
        _pair_state["devices"] = [
            d for d in _pair_state["devices"] if d.get("ip") != entry["ip"]
        ][-9:] + [entry]
        return True, entry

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
MOBILE_HTML_PATH = next(
    (
        p for p in (
            os.path.join(BASE_DIR, "SSJ_HoloMotion_Mobile.html"),
            os.path.join(os.path.dirname(BASE_DIR), "SSJ_HoloMotion_Mobile.html"),
        )
        if os.path.exists(p)
    ),
    os.path.join(BASE_DIR, "SSJ_HoloMotion_Mobile.html"),
)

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
_device_snapshot_cache = {}
_device_snapshot_lock = threading.Lock()


def get_available_cameras(force_refresh=False):
    global _cached_cameras, _last_camera_scan
    now = time.perf_counter()
    if not force_refresh and (now - _last_camera_scan < 5.0) and _cached_cameras:
        return _cached_cameras

    found = discover_video_cameras(cv2_module=cv2)
    _cached_cameras = found
    _last_camera_scan = now
    return _cached_cameras


def _capture_frame_from_backend(open_fn, timeout_sec=5.0, max_reads=8):
    """
    Safely opens a VideoCapture in a daemon thread with timeout and reads up to
    `max_reads` frames, preferring the first non-standby real image frame.
    Never calls cap.set() before cap.read() so MSMF drivers never fail ReadSample().
    """
    box = {}

    def _worker():
        cap = None
        try:
            cap = open_fn()
            if cap is not None and cap.isOpened():
                last_valid = None
                for _ in range(max_reads):
                    ok, f = cap.read()
                    if ok and f is not None and f.size > 0:
                        last_valid = f
                        if not is_virtual_camera_standby_frame(f):
                            box["frame"] = f
                            return
                    time.sleep(0.025)
                if last_valid is not None:
                    box["frame"] = last_valid
        except Exception:
            pass
        finally:
            if cap is not None:
                try:
                    cap.release()
                except Exception:
                    pass

    t = threading.Thread(target=_worker, daemon=True)
    t.start()
    t.join(timeout_sec)
    return box.get("frame")


def _encode_snapshot_jpeg(frame):
    """Resizes oversized frames to max 640px wide and encodes as JPEG."""
    if frame is None or getattr(frame, "size", 0) == 0:
        return None
    h, w = frame.shape[:2]
    if w > 640 and h > 0:
        new_h = max(1, int(round(h * (640.0 / w))))
        frame = cv2.resize(frame, (640, new_h), interpolation=cv2.INTER_AREA)
    ok, buf = cv2.imencode(".jpg", frame, [int(cv2.IMWRITE_JPEG_QUALITY), 85])
    return buf.tobytes() if ok else None


def capture_device_snapshot_jpeg(cam_idx, force_refresh=False):
    """
    Returns a real JPEG snapshot for any requested camera index or stream target.
    - If cam_idx is the currently active camera (or active mobile push), returns
      camera_engine's live JPEG frame directly (never opens a duplicate VideoCapture).
    - For inactive local/virtual cameras, tries MSMF -> DSHOW (name-matched) -> CAP_ANY
      with bounded timeouts and standby-frame skipping.
    - Only caches real captured frames (never caches placeholder fallbacks).
    """
    raw_key = str(cam_idx).strip() if cam_idx is not None else ""

    if camera_engine is not None:
        is_active_match = str(camera_engine.camera_idx) == raw_key
        is_mobile_push = (
            raw_key == "mobile_stream"
            and (time.perf_counter() - getattr(camera_engine, "last_mobile_push_time", 0.0)) < 5.0
        )
        if is_active_match or is_mobile_push:
            live_jpeg = getattr(camera_engine, "current_frame_jpeg", None)
            if live_jpeg:
                return live_jpeg
            live_frame = getattr(camera_engine, "current_frame", None)
            encoded = _encode_snapshot_jpeg(live_frame)
            if encoded:
                return encoded
            return get_placeholder_jpeg(f"CAMERA {raw_key}", "STARTING LIVE FEED...")

    if raw_key.lower().startswith(("http://", "https://", "rtsp://")):
        frame = _capture_frame_from_backend(lambda: cv2.VideoCapture(raw_key), timeout_sec=4.0, max_reads=4)
        encoded = _encode_snapshot_jpeg(frame)
        if encoded:
            return encoded
        return get_placeholder_jpeg("MOBILE STREAM", "WAITING FOR STREAM...")

    try:
        idx_int = int(raw_key)
    except (TypeError, ValueError):
        return get_placeholder_jpeg("DEVICE PREVIEW", "READY TO CONNECT")

    now = time.perf_counter()
    with _device_snapshot_lock:
        if force_refresh:
            _device_snapshot_cache.pop(idx_int, None)
        else:
            cached = _device_snapshot_cache.get(idx_int)
            if cached and (now - cached[0] < 4.0):
                return cached[1]

        cams = get_available_cameras(force_refresh=False)
        cam_by_idx = {c.get("idx"): c for c in cams}
        selected = cam_by_idx.get(idx_int)
        cam_name = selected.get("raw_name", "") if selected else ""

        frame = None
        if os.name == "nt":
            frame = _capture_frame_from_backend(lambda: cv2.VideoCapture(idx_int, cv2.CAP_MSMF), timeout_sec=5.0)
            if frame is None:
                dshow_idx = resolve_dshow_camera_index(cam_name) if cam_name else idx_int
                if dshow_idx is not None:
                    frame = _capture_frame_from_backend(lambda: cv2.VideoCapture(dshow_idx, cv2.CAP_DSHOW), timeout_sec=5.0)
        if frame is None:
            frame = _capture_frame_from_backend(lambda: cv2.VideoCapture(idx_int, cv2.CAP_ANY), timeout_sec=5.0)

        jpeg_bytes = _encode_snapshot_jpeg(frame)
        if jpeg_bytes:
            _device_snapshot_cache[idx_int] = (now, jpeg_bytes)
            return jpeg_bytes

        return get_placeholder_jpeg(f"CAMERA {idx_int}", "READY TO CONNECT")


class VideoCameraEngine:
    """
    Low-Latency Decoupled Camera, MediaPipe VIDEO-Mode Inference, and 120 Hz Cursor Engine.

    Pipeline:
    1. _camera_grabber_loop: MJPG 640x480 @ 30-60 FPS, BUFFERSIZE=1, monotonic timestamps.
    2. _vision_inference_loop: Low-latency (up to 480px wide) MediaPipe RunningMode.VIDEO
       with strictly monotonic timestamp_ms -> handedness + temporal gesture state machine ->
       normalized CursorPipeline (isotropic 1€ + VelocityCurve + 2D Kalman).
    3. _cursor_engine_loop: Dedicated 120 Hz Win32 cursor injector bridging 30 FPS vision
       to silky 60-144 Hz motion with bounded lead prediction and 140 ms dropped-frame holdover.
    4. _render_loop: Independent MJPEG HUD preview thread (zero impact on cursor latency).
    """

    CURSOR_TICK_HZ = 120.0
    # The CPU hand model measured ~50 ms at 640px on this machine.  480px keeps
    # fingertip tracking accurate while restoring headroom for Chrome and other
    # foreground apps to run without starving the cursor pipeline.
    MAX_INFER_WIDTH = 416
    # The preview is informational; tracking and native cursor injection take
    # priority.  Cap expensive HUD/JPEG work so a background preview cannot steal
    # processing time from MediaPipe.
    PREVIEW_MAX_FPS = 12.0
    HAND_HOLDOVER_S = 0.22

    def __init__(self, camera_idx=None):
        if camera_idx is None:
            camera_idx = probe_best_camera()
        self.camera_idx = camera_idx
        self.is_switching_camera = False
        self.last_mobile_push_time = 0.0
        # Expose an honest connection state to the Mobile Setup screen.  A URL
        # being accepted is not the same thing as a phone camera delivering
        # video frames, so these are deliberately separate from camera_idx.
        self.camera_connection_state = "STARTING"
        self.camera_connection_message = "Starting camera service"
        self.camera_requested_source = camera_idx
        self.camera_last_frame_monotonic = 0.0
        self.active_camera_name = ""
        self.active_camera_is_virtual = False
        self.standby_frame_streak = 0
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
            min_cutoff=0.95,
            beta=10.5,
            d_cutoff=1.2,
            deadzone=0.0024,
            # Keep lead bounded to eliminate vertical overshoot/jerking while
            # preserving smooth 120 Hz inter-frame interpolation.
            max_lead_s=0.055,
            holdover_s=self.HAND_HOLDOVER_S,
            aspect_ratio=float(self.screen_w) / max(1.0, float(self.screen_h)),
        )
        # Keep backward-compatible attributes
        self.filter_2d = self.cursor_pipeline.filter_2d
        self.velocity_curve = self.cursor_pipeline.velocity_curve

        # Active stream clients and snapshot timing
        self.active_mjpeg_clients = 0
        self.last_snapshot_time = 0.0
        self.next_preview_time = 0.0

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
        self.primary_hand_info = {"gesture": "IDLE", "action": "", "fingers": {}}
        self.secondary_hand_info = {"gesture": "IDLE", "action": "", "fingers": {}}
        self.raw_hand_pos = None
        self.hand_scale = 0.0
        self.finger_count_total = 0
        self.ten_finger_mode = True
        self.air_pad_enabled = False
        self.air_pad_synth = False
        self.air_pad_last_hit = ""
        self.air_pad_bindings = {
            "1": "PLAY_PAUSE",
            "2": "PREV_TRACK",
            "3": "NEXT_TRACK",
            "4": "VOL_DOWN",
            "5": "VOL_UP",
            "6": "CTRL+C",
            "7": "CTRL+V",
            "8": "CTRL+Z",
            "9": "WIN+SHIFT+S",
            "10": "WIN+D",
        }
        self._prev_finger_states = {}
        self._air_pad_cooldowns = {}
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
                    # Phone-camera feeds can be more compressed or brightly lit
                    # than a direct webcam.  A slightly more forgiving entry
                    # threshold gets the first hand lock reliably; temporal
                    # gesture filtering still prevents accidental actions.
                    min_hand_detection_confidence=0.38,
                    min_hand_presence_confidence=0.38,
                    min_tracking_confidence=0.35,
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
            min_hand_detection_confidence=0.38,
            min_hand_presence_confidence=0.38,
            min_tracking_confidence=0.38,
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
        elif is_msmf:
            # Safe post-first-read MSMF tuning: keep driver queue at 1 frame and
            # request 30 FPS so webcams (like Logi C310) don't lock at 5 FPS.
            try:
                cap.set(cv2.CAP_PROP_BUFFERSIZE, 1)
            except Exception:
                pass
            try:
                cap.set(cv2.CAP_PROP_FPS, 30)
            except Exception:
                pass
            try:
                cap.set(cv2.CAP_PROP_AUTOFOCUS, 0)
            except Exception:
                pass

        actual_w = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH) or 640)
        actual_h = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT) or 480)
        actual_fps = float(cap.get(cv2.CAP_PROP_FPS) or 30.0)
        fourcc_int = int(cap.get(cv2.CAP_PROP_FOURCC) or 0)
        fourcc_str = "".join(chr((fourcc_int >> (8 * i)) & 0xFF) for i in range(4)).strip()
        self.camera_negotiated_info = f"{actual_w}x{actual_h}@{actual_fps:.0f}fps ({fourcc_str or 'RAW'})"
        print(f"[ServerApp] Negotiated capture format: {self.camera_negotiated_info}")

    def _open_local_capture(self, idx, cam_name=""):
        """
        Opens a local/virtual camera by Media Foundation index first, and only
        falls back to DirectShow using the name-matched DSHOW index so mismatched
        driver orders never open the wrong camera.

        Every backend attempt runs on a daemon worker with an 8s timeout: a
        wedged webcam driver can hang a VideoCapture call forever, and doing
        that on the app thread created an unkillable zombie holding the ports
        and the camera. Now a hung attempt is abandoned, the next backend is
        tried, and the app stays responsive and killable.
        """
        def _attempt(open_fn, is_msmf):
            box = {}

            def _worker():
                try:
                    cap = open_fn()
                    if cap is not None and cap.isOpened():
                        ret, first_frame = cap.read()
                        if ret:
                            self._configure_capture(cap, is_network_stream=False, is_msmf=is_msmf)
                            box["ok"] = (cap, first_frame)
                            return
                        cap.release()
                except Exception:
                    pass

            t = threading.Thread(target=_worker, daemon=True)
            t.start()
            t.join(8.0)
            if t.is_alive():
                print("[ServerApp] Camera open timed out (8s) - abandoning this backend")
                return None, None
            return box.get("ok", (None, None))

        cap, first_frame = _attempt(lambda: cv2.VideoCapture(idx, cv2.CAP_MSMF), True)
        if cap is not None:
            return cap, first_frame

        dshow_idx = resolve_dshow_camera_index(cam_name) if cam_name else idx
        if dshow_idx is not None:
            cap, first_frame = _attempt(lambda: cv2.VideoCapture(dshow_idx, cv2.CAP_DSHOW), False)
            if cap is not None:
                return cap, first_frame

        cap, first_frame = _attempt(lambda: cv2.VideoCapture(idx), False)
        if cap is not None:
            return cap, first_frame

        return None, None

    def _open_camera(self, target):
        self.is_switching_camera = True
        self.camera_requested_source = target
        self.camera_connection_state = "CONNECTING"
        self.camera_connection_message = "Opening camera source…"
        self.standby_frame_streak = 0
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
            first_frame = None
            cam_name = "Mobile IP Stream" if is_network_stream else ""
            is_virtual = is_network_stream

            if is_network_stream:
                box = {}

                def _net_worker():
                    try:
                        box["cap"] = cv2.VideoCapture(target)
                    except Exception:
                        pass

                t = threading.Thread(target=_net_worker, daemon=True)
                t.start()
                t.join(10.0)
                if t.is_alive():
                    print("[ServerApp] Network stream open timed out (10s)")
                cap = box.get("cap")
            else:
                try:
                    idx = int(target)
                except Exception:
                    idx = 0

                cams = get_available_cameras()
                cam_by_idx = {c.get("idx"): c for c in cams}
                selected = cam_by_idx.get(idx)
                cam_name = selected.get("raw_name", f"Camera {idx}") if selected else f"Camera {idx}"
                is_virtual = bool(selected.get("is_mobile_virtual")) if selected else is_virtual_camera_name(cam_name)

                cap, first_frame = self._open_local_capture(idx, cam_name=cam_name)

                if (cap is None or not cap.isOpened()) and idx != 0:
                    print(f"[ServerApp] Camera {idx} ({cam_name}) failed to open. Trying fallback Camera 0...")
                    fb = cam_by_idx.get(0)
                    fb_name = fb.get("raw_name", "Camera 0") if fb else "Camera 0"
                    cap, first_frame = self._open_local_capture(0, cam_name=fb_name)
                    if cap is not None and cap.isOpened():
                        target = 0
                        cam_name = fb_name
                        is_virtual = bool(fb.get("is_mobile_virtual")) if fb else is_virtual_camera_name(fb_name)

            if is_network_stream and cap is not None and cap.isOpened():
                self._configure_capture(cap, is_network_stream=True, is_msmf=False)
                # A surprising number of phone apps accept a connection before
                # their video endpoint is ready.  Read a frame here so the UI
                # only reports success once the chosen URL is actually usable.
                deadline = time.perf_counter() + 4.0
                while time.perf_counter() < deadline:
                    ret, first_frame = cap.read()
                    if ret and first_frame is not None:
                        break
                    time.sleep(0.08)
                if first_frame is None:
                    try:
                        cap.release()
                    except Exception:
                        pass
                    cap = None
                    hint = probe_network_stream_hint(target)
                    self.camera_connection_state = "ERROR"
                    self.camera_connection_message = hint or "No video arrived from the phone URL"
            elif is_network_stream and (cap is None or not cap.isOpened()):
                hint = probe_network_stream_hint(target)
                if hint:
                    self.camera_connection_message = hint

            self.cap = cap
            self.camera_idx = target
            self.active_camera_name = cam_name
            self.active_camera_is_virtual = is_virtual
            self.is_switching_camera = False
            if cap is not None and cap.isOpened():
                save_camera_config(target)
                if first_frame is not None:
                    captured_at = time.perf_counter()
                    with self.frame_grab_lock:
                        self.latest_raw_frame = first_frame
                        self.latest_raw_time = captured_at
                        self.latest_raw_epoch_ms = time.time() * 1000.0
                        self.latest_raw_seq += 1
                    self.camera_last_frame_monotonic = captured_at
                if is_virtual and first_frame is not None and is_virtual_camera_standby_frame(first_frame):
                    self.standby_frame_streak = 1
                    self.camera_connection_state = "STANDBY"
                    self.camera_connection_message = (
                        f"{cam_name or 'DroidCam Video'} is in standby — click 'Start Virtual Camera' inside the DroidCam PC app"
                    )
                else:
                    self.camera_connection_state = "LIVE"
                    self.camera_connection_message = "Video frames are arriving"
                print(f"[ServerApp] Camera Source '{target}' ({cam_name}) ACTIVE ({self.camera_negotiated_info})")
            else:
                self.camera_connection_state = "ERROR"
                if not self.camera_connection_message.startswith(("No video", "DroidCam", "This DroidCam", "The phone URL")):
                    self.camera_connection_message = "Camera could not be opened"
                print(f"[ServerApp] Camera Source '{target}' FAILED to open")

    def set_camera(self, target, force=False):
        if force or target != self.camera_idx or self.camera_connection_state in ("ERROR", "NO_SIGNAL"):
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

        elif isinstance(custom_action, str) and custom_action.upper().startswith("MACRO:"):
            combo = custom_action.split(":", 1)[1].strip()
            if combo and self._can_trigger_hotkey(f"{hand_role}_{gesture}_macro_{combo}", 0.9):
                if self.input_ctrl.execute_key_combo(combo):
                    return f"{hand_role}: MACRO ({combo})"

        return ""

    def _process_air_pad_taps(self, now):
        """Detects 10-finger air taps (extended -> curled) when Air Pad mode is active."""
        if not self.air_pad_enabled or self.is_paused or not self.tracking_active:
            return
        finger_order = ("thumb", "index", "middle", "ring", "pinky")
        synth_freqs = (261, 293, 329, 349, 392, 440, 493, 523, 587, 659)  # C4..E5
        hands = [
            (0, self.secondary_hand_info.get("fingers") or {}),
            (5, self.primary_hand_info.get("fingers") or {}),
        ]
        for base, fdict in hands:
            if not fdict:
                continue
            for idx, fname in enumerate(finger_order):
                fnum = str(base + idx + 1)
                cur_up = bool(fdict.get(fname, False))
                prev_up = self._prev_finger_states.get(fnum, cur_up)
                self._prev_finger_states[fnum] = cur_up
                if prev_up and not cur_up:
                    last_t = self._air_pad_cooldowns.get(fnum, 0.0)
                    if now - last_t >= 0.55:
                        self._air_pad_cooldowns[fnum] = now
                        combo = self.air_pad_bindings.get(fnum, "")
                        if self.air_pad_synth:
                            freq = synth_freqs[int(fnum) - 1]
                            self.air_pad_last_hit = f"F{fnum}: {freq}Hz"
                            if os.name == "nt":
                                import winsound
                                threading.Thread(target=winsound.Beep, args=(freq, 95), daemon=True).start()
                        elif combo:
                            self.air_pad_last_hit = f"F{fnum}: {combo}"
                            self.input_ctrl.execute_key_combo(combo)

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

    def _process_frame_vision(
        self,
        landmarks_list,
        handedness_list,
        w,
        h,
        zone_box,
        now,
        capture_time=None,
    ):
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
                self.secondary_hand_info = {
                    "gesture": sec_gesture,
                    "action": raw_sec_action or "",
                    "fingers": dict(secondary.get("finger_states") or {}),
                    "hand_scale": round(float(secondary.get("hand_scale", 0.0)), 4),
                }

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
                self.secondary_hand_info = {"gesture": "IDLE", "action": "", "fingers": {}}

            # 2. Process Primary Hand (Physical RIGHT Hand)
            if primary is not None:
                prim_gesture = primary["gesture"]
                raw_prim_action = primary["action"]
                prim_val = primary["action_value"]
                self.primary_hand_info = {
                    "gesture": prim_gesture,
                    "action": raw_prim_action or "",
                    "fingers": dict(primary.get("finger_states") or {}),
                    "hand_scale": round(float(primary.get("hand_scale", 0.0)), 4),
                }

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
                self.primary_hand_info = {"gesture": "IDLE", "action": "", "fingers": {}}

            # Live calibration & 10-finger telemetry
            active_sample = primary or secondary
            if active_sample is not None and active_sample.get("tracker_norm"):
                tn = active_sample["tracker_norm"]
                self.raw_hand_pos = [round(float(tn[0]), 4), round(float(tn[1]), 4)]
                self.hand_scale = round(float(active_sample.get("hand_scale", 0.0)), 4)
            else:
                self.raw_hand_pos = None
                self.hand_scale = 0.0

            left_up = sum(1 for v in (self.secondary_hand_info.get("fingers") or {}).values() if v)
            right_up = sum(1 for v in (self.primary_hand_info.get("fingers") or {}).values() if v)
            self.finger_count_total = left_up + right_up
            self._process_air_pad_taps(now)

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

                # Landmark positions belong to the captured frame, while ``now``
                # is when that result reached the cursor.  Passing both lets the
                # predictor compensate for measured camera/inference delay instead
                # of pausing between webcam frames.
                sample_time = now if capture_time is None else float(capture_time)
                with self.cursor_lock:
                    self.cursor_pipeline.ingest_vision_sample(
                        raw_tx,
                        raw_ty,
                        zone_box,
                        timestamp=sample_time,
                        arrival_timestamp=now,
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

    def push_mobile_frame(self, frame):
        """Inject a frame pushed directly from the SSJ HoloMotion Android APK."""
        if frame is None:
            return
        cap_ts = time.perf_counter()
        cap_epoch_ms = time.time() * 1000.0
        self.last_mobile_push_time = cap_ts
        with self.frame_grab_lock:
            self.latest_raw_frame = frame
            self.latest_raw_time = cap_ts
            self.latest_raw_epoch_ms = cap_epoch_ms
            self.latest_raw_seq += 1
        self.camera_last_frame_monotonic = cap_ts
        self.standby_frame_streak = 0
        self.camera_connection_state = "STREAMING"
        self.camera_connection_message = "Direct Mobile Camera (SSJ APK)"

    def _camera_grabber_loop(self):
        """Continuously pulls frames from hardware camera keeping OS buffer 100% fresh."""
        while self.is_running:
            try:
                if getattr(self, 'is_switching_camera', False):
                    time.sleep(0.015)
                    continue

                if (time.perf_counter() - getattr(self, 'last_mobile_push_time', 0.0)) < 1.5:
                    time.sleep(0.02)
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
                    self.camera_last_frame_monotonic = cap_ts
                    if self.active_camera_is_virtual and is_virtual_camera_standby_frame(frame):
                        self.standby_frame_streak += 1
                    else:
                        self.standby_frame_streak = 0

                    if self.active_camera_is_virtual and self.standby_frame_streak >= 8:
                        self.camera_connection_state = "STANDBY"
                        self.camera_connection_message = (
                            f"{self.active_camera_name or 'DroidCam Video'} is in standby — "
                            "click 'Start Virtual Camera' inside the DroidCam PC app"
                        )
                    else:
                        self.camera_connection_state = "LIVE"
                        self.camera_connection_message = "Video frames are arriving"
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
        Uses a 480px inference cap for stable tracking under normal desktop load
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

                # Adaptive inference width: keep CPU inference fast (~15-25ms)
                # so MediaPipe stays responsive at 25-30+ FPS under load.
                infer_limit = self.MAX_INFER_WIDTH
                if self.active_delegate == "CPU" and self.inference_ms > 32.0:
                    infer_limit = 320
                if w > infer_limit:
                    scale = infer_limit / float(w)
                    infer_w = infer_limit
                    infer_h = max(1, int(round(h * scale)))
                    infer_frame = cv2.resize(frame, (infer_w, infer_h), interpolation=cv2.INTER_LINEAR)
                else:
                    infer_frame = frame

                # Automatic shadow-lift for inference-only frame only when the scene
                # is actually dark (mean luminance < 95) and no hand is locked.
                if self.hand_count == 0 and self.brightness_boost <= 1.05:
                    if float(infer_frame[::8, ::8].mean()) < 95.0:
                        infer_frame = cv2.convertScaleAbs(infer_frame, alpha=1.22, beta=16)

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

                # Keep gesture timing on the real inference clock, but attach the
                # original camera capture time to the resulting hand samples for
                # latency-compensated cursor prediction.
                self._process_frame_vision(
                    landmarks_list,
                    handedness_list,
                    w,
                    h,
                    zone_box,
                    t_infer_end,
                    capture_time=cap_time,
                )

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
                if now < self.next_preview_time:
                    time.sleep(min(0.010, self.next_preview_time - now))
                    continue
                self.next_preview_time = now + (1.0 / self.PREVIEW_MAX_FPS)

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

                if self.ten_finger_mode and (secondary is not None or primary is not None):
                    self.hud.draw_ten_finger_overlay(frame, secondary=secondary, primary=primary)

                self.hud.update_and_draw_holo_annotation(frame, primary_hand=primary)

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

                if self.camera_connection_state == "STANDBY" and self.active_camera_is_virtual:
                    overlay = frame.copy()
                    cv2.rectangle(overlay, (0, 0), (w, h), (14, 8, 36), -1)
                    cv2.addWeighted(overlay, 0.72, frame, 0.28, 0, frame)
                    cv2.putText(frame, "DROIDCAM VIRTUAL CAMERA STANDBY", (max(20, w // 2 - 230), h // 2 - 14),
                                cv2.FONT_HERSHEY_SIMPLEX, 0.72, (0, 220, 255), 2, cv2.LINE_AA)
                    cv2.putText(frame, "Open DroidCam PC Client -> Click 'Start Virtual Camera'", (max(20, w // 2 - 235), h // 2 + 22),
                                cv2.FONT_HERSHEY_SIMPLEX, 0.50, (255, 255, 255), 1, cv2.LINE_AA)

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
        camera_age_ms = (
            round((time.perf_counter() - self.camera_last_frame_monotonic) * 1000.0, 1)
            if self.camera_last_frame_monotonic > 0.0 else None
        )
        camera_state = self.camera_connection_state
        if camera_state in ("LIVE", "STREAMING") and camera_age_ms is not None and camera_age_ms > 1800:
            camera_state = "NO_SIGNAL"
        active_app = self.input_ctrl.get_foreground_app()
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
            "active_camera_name": self.active_camera_name,
            "active_camera_is_virtual": self.active_camera_is_virtual,
            "camera_requested_source": str(self.camera_requested_source),
            "camera_connection_state": camera_state,
            "camera_connection_message": self.camera_connection_message,
            "camera_frame_age_ms": camera_age_ms,
            "is_dragging": self.input_ctrl.is_dragging,
            "mirror_feed": self.mirror_feed,
            "sound_enabled": self.input_ctrl.sound_player.enabled,
            "hand_count": self.hand_count,
            "raw_hand_pos": self.raw_hand_pos,
            "hand_scale": self.hand_scale,
            "finger_count_total": self.finger_count_total,
            "ten_finger_mode": self.ten_finger_mode,
            "holo_draw_enabled": self.hud.holo_draw_enabled,
            "air_pad_enabled": self.air_pad_enabled,
            "air_pad_synth": self.air_pad_synth,
            "air_pad_last_hit": self.air_pad_last_hit,
            "air_pad_bindings": self.air_pad_bindings,
            "margin_x": round(self.margin_x, 3),
            "margin_y": round(self.margin_y, 3),
            "primary_hand": self.primary_hand_info,
            "secondary_hand": self.secondary_hand_info,
            "gesture_mappings": gesture_config.config,
            "visual_theme": self.hud.visual_theme,
            "active_app": active_app,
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
        elif path in ("/mobile", "/SSJ_HoloMotion_Mobile.html"):
            if os.path.exists(MOBILE_HTML_PATH):
                self._serve_file(MOBILE_HTML_PATH, "text/html; charset=utf-8")
            else:
                self.send_error(404, "Mobile Page Not Found")
        elif path == "/SSJ_HoloMotion.apk":
            apk_candidates = [
                os.path.join(os.path.dirname(BASE_DIR), "SSJ_HoloMotion.apk"),
                os.path.join(BASE_DIR, "SSJ_HoloMotion.apk"),
            ]
            apk_path = next((p for p in apk_candidates if os.path.exists(p)), None)
            if apk_path:
                self._serve_file(apk_path, "application/vnd.android.package-archive")
            else:
                self.send_error(404, "APK Not Found")
        elif path == "/video_feed":
            self._serve_mjpeg()
        elif path == "/desktop_feed":
            self._serve_desktop_mjpeg()
        elif path == "/api/desktop_info":
            ctrl = _get_input_ctrl()
            sw, sh = ctrl.get_screen_size()
            vx, vy, vw, vh = ctrl.get_virtual_screen_bounds()
            pair_info = _get_pair_payload(regenerate=False)
            self._serve_json({
                "width": vw,
                "height": vh,
                "primary_width": sw,
                "primary_height": sh,
                "virtual_bounds": {"x": vx, "y": vy, "width": vw, "height": vh},
                "port": PORT,
                "ips": pair_info["ips"],
                "pair_code": pair_info["code"],
                "pair_url": pair_info["pair_url"],
                "paired_devices": pair_info["paired_devices"],
                "active_app": ctrl.get_foreground_app(),
                "mobile_camera_active": bool(
                    camera_engine is not None
                    and (time.perf_counter() - getattr(camera_engine, "last_mobile_push_time", 0.0)) < 1.5
                ),
            })
        elif path == "/api/pair_code":
            regen = query.get("new", ["0"])[0] in ("1", "true", "yes")
            self._serve_json(_get_pair_payload(regenerate=regen))
        elif path == "/api/verify_pair":
            req_code = query.get("code", [""])[0]
            dev_name = query.get("name", ["Mobile Device"])[0]
            client_ip = self.client_address[0] if self.client_address else ""
            ok, entry = _verify_pair_code(req_code, client_ip=client_ip, device_name=dev_name)
            if ok:
                info = _get_pair_payload(regenerate=False)
                self._serve_json({"success": True, "device": entry, **info})
            else:
                self._serve_json({"success": False, "error": "Invalid pair code"})
        elif path == "/pair":
            req_code = query.get("code", [""])[0]
            client_ip = self.client_address[0] if self.client_address else ""
            ok, _ = _verify_pair_code(req_code, client_ip=client_ip, device_name="Mobile Browser")
            if ok:
                info = _get_pair_payload(regenerate=False)
                self.send_response(302)
                self.send_header("Location", f"/mobile?code={info['code']}&paired=1")
                self.end_headers()
            else:
                html = (
                    "<!doctype html><html><body style='font-family:sans-serif;background:#111;color:#fff;padding:32px;text-align:center'>"
                    "<h2>SSJ HoloMotion Pair</h2><p>Enter the 6-digit code shown on your laptop:</p>"
                    "<form action='/pair' method='get'>"
                    "<input name='code' maxlength='6' placeholder='6-digit code' style='font-size:20px;padding:10px;border-radius:8px;text-align:center'/>"
                    "<br><br><button type='submit' style='font-size:16px;padding:10px 24px;border-radius:8px;background:#c8ff00;font-weight:bold'>Connect</button>"
                    "</form></body></html>"
                ).encode("utf-8")
                self.send_response(200)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.send_header("Content-Length", str(len(html)))
                self.end_headers()
                self.wfile.write(html)
        elif path == "/api/active_app":
            ctrl = _get_input_ctrl()
            self._serve_json({"success": True, **ctrl.get_foreground_app()})
        elif path == "/api/usb_phones":
            auto_rev = query.get("reverse", ["1"])[0].lower() in ("1", "true", "yes")
            self._serve_json({"success": True, **discover_adb_usb_devices(auto_reverse=auto_rev, port=PORT)})
        elif path == "/api/status":
            if camera_engine is None:
                cfg_cam = load_camera_config().get("camera_idx", 0)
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
                    "camera_idx": cfg_cam,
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
            themes = (
                "DOCTOR_STRANGE", "SPIDER_MAN", "IRON_MAN", "BLACK_PANTHER", "CYBERPUNK",
                "HARRY_POTTER", "FLASH", "BATMAN", "THOR", "SUPERMAN",
            )
            if camera_engine is not None:
                cur = getattr(camera_engine.hud, "visual_theme", "DOCTOR_STRANGE")
                idx = themes.index(cur) if cur in themes else 0
                camera_engine.hud.visual_theme = themes[(idx + 1) % len(themes)]
                self._serve_json({"success": True, "visual_theme": camera_engine.hud.visual_theme})
            else:
                self._serve_json({"success": False, "visual_theme": "DOCTOR_STRANGE"})

        elif path == "/api/set_visual_theme":
            themes = (
                "DOCTOR_STRANGE", "SPIDER_MAN", "IRON_MAN", "BLACK_PANTHER", "CYBERPUNK",
                "HARRY_POTTER", "FLASH", "BATMAN", "THOR", "SUPERMAN",
            )
            req_theme = str(query.get("theme", ["DOCTOR_STRANGE"])[0]).upper().strip()
            resolved = req_theme if req_theme in themes else "DOCTOR_STRANGE"
            if camera_engine is not None:
                camera_engine.hud.visual_theme = resolved
                self._serve_json({"success": True, "visual_theme": camera_engine.hud.visual_theme})
            else:
                self._serve_json({"success": False, "visual_theme": resolved})

        elif path in ("/api/set_camera", "/api/reconnect_camera"):
            target = query.get("url", [None])[0] or query.get("target", [None])[0] or query.get("idx", [0])[0]
            force = (
                path == "/api/reconnect_camera"
                or query.get("force", ["0"])[0] in ("1", "true", "yes")
                or query.get("reconnect", ["0"])[0] in ("1", "true", "yes")
            )
            if isinstance(target, str) and target.isdigit():
                target = int(target)
            with _device_snapshot_lock:
                if isinstance(target, int):
                    _device_snapshot_cache.pop(target, None)
                else:
                    _device_snapshot_cache.clear()
            if camera_engine is not None:
                camera_engine.set_camera(target, force=force)
            self._serve_json({"success": True, "camera_source": str(target), "reconnected": force})

        elif path == "/api/get_camera_config":
            self._serve_json(load_camera_config())

        elif path == "/api/cameras":
            refresh = query.get("refresh", ["0"])[0] == "1"
            cams = get_available_cameras(force_refresh=refresh)
            active = camera_engine.camera_idx if camera_engine else load_camera_config().get("camera_idx", 0)
            cfg = load_camera_config()
            self._serve_json({
                "cameras": cams,
                "active": active,
                "config": cfg
            })

        elif path == "/api/devices":
            refresh = query.get("refresh", ["0"])[0] == "1"
            cams = get_available_cameras(force_refresh=refresh)
            active = camera_engine.camera_idx if camera_engine else load_camera_config().get("camera_idx", 0)
            cfg = load_camera_config()
            usb_info = discover_adb_usb_devices(auto_reverse=False, port=PORT)
            devices = []
            for c in cams:
                c_idx = c.get("idx")
                c_name = c.get("name", f"Camera {c_idx}")
                is_active = str(active) == str(c_idx)
                is_virtual = bool(c.get("is_virtual") or is_virtual_camera_name(c_name))
                devices.append({
                    "id": f"cam_{c_idx}",
                    "idx": c_idx,
                    "name": c_name,
                    "type": "virtual" if is_virtual else "webcam",
                    "active": is_active,
                    "status": "LIVE" if is_active else "READY",
                    "fps": round(float(getattr(camera_engine, "fps", 30.0)), 1) if (is_active and camera_engine) else None,
                    "image_url": "/video_feed" if is_active else f"/api/device_snapshot?idx={c_idx}",
                    "snapshot_url": f"/api/device_snapshot?idx={c_idx}",
                })
            mobile_active = bool(
                camera_engine is not None
                and (time.perf_counter() - getattr(camera_engine, "last_mobile_push_time", 0.0)) < 5.0
            )
            is_network_active = isinstance(active, str) and active.lower().startswith(("http://", "https://", "rtsp://"))
            if mobile_active or is_network_active:
                stream_target = active if is_network_active else "mobile_stream"
                devices.append({
                    "id": "mobile_stream",
                    "idx": stream_target,
                    "name": "📱 Mobile / IP Camera Stream" if not is_network_active else f"📱 Mobile Stream ({active})",
                    "type": "mobile",
                    "active": True,
                    "status": "LIVE",
                    "fps": round(float(getattr(camera_engine, "fps", 30.0)), 1) if camera_engine else None,
                    "image_url": "/video_feed",
                    "snapshot_url": f"/api/device_snapshot?idx={urllib.parse.quote(str(stream_target), safe='')}",
                })
            self._serve_json({
                "success": True,
                "active": active,
                "devices": devices,
                "usb_phones": usb_info.get("devices", []),
                "adb_available": usb_info.get("adb_available", False),
                "mobile_camera_active": mobile_active,
                "config": cfg,
            })

        elif path == "/api/device_snapshot":
            cam_idx = query.get("idx", ["0"])[0]
            force = query.get("refresh", ["0"])[0] == "1"
            jpeg_bytes = capture_device_snapshot_jpeg(cam_idx, force_refresh=force)
            try:
                self.send_response(200)
                self.send_header("Content-Type", "image/jpeg")
                self.send_header("Access-Control-Allow-Origin", "*")
                self.send_header("Cache-Control", "no-cache, no-store, must-revalidate")
                self.send_header("Content-Length", str(len(jpeg_bytes)))
                self.end_headers()
                self.wfile.write(jpeg_bytes)
            except (ConnectionResetError, ConnectionAbortedError, BrokenPipeError, OSError):
                pass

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

        elif path == "/api/toggle_ten_finger":
            if camera_engine is not None:
                camera_engine.ten_finger_mode = not bool(camera_engine.ten_finger_mode)
                self._serve_json({"success": True, "ten_finger_mode": camera_engine.ten_finger_mode})
            else:
                self._serve_json({"success": False, "ten_finger_mode": True})

        elif path == "/api/toggle_holo_draw":
            if camera_engine is not None:
                camera_engine.hud.holo_draw_enabled = not bool(camera_engine.hud.holo_draw_enabled)
                self._serve_json({"success": True, "holo_draw_enabled": camera_engine.hud.holo_draw_enabled})
            else:
                self._serve_json({"success": False, "holo_draw_enabled": False})

        elif path == "/api/clear_holo_draw":
            if camera_engine is not None:
                camera_engine.hud.clear_holo_strokes()
            self._serve_json({"success": True})

        elif path == "/api/toggle_air_pad":
            if camera_engine is not None:
                if "synth" in query:
                    camera_engine.air_pad_synth = query["synth"][0] in ("1", "true", "yes")
                else:
                    camera_engine.air_pad_enabled = not bool(camera_engine.air_pad_enabled)
                self._serve_json({
                    "success": True,
                    "air_pad_enabled": camera_engine.air_pad_enabled,
                    "air_pad_synth": camera_engine.air_pad_synth,
                })
            else:
                self._serve_json({"success": False, "air_pad_enabled": False})

        elif path == "/api/set_air_pad_binding":
            finger = str(query.get("finger", ["1"])[0]).strip()
            combo = str(query.get("combo", [""])[0]).strip().upper()
            if camera_engine is not None and finger in camera_engine.air_pad_bindings and combo:
                camera_engine.air_pad_bindings[finger] = combo
                self._serve_json({"success": True, "finger": finger, "combo": combo})
            else:
                self._serve_json({"success": False})

        elif path == "/api/save_macro":
            hand = str(query.get("hand", ["RIGHT"])[0]).upper().strip()
            gesture = str(query.get("gesture", ["THUMBS_UP"])[0]).upper().strip()
            combo = str(query.get("combo", [""])[0]).upper().strip()
            if hand in ("LEFT", "RIGHT") and gesture and combo:
                gesture_config.set_mapping(hand, gesture, f"MACRO:{combo}")
                self._serve_json({"success": True, "hand": hand, "gesture": gesture, "action": f"MACRO:{combo}"})
            else:
                self._serve_json({"success": False})

        elif path == "/api/test_macro":
            combo = str(query.get("combo", [""])[0]).upper().strip()
            ok = False
            if camera_engine is not None and combo:
                ok = camera_engine.input_ctrl.execute_key_combo(combo)
            self._serve_json({"success": ok, "combo": combo})

        elif path == "/api/apply_calibration":
            if camera_engine is not None:
                try:
                    if "sensitivity" in query:
                        camera_engine.sensitivity = max(0.4, min(3.0, float(query["sensitivity"][0])))
                    if "margin_x" in query:
                        camera_engine.margin_x = max(0.05, min(0.32, float(query["margin_x"][0])))
                    if "margin_y" in query:
                        camera_engine.margin_y = max(0.05, min(0.32, float(query["margin_y"][0])))
                    f2d = getattr(camera_engine.cursor_pipeline, "filter_2d", None)
                    if f2d is not None:
                        if "min_cutoff" in query and hasattr(f2d, "min_cutoff"):
                            f2d.min_cutoff = max(0.2, min(4.0, float(query["min_cutoff"][0])))
                        if "beta" in query and hasattr(f2d, "beta"):
                            f2d.beta = max(0.0, min(1.5, float(query["beta"][0])))
                    if "deadzone" in query and hasattr(camera_engine.cursor_pipeline, "deadzone"):
                        camera_engine.cursor_pipeline.deadzone = max(0.0, min(0.02, float(query["deadzone"][0])))
                    self._serve_json({
                        "success": True,
                        "sensitivity": round(camera_engine.sensitivity, 2),
                        "margin_x": round(camera_engine.margin_x, 3),
                        "margin_y": round(camera_engine.margin_y, 3),
                    })
                except Exception as exc:
                    self._serve_json({"success": False, "error": str(exc)})
            else:
                self._serve_json({"success": False, "error": "Camera engine not ready"})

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

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except Exception:
            length = 0
        body = self.rfile.read(length) if length > 0 else b""

        if path == "/api/mobile_camera_frame":
            if camera_engine is None:
                self._serve_json({"success": False, "error": "Camera engine initializing"})
                return
            arr = np.frombuffer(body, dtype=np.uint8)
            frame = cv2.imdecode(arr, cv2.IMREAD_COLOR) if arr.size > 0 else None
            if frame is None:
                self._serve_json({"success": False, "error": "Invalid JPEG frame"})
                return
            camera_engine.push_mobile_frame(frame)
            self._serve_json({"success": True})
            return

        if path == "/api/remote_input":
            try:
                data = json.loads(body.decode("utf-8")) if body else {}
            except Exception:
                self._serve_json({"success": False, "error": "Invalid JSON"})
                return

            ctrl = _get_input_ctrl()
            vx, vy, vw, vh = ctrl.get_virtual_screen_bounds()
            ev_type = str(data.get("type", "")).lower()

            if ev_type == "move_rel":
                dx = float(data.get("dx", 0.0))
                dy = float(data.get("dy", 0.0))
                cx, cy = ctrl.get_cursor_pos()
                nx = max(vx, min(vx + vw - 1, int(round(cx + dx))))
                ny = max(vy, min(vy + vh - 1, int(round(cy + dy))))
                ctrl.move_to(nx, ny, force=True)
            elif ev_type == "move_abs":
                nx_norm = max(0.0, min(1.0, float(data.get("nx", 0.5))))
                ny_norm = max(0.0, min(1.0, float(data.get("ny", 0.5))))
                ctrl.move_to(
                    vx + int(round(nx_norm * max(1, vw - 1))),
                    vy + int(round(ny_norm * max(1, vh - 1))),
                    force=True,
                )
            elif ev_type == "click":
                btn = str(data.get("button", "left")).lower()
                if btn == "right":
                    ctrl.right_click()
                elif btn == "double":
                    ctrl.double_click()
                else:
                    ctrl.left_click()
            elif ev_type == "drag":
                state = str(data.get("state", "end")).lower()
                if state == "start":
                    ctrl.start_drag()
                else:
                    ctrl.end_drag()
            elif ev_type == "scroll":
                steps = int(round(float(data.get("dy", 0.0))))
                if steps != 0:
                    ctrl.scroll(steps)
            else:
                self._serve_json({"success": False, "error": f"Unknown event type: {ev_type}"})
                return

            self._serve_json({"success": True})
            return

        self.send_error(404, "Not Found")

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
            if content_type.startswith("text/html"):
                self.send_header("Cache-Control", "no-store, must-revalidate")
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

    def _serve_desktop_mjpeg(self):
        """Stream live Windows desktop screen to the SSJ HoloMotion Mobile APK."""
        if ImageGrab is None:
            self.send_error(500, "PIL.ImageGrab unavailable")
            return
        try:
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

            ctrl = _get_input_ctrl()
            while True:
                t0 = time.perf_counter()
                try:
                    ensure_desktop_attached()
                    img = ImageGrab.grab()
                    # Draw a crisp cursor indicator so mobile user sees pointer position
                    cx, cy = ctrl.get_cursor_pos()
                    sw, sh = img.size
                    frame_bgr = cv2.cvtColor(np.array(img), cv2.COLOR_RGB2BGR)
                    if 0 <= cx < sw and 0 <= cy < sh:
                        cv2.circle(frame_bgr, (cx, cy), 10, (180, 90, 255), 3, cv2.LINE_AA)
                        cv2.circle(frame_bgr, (cx, cy), 4, (255, 255, 255), -1, cv2.LINE_AA)
                    if sw > 960:
                        scale = 960.0 / float(sw)
                        frame_bgr = cv2.resize(frame_bgr, (960, max(1, int(sh * scale))), interpolation=cv2.INTER_AREA)
                    ok, buf = cv2.imencode(".jpg", frame_bgr, [int(cv2.IMWRITE_JPEG_QUALITY), 58])
                    jpg = buf.tobytes() if ok else get_placeholder_jpeg("DESKTOP STREAM", "ENCODING FRAME...")
                except Exception:
                    jpg = get_placeholder_jpeg("DESKTOP STREAM", "WAITING FOR INTERACTIVE DESKTOP...")
                header = f"--frame\r\nContent-Type: image/jpeg\r\nContent-Length: {len(jpg)}\r\n\r\n".encode("utf-8")
                self.wfile.write(header + jpg + b"\r\n")
                elapsed = time.perf_counter() - t0
                if elapsed < 0.045:
                    time.sleep(0.045 - elapsed)
        except (ConnectionResetError, BrokenPipeError, ConnectionAbortedError, OSError):
            return
        except Exception:
            return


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

    server_address = ('0.0.0.0', PORT)
    httpd = SilentThreadingHTTPServer(server_address, StudioRequestHandler)
    ips = _get_local_ips()
    ip_hint = f" | LAN: http://{ips[0]}:{PORT}" if ips else ""
    print(f"\n [READY] Threaded Server listening at http://127.0.0.1:{PORT}{ip_hint}")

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
