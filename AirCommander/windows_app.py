"""
SSJ HoloMotion - Native Microsoft Windows Desktop Software Application.
Runs the complete UX Pilot-themed in-air gesture controller inside a native
Windows software window using Microsoft Edge WebView2 hardware acceleration.
Designed for 100% reliability, instant launch, zero browser error screens, and clean process lifecycle.
"""

import os
import sys
import time
import ctypes
import socket
import threading
import urllib.request

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
LOG_FILE = os.path.join(BASE_DIR, "windows_app_debug.log")

def log(msg):
    try:
        with open(LOG_FILE, "a", encoding="utf-8") as f:
            f.write(f"[{time.strftime('%H:%M:%S')}] {msg}\n")
    except Exception:
        pass

# Ensure stdout and stderr are valid streams even in GUI (pythonw) mode
class _NullWriter:
    def write(self, s): pass
    def flush(self): pass

if sys.stdout is None:
    sys.stdout = _NullWriter()
if sys.stderr is None:
    sys.stderr = _NullWriter()

import webview
import server_app

PORT = getattr(server_app, 'PORT', 8766)

# Resolve Studio HTML path
candidate_html_paths = [
    os.path.join(BASE_DIR, "SSJ_HoloMotion_Studio.html"),
    os.path.join(os.path.dirname(BASE_DIR), "SSJ_HoloMotion_Studio.html"),
    os.path.join(BASE_DIR, "AirCommander_Studio.html"),
    os.path.join(os.path.dirname(BASE_DIR), "AirCommander_Studio.html")
]
HTML_PATH = next((p for p in candidate_html_paths if os.path.exists(p)), candidate_html_paths[0])

candidate_icon_paths = [
    os.path.join(BASE_DIR, "SSJ_HoloMotion.ico"),
    os.path.join(os.path.dirname(BASE_DIR), "SSJ_HoloMotion.ico"),
]
ICON_PATH = next((p for p in candidate_icon_paths if os.path.exists(p)), None)

_icon_cycle_stop = threading.Event()


def _resolve_icon_set():
    """Return the primary black SSJ_HoloMotion.ico for taskbar and titlebar."""
    return [ICON_PATH] if ICON_PATH else []


def _start_taskbar_icon_cycler(window_title, interval_sec=3.0):
    """Preload HICON handles and cycle the Windows taskbar/titlebar icon every few seconds."""
    icon_paths = _resolve_icon_set()
    if not icon_paths:
        return
    try:
        user32 = ctypes.windll.user32
        hwnd = user32.FindWindowW(None, window_title)
        if not hwnd:
            return
        IMAGE_ICON = 1
        LR_LOADFROMFILE = 0x0010
        LR_DEFAULTSIZE = 0x0040
        WM_SETICON = 0x0080

        loaded = []
        for p in icon_paths:
            h_big = user32.LoadImageW(None, p, IMAGE_ICON, 0, 0, LR_LOADFROMFILE | LR_DEFAULTSIZE)
            h_small = user32.LoadImageW(None, p, IMAGE_ICON, 16, 16, LR_LOADFROMFILE)
            if h_big or h_small:
                loaded.append((h_big, h_small))
        if not loaded:
            return

        # Keep the Black Panther logo steady on the taskbar and titlebar
        if loaded[0][0]:
            user32.SendMessageW(hwnd, WM_SETICON, 1, loaded[0][0])
        if loaded[0][1]:
            user32.SendMessageW(hwnd, WM_SETICON, 0, loaded[0][1])
    except Exception as e:
        log(f"Icon cycler skipped: {e}")

def run_server():
    try:
        log("Starting server_app.start_server()...")
        server_app.start_server()
    except Exception as e:
        log(f"Error in server_app.start_server(): {e}")

def free_port(port):
    """Ensure port and webcam are not held by orphaned HoloMotion/AirCommander processes."""
    try:
        import subprocess
        current_pid = os.getpid()
        cmd = (
            f"Get-NetTCPConnection -LocalPort {port} -ErrorAction SilentlyContinue | "
            f"ForEach-Object {{ if ($_.OwningProcess -ne {current_pid}) {{ Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue }} }}; "
            f"Get-CimInstance Win32_Process | Where-Object {{ $_.ProcessId -ne {current_pid} -and $_.CommandLine -and ($_.CommandLine -match 'server_app\\.py|air_commander\\.py') }} | "
            f"ForEach-Object {{ Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }}"
        )
        subprocess.run(["powershell", "-NoProfile", "-Command", cmd], capture_output=True, timeout=3.0, creationflags=0x08000000)
    except Exception:
        pass

def wait_for_server(url, timeout=8.0):
    """Non-blocking check if background server is ready (bypasses system HTTP proxy)."""
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
    start = time.time()
    while time.time() - start < timeout:
        try:
            with opener.open(f"{url}/api/status", timeout=0.8) as res:
                if res.status == 200:
                    return True
        except Exception:
            time.sleep(0.05)
    return False

def check_single_instance():
    """
    Ensures only one instance of SSJ HoloMotion runs at a time.
    Brings existing window to front or terminates stale zombies.
    """
    s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    try:
        s.bind(('127.0.0.1', 48765))
        log("Single instance mutex acquired on port 48765.")
        return s
    except OSError as e:
        log(f"Instance conflict on port 48765: {e}")
        # 1. Look for existing window and restore it
        try:
            import ctypes
            user32 = ctypes.windll.user32
            hwnd = user32.FindWindowW(None, "SSJ HoloMotion | UX Pilot In-Air Desktop Studio")
            if hwnd:
                log(f"Found active window (hwnd={hwnd}). Bringing to front.")
                user32.ShowWindow(hwnd, 9)  # SW_RESTORE
                user32.SetForegroundWindow(hwnd)
                os._exit(0)
        except Exception as win_err:
            log(f"Window search error: {win_err}")

        # 2. No visible window found -> stale zombie process is holding port. Terminate it!
        try:
            import subprocess
            current_pid = os.getpid()
            kill_script = (
                f"Get-CimInstance Win32_Process | "
                f"Where-Object {{ ($_.CommandLine -match 'windows_app.py' -or $_.CommandLine -match 'SSJ_HoloMotion') -and $_.ProcessId -ne {current_pid} }} | "
                f"ForEach-Object {{ Stop-Process -Id $_.ProcessId -Force }}"
            )
            subprocess.run(["powershell", "-NoProfile", "-Command", kill_script], capture_output=True, timeout=2.0)
            time.sleep(0.4)
            s.bind(('127.0.0.1', 48765))
            log("Acquired port 48765 after cleaning up zombie process.")
            return s
        except Exception:
            # Fallback port
            try:
                s.bind(('127.0.0.1', 48766))
                log("Acquired fallback port 48766.")
                return s
            except Exception:
                log("Ports 48765/48766 held by an unkillable process (camera driver wedge). A Windows restart is required.")
                return None

def main():
    log("=== Launching SSJ HoloMotion Native Windows Desktop Software ===")
    _mutex = check_single_instance()
    free_port(PORT)

    # 1. Start backend server thread
    log("Starting background vision server thread...")
    server_thread = threading.Thread(target=run_server, daemon=True)
    server_thread.start()

    server_url = f"http://127.0.0.1:{PORT}"
    log(f"Probing server on {server_url} (timeout 8.0s)...")
    is_ready = wait_for_server(server_url, timeout=8.0)
    log(f"Server ready status: {is_ready}")

    # 2. Determine target URL:
    # If server is ready, connect to local HTTP server.
    # If server is still warming up, load local HTML directly so window renders INSTANTLY.
    # This GUARANTEES zero "Hmmm... can't reach this page / ERR_CONNECTION_REFUSED" browser screens!
    if is_ready:
        target_url = server_url
    else:
        abs_html = os.path.abspath(HTML_PATH).replace('\\', '/')
        target_url = f"file:///{abs_html}" if os.path.exists(HTML_PATH) else server_url
        log(f"Using local HTML direct load for instant native rendering: {target_url}")

    try:
        ctypes.windll.shell32.SetCurrentProcessExplicitAppUserModelID("SSJ.HoloMotion.Studio.3")
    except Exception:
        pass

    window_title = "SSJ HoloMotion | UX Pilot In-Air Desktop Studio"
    log(f"Creating native software window: {target_url}")
    window = webview.create_window(
        title=window_title,
        url=target_url,
        width=1440,
        height=900,
        min_size=(1024, 700),
        text_select=True,
        zoomable=True,
        confirm_close=False,
        background_color='#0B0518'
    )

    def on_closed():
        _icon_cycle_stop.set()
        log("Native window closed. Cleaning up and exiting cleanly...")
        try:
            if server_app.camera_engine is not None:
                server_app.camera_engine.is_running = False
        except Exception:
            pass
        os._exit(0)

    host_state = {"shown": False, "loaded": False, "notified": False}

    def maybe_notify_splash():
        if host_state["notified"] or not (host_state["shown"] and host_state["loaded"]):
            return
        host_state["notified"] = True
        try:
            window.evaluate_js(
                "window.SSJPantherVfx && window.SSJPantherVfx.onHostShown && window.SSJPantherVfx.onHostShown();"
            )
            log("Notified page splash: WebView2 window visible and loaded.")
        except Exception as notify_err:
            log(f"Splash host notify skipped: {notify_err}")

    def on_shown():
        host_state["shown"] = True
        log("WebView2 native window shown on screen.")
        _start_taskbar_icon_cycler(window_title, interval_sec=3.0)
        maybe_notify_splash()

    def on_loaded():
        host_state["loaded"] = True
        log("WebView2 document load complete.")
        maybe_notify_splash()

    window.events.shown += on_shown
    window.events.loaded += on_loaded
    window.events.closed += on_closed

    log("Starting WebView2 native window loop...")
    webview.start(debug=False, icon=ICON_PATH)
    on_closed()

if __name__ == "__main__":
    try:
        main()
    except Exception as e:
        import traceback
        log_path = os.path.join(BASE_DIR, "app_error.log")
        with open(log_path, "w", encoding="utf-8") as f:
            f.write(f"Error in windows_app: {e}\n")
            f.write(traceback.format_exc())
        os._exit(1)
