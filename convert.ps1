Add-Type -AssemblyName System.Drawing

try {
    $img = [System.Drawing.Image]::FromFile("C:/Users/semsu/Downloads/IMG_7963.HEIC")
    $bmp = New-Object System.Drawing.Bitmap($img.Width, $img.Height)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.DrawImage($img, 0, 0)
    $bmp.Save("C:/Users/semsu/portfolio/public/profile.jpg", [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $g.Dispose()
    $bmp.Dispose()
    $img.Dispose()
    Write-Host "SUCCESS: Converted to JPG"
} catch {
    Write-Host "FAILED: $_"
    Write-Host "Please convert the image manually or use an online converter"
}
