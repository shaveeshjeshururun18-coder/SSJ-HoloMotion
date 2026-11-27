"""
Automated PyInstaller Build Script for SSJ HoloMotion Windows Executable (.exe).
Packages MediaPipe, OpenCV, pywebview (WebView2), HTML assets, and model into a standalone Windows app.
"""

import os
import shutil
import subprocess
import sys
import PyInstaller.__main__

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT_DIR = os.path.dirname(BASE_DIR)
ICON_PATH = os.path.join(BASE_DIR, "assets", "icons", "SSJ_HoloMotion.ico")
HTML_STUDIO = os.path.join(ROOT_DIR, "SSJ_HoloMotion_Studio.html")
MODEL_PATH = os.path.join(BASE_DIR, "models", "hand_landmarker.task")
DIST_DIR = os.path.join(ROOT_DIR, "dist")
BUILD_DIR = os.path.join(BASE_DIR, "build_temp")


def build():
    print("=" * 65)
    print("  BUILDING SSJ HOLOMOTION WINDOWS EXECUTABLE (.EXE)")
    print("=" * 65)

    os.makedirs(DIST_DIR, exist_ok=True)
    os.makedirs(BUILD_DIR, exist_ok=True)

    # PyInstaller Arguments
    args = [
        os.path.join(BASE_DIR, "windows_app.py"),
        f"--name=SSJ_HoloMotion",
        f"--icon={ICON_PATH}",
        f"--distpath={DIST_DIR}",
        f"--workpath={BUILD_DIR}",
        "--onedir",
        "--noconfirm",
        # Data files
        f"--add-data={HTML_STUDIO};.",
        f"--add-data={MODEL_PATH};models",
        f"--add-data={ICON_PATH};assets/icons",
        # Collect all mediapipe and webview data
        "--collect-all=mediapipe",
        "--collect-all=webview",
        "--collect-all=clr_loader",
        "--collect-all=pythonnet",
        # Hidden imports
        "--hidden-import=webview.platforms.winforms",
        "--hidden-import=webview.platforms.edgechromium",
        "--hidden-import=http.server",
        "--hidden-import=socketserver",
        "--hidden-import=threading",
        "--hidden-import=queue",
        "--hidden-import=ctypes",
        "--hidden-import=numpy",
        "--hidden-import=cv2",
    ]

    print(f"Running PyInstaller with {len(args)} options...")
    PyInstaller.__main__.run(args)

    exe_path = os.path.join(DIST_DIR, "SSJ_HoloMotion", "SSJ_HoloMotion.exe")
    if os.path.exists(exe_path):
        exe_size = os.path.getsize(exe_path)
        print("\n" + "=" * 65)
        print(" SUCCESS! SSJ HoloMotion Windows Executable created:")
        print(f" Exe Location: {exe_path}")
        print(f" Size: {exe_size:,} bytes")
        print("=" * 65 + "\n")
    else:
        print("[ERROR] Executable build could not be located at expected path.")


if __name__ == "__main__":
    build()
