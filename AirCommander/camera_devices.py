"""
Shared Windows camera discovery, virtual-camera standby detection, and
mobile stream diagnostics for SSJ HoloMotion / AirCommander.

Uses Windows Media Foundation (MFEnumDeviceSources) so reported indices match
OpenCV's cv2.CAP_MSMF capture indices 1:1 instead of alphabetical Registry order.
"""

import ctypes
import ctypes.wintypes as wt
import json
import os
import shutil
import subprocess
import sys
import urllib.request
import uuid
try:
    import numpy as np
except ImportError:
    np = None

VIRTUAL_CAMERA_KEYWORDS = (
    "droidcam",
    "iriun",
    "camo",
    "epoccam",
    "ivcam",
    "obs virtual",
    "virtual camera",
    "vcam",
    "manycam",
    "snap camera",
    "xsplit",
)


def is_virtual_camera_name(name):
    """Returns True when a device friendly name belongs to a virtual/phone camera driver."""
    low = (name or "").strip().lower()
    return any(kw in low for kw in VIRTUAL_CAMERA_KEYWORDS)


def format_camera_display_name(idx, raw_name):
    """Formats a user-facing label highlighting mobile/virtual camera drivers."""
    icon = "📱" if is_virtual_camera_name(raw_name) else "📷"
    return f"{icon} Camera {idx} ({raw_name})"


class _GUID(ctypes.Structure):
    _fields_ = [
        ("Data1", wt.DWORD),
        ("Data2", wt.WORD),
        ("Data3", wt.WORD),
        ("Data4", ctypes.c_ubyte * 8),
    ]


def _guid_from_str(guid_str):
    u = uuid.UUID(guid_str)
    return _GUID(u.time_low, u.time_mid, u.time_hi_version, (ctypes.c_ubyte * 8)(*u.bytes[8:]))


def enumerate_mf_video_cameras():
    """
    Enumerates video capture devices via Windows Media Foundation MFEnumDeviceSources.
    Returns devices in the exact order OpenCV CAP_MSMF opens by integer index.
    """
    if sys.platform != "win32":
        return []

    ole32 = getattr(ctypes, "windll", None)
    if ole32 is None:
        return []

    try:
        ole32_dll = ctypes.windll.ole32
        mfplat = ctypes.windll.mfplat
        mf = ctypes.windll.mf
    except Exception:
        return []

    MF_SOURCE_TYPE = _guid_from_str("c60ac5fe-252a-478f-a0ef-bc8fa5f7cad3")
    MF_SOURCE_TYPE_VIDCAP = _guid_from_str("8ac3587a-4ae7-42d8-99e0-0a6013eef90f")
    MF_FRIENDLY_NAME = _guid_from_str("60d0e559-52f8-4fa2-bbce-acdb34a8ec01")
    MF_SYMBOLIC_LINK = _guid_from_str("58f0aad8-22bf-4f8a-bb3d-d2c4978c6e2f")
    GUID_PTR = ctypes.POINTER(_GUID)

    COINIT_MULTITHREADED = 0x0
    RPC_E_CHANGED_MODE = 0x80010106
    co_hr = ole32_dll.CoInitializeEx(None, COINIT_MULTITHREADED)
    co_initialized = (co_hr in (0, 1))
    if co_hr < 0 and (co_hr & 0xFFFFFFFF) != RPC_E_CHANGED_MODE:
        return []

    mf_started = False
    attrs = ctypes.c_void_p()
    devices = ctypes.POINTER(ctypes.c_void_p)()
    count = wt.UINT(0)
    results = []

    try:
        if mfplat.MFStartup(0x00020070, 0) != 0:
            return []
        mf_started = True

        if mfplat.MFCreateAttributes(ctypes.byref(attrs), 1) != 0 or not attrs.value:
            return []

        attrs_vt = ctypes.cast(attrs.value, ctypes.POINTER(ctypes.POINTER(ctypes.c_void_p))).contents
        set_guid = ctypes.WINFUNCTYPE(ctypes.c_long, ctypes.c_void_p, GUID_PTR, GUID_PTR)(attrs_vt[24])
        if set_guid(attrs, ctypes.byref(MF_SOURCE_TYPE), ctypes.byref(MF_SOURCE_TYPE_VIDCAP)) != 0:
            return []

        if mf.MFEnumDeviceSources(attrs, ctypes.byref(devices), ctypes.byref(count)) != 0:
            return []

        for idx in range(count.value):
            act = devices[idx]
            if not act:
                continue
            act_vt = ctypes.cast(act, ctypes.POINTER(ctypes.POINTER(ctypes.c_void_p))).contents
            get_alloc_str = ctypes.WINFUNCTYPE(
                ctypes.c_long,
                ctypes.c_void_p,
                GUID_PTR,
                ctypes.POINTER(ctypes.c_wchar_p),
                ctypes.POINTER(wt.UINT),
            )(act_vt[13])
            release_act = ctypes.WINFUNCTYPE(ctypes.c_ulong, ctypes.c_void_p)(act_vt[2])

            name_ptr = ctypes.c_wchar_p()
            name_len = wt.UINT()
            sym_ptr = ctypes.c_wchar_p()
            sym_len = wt.UINT()
            try:
                raw_name = ""
                if get_alloc_str(act, ctypes.byref(MF_FRIENDLY_NAME), ctypes.byref(name_ptr), ctypes.byref(name_len)) == 0:
                    raw_name = (name_ptr.value or "").strip()
                sym_link = ""
                if get_alloc_str(act, ctypes.byref(MF_SYMBOLIC_LINK), ctypes.byref(sym_ptr), ctypes.byref(sym_len)) == 0:
                    sym_link = (sym_ptr.value or "").strip()
                if not raw_name:
                    raw_name = f"Camera {idx}"
                results.append({
                    "idx": idx,
                    "raw_name": raw_name,
                    "symbolic_link": sym_link,
                    "is_mobile_virtual": is_virtual_camera_name(raw_name),
                    "name": format_camera_display_name(idx, raw_name),
                })
            finally:
                if name_ptr.value:
                    ole32_dll.CoTaskMemFree(name_ptr)
                if sym_ptr.value:
                    ole32_dll.CoTaskMemFree(sym_ptr)
                release_act(act)
    except Exception:
        return []
    finally:
        if devices:
            try:
                ole32_dll.CoTaskMemFree(devices)
            except Exception:
                pass
        if attrs.value:
            try:
                attrs_vt = ctypes.cast(attrs.value, ctypes.POINTER(ctypes.POINTER(ctypes.c_void_p))).contents
                release_attr = ctypes.WINFUNCTYPE(ctypes.c_ulong, ctypes.c_void_p)(attrs_vt[2])
                release_attr(attrs)
            except Exception:
                pass
        if mf_started:
            try:
                mfplat.MFShutdown()
            except Exception:
                pass
        if co_initialized:
            try:
                ole32_dll.CoUninitialize()
            except Exception:
                pass

    return results


def _enumerate_registry_video_cameras():
    """Fallback video-only registry enumeration using KSCATEGORY_VIDEO_CAMERA."""
    if sys.platform != "win32":
        return []
    names = []
    try:
        import winreg
        base = r"SYSTEM\CurrentControlSet\Control\DeviceClasses\{e5323777-f976-4f5b-9b55-b94699c46e44}"
        k = winreg.OpenKey(winreg.HKEY_LOCAL_MACHINE, base)
        for i in range(winreg.QueryInfoKey(k)[0]):
            sub = winreg.EnumKey(k, i)
            sub_k = winreg.OpenKey(k, sub)
            for j in range(winreg.QueryInfoKey(sub_k)[0]):
                subsub = winreg.EnumKey(sub_k, j)
                try:
                    dp = winreg.OpenKey(sub_k, subsub + r"\Device Parameters")
                    name, _ = winreg.QueryValueEx(dp, "FriendlyName")
                    if name and name not in names:
                        names.append(str(name).strip())
                    break
                except Exception:
                    pass
    except Exception:
        pass
    return [
        {
            "idx": idx,
            "raw_name": raw_name,
            "symbolic_link": "",
            "is_mobile_virtual": is_virtual_camera_name(raw_name),
            "name": format_camera_display_name(idx, raw_name),
        }
        for idx, raw_name in enumerate(names)
    ]


def discover_video_cameras(cv2_module=None):
    """
    Discovers available cameras in the exact order OpenCV CAP_MSMF uses.
    Falls back cleanly to KSCATEGORY_VIDEO_CAMERA, PnP, and OpenCV probing.
    """
    cams = enumerate_mf_video_cameras()
    if cams:
        return cams

    cams = _enumerate_registry_video_cameras()
    if cams:
        return cams

    if sys.platform == "win32":
        try:
            cmd = [
                "powershell",
                "-NoProfile",
                "-Command",
                "Get-PnpDevice -Class Camera -Status OK | Select-Object -ExpandProperty FriendlyName | ConvertTo-Json",
            ]
            res = subprocess.run(cmd, capture_output=True, text=True, timeout=2.0, creationflags=0x08000000)
            if res.returncode == 0 and res.stdout.strip():
                data = json.loads(res.stdout.strip())
                raw_names = data if isinstance(data, list) else [data]
                names = [str(x).strip() for x in raw_names if x]
                if names:
                    return [
                        {
                            "idx": idx,
                            "raw_name": raw_name,
                            "symbolic_link": "",
                            "is_mobile_virtual": is_virtual_camera_name(raw_name),
                            "name": format_camera_display_name(idx, raw_name),
                        }
                        for idx, raw_name in enumerate(names)
                    ]
        except Exception:
            pass

    if cv2_module is not None:
        probed = []
        for idx in range(3):
            cap = cv2_module.VideoCapture(idx, cv2_module.CAP_MSMF)
            if not cap.isOpened():
                cap = cv2_module.VideoCapture(idx, cv2_module.CAP_DSHOW)
            if cap.isOpened():
                raw_name = f"Webcam {idx}"
                probed.append({
                    "idx": idx,
                    "raw_name": raw_name,
                    "symbolic_link": "",
                    "is_mobile_virtual": False,
                    "name": format_camera_display_name(idx, raw_name),
                })
                cap.release()
        if probed:
            return probed

    return [{
        "idx": 0,
        "raw_name": "Default Webcam",
        "symbolic_link": "",
        "is_mobile_virtual": False,
        "name": "📷 Camera 0 (Default Webcam)",
    }]


def resolve_dshow_camera_index(target_name):
    """
    Resolves the DirectShow device index matching ``target_name`` so a CAP_DSHOW
    fallback never accidentally opens a different camera when MSMF and DSHOW
    enumerate devices in different orders.
    """
    if sys.platform != "win32" or not target_name:
        return None
    ps = r"""
Add-Type -TypeDefinition @'
using System;
using System.Collections.Generic;
using System.Runtime.InteropServices;
using System.Runtime.InteropServices.ComTypes;
public class DShowCamEnum {
    [ComImport, Guid("29840822-5B84-11D0-BD3B-00A0C911CE86"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    interface ICreateDevEnum { [PreserveSig] int CreateClassEnumerator(ref Guid pType, out IEnumMoniker ppEnumMoniker, int dwFlags); }
    [ComImport, Guid("55272A00-42CB-11CE-8135-00AA004BB851"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    interface IPropertyBag {
        [PreserveSig] int Read([MarshalAs(UnmanagedType.LPWStr)] string pszPropName, out object pVar, IntPtr pErrorLog);
        [PreserveSig] int Write([MarshalAs(UnmanagedType.LPWStr)] string pszPropName, ref object pVar);
    }
    public static List<string> List() {
        var list = new List<string>();
        var devEnum = (ICreateDevEnum)Activator.CreateInstance(Type.GetTypeFromCLSID(new Guid("62BE5D10-60EB-11d0-BD3B-00A0C911CE86")));
        Guid cat = new Guid("860BB310-5D01-11d0-BD3B-00A0C911CE86");
        IEnumMoniker enumMon;
        if (devEnum.CreateClassEnumerator(ref cat, out enumMon, 0) != 0 || enumMon == null) return list;
        IMoniker[] mon = new IMoniker[1];
        Guid bagGuid = typeof(IPropertyBag).GUID;
        while (enumMon.Next(1, mon, IntPtr.Zero) == 0 && mon[0] != null) {
            object bagObj;
            mon[0].BindToStorage(null, null, ref bagGuid, out bagObj);
            var bag = (IPropertyBag)bagObj;
            object name = null;
            try { bag.Read("FriendlyName", out name, IntPtr.Zero); } catch {}
            list.Add(name != null ? name.ToString() : "");
            Marshal.ReleaseComObject(bag);
            Marshal.ReleaseComObject(mon[0]);
        }
        return list;
    }
}
'@
[DShowCamEnum]::List() | ConvertTo-Json -Compress
"""
    try:
        res = subprocess.run(
            ["powershell", "-NoProfile", "-Command", ps],
            capture_output=True,
            text=True,
            timeout=3.0,
            creationflags=0x08000000,
        )
        if res.returncode != 0 or not res.stdout.strip():
            return None
        parsed = json.loads(res.stdout.strip())
        names = parsed if isinstance(parsed, list) else [parsed]
        want = target_name.strip().lower()
        for idx, name in enumerate(names):
            if str(name).strip().lower() == want:
                return idx
        for idx, name in enumerate(names):
            if want in str(name).strip().lower():
                return idx
    except Exception:
        return None
    return None


def is_virtual_camera_standby_frame(frame):
    """
    Detects uninitialized/standby frames produced by virtual phone camera drivers
    (for example DroidCam Video before clicking 'Start Virtual Camera' in the PC
    client, which emits solid YUV-zero green BGR=[0,136,0] or blank frames).
    """
    if frame is None or not hasattr(frame, "shape") or len(frame.shape) < 3:
        return False
    h, w = frame.shape[:2]
    if h < 16 or w < 16:
        return False

    sample = frame[::16, ::16]
    ptp = sample.max(axis=(0, 1)) - sample.min(axis=(0, 1))
    if int(ptp.max()) > 2:
        return False

    b, g, r = [int(x) for x in sample[0, 0][:3]]
    is_yuv_zero_green = (g >= 90 and b <= 15 and r <= 15)
    is_solid_black = (max(b, g, r) <= 2)
    return is_yuv_zero_green or is_solid_black


def probe_network_stream_hint(url):
    """
    Checks why a phone HTTP camera URL failed to produce video frames and returns
    an actionable human message when the endpoint served an HTML status page.
    """
    if not isinstance(url, str) or not url.lower().startswith(("http://", "https://")):
        return ""
    try:
        opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
        with opener.open(url, timeout=2.0) as res:
            ctype = (res.headers.get("Content-Type") or "").lower()
            snippet = res.read(4096).decode("utf-8", errors="ignore").lower()
        if "text/html" in ctype or "<html" in snippet or "<!doctype html" in snippet:
            if "droidcam is busy" in snippet or "droidcam_busy" in snippet:
                return (
                    "DroidCam PC Client is already connected to this phone. "
                    "Use 'USB / Virtual Camera' -> select 'DroidCam Video' and click "
                    "'Start Virtual Camera' inside the DroidCam PC app."
                )
            if "droidcam" in snippet:
                return (
                    "This DroidCam URL returned its web control page instead of video. "
                    "Use 'USB / Virtual Camera' -> select 'DroidCam Video' and click "
                    "'Start Virtual Camera' in the DroidCam PC app."
                )
            return (
                "The phone URL returned a web page instead of a video stream. "
                "Use the app's raw video feed URL (e.g. /video or /mjpegfeed)."
            )
    except Exception:
        pass
    return ""


def find_adb_executable():
    """Locate Android Debug Bridge (adb) binary on PATH or in standard Android SDK locations."""
    adb = shutil.which("adb")
    if adb:
        return adb
    candidates = [
        os.path.join(os.environ.get("ANDROID_HOME", ""), "platform-tools", "adb.exe"),
        os.path.join(os.environ.get("ANDROID_SDK_ROOT", ""), "platform-tools", "adb.exe"),
        os.path.join(os.environ.get("LOCALAPPDATA", ""), "Android", "Sdk", "platform-tools", "adb.exe"),
    ]
    for path in candidates:
        if path and os.path.isfile(path):
            return path
    return None


def discover_adb_usb_devices(auto_reverse=False, port=8766):
    """
    Detect USB-connected Android phones via ADB and optionally configure
    `adb reverse tcp:<port> tcp:<port>` so the SSJ HoloMotion APK USB mode
    can reach the PC backend on 127.0.0.1:<port>.
    """
    adb = find_adb_executable()
    if not adb:
        return {"adb_available": False, "devices": [], "reversed": False, "error": "adb not found"}

    flags = 0x08000000 if sys.platform == "win32" else 0
    try:
        res = subprocess.run(
            [adb, "devices", "-l"],
            capture_output=True,
            text=True,
            timeout=6.0,
            creationflags=flags,
        )
        if res.returncode != 0:
            return {"adb_available": True, "devices": [], "reversed": False, "error": res.stderr.strip()}

        devices = []
        for raw_line in res.stdout.splitlines()[1:]:
            line = raw_line.strip()
            if not line:
                continue
            parts = line.split()
            if len(parts) < 2:
                continue
            serial, state = parts[0], parts[1]
            model = ""
            for token in parts[2:]:
                if token.startswith("model:"):
                    model = token.split(":", 1)[1].replace("_", " ")
                    break
            devices.append({
                "serial": serial,
                "state": state,
                "ready": state == "device",
                "model": model or serial,
            })

        reversed_ok = False
        ready_devices = [d for d in devices if d["ready"]]
        if auto_reverse and ready_devices:
            for dev in ready_devices:
                rev = subprocess.run(
                    [adb, "-s", dev["serial"], "reverse", f"tcp:{int(port)}", f"tcp:{int(port)}"],
                    capture_output=True,
                    text=True,
                    timeout=2.5,
                    creationflags=flags,
                )
                if rev.returncode == 0:
                    reversed_ok = True
                    dev["reverse_port"] = int(port)

        return {
            "adb_available": True,
            "devices": devices,
            "ready_count": len(ready_devices),
            "reversed": reversed_ok,
            "error": "",
        }
    except Exception as exc:
        return {"adb_available": True, "devices": [], "reversed": False, "error": str(exc)}
