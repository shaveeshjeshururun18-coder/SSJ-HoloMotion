"""
High-performance Windows Input Controller for SSJ HoloMotion / AirCommander.

Improvements:
1. Atomic Win32 SendInput() for mouse buttons, scroll wheel, Ctrl+Wheel zoom,
   and keyboard shortcuts (zero blocking time.sleep on the vision/cursor thread).
2. Fixes OpenInputDesktop() handle leak by properly calling CloseDesktop() and
   caching desktop attachment per thread (re-attaching only on error).
3. Safe virtual/primary screen bounds clamping + redundant SetCursorPos skipping
   (zero wasted syscalls when stationary at 120 Hz).
4. Monotonic perf_counter() anchor locking & thread-safe drag state.
5. Safe fallback when imported outside Windows (e.g. automated unit tests).
"""

import atexit
import ctypes
from ctypes import wintypes
import os
import queue
import sys
import threading
import time

IS_WINDOWS = sys.platform == "win32"
_TIMER_PERIOD_ACTIVE = False


def _release_windows_timer():
    """Restores default Windows multimedia timer granularity cleanly on exit."""
    global _TIMER_PERIOD_ACTIVE
    if IS_WINDOWS and _TIMER_PERIOD_ACTIVE:
        try:
            ctypes.windll.winmm.timeEndPeriod(1)
        except Exception:
            pass
        _TIMER_PERIOD_ACTIVE = False


try:
    import winsound
    HAS_WINSOUND = True
except ImportError:
    HAS_WINSOUND = False

user32 = None
if IS_WINDOWS:
    # Enable Per-Monitor DPI Awareness V2 (prevents coordinate virtualization on multi-DPI setups)
    try:
        # DPI_AWARENESS_CONTEXT_PER_MONITOR_AWARE_V2 = (DPI_AWARENESS_CONTEXT)-4
        ctypes.windll.user32.SetProcessDpiAwarenessContext(ctypes.c_void_p(-4))
    except Exception:
        try:
            ctypes.windll.shcore.SetProcessDpiAwareness(2)  # PROCESS_PER_MONITOR_DPI_AWARE
        except Exception:
            try:
                ctypes.windll.user32.SetProcessDPIAware()
            except Exception:
                pass

    # Enable 1ms high-precision Windows multimedia timer for fluid 60-144 Hz cursor injection
    # and register atexit cleanup so global timer resolution is always restored.
    try:
        if ctypes.windll.winmm.timeBeginPeriod(1) == 0:
            _TIMER_PERIOD_ACTIVE = True
            atexit.register(_release_windows_timer)
    except Exception:
        pass

    try:
        user32 = ctypes.windll.user32
    except Exception:
        user32 = None


# Win32 SendInput constants & structures
INPUT_MOUSE = 0
INPUT_KEYBOARD = 1

MOUSEEVENTF_MOVE = 0x0001
MOUSEEVENTF_LEFTDOWN = 0x0002
MOUSEEVENTF_LEFTUP = 0x0004
MOUSEEVENTF_RIGHTDOWN = 0x0008
MOUSEEVENTF_RIGHTUP = 0x0010
MOUSEEVENTF_MIDDLEDOWN = 0x0020
MOUSEEVENTF_MIDDLEUP = 0x0040
MOUSEEVENTF_WHEEL = 0x0800
MOUSEEVENTF_HWHEEL = 0x01000
MOUSEEVENTF_VIRTUALDESK = 0x4000
MOUSEEVENTF_ABSOLUTE = 0x8000

SM_CXSCREEN = 0
SM_CYSCREEN = 1
SM_XVIRTUALSCREEN = 76
SM_YVIRTUALSCREEN = 77
SM_CXVIRTUALSCREEN = 78
SM_CYVIRTUALSCREEN = 79

WHEEL_DELTA = 120

KEYEVENTF_EXTENDEDKEY = 0x0001
KEYEVENTF_KEYUP = 0x0002

# Virtual Key Codes
VK_LWIN = 0x5B
VK_MENU = 0x12        # ALT
VK_TAB = 0x09
VK_CONTROL = 0x11
VK_BROWSER_BACK = 0xA6
VK_BROWSER_FORWARD = 0xA7
VK_VOLUME_MUTE = 0xAD
VK_VOLUME_DOWN = 0xAE
VK_VOLUME_UP = 0xAF
VK_MEDIA_NEXT = 0xB0
VK_MEDIA_PREV = 0xB1
VK_MEDIA_PLAY_PAUSE = 0xB3
VK_KEY_D = 0x44

ULONG_PTR = ctypes.c_uint64 if ctypes.sizeof(ctypes.c_void_p) == 8 else ctypes.c_uint32


class MOUSEINPUT(ctypes.Structure):
    _fields_ = [
        ("dx", wintypes.LONG),
        ("dy", wintypes.LONG),
        ("mouseData", wintypes.DWORD),
        ("dwFlags", wintypes.DWORD),
        ("time", wintypes.DWORD),
        ("dwExtraInfo", ULONG_PTR),
    ]


class KEYBDINPUT(ctypes.Structure):
    _fields_ = [
        ("wVk", wintypes.WORD),
        ("wScan", wintypes.WORD),
        ("dwFlags", wintypes.DWORD),
        ("time", wintypes.DWORD),
        ("dwExtraInfo", ULONG_PTR),
    ]


class HARDWAREINPUT(ctypes.Structure):
    _fields_ = [
        ("uMsg", wintypes.DWORD),
        ("wParamL", wintypes.WORD),
        ("wParamH", wintypes.WORD),
    ]


class _INPUT_UNION(ctypes.Union):
    _fields_ = [
        ("mi", MOUSEINPUT),
        ("ki", KEYBDINPUT),
        ("hi", HARDWAREINPUT),
    ]


class INPUT(ctypes.Structure):
    _anonymous_ = ("_union",)
    _fields_ = [
        ("type", wintypes.DWORD),
        ("_union", _INPUT_UNION),
    ]


def ensure_desktop_attached():
    """
    Attaches the calling thread to the active user input desktop and properly
    closes the desktop handle to prevent Win32 handle leaks.
    """
    if user32 is None:
        return False
    hdesk = None
    try:
        # 0x01FF = DESKTOP_ALL
        hdesk = user32.OpenInputDesktop(0, False, 0x01FF)
        if hdesk:
            user32.SetThreadDesktop(hdesk)
            return True
    except Exception:
        return False
    finally:
        if hdesk:
            try:
                user32.CloseDesktop(hdesk)
            except Exception:
                pass
    return False


ensure_desktop_attached()


def pixel_to_virtual_desktop_abs(x, y, vx, vy, vw, vh):
    """
    Maps a virtual-desktop pixel coordinate (x, y) into Win32 SendInput's
    [0, 65535] normalized absolute coordinate space for MOUSEEVENTF_VIRTUALDESK.
    Supports multi-monitor layouts including negative secondary monitor origins.
    """
    denom_x = max(1, int(vw) - 1)
    denom_y = max(1, int(vh) - 1)
    clamped_x = max(int(vx), min(int(round(x)), int(vx) + denom_x))
    clamped_y = max(int(vy), min(int(round(y)), int(vy) + denom_y))
    abs_x = int(round(((clamped_x - int(vx)) * 65535.0) / float(denom_x)))
    abs_y = int(round(((clamped_y - int(vy)) * 65535.0) / float(denom_y)))
    return max(0, min(65535, abs_x)), max(0, min(65535, abs_y))


def _make_mouse_input(flags, dx=0, dy=0, mouse_data=0):
    inp = INPUT()
    inp.type = INPUT_MOUSE
    inp.mi.dx = int(dx)
    inp.mi.dy = int(dy)
    # Cast signed wheel delta into unsigned 32-bit DWORD safely
    inp.mi.mouseData = int(mouse_data) & 0xFFFFFFFF
    inp.mi.dwFlags = int(flags)
    inp.mi.time = 0
    inp.mi.dwExtraInfo = 0
    return inp


def _make_key_input(vk, key_up=False, extended=False):
    inp = INPUT()
    inp.type = INPUT_KEYBOARD
    inp.ki.wVk = int(vk)
    inp.ki.wScan = 0
    flags = 0
    if extended:
        flags |= KEYEVENTF_EXTENDEDKEY
    if key_up:
        flags |= KEYEVENTF_KEYUP
    inp.ki.dwFlags = flags
    inp.ki.time = 0
    inp.ki.dwExtraInfo = 0
    return inp


class SoundPlayer(threading.Thread):
    """Background sound thread so audio feedback never blocks tracking loops."""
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
                    winsound.Beep(1200, 28)
                elif sound_type == "double_click":
                    winsound.Beep(1400, 22)
                    winsound.Beep(1800, 28)
                elif sound_type == "right_click":
                    winsound.Beep(900, 40)
                elif sound_type == "drag_start":
                    winsound.Beep(650, 35)
                elif sound_type == "drag_end":
                    winsound.Beep(450, 35)
                elif sound_type == "toggle_on":
                    winsound.Beep(880, 45)
                    winsound.Beep(1320, 45)
                elif sound_type == "toggle_off":
                    winsound.Beep(1320, 45)
                    winsound.Beep(880, 45)
                elif sound_type == "volume":
                    winsound.Beep(1000, 18)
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
    """Thread-safe native Win32 mouse & keyboard input injector."""

    def __init__(self, win32_user32=None, start_sound_thread=True, use_sendinput_move=True):
        self._user32 = user32 if win32_user32 is None else win32_user32
        self._io_lock = threading.Lock()
        self.use_sendinput_move = bool(use_sendinput_move)
        self.screen_width, self.screen_height = self.get_screen_size()
        self.vscreen_x, self.vscreen_y, self.vscreen_w, self.vscreen_h = self.get_virtual_screen_bounds()
        self.is_dragging = False
        self.anchor_pos = None
        self.anchor_until = 0.0
        self._last_sent_pos = None
        self.last_action_time = {}

        self.sound_player = SoundPlayer()
        if start_sound_thread:
            self.sound_player.start()
        else:
            self.sound_player.enabled = False

    def _send_inputs(self, inputs_list):
        """Sends an atomic batch of Win32 INPUT structs via SendInput()."""
        if self._user32 is None or not inputs_list:
            return 0
        arr_type = INPUT * len(inputs_list)
        arr = arr_type(*inputs_list)
        cb_size = ctypes.sizeof(INPUT)
        sent = self._user32.SendInput(len(inputs_list), arr, cb_size)
        if sent == 0:
            ensure_desktop_attached()
            sent = self._user32.SendInput(len(inputs_list), arr, cb_size)
        return sent

    def get_screen_size(self):
        if self._user32 is not None:
            w = int(self._user32.GetSystemMetrics(SM_CXSCREEN))
            h = int(self._user32.GetSystemMetrics(SM_CYSCREEN))
            if w > 0 and h > 0:
                self.screen_width = w
                self.screen_height = h
                return w, h
        self.screen_width = 1920
        self.screen_height = 1080
        return self.screen_width, self.screen_height

    def get_virtual_screen_bounds(self):
        """Returns (vx, vy, vw, vh) spanning all connected monitors."""
        if self._user32 is not None:
            try:
                vx = int(self._user32.GetSystemMetrics(SM_XVIRTUALSCREEN))
                vy = int(self._user32.GetSystemMetrics(SM_YVIRTUALSCREEN))
                vw = int(self._user32.GetSystemMetrics(SM_CXVIRTUALSCREEN))
                vh = int(self._user32.GetSystemMetrics(SM_CYVIRTUALSCREEN))
                if vw > 0 and vh > 0:
                    self.vscreen_x, self.vscreen_y = vx, vy
                    self.vscreen_w, self.vscreen_h = vw, vh
                    return vx, vy, vw, vh
            except Exception:
                pass
        self.vscreen_x, self.vscreen_y = 0, 0
        self.vscreen_w, self.vscreen_h = self.screen_width, self.screen_height
        return 0, 0, self.screen_width, self.screen_height

    def get_cursor_pos(self):
        if self._user32 is None:
            return self._last_sent_pos if self._last_sent_pos is not None else (0, 0)
        pt = wintypes.POINT()
        if not self._user32.GetCursorPos(ctypes.byref(pt)):
            ensure_desktop_attached()
            self._user32.GetCursorPos(ctypes.byref(pt))
        return int(pt.x), int(pt.y)

    def lock_anchor(self, duration=0.08, pos=None):
        """Freezes cursor coordinate updates momentarily to eliminate click drift."""
        with self._io_lock:
            if pos is not None:
                ax = max(self.vscreen_x, min(int(round(pos[0])), self.vscreen_x + self.vscreen_w - 1))
                ay = max(self.vscreen_y, min(int(round(pos[1])), self.vscreen_y + self.vscreen_h - 1))
                self.anchor_pos = (ax, ay)
            else:
                self.anchor_pos = self.get_cursor_pos()
            self.anchor_until = time.perf_counter() + float(duration)

    def unlock_anchor(self):
        with self._io_lock:
            self.anchor_pos = None
            self.anchor_until = 0.0

    def move_to(self, x, y, force=False):
        """
        Moves the cursor to (x, y) while respecting active click anchors.
        Uses atomic Win32 SendInput(MOUSEEVENTF_MOVE | MOUSEEVENTF_ABSOLUTE | MOUSEEVENTF_VIRTUALDESK)
        for exact multi-monitor / high-DPI cursor injection with SetCursorPos fallback.
        """
        now = time.perf_counter()
        with self._io_lock:
            if not force and self.anchor_pos is not None:
                if now < self.anchor_until:
                    return self.anchor_pos[0], self.anchor_pos[1]
                self.anchor_pos = None

            target_x = max(self.vscreen_x, min(int(round(x)), self.vscreen_x + self.vscreen_w - 1))
            target_y = max(self.vscreen_y, min(int(round(y)), self.vscreen_y + self.vscreen_h - 1))

            if not force and self._last_sent_pos == (target_x, target_y):
                return target_x, target_y

            if self._user32 is not None:
                moved = False
                if self.use_sendinput_move:
                    abs_x, abs_y = pixel_to_virtual_desktop_abs(
                        target_x, target_y,
                        self.vscreen_x, self.vscreen_y,
                        self.vscreen_w, self.vscreen_h,
                    )
                    sent = self._send_inputs([
                        _make_mouse_input(
                            MOUSEEVENTF_MOVE | MOUSEEVENTF_ABSOLUTE | MOUSEEVENTF_VIRTUALDESK,
                            dx=abs_x,
                            dy=abs_y,
                        )
                    ])
                    moved = sent > 0
                if not moved:
                    ret = self._user32.SetCursorPos(target_x, target_y)
                    if not ret:
                        ensure_desktop_attached()
                        self._user32.SetCursorPos(target_x, target_y)

            self._last_sent_pos = (target_x, target_y)
            return target_x, target_y

    def left_click(self):
        """Atomic zero-block left click via SendInput."""
        with self._io_lock:
            self._send_inputs([
                _make_mouse_input(MOUSEEVENTF_LEFTDOWN),
                _make_mouse_input(MOUSEEVENTF_LEFTUP),
            ])
        self.sound_player.play("click")

    def double_click(self):
        """Non-blocking double click in a short daemon thread."""
        def _exec_double():
            ensure_desktop_attached()
            with self._io_lock:
                self._send_inputs([
                    _make_mouse_input(MOUSEEVENTF_LEFTDOWN),
                    _make_mouse_input(MOUSEEVENTF_LEFTUP),
                ])
            time.sleep(0.04)
            with self._io_lock:
                self._send_inputs([
                    _make_mouse_input(MOUSEEVENTF_LEFTDOWN),
                    _make_mouse_input(MOUSEEVENTF_LEFTUP),
                ])
            self.sound_player.play("double_click")

        threading.Thread(target=_exec_double, daemon=True).start()

    def right_click(self):
        """Atomic zero-block context menu right click via SendInput."""
        with self._io_lock:
            self._send_inputs([
                _make_mouse_input(MOUSEEVENTF_RIGHTDOWN),
                _make_mouse_input(MOUSEEVENTF_RIGHTUP),
            ])
        self.sound_player.play("right_click")

    def middle_click(self):
        """Atomic zero-block middle click via SendInput (no blocking sleep)."""
        with self._io_lock:
            self._send_inputs([
                _make_mouse_input(MOUSEEVENTF_MIDDLEDOWN),
                _make_mouse_input(MOUSEEVENTF_MIDDLEUP),
            ])
        self.sound_player.play("click")

    def start_drag(self):
        """Begins mouse drag (holding left button); idempotent & unlocks click anchor."""
        with self._io_lock:
            self.anchor_pos = None
            self.anchor_until = 0.0
            if not self.is_dragging:
                self.is_dragging = True
                self._send_inputs([_make_mouse_input(MOUSEEVENTF_LEFTDOWN)])
                self.sound_player.play("drag_start")

    def end_drag(self):
        """Ends mouse drag (releases left button); idempotent."""
        with self._io_lock:
            if self.is_dragging:
                self.is_dragging = False
                self._send_inputs([_make_mouse_input(MOUSEEVENTF_LEFTUP)])
                self.sound_player.play("drag_end")

    def scroll(self, steps):
        """
        Scrolls the vertical mouse wheel.
        `steps` is in standard wheel notches (1 step = WHEEL_DELTA = 120).
        steps > 0: Scroll Up, steps < 0: Scroll Down.
        """
        if steps == 0:
            return
        clamped = max(-10.0, min(10.0, float(steps)))
        delta = int(round(clamped * WHEEL_DELTA))
        if delta == 0:
            return
        with self._io_lock:
            self._send_inputs([_make_mouse_input(MOUSEEVENTF_WHEEL, mouse_data=delta)])

    def zoom(self, steps):
        """
        Performs clean Ctrl + Mouse Wheel zoom (standard Windows browser/app zoom).
        `steps` is in standard wheel notches (+1 = zoom in, -1 = zoom out).
        """
        if steps == 0:
            return
        clamped = max(-4.0, min(4.0, float(steps)))
        delta = int(round(clamped * WHEEL_DELTA))
        if delta == 0:
            return
        with self._io_lock:
            self._send_inputs([
                _make_key_input(VK_CONTROL, key_up=False),
                _make_mouse_input(MOUSEEVENTF_WHEEL, mouse_data=delta),
                _make_key_input(VK_CONTROL, key_up=True),
            ])

    def volume_up(self):
        with self._io_lock:
            self._send_inputs([
                _make_key_input(VK_VOLUME_UP, key_up=False),
                _make_key_input(VK_VOLUME_UP, key_up=True),
            ])
        self.sound_player.play("volume")

    def volume_down(self):
        with self._io_lock:
            self._send_inputs([
                _make_key_input(VK_VOLUME_DOWN, key_up=False),
                _make_key_input(VK_VOLUME_DOWN, key_up=True),
            ])
        self.sound_player.play("volume")

    def volume_mute(self):
        with self._io_lock:
            self._send_inputs([
                _make_key_input(VK_VOLUME_MUTE, key_up=False),
                _make_key_input(VK_VOLUME_MUTE, key_up=True),
            ])

    def show_desktop(self):
        """Toggle Show Desktop (Win+D) atomically."""
        with self._io_lock:
            self._send_inputs([
                _make_key_input(VK_LWIN, key_up=False, extended=True),
                _make_key_input(VK_KEY_D, key_up=False),
                _make_key_input(VK_KEY_D, key_up=True),
                _make_key_input(VK_LWIN, key_up=True, extended=True),
            ])
        self.sound_player.play("toggle_on")

    def alt_tab(self):
        """Switch active applications (Alt+Tab) atomically."""
        with self._io_lock:
            self._send_inputs([
                _make_key_input(VK_MENU, key_up=False),
                _make_key_input(VK_TAB, key_up=False),
                _make_key_input(VK_TAB, key_up=True),
                _make_key_input(VK_MENU, key_up=True),
            ])
        self.sound_player.play("toggle_on")

    def media_play_pause(self):
        """Toggle Media Play / Pause."""
        with self._io_lock:
            self._send_inputs([
                _make_key_input(VK_MEDIA_PLAY_PAUSE, key_up=False),
                _make_key_input(VK_MEDIA_PLAY_PAUSE, key_up=True),
            ])
        self.sound_player.play("click")

    def browser_back(self):
        """Navigate backwards in web browser."""
        with self._io_lock:
            self._send_inputs([
                _make_key_input(VK_BROWSER_BACK, key_up=False),
                _make_key_input(VK_BROWSER_BACK, key_up=True),
            ])
        self.sound_player.play("click")

    def browser_forward(self):
        """Navigate forward in web browser."""
        with self._io_lock:
            self._send_inputs([
                _make_key_input(VK_BROWSER_FORWARD, key_up=False),
                _make_key_input(VK_BROWSER_FORWARD, key_up=True),
            ])
        self.sound_player.play("click")

    def execute_key_combo(self, combo_str):
        """
        Executes a custom keyboard shortcut combo like 'CTRL+SHIFT+T', 'WIN+D',
        'ALT+TAB', 'WIN+SHIFT+S', 'CTRL+C', 'F5', or 'SPACE'.
        """
        if not combo_str or not isinstance(combo_str, str):
            return False
        key_map = {
            "CTRL": VK_CONTROL, "CONTROL": VK_CONTROL,
            "ALT": VK_MENU, "MENU": VK_MENU,
            "SHIFT": 0x10,
            "WIN": VK_LWIN, "LWIN": VK_LWIN, "META": VK_LWIN,
            "TAB": VK_TAB, "ENTER": 0x0D, "RETURN": 0x0D,
            "ESC": 0x1B, "ESCAPE": 0x1B, "SPACE": 0x20,
            "BACKSPACE": 0x08, "DELETE": 0x2E, "DEL": 0x2E,
            "LEFT": 0x25, "UP": 0x26, "RIGHT": 0x27, "DOWN": 0x28,
            "HOME": 0x24, "END": 0x23, "PGUP": 0x21, "PGDN": 0x22,
            "PLAY_PAUSE": VK_MEDIA_PLAY_PAUSE, "NEXT_TRACK": VK_MEDIA_NEXT,
            "PREV_TRACK": VK_MEDIA_PREV, "VOL_UP": VK_VOLUME_UP,
            "VOL_DOWN": VK_VOLUME_DOWN, "MUTE": VK_VOLUME_MUTE,
        }
        for n in range(1, 13):
            key_map[f"F{n}"] = 0x6F + n

        tokens = [t.strip().upper() for t in combo_str.split("+") if t.strip()]
        vks = []
        for tok in tokens:
            if tok in key_map:
                vks.append((key_map[tok], tok in ("WIN", "LWIN", "META", "LEFT", "UP", "RIGHT", "DOWN", "HOME", "END", "DELETE", "DEL")))
            elif len(tok) == 1 and ("A" <= tok <= "Z" or "0" <= tok <= "9"):
                vks.append((ord(tok), False))
        if not vks:
            return False

        downs = [_make_key_input(vk, key_up=False, extended=ext) for vk, ext in vks]
        ups = [_make_key_input(vk, key_up=True, extended=ext) for vk, ext in reversed(vks)]
        with self._io_lock:
            self._send_inputs(downs + ups)
        self.sound_player.play("toggle_on")
        return True

    def toggle_sound(self):
        self.sound_player.enabled = not self.sound_player.enabled
        return self.sound_player.enabled

    @staticmethod
    def classify_app_category(process_name, title=""):
        """Classify a foreground Windows application into a gesture-profile category."""
        proc = (process_name or "").strip().lower()
        ttl = (title or "").strip().lower()
        if any(k in proc for k in ("chrome", "msedge", "firefox", "brave", "opera", "vivaldi", "arc")):
            return "browser"
        if any(k in proc for k in ("powerpnt", "soffice", "acrobat", "acrord32", "foxit", "sumatrapdf")) or "powerpoint" in ttl:
            return "presentation"
        if any(k in proc for k in ("vlc", "spotify", "mpc-hc", "potplayer", "wmplayer", "itunes", "music")):
            return "media"
        if any(k in proc for k in ("photoshop", "blender", "figma", "illustrator", "premiere", "afterfx", "krita", "gimp")):
            return "creative"
        if any(k in proc for k in ("code", "devenv", "pycharm", "idea64", "notepad", "sublime_text", "cursor", "windsurf")):
            return "editor"
        if any(k in proc for k in ("explorer", "searchhost", "shellexperiencehost", "taskmgr", "cmd", "powershell", "windowsterminal")):
            return "system"
        return "other"

    def get_foreground_app(self):
        """Return active foreground window process, title, PID, and software category."""
        fallback = {"process": "", "title": "", "pid": 0, "category": "other"}
        if not IS_WINDOWS or self._user32 is None:
            return fallback
        try:
            hwnd = self._user32.GetForegroundWindow()
            if not hwnd:
                return fallback

            length = int(self._user32.GetWindowTextLengthW(hwnd))
            title = ""
            if length > 0:
                buf = ctypes.create_unicode_buffer(length + 1)
                self._user32.GetWindowTextW(hwnd, buf, length + 1)
                title = buf.value.strip()

            pid = wintypes.DWORD(0)
            self._user32.GetWindowThreadProcessId(hwnd, ctypes.byref(pid))
            proc_name = ""
            if pid.value:
                kernel32 = ctypes.WinDLL("kernel32", use_last_error=True)
                # PROCESS_QUERY_LIMITED_INFORMATION = 0x1000
                h_proc = kernel32.OpenProcess(0x1000, False, pid.value)
                if h_proc:
                    try:
                        p_buf = ctypes.create_unicode_buffer(512)
                        p_len = wintypes.DWORD(512)
                        if kernel32.QueryFullProcessImageNameW(h_proc, 0, p_buf, ctypes.byref(p_len)):
                            proc_name = os.path.basename(p_buf.value)
                    finally:
                        kernel32.CloseHandle(h_proc)

            return {
                "process": proc_name,
                "title": title,
                "pid": int(pid.value),
                "category": self.classify_app_category(proc_name, title),
            }
        except Exception:
            return fallback
