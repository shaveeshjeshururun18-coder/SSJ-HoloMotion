"""
High-performance Windows Input Controller for AirCommander.
Uses native Win32 APIs for zero-latency cursor movement and keyboard shortcuts,
with DPI awareness, cursor anchoring, and non-blocking audio feedback.
"""

import ctypes
from ctypes import wintypes
import math
import queue
import threading
import time

try:
    import winsound
    HAS_WINSOUND = True
except ImportError:
    HAS_WINSOUND = False

# Enable Windows DPI Awareness so 1:1 pixel coords match the monitor resolution
try:
    ctypes.windll.shcore.SetProcessDpiAwareness(2)  # PROCESS_PER_MONITOR_DPI_AWARE
except Exception:
    try:
        ctypes.windll.user32.SetProcessDPIAware()
    except Exception:
        pass

# Enable 1ms high-precision Windows timer period for fluid 60-120 Hz cursor injection
try:
    ctypes.windll.winmm.timeBeginPeriod(1)
except Exception:
    pass

try:
    user32 = ctypes.windll.user32
except Exception:
    user32 = None


def ensure_desktop_attached():
    """Attaches the calling thread to the active user desktop so input injection works."""
    try:
        if user32:
            # 0x01FF = DESKTOP_ALL (read, write, switch, hook)
            hdesk = user32.OpenInputDesktop(0, False, 0x01FF)
            if hdesk:
                user32.SetThreadDesktop(hdesk)
    except Exception:
        pass


ensure_desktop_attached()

# Mouse Event Flags
MOUSEEVENTF_MOVE = 0x0001
MOUSEEVENTF_LEFTDOWN = 0x0002
MOUSEEVENTF_LEFTUP = 0x0004
MOUSEEVENTF_RIGHTDOWN = 0x0008
MOUSEEVENTF_RIGHTUP = 0x0010
MOUSEEVENTF_MIDDLEDOWN = 0x0020
MOUSEEVENTF_MIDDLEUP = 0x0040
MOUSEEVENTF_WHEEL = 0x0800
MOUSEEVENTF_HWHEEL = 0x01000

# Virtual Key Codes
VK_LWIN = 0x5B
VK_MENU = 0x12       # ALT
VK_TAB = 0x09
VK_CONTROL = 0x11
VK_VOLUME_MUTE = 0xAD
VK_VOLUME_DOWN = 0xAE
VK_VOLUME_UP = 0xAF
VK_MEDIA_NEXT = 0xB0
VK_MEDIA_PREV = 0xB1
VK_MEDIA_PLAY_PAUSE = 0xB3
VK_KEY_D = 0x44
KEYEVENTF_KEYUP = 0x0002


class SoundPlayer(threading.Thread):
    """Background sound thread so audio never blocks the 60 FPS vision loop."""
    def __init__(self):
        super().__init__(daemon=True)
        self.queue = queue.Queue(maxsize=10)
        self.enabled = True

    def run(self):
        while True:
            sound_type = self.queue.get()
            if not self.enabled or not HAS_WINSOUND:
                self.queue.task_done()
                continue
            try:
                if sound_type == "click":
                    winsound.Beep(1200, 30)
                elif sound_type == "double_click":
                    winsound.Beep(1400, 25)
                    winsound.Beep(1800, 30)
                elif sound_type == "right_click":
                    winsound.Beep(900, 45)
                elif sound_type == "drag_start":
                    winsound.Beep(650, 40)
                elif sound_type == "drag_end":
                    winsound.Beep(450, 40)
                elif sound_type == "toggle_on":
                    winsound.Beep(880, 50)
                    winsound.Beep(1320, 50)
                elif sound_type == "toggle_off":
                    winsound.Beep(1320, 50)
                    winsound.Beep(880, 50)
                elif sound_type == "volume":
                    winsound.Beep(1000, 20)
            except Exception:
                pass
            self.queue.task_done()

    def play(self, sound_type):
        if not self.enabled:
            return
        try:
            self.queue.put_nowait(sound_type)
        except queue.Full:
            pass


class InputController:
    """Manages mouse and keyboard interactions across Windows desktop."""
    def __init__(self):
        self.screen_width = user32.GetSystemMetrics(0)
        self.screen_height = user32.GetSystemMetrics(1)
        self.is_dragging = False
        self.anchor_pos = None
        self.anchor_until = 0.0
        self.sound_player = SoundPlayer()
        self.sound_player.start()
        self.last_action_time = {}

    def get_screen_size(self):
        self.screen_width = user32.GetSystemMetrics(0)
        self.screen_height = user32.GetSystemMetrics(1)
        return self.screen_width, self.screen_height

    def get_cursor_pos(self):
        pt = wintypes.POINT()
        if user32:
            if not user32.GetCursorPos(ctypes.byref(pt)):
                ensure_desktop_attached()
                user32.GetCursorPos(ctypes.byref(pt))
        return pt.x, pt.y

    def lock_anchor(self, duration=0.06):
        """Freezes cursor coordinate updates momentarily (60ms) to prevent pinch jitter during clicks."""
        x, y = self.get_cursor_pos()
        self.anchor_pos = (x, y)
        self.anchor_until = time.time() + duration

    def unlock_anchor(self):
        self.anchor_pos = None
        self.anchor_until = 0.0

    def move_to(self, x, y):
        """Moves the mouse to (x, y) with reliable desktop attachment."""
        now = time.time()
        if self.anchor_pos is not None:
            if now < self.anchor_until:
                return self.anchor_pos[0], self.anchor_pos[1]
            else:
                self.anchor_pos = None

        target_x = max(0, min(int(round(x)), self.screen_width - 1))
        target_y = max(0, min(int(round(y)), self.screen_height - 1))

        if user32:
            ret = user32.SetCursorPos(target_x, target_y)
            if not ret:
                # Thread was detached or switching desktops, re-attach and retry
                ensure_desktop_attached()
                user32.SetCursorPos(target_x, target_y)

        return target_x, target_y

    def left_click(self):
        """Triggers a clean left click without blocking the vision loop."""
        ensure_desktop_attached()
        if user32:
            user32.mouse_event(MOUSEEVENTF_LEFTDOWN, 0, 0, 0, 0)
            user32.mouse_event(MOUSEEVENTF_LEFTUP, 0, 0, 0, 0)
            self.sound_player.play("click")

    def double_click(self):
        """Triggers a double click in background thread to prevent vision stall."""
        def _exec_double():
            ensure_desktop_attached()
            if user32:
                user32.mouse_event(MOUSEEVENTF_LEFTDOWN, 0, 0, 0, 0)
                user32.mouse_event(MOUSEEVENTF_LEFTUP, 0, 0, 0, 0)
                time.sleep(0.04)
                user32.mouse_event(MOUSEEVENTF_LEFTDOWN, 0, 0, 0, 0)
                user32.mouse_event(MOUSEEVENTF_LEFTUP, 0, 0, 0, 0)
                self.sound_player.play("double_click")
        threading.Thread(target=_exec_double, daemon=True).start()

    def right_click(self):
        """Triggers a context menu right click without blocking the vision loop."""
        ensure_desktop_attached()
        if user32:
            user32.mouse_event(MOUSEEVENTF_RIGHTDOWN, 0, 0, 0, 0)
            user32.mouse_event(MOUSEEVENTF_RIGHTUP, 0, 0, 0, 0)
            self.sound_player.play("right_click")

    def start_drag(self):
        """Begins mouse drag (holding left button)."""
        ensure_desktop_attached()
        if not self.is_dragging:
            self.is_dragging = True
            if user32:
                user32.mouse_event(MOUSEEVENTF_LEFTDOWN, 0, 0, 0, 0)
            self.sound_player.play("drag_start")

    def end_drag(self):
        """Ends mouse drag (releases left button)."""
        ensure_desktop_attached()
        if self.is_dragging:
            self.is_dragging = False
            if user32:
                user32.mouse_event(MOUSEEVENTF_LEFTUP, 0, 0, 0, 0)
            self.sound_player.play("drag_end")

    def scroll(self, steps):
        """
        Scrolls the mouse wheel.
        steps > 0: Scroll Up
        steps < 0: Scroll Down
        """
        if steps == 0:
            return
        delta = int(steps * 120)
        user32.mouse_event(MOUSEEVENTF_WHEEL, 0, 0, delta, 0)

    def volume_up(self):
        user32.keybd_event(VK_VOLUME_UP, 0, 0, 0)
        user32.keybd_event(VK_VOLUME_UP, 0, KEYEVENTF_KEYUP, 0)
        self.sound_player.play("volume")

    def volume_down(self):
        user32.keybd_event(VK_VOLUME_DOWN, 0, 0, 0)
        user32.keybd_event(VK_VOLUME_DOWN, 0, KEYEVENTF_KEYUP, 0)
        self.sound_player.play("volume")

    def volume_mute(self):
        user32.keybd_event(VK_VOLUME_MUTE, 0, 0, 0)
        user32.keybd_event(VK_VOLUME_MUTE, 0, KEYEVENTF_KEYUP, 0)

    def show_desktop(self):
        """Toggle Show Desktop (Win+D)."""
        user32.keybd_event(VK_LWIN, 0, 0, 0)
        user32.keybd_event(VK_KEY_D, 0, 0, 0)
        user32.keybd_event(VK_KEY_D, 0, KEYEVENTF_KEYUP, 0)
        user32.keybd_event(VK_LWIN, 0, KEYEVENTF_KEYUP, 0)
        self.sound_player.play("toggle_on")

    def alt_tab(self):
        """Switch active applications (Alt+Tab)."""
        user32.keybd_event(VK_MENU, 0, 0, 0)
        user32.keybd_event(VK_TAB, 0, 0, 0)
        user32.keybd_event(VK_TAB, 0, KEYEVENTF_KEYUP, 0)
        user32.keybd_event(VK_MENU, 0, KEYEVENTF_KEYUP, 0)
        self.sound_player.play("toggle_on")

    def media_play_pause(self):
        """Toggle Media Play / Pause."""
        user32.keybd_event(VK_MEDIA_PLAY_PAUSE, 0, 0, 0)
        user32.keybd_event(VK_MEDIA_PLAY_PAUSE, 0, KEYEVENTF_KEYUP, 0)
        self.sound_player.play("click")

    def middle_click(self):
        """Triggers a middle click (e.g. open link in new tab)."""
        ensure_desktop_attached()
        if user32:
            user32.mouse_event(MOUSEEVENTF_MIDDLEDOWN, 0, 0, 0, 0)
            time.sleep(0.015)
            user32.mouse_event(MOUSEEVENTF_MIDDLEUP, 0, 0, 0, 0)
            self.sound_player.play("click")

    def browser_back(self):
        """Navigate backwards in web browser (Alt+Left / VK_BROWSER_BACK)."""
        ensure_desktop_attached()
        if user32:
            VK_BROWSER_BACK = 0xA6
            user32.keybd_event(VK_BROWSER_BACK, 0, 0, 0)
            user32.keybd_event(VK_BROWSER_BACK, 0, KEYEVENTF_KEYUP, 0)
            self.sound_player.play("click")

    def browser_forward(self):
        """Navigate forward in web browser (Alt+Right / VK_BROWSER_FORWARD)."""
        ensure_desktop_attached()
        if user32:
            VK_BROWSER_FORWARD = 0xA7
            user32.keybd_event(VK_BROWSER_FORWARD, 0, 0, 0)
            user32.keybd_event(VK_BROWSER_FORWARD, 0, KEYEVENTF_KEYUP, 0)
            self.sound_player.play("click")

    def toggle_sound(self):
        self.sound_player.enabled = not self.sound_player.enabled
        return self.sound_player.enabled
