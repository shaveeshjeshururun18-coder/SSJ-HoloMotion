"""
Automated Cross-Platform Android APK Builder for SSJ HoloMotion Mobile.
Preserves the existing AndroidManifest.xml, MainActivity.java (AndroidBridge),
HoloMotionAccessibilityService.java, and res/xml/accessibility_service_config.xml
while compiling and signing a production-ready APK via Android SDK build-tools.
"""

import glob
import os
import shutil
import subprocess
import sys
import zipfile
try:
    from PIL import Image
except ImportError:
    Image = None

IS_WINDOWS = os.name == "nt"


def _find_android_sdk():
    candidates = [
        os.environ.get("ANDROID_HOME"),
        os.environ.get("ANDROID_SDK_ROOT"),
        os.path.join(os.path.expanduser("~"), "AppData", "Local", "Android", "Sdk"),
        os.path.join(os.path.expanduser("~"), "Library", "Android", "sdk"),
        os.path.join(os.path.expanduser("~"), "Android", "Sdk"),
        "/usr/lib/android-sdk",
    ]
    for c in candidates:
        if c and os.path.isdir(c):
            return c
    return candidates[2] if IS_WINDOWS else candidates[4]


def _pick_highest_subdir(parent_dir, preferred=None):
    if preferred and os.path.isdir(os.path.join(parent_dir, preferred)):
        return os.path.join(parent_dir, preferred)
    if not os.path.isdir(parent_dir):
        return os.path.join(parent_dir, preferred or "34.0.0")
    entries = sorted(
        (d for d in os.listdir(parent_dir) if os.path.isdir(os.path.join(parent_dir, d))),
        reverse=True,
    )
    return os.path.join(parent_dir, entries[0] if entries else (preferred or "34.0.0"))


def _tool_path(directory, name, windows_ext=".exe"):
    ext = windows_ext if IS_WINDOWS else ""
    candidate = os.path.join(directory, f"{name}{ext}")
    if os.path.exists(candidate):
        return candidate
    found = shutil.which(name)
    return found or candidate


def _run_tool(tool_cmd, args):
    if IS_WINDOWS and str(tool_cmd).lower().endswith((".bat", ".cmd")):
        cmd = ["cmd.exe", "/c", tool_cmd, *args]
    else:
        cmd = [tool_cmd, *args]
    subprocess.run(cmd, check=True)


ANDROID_SDK = _find_android_sdk()
BUILD_TOOLS_DIR = _pick_highest_subdir(os.path.join(ANDROID_SDK, "build-tools"), preferred="34.0.0")
PLATFORM_DIR = _pick_highest_subdir(os.path.join(ANDROID_SDK, "platforms"), preferred="android-34")
ANDROID_JAR = os.path.join(PLATFORM_DIR, "android.jar")
AAPT2 = _tool_path(BUILD_TOOLS_DIR, "aapt2", ".exe")
D8_BIN = _tool_path(BUILD_TOOLS_DIR, "d8", ".bat")
ZIPALIGN = _tool_path(BUILD_TOOLS_DIR, "zipalign", ".exe")
APKSIGNER_BIN = _tool_path(BUILD_TOOLS_DIR, "apksigner", ".bat")

JAVA_HOME = os.environ.get("JAVA_HOME") or (r"C:\Program Files\Microsoft\jdk-17.0.20.101-hotspot" if IS_WINDOWS else "")
JAVAC = shutil.which("javac") or (os.path.join(JAVA_HOME, "bin", "javac.exe" if IS_WINDOWS else "javac") if JAVA_HOME else "javac")
KEYTOOL = shutil.which("keytool") or (os.path.join(JAVA_HOME, "bin", "keytool.exe" if IS_WINDOWS else "keytool") if JAVA_HOME else "keytool")

WORK_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT_DIR = os.path.dirname(WORK_DIR)
SRC_HTML = os.path.join(WORK_DIR, "mobile_controller.html")
_ICON_CANDIDATES = [
    os.path.join(ROOT_DIR, "AirCommander", "logo-256x256-transparent.png"),
    os.path.join(ROOT_DIR, "logo-4096x4096-transparent.png"),
    os.path.join(ROOT_DIR, "assets", "logo-256x256-transparent.png"),
]
SRC_ICON = next((p for p in _ICON_CANDIDATES if os.path.exists(p)), _ICON_CANDIDATES[0])
OUTPUT_APK = os.path.join(ROOT_DIR, "SSJ_HoloMotion.apk")


def main():
    print("=" * 65)
    print("  BUILDING SSJ HOLOMOTION ANDROID APK")
    print("=" * 65)

    os.makedirs(WORK_DIR, exist_ok=True)
    res_dir = os.path.join(WORK_DIR, "res")
    assets_dir = os.path.join(WORK_DIR, "assets")
    src_dir = os.path.join(WORK_DIR, "src", "com", "ssj", "holomotion")
    os.makedirs(res_dir, exist_ok=True)
    os.makedirs(assets_dir, exist_ok=True)
    os.makedirs(src_dir, exist_ok=True)

    # 1. Generate Mipmap Icons (preserve existing icons if Pillow is not installed)
    print("[1/7] Checking / generating mobile app mipmap icons...")
    if Image is not None and os.path.exists(SRC_ICON):
        icon_src = Image.open(SRC_ICON).convert("RGBA")
        mipmap_sizes = {
            "mipmap-mdpi": (48, 48),
            "mipmap-hdpi": (72, 72),
            "mipmap-xhdpi": (96, 96),
            "mipmap-xxhdpi": (144, 144),
            "mipmap-xxxhdpi": (192, 192),
        }
        for folder, size in mipmap_sizes.items():
            folder_path = os.path.join(res_dir, folder)
            os.makedirs(folder_path, exist_ok=True)
            bg = Image.new("RGBA", size, (237, 234, 228, 255))
            pad = int(size[0] * 0.12)
            logo_w = size[0] - 2 * pad
            logo_h = size[1] - 2 * pad
            resized = icon_src.resize((logo_w, logo_h), Image.Resampling.LANCZOS)
            bg.paste(resized, (pad, pad), resized)
            bg.save(os.path.join(folder_path, "ic_launcher.png"))
    else:
        print("      Using existing mipmap launcher icons in mobile_build/res/.")

    # 2. Copy Web Studio Assets
    print("[2/7] Bundling self-contained offline mobile_controller.html into APK assets...")
    shutil.copy(SRC_HTML, os.path.join(assets_dir, "index.html"))

    # 3. Verify AndroidManifest.xml (do NOT overwrite native AccessibilityService / Overlay config)
    manifest_path = os.path.join(WORK_DIR, "AndroidManifest.xml")
    if not os.path.exists(manifest_path):
        raise FileNotFoundError(f"Missing {manifest_path}")
    print(f"[3/7] Preserving existing AndroidManifest.xml ({manifest_path})")

    # 4. Compile ALL Java sources in src/com/ssj/holomotion/ (MainActivity + HoloMotionAccessibilityService)
    java_files = sorted(glob.glob(os.path.join(src_dir, "*.java")))
    if not java_files:
        raise FileNotFoundError(f"No .java source files found in {src_dir}")
    print(f"[4/7] Compiling {len(java_files)} Java source file(s): {[os.path.basename(f) for f in java_files]}")

    for label, path_val in (
        ("android.jar", ANDROID_JAR),
        ("aapt2", AAPT2),
        ("d8", D8_BIN),
        ("zipalign", ZIPALIGN),
        ("apksigner", APKSIGNER_BIN),
    ):
        if not os.path.exists(path_val):
            raise FileNotFoundError(
                f"Required Android SDK tool '{label}' not found at {path_val}. "
                "Set ANDROID_HOME / ANDROID_SDK_ROOT with build-tools and platform android-34."
            )

    bin_classes = os.path.join(WORK_DIR, "bin_classes")
    if os.path.exists(bin_classes):
        shutil.rmtree(bin_classes)
    os.makedirs(bin_classes, exist_ok=True)
    subprocess.run([JAVAC, "-cp", ANDROID_JAR, "-d", bin_classes, *java_files], check=True)

    # 5. Convert ALL compiled Java bytecode (including inner classes) to classes.dex using d8
    print("[5/7] Converting bytecode to classes.dex using Android D8...")
    class_files = []
    for root, _, files in os.walk(bin_classes):
        for fname in files:
            if fname.endswith(".class"):
                class_files.append(os.path.join(root, fname))
    dex_output = os.path.join(WORK_DIR, "dex")
    if os.path.exists(dex_output):
        shutil.rmtree(dex_output)
    os.makedirs(dex_output, exist_ok=True)

    _run_tool(D8_BIN, ["--lib", ANDROID_JAR, "--output", dex_output, *class_files])

    # 6. Compile Resources with AAPT2 (includes mipmap icons + res/xml/accessibility_service_config.xml)
    print("[6/7] Linking Android resources and packaging unsigned APK...")
    compiled_res = os.path.join(WORK_DIR, "compiled_res.zip")
    if os.path.exists(compiled_res):
        os.remove(compiled_res)
    _run_tool(AAPT2, ["compile", "--dir", res_dir, "-o", compiled_res])

    unsigned_apk = os.path.join(WORK_DIR, "unsigned.apk")
    if os.path.exists(unsigned_apk):
        os.remove(unsigned_apk)
    _run_tool(
        AAPT2,
        [
            "link",
            "-I", ANDROID_JAR,
            "--manifest", manifest_path,
            "-o", unsigned_apk,
            "-A", assets_dir,
            compiled_res,
        ],
    )

    dex_file = os.path.join(dex_output, "classes.dex")
    with zipfile.ZipFile(unsigned_apk, "a") as z:
        z.write(dex_file, "classes.dex")

    # 7. Zipalign & Sign APK (local debug.keystore is gitignored and never committed)
    print("[7/7] Aligning and signing APK...")
    aligned_apk = os.path.join(WORK_DIR, "aligned.apk")
    if os.path.exists(aligned_apk):
        os.remove(aligned_apk)
    _run_tool(ZIPALIGN, ["-v", "-p", "4", unsigned_apk, aligned_apk])

    keystore_path = os.path.join(WORK_DIR, "debug.keystore")
    if not os.path.exists(keystore_path):
        subprocess.run(
            [
                KEYTOOL, "-genkeypair", "-v",
                "-keystore", keystore_path,
                "-storepass", "android",
                "-alias", "androiddebugkey",
                "-keypass", "android",
                "-keyalg", "RSA",
                "-keysize", "2048",
                "-validity", "10000",
                "-dname", "CN=Android Debug,O=Android,C=US",
            ],
            check=True,
        )

    _run_tool(
        APKSIGNER_BIN,
        [
            "sign",
            "--ks", keystore_path,
            "--ks-pass", "pass:android",
            "--ks-key-alias", "androiddebugkey",
            "--key-pass", "pass:android",
            "--out", OUTPUT_APK,
            aligned_apk,
        ],
    )

    apk_size = os.path.getsize(OUTPUT_APK)
    print("\n" + "=" * 65)
    print(" SUCCESS! Android APK created successfully:")
    print(f" Path: {OUTPUT_APK}")
    print(f" Size: {apk_size:,} bytes ({apk_size / (1024 * 1024):.2f} MB)")
    print("=" * 65 + "\n")


if __name__ == "__main__":
    main()
