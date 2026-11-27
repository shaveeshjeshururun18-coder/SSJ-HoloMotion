"""
SSJ HoloMotion - Pure Native Windows In-Air Desktop Gesture Controller.
Pure standalone native Windows executable GUI (OpenCV + MediaPipe + Win32).
Zero HTML, zero browsers, zero localhost servers, zero network sockets.
True 100% native desktop software with Doctor Strange Tao Mandalas,
One-Euro low-latency filtering, and native Win32 input injection.
"""

import math
import os
import sys
import time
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
    def __init__(self, camera_idx=0, model_path=None):
        self.camera_idx = camera_idx
        self.camera_names = get_windows_camera_names()
        
        # Determine model path
        if model_path is None:
            base_dir = os.path.dirname(os.path.abspath(__file__))
            model_path = os.path.join(base_dir, "models", "hand_landmarker.task")
        self.model_path = model_path

        # Subsystems
        self.input_ctrl = InputController()
        self.detector = HandGestureDetector()
        self.hud = ModernHUDRenderer()
        self.filter_2d = PointFilter2D(min_cutoff=1.1, beta=0.009, d_cutoff=1.0)
        self.velocity_curve = VelocityCurve(sensitivity=1.25, acceleration_exponent=1.35)

        # Control States
        self.is_paused = False
        self.mirror_feed = True
        self.sensitivity = 1.25
        self.screen_w, self.screen_h = self.input_ctrl.get_screen_size()
        
        # Tracking Interaction Bounds (margins from edge of frame)
        self.margin_x = 0.18
        self.margin_y = 0.18

        # Telemetry
        self.fps = 30.0
        self.prev_frame_time = time.time()
        self.cursor_pos = (0, 0)
        self.status_notification = ""
        self.status_notify_until = 0.0

        # Initialize MediaPipe HandLandmarker
        print(f"[AirCommander] Initializing MediaPipe with model: {self.model_path}...")
        base_options = python.BaseOptions(model_asset_path=self.model_path)
        options = vision.HandLandmarkerOptions(
            base_options=base_options,
            running_mode=vision.RunningMode.IMAGE,
            num_hands=2,
            min_hand_detection_confidence=0.5,
            min_hand_presence_confidence=0.5,
            min_tracking_confidence=0.5
        )
        self.landmarker = vision.HandLandmarker.create_from_options(options)

        # Initialize Camera
        self.cap = None
        self._init_camera(self.camera_idx)

    def _init_camera(self, idx):
        if self.cap is not None:
            try:
                self.cap.release()
            except Exception:
                pass
            self.cap = None
        
        cam_name = self.camera_names.get(idx, f"Camera {idx}")
        print(f"[AirCommander] Opening {cam_name} (index {idx})...")
        
        # Modern Media Foundation (MSMF) for external USB, DirectShow for built-in
        backend = cv2.CAP_MSMF if idx > 0 else cv2.CAP_DSHOW
        self.cap = cv2.VideoCapture(idx, backend)
        if not self.cap.isOpened():
            alt = cv2.CAP_DSHOW if idx > 0 else cv2.CAP_MSMF
            self.cap = cv2.VideoCapture(idx, alt)
        if not self.cap.isOpened():
            self.cap = cv2.VideoCapture(idx)
        
        if self.cap.isOpened():
            self.cap.set(cv2.CAP_PROP_FRAME_WIDTH, 1280)
            self.cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 720)
            self.cap.set(cv2.CAP_PROP_FPS, 30)
            self.notify(f"Connected: {cam_name}")
        else:
            self.notify(f"{cam_name} Failed to Open")

    def notify(self, text, duration=2.5):
        self.status_notification = text
        self.status_notify_until = time.time() + duration

    def switch_camera(self):
        new_idx = 1 if self.camera_idx == 0 else 0
        self.camera_idx = new_idx
        self._init_camera(self.camera_idx)

    def run(self):
        window_name = "SSJ HoloMotion - Native Windows Air Gesture Controller"
        cv2.namedWindow(window_name, cv2.WINDOW_NORMAL)
        cv2.resizeWindow(window_name, 1024, 576)

        print("\n" + "="*65)
        print("  SSJ HOLOMOTION PRO - Native Windows Air Gesture Software")
        print("="*65)
        print(" Controls:")
        print("  [SPACE]      : Air Clutch (Pause / Resume Tracking)")
        print("  [C]          : Switch Camera (HP Wide Vision <-> Logi C310)")
        print("  [V]          : Toggle Visual Theme (Doctor Strange / Cyberpunk)")
        print("  [F] / [M]    : Toggle Horizontal Mirror Feed")
        print("  [+] / [-]    : Adjust Cursor Sensitivity")
        print("  [S]          : Toggle Audio Beeps on/off")
        print("  [H]          : Toggle On-Screen Cheat Sheet")
        print("  [Q] / [ESC]  : Exit cleanly")
        print("="*65 + "\n")

        self.notify("SSJ HoloMotion Active [Press H for Help]", 3.0)

        while True:
            # Check if user closed the window with the 'X' button
            if cv2.getWindowProperty(window_name, cv2.WND_PROP_VISIBLE) < 1:
                break

            now = time.time()
            dt = now - self.prev_frame_time
            self.prev_frame_time = now
            if dt > 0:
                self.fps = 0.9 * self.fps + 0.1 * (1.0 / dt)

            ret, frame = self.cap.read()
            if not ret or frame is None:
                time.sleep(0.015)
                continue

            if self.mirror_feed:
                frame = cv2.flip(frame, 1)

            h, w, _ = frame.shape
            
            # Interaction Zone boundaries (in camera pixels)
            zx1 = int(w * self.margin_x)
            zx2 = int(w * (1.0 - self.margin_x))
            zy1 = int(h * self.margin_y)
            zy2 = int(h * (1.0 - self.margin_y))
            zone_box = (zx1, zy1, zx2, zy2)

            # Convert to MediaPipe Image
            rgb_frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            mp_image = mp.Image(image_format=mp.ImageFormat.SRGB, data=rgb_frame)

            # Detect hand landmarks
            detection_result = self.landmarker.detect(mp_image)

            active_gesture = "IDLE"
            action_desc = ""

            if detection_result.hand_landmarks:
                landmarks = detection_result.hand_landmarks[0]
                
                # Analyze gesture
                analysis = self.detector.analyze(landmarks, w, h)
                active_gesture = analysis['gesture']
                action = analysis['action']
                action_value = analysis['action_value']
                raw_tx, raw_ty = analysis['tracker_point']

                # Draw glowing skeleton with active theme
                self.hud.draw_skeleton(frame, landmarks, active_gesture)

                # Process Actions & Cursor only if not paused (Air Clutch)
                if not self.is_paused:
                    # 1. Action Execution
                    if action == "ANCHOR_LOCK":
                        self.input_ctrl.lock_anchor(0.22)
                    elif action == "LEFT_CLICK":
                        self.input_ctrl.left_click()
                        action_desc = "LEFT CLICK"
                    elif action == "RIGHT_CLICK":
                        self.input_ctrl.right_click()
                        action_desc = "RIGHT CLICK"
                    elif action == "START_DRAG":
                        self.input_ctrl.start_drag()
                        action_desc = "DRAGGING"
                    elif action == "END_DRAG":
                        self.input_ctrl.end_drag()
                        action_desc = "RELEASED"
                    elif action == "SCROLL":
                        self.input_ctrl.scroll(action_value)
                        action_desc = f"SCROLL {'UP' if action_value > 0 else 'DOWN'}"
                    elif action == "VOLUME":
                        if action_value > 0:
                            self.input_ctrl.volume_up()
                            action_desc = "VOLUME +"
                        else:
                            self.input_ctrl.volume_down()
                            action_desc = "VOLUME -"
                    elif action == "SHOW_DESKTOP":
                        self.input_ctrl.show_desktop()
                        action_desc = "SHOW DESKTOP"
                    elif action == "ALT_TAB":
                        self.input_ctrl.alt_tab()
                        action_desc = "SWITCH APPS (ALT+TAB)"

                    # 2. Desktop Cursor Mapping & 1€ Filtering
                    if active_gesture in ("POINT", "DRAG", "FIST_DRAG", "PINCH_INDEX"):
                        norm_x = (raw_tx - zx1) / float(zx2 - zx1)
                        norm_y = (raw_ty - zy1) / float(zy2 - zy1)
                        norm_x = max(0.0, min(1.0, norm_x))
                        norm_y = max(0.0, min(1.0, norm_y))

                        if self.sensitivity != 1.0:
                            norm_x = 0.5 + (norm_x - 0.5) * self.sensitivity
                            norm_y = 0.5 + (norm_y - 0.5) * self.sensitivity
                            norm_x = max(0.0, min(1.0, norm_x))
                            norm_y = max(0.0, min(1.0, norm_y))

                        target_screen_x = norm_x * self.screen_w
                        target_screen_y = norm_y * self.screen_h

                        filtered_x, filtered_y = self.filter_2d.update(target_screen_x, target_screen_y, timestamp=now)
                        self.cursor_pos = self.input_ctrl.move_to(filtered_x, filtered_y)
                    else:
                        self.cursor_pos = self.input_ctrl.get_cursor_pos()
                else:
                    self.cursor_pos = self.input_ctrl.get_cursor_pos()
            else:
                self.filter_2d.reset()
                if self.input_ctrl.is_dragging:
                    self.input_ctrl.end_drag()
                self.cursor_pos = self.input_ctrl.get_cursor_pos()

            # Render Modern Glassmorphism Overlays
            self.hud.draw_zone(frame, zone_box)
            self.hud.draw_top_hud(frame, self.fps, self.is_paused, self.sensitivity, active_gesture, self.cursor_pos)
            
            # Bottom pill status
            display_note = action_desc
            if time.time() < self.status_notify_until:
                display_note = self.status_notification
            self.hud.draw_bottom_pill(frame, active_gesture, display_note)

            # Draw magic sparks
            self.hud.update_and_draw_sparks(frame, dt=max(0.01, min(dt, 0.05)))

            # Help Overlay Drawer
            if self.hud.show_help:
                self.hud.draw_help_overlay(frame)

            # Display window
            cv2.imshow(window_name, frame)

            # Key Handling
            key = cv2.waitKey(1) & 0xFF
            if key in (27, ord('q'), ord('Q')):  # ESC or Q
                break
            elif key == ord(' '):  # SPACE: Air Clutch
                self.is_paused = not self.is_paused
                self.notify("TRACKING RESUMED" if not self.is_paused else "AIR CLUTCH: PAUSED")
            elif key in (ord('c'), ord('C')):  # Switch Camera
                self.switch_camera()
            elif key in (ord('v'), ord('V')):  # Toggle Theme
                theme = "CYBERPUNK" if self.hud.visual_theme == "DOCTOR_STRANGE" else "DOCTOR_STRANGE"
                self.hud.visual_theme = theme
                self.notify(f"VFX Theme: {theme}")
            elif key in (ord('h'), ord('H')):  # Toggle Help
                self.hud.show_help = not self.hud.show_help
            elif key in (ord('s'), ord('S')):  # Toggle Sound
                is_on = self.input_ctrl.toggle_sound()
                self.notify(f"Audio Feedback: {'ON' if is_on else 'MUTED'}")
            elif key in (ord('+'), ord('=')):  # Increase Sensitivity
                self.sensitivity = min(3.0, self.sensitivity + 0.1)
                self.notify(f"Sensitivity: {self.sensitivity:.1f}x")
            elif key in (ord('-'), ord('_')):  # Decrease Sensitivity
                self.sensitivity = max(0.5, self.sensitivity - 0.1)
                self.notify(f"Sensitivity: {self.sensitivity:.1f}x")
            elif key in (ord('f'), ord('F'), ord('m'), ord('M')):  # Flip Mirror
                self.mirror_feed = not self.mirror_feed
                self.notify(f"Mirror Feed: {'ON' if self.mirror_feed else 'OFF'}")

        # Clean shutdown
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
