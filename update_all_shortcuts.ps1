$wsh = New-Object -ComObject WScript.Shell
$targetIco = "d:\chikkom\SSJ_HoloMotion.ico"
$targetExe = "d:\chikkom\SSJ_HoloMotion.exe"

$locations = @(
    "C:\Users\HP\Desktop\SSJ HoloMotion.lnk",
    "C:\Users\HP\AppData\Roaming\Microsoft\Windows\Start Menu\Programs\SSJ HoloMotion.lnk",
    "C:\Users\HP\AppData\Roaming\Microsoft\Internet Explorer\Quick Launch\User Pinned\TaskBar\SSJ HoloMotion.lnk",
    "C:\Users\HP\AppData\Roaming\Microsoft\Internet Explorer\Quick Launch\User Pinned\TaskBar\SSJ HoloMotion (3).lnk"
)

foreach ($loc in $locations) {
    if (Test-Path $loc) {
        $sc = $wsh.CreateShortcut($loc)
        Write-Host "Updating shortcut: $loc"
        Write-Host "  Old Target: $($sc.TargetPath)"
        Write-Host "  Old Arguments: $($sc.Arguments)"
        $sc.TargetPath = $targetExe
        $sc.Arguments = ""
        $sc.WorkingDirectory = "d:\chikkom"
        $sc.IconLocation = "$targetIco,0"
        $sc.Description = "SSJ HoloMotion Pro - AI In-Air Desktop Controller"
        $sc.Save()
        Write-Host "  New Target: $($sc.TargetPath)"
        Write-Host "  New Arguments: $($sc.Arguments)"
    } else {
        Write-Host "Creating shortcut at: $loc"
        $parent = Split-Path -Parent $loc
        if (-not (Test-Path $parent)) { New-Item -ItemType Directory -Path $parent -Force | Out-Null }
        $sc = $wsh.CreateShortcut($loc)
        $sc.TargetPath = $targetExe
        $sc.Arguments = ""
        $sc.WorkingDirectory = "d:\chikkom"
        $sc.IconLocation = "$targetIco,0"
        $sc.Description = "SSJ HoloMotion Pro - AI In-Air Desktop Controller"
        $sc.Save()
    }
}

# Flush Windows Icon Cache completely
Write-Host "Flushing Windows Icon Cache..."
$code = @'
using System;
using System.Runtime.InteropServices;
public class ShellCacheRefresher {
    [DllImport("shell32.dll")]
    public static extern void SHChangeNotify(int wEventId, int uFlags, IntPtr dwItem1, IntPtr dwItem2);
    public static void Refresh() {
        SHChangeNotify(0x08000000, 0x0000, IntPtr.Zero, IntPtr.Zero); // SHCNE_ASSOCCHANGED
    }
}
'@
if (-not ([System.Management.Automation.PSTypeName]'ShellCacheRefresher').Type) {
    Add-Type -TypeDefinition $code
}
[ShellCacheRefresher]::Refresh()

Write-Host "All Start Menu and Taskbar shortcuts successfully updated to $targetIco!"
