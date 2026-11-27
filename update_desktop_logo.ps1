# Update SSJ HoloMotion desktop logo and executable icon using logo-4096x4096-transparent.png
$ErrorActionPreference = "Stop"

Write-Host "1. Running apply_logo.py to build ICO directly from logo-4096x4096-transparent.png..."
& "d:\chikkom\AirCommander\.venv\Scripts\python.exe" "d:\chikkom\apply_logo.py"

$targetIco = "d:\chikkom\SSJ_HoloMotion.ico"
$csc = "C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
$csSource = "d:\chikkom\AirCommander\launcher.cs"
$outExe = "d:\chikkom\SSJ_HoloMotion.exe"

Write-Host "2. Recompiling SSJ_HoloMotion.exe with embedded transparent logo icon..."
& $csc /nologo /target:winexe /optimize+ /win32icon:$targetIco /out:$outExe $csSource

Write-Host "3. Updating Desktop Shortcut..."
$desktopLnk = "C:\Users\HP\Desktop\SSJ HoloMotion.lnk"
$wsh = New-Object -ComObject WScript.Shell
$sc = $wsh.CreateShortcut($desktopLnk)
$sc.TargetPath = $outExe
$sc.WorkingDirectory = "d:\chikkom"
$sc.Description = "SSJ HoloMotion - In-Air Gesture Desktop Software"
$sc.IconLocation = "$targetIco,0"
$sc.Save()

Write-Host "4. Refreshing Windows Desktop Shell & Icon Cache..."
$code = @'
using System;
using System.Runtime.InteropServices;
public class ShellHelper {
    [DllImport("shell32.dll")]
    public static extern void SHChangeNotify(int wEventId, int uFlags, IntPtr dwItem1, IntPtr dwItem2);
    public static void Refresh() {
        SHChangeNotify(0x08000000, 0x0000, IntPtr.Zero, IntPtr.Zero); // SHCNE_ASSOCCHANGED
    }
}
'@
if (-not ([System.Management.Automation.PSTypeName]'ShellHelper').Type) {
    Add-Type -TypeDefinition $code
}
[ShellHelper]::Refresh()

Write-Host "Successfully updated SSJ HoloMotion desktop icon and recompiled executable with logo-4096x4096-transparent.png!"
