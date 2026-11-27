$sh = New-Object -ComObject WScript.Shell
$links = @(
    "C:\Users\HP\Desktop\SSJ HoloMotion.lnk",
    "C:\Users\HP\AppData\Roaming\Microsoft\Windows\Start Menu\Programs\SSJ HoloMotion.lnk",
    "C:\Users\HP\AppData\Roaming\Microsoft\Internet Explorer\Quick Launch\User Pinned\TaskBar\SSJ HoloMotion.lnk",
    "C:\Users\HP\AppData\Roaming\Microsoft\Internet Explorer\Quick Launch\User Pinned\TaskBar\SSJ HoloMotion (3).lnk"
)

foreach ($link in $links) {
    Write-Host "===================="
    Write-Host "File: $link"
    if (Test-Path $link) {
        $sc = $sh.CreateShortcut($link)
        Write-Host "  TargetPath:       $($sc.TargetPath)"
        Write-Host "  Arguments:        $($sc.Arguments)"
        Write-Host "  WorkingDirectory: $($sc.WorkingDirectory)"
        Write-Host "  IconLocation:     $($sc.IconLocation)"
        Write-Host "  TargetExists:     $(Test-Path $sc.TargetPath)"
    } else {
        Write-Host "  Does not exist."
    }
}
