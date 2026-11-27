# SSJ HoloMotion (AirCommander)

In-air hand gesture desktop controller, interactive web studio, Android wrapper, and Microsoft Store packaging for Windows.

## Repository Structure

- `AirCommander/` — Core Python hand-tracking backend, MediaPipe hand landmarker model (`models/hand_landmarker.task`), One-Euro adaptive cursor filter (`filter.py`), dual-hand gesture detector (`gesture_detector.py`), HUD renderer (`hud_renderer.py`), Win32 input controller (`input_controller.py`), native WebView2 desktop app (`windows_app.py`), PyInstaller build script (`build_exe.py`), and web studio (`web_studio/index.html`). See [AirCommander/README.md](AirCommander/README.md) for gesture controls and details.
- `SSJ_HoloMotion_Studio.html` & `AirCommander_Studio.html` — Standalone interactive Studio HTML frontends.
- `mobile_build/` — Android WebView wrapper source (`src/com/ssj/holomotion/MainActivity.java`), manifest, icons, and APK builder (`build_apk.py`).
- `MicrosoftStore_Package/` — MSIX/Appx manifest, store assets, and publishing guide (`HOW_TO_PUBLISH_MICROSOFT_STORE.md`).
- `assets/` — Brand icons, multi-resolution transparent PNGs, ICO files, and gesture graphics.
- `Launch_SSJ_HoloMotion.bat`, `Launch_SSJ_Studio_Web.bat`, `Launch_AirCommander.bat`, `launcher.cs` — Windows launch scripts and native launcher source.

## Quick Start (Windows)

- **Desktop App + Vision Backend**: Run `Launch_SSJ_HoloMotion.bat` (or `AirCommander/run_air_commander.bat`).
- **Standalone Web Studio**: Open `SSJ_HoloMotion_Studio.html` or run `Launch_SSJ_Studio_Web.bat`.
