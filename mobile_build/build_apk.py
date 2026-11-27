"""
Automated Android APK Builder for SSJ HoloMotion Mobile.
Uses Android SDK build-tools (aapt2, d8, zipalign, apksigner) and Java 17
to compile a signed, production-ready APK with camera gesture permissions.
"""

import os
import shutil
import subprocess
import sys
import zipfile
from PIL import Image

ANDROID_SDK = r"C:\Users\HP\AppData\Local\Android\Sdk"
BUILD_TOOLS_DIR = os.path.join(ANDROID_SDK, "build-tools", "34.0.0")
ANDROID_JAR = os.path.join(ANDROID_SDK, "platforms", "android-34", "android.jar")
AAPT2 = os.path.join(BUILD_TOOLS_DIR, "aapt2.exe")
D8_BAT = os.path.join(BUILD_TOOLS_DIR, "d8.bat")
ZIPALIGN = os.path.join(BUILD_TOOLS_DIR, "zipalign.exe")
APKSIGNER_BAT = os.path.join(BUILD_TOOLS_DIR, "apksigner.bat")

JAVA_HOME = r"C:\Program Files\Microsoft\jdk-17.0.20.101-hotspot"
JAVAC = os.path.join(JAVA_HOME, "bin", "javac.exe")
KEYTOOL = os.path.join(JAVA_HOME, "bin", "keytool.exe")

WORK_DIR = r"D:\chikkom\mobile_build"
SRC_HTML = r"D:\chikkom\SSJ_HoloMotion_Studio.html"
SRC_ICON = r"C:\Users\HP\Downloads\logo-256x256-transparent.png"
OUTPUT_APK = r"D:\chikkom\SSJ_HoloMotion.apk"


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

    # 1. Generate Mipmap Icons
    print("[1/7] Generating mobile app icons from logo-256x256-transparent.png...")
    icon_src = Image.open(SRC_ICON).convert('RGBA')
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
        # Create high-contrast brand background
        bg = Image.new('RGBA', size, (237, 234, 228, 255))
        pad = int(size[0] * 0.12)
        logo_w = size[0] - 2 * pad
        logo_h = size[1] - 2 * pad
        resized = icon_src.resize((logo_w, logo_h), Image.Resampling.LANCZOS)
        bg.paste(resized, (pad, pad), resized)
        bg.save(os.path.join(folder_path, "ic_launcher.png"))

    # 2. Copy Web Studio Assets
    print("[2/7] Bundling UX Pilot mobile studio HTML & Three.js assets...")
    shutil.copy(SRC_HTML, os.path.join(assets_dir, "index.html"))

    # 3. Create AndroidManifest.xml
    print("[3/7] Generating AndroidManifest.xml with Camera & Hardware permissions...")
    manifest_content = """<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.ssj.holomotion"
    android:versionCode="3"
    android:versionName="3.0.0">

    <uses-sdk android:minSdkVersion="24" android:targetSdkVersion="34" />

    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.CAMERA" />
    <uses-permission android:name="android.permission.RECORD_AUDIO" />
    <uses-permission android:name="android.permission.MODIFY_AUDIO_SETTINGS" />

    <uses-feature android:name="android.hardware.camera" android:required="false" />
    <uses-feature android:name="android.hardware.camera.autofocus" android:required="false" />

    <application
        android:label="SSJ HoloMotion"
        android:icon="@mipmap/ic_launcher"
        android:hardwareAccelerated="true"
        android:theme="@android:style/Theme.NoTitleBar.Fullscreen">
        
        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:configChanges="orientation|screenSize|keyboardHidden"
            android:screenOrientation="user">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>
"""
    manifest_path = os.path.join(WORK_DIR, "AndroidManifest.xml")
    with open(manifest_path, "w", encoding="utf-8") as f:
        f.write(manifest_content)

    # 4. Create MainActivity.java
    print("[4/7] Compiling Java Activity with WebChromeClient camera permission handler...")
    java_content = """package com.ssj.holomotion;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.PermissionRequest;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.content.pm.PackageManager;
import android.Manifest;

public class MainActivity extends Activity {
    private WebView webView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // Check camera permissions at runtime
        if (checkSelfPermission(Manifest.permission.CAMERA) != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{Manifest.permission.CAMERA, Manifest.permission.RECORD_AUDIO}, 101);
        }

        webView = new WebView(this);
        setContentView(webView);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setAllowContentAccess(true);
        settings.setMediaPlaybackRequiresUserGesture(false);

        webView.setWebViewClient(new WebViewClient());
        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(final PermissionRequest request) {
                // Automatically grant camera and microphone access to in-air gesture tracker
                runOnUiThread(new Runnable() {
                    @Override
                    public void run() {
                        request.grant(request.getResources());
                    }
                });
            }
        });

        webView.loadUrl("file:///android_asset/index.html");
    }

    @Override
    public void onBackPressed() {
        if (webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }
}
"""
    java_file = os.path.join(src_dir, "MainActivity.java")
    with open(java_file, "w", encoding="utf-8") as f:
        f.write(java_content)

    # Compile Java classes
    bin_classes = os.path.join(WORK_DIR, "bin_classes")
    os.makedirs(bin_classes, exist_ok=True)
    subprocess.run([
        JAVAC,
        "-cp", ANDROID_JAR,
        "-d", bin_classes,
        java_file
    ], check=True)

    # 5. Convert Java bytecode to DEX using d8
    print("[5/7] Converting bytecode to classes.dex using Android D8...")
    class_files = [os.path.join(bin_classes, "com", "ssj", "holomotion", f) for f in os.listdir(os.path.join(bin_classes, "com", "ssj", "holomotion")) if f.endswith(".class")]
    dex_output = os.path.join(WORK_DIR, "dex")
    os.makedirs(dex_output, exist_ok=True)
    
    cmd_d8 = [
        "cmd.exe", "/c", D8_BAT,
        "--lib", ANDROID_JAR,
        "--output", dex_output,
        *class_files
    ]
    subprocess.run(cmd_d8, check=True)

    # 6. Compile Resources with AAPT2
    print("[6/7] Linking Android resources and packaging unsigned APK...")
    compiled_res = os.path.join(WORK_DIR, "compiled_res.zip")
    subprocess.run([
        AAPT2, "compile",
        "--dir", res_dir,
        "-o", compiled_res
    ], check=True)

    unsigned_apk = os.path.join(WORK_DIR, "unsigned.apk")
    subprocess.run([
        AAPT2, "link",
        "-I", ANDROID_JAR,
        "--manifest", manifest_path,
        "-o", unsigned_apk,
        "-A", assets_dir,
        compiled_res
    ], check=True)

    # Inject classes.dex into unsigned APK
    dex_file = os.path.join(dex_output, "classes.dex")
    with zipfile.ZipFile(unsigned_apk, "a") as z:
        z.write(dex_file, "classes.dex")

    # 7. Zipalign & Sign APK
    print("[7/7] Aligning and signing APK with debug keystore...")
    aligned_apk = os.path.join(WORK_DIR, "aligned.apk")
    if os.path.exists(aligned_apk):
        os.remove(aligned_apk)
    subprocess.run([ZIPALIGN, "-v", "-p", "4", unsigned_apk, aligned_apk], check=True)

    keystore_path = os.path.join(WORK_DIR, "debug.keystore")
    if not os.path.exists(keystore_path):
        subprocess.run([
            KEYTOOL, "-genkeypair", "-v",
            "-keystore", keystore_path,
            "-storepass", "android",
            "-alias", "androiddebugkey",
            "-keypass", "android",
            "-keyalg", "RSA",
            "-keysize", "2048",
            "-validity", "10000",
            "-dname", "CN=Android Debug,O=Android,C=US"
        ], check=True)

    cmd_sign = [
        "cmd.exe", "/c", APKSIGNER_BAT, "sign",
        "--ks", keystore_path,
        "--ks-pass", "pass:android",
        "--ks-key-alias", "androiddebugkey",
        "--key-pass", "pass:android",
        "--out", OUTPUT_APK,
        aligned_apk
    ]
    subprocess.run(cmd_sign, check=True)

    apk_size = os.path.getsize(OUTPUT_APK)
    print("\n" + "=" * 65)
    print(f" SUCCESS! Android APK created successfully:")
    print(f" Path: {OUTPUT_APK}")
    print(f" Size: {apk_size:,} bytes ({apk_size / (1024*1024):.2f} MB)")
    print("=" * 65 + "\n")


if __name__ == "__main__":
    main()
