Add-Type -AssemblyName System.Drawing

function New-HeroFrameSequence {
  param(
    [string]$SourcePath,
    [string]$OutDir,
    [int]$TargetWidth,
    [int]$TargetHeight,
    [int]$TotalFrames = 48
  )

  if (-not (Test-Path $OutDir)) {
    New-Item -ItemType Directory -Force -Path $OutDir | Out-Null
  }

  $srcImg = [System.Drawing.Image]::FromFile($SourcePath)
  $jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }
  $encParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
  $encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, 84L)

  try {
    for ($i = 1; $i -le $TotalFrames; $i++) {
      $t = ($i - 1) / [double]($TotalFrames - 1)
      # Smoothstep easing
      $s = $t * $t * (3.0 - 2.0 * $t)

      $bmp = New-Object System.Drawing.Bitmap($TargetWidth, $TargetHeight)
      $g = [System.Drawing.Graphics]::FromImage($bmp)
      $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
      $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
      $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality

      # 1. Progressive optical push-in toward upper-center AC unit (1.00x -> 1.09x)
      $zoom = 1.0 + (0.09 * $s)
      $cropW = [float]($srcImg.Width / $zoom)
      $cropH = [float]($srcImg.Height / $zoom)
      $anchorX = 0.50
      $anchorY = 0.22
      $cropX = [float](($srcImg.Width - $cropW) * $anchorX)
      $cropY = [float](($srcImg.Height - $cropH) * $anchorY)

      $destRect = New-Object System.Drawing.RectangleF(0, 0, $TargetWidth, $TargetHeight)
      $srcRect = New-Object System.Drawing.RectangleF($cropX, $cropY, $cropW, $cropH)
      $g.DrawImage($srcImg, $destRect, $srcRect, [System.Drawing.GraphicsUnit]::Pixel)

      # 2. Subtle warm-to-crisp-frost ambient cooling grade as scroll progresses
      $coolAlpha = [int]([Math]::Round(22 * $s))
      if ($coolAlpha -gt 0) {
        $coolBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb($coolAlpha, 74, 124, 155))
        $g.FillRectangle($coolBrush, 0, 0, $TargetWidth, [int]($TargetHeight * 0.78))
        $coolBrush.Dispose()
      }

      # 3. Volumetric translucent frost-blue airflow plumes cascading down from the AC louver
      $mistReveal = [Math]::Max(0.0, ($t - 0.04) / 0.96)
      if ($mistReveal -gt 0.01) {
        for ($p = 0; $p -lt 3; $p++) {
          $phase = [Math]::Min(1.0, [Math]::Max(0.0, $mistReveal * 1.15 - ($p * 0.14)))
          if ($phase -le 0) { continue }

          $cx = $TargetWidth * (0.48 + ($p - 1) * 0.08 + [Math]::Sin($t * 3.1 + $p) * 0.025)
          $cy = $TargetHeight * (0.19 + ($phase * 0.30) + ($p * 0.04))
          $rx = $TargetWidth * (0.24 + $phase * 0.18)
          $ry = $TargetHeight * (0.09 + $phase * 0.16)

          $path = New-Object System.Drawing.Drawing2D.GraphicsPath
          $path.AddEllipse([float]($cx - $rx), [float]($cy - $ry), [float]($rx * 2), [float]($ry * 2))

          $pgb = New-Object System.Drawing.Drawing2D.PathGradientBrush($path)
          $peakAlpha = [int]([Math]::Min(68, [Math]::Round(58 * [Math]::Sin($phase * [Math]::PI * 0.82))))
          $pgb.CenterColor = [System.Drawing.Color]::FromArgb($peakAlpha, 226, 241, 250)
          $pgb.SurroundColors = @([System.Drawing.Color]::FromArgb(0, 74, 124, 155))
          $g.FillPath($pgb, $path)

          $pgb.Dispose()
          $path.Dispose()
        }
      }

      $g.Dispose()
      $frameName = ("frame-{0:D3}.jpg" -f $i)
      $outPath = Join-Path $OutDir $frameName
      $bmp.Save($outPath, $jpegCodec, $encParams)
      $bmp.Dispose()
    }
  } finally {
    $srcImg.Dispose()
    $encParams.Dispose()
  }
}

$root = "C:\Users\UNTLULO\Desktop\HVAC DEMO"
Write-Output "Generating 48 desktop scroll frames..."
New-HeroFrameSequence `
  -SourcePath (Join-Path $root "public\images\hero-desktop.jpg") `
  -OutDir (Join-Path $root "public\frames\hero") `
  -TargetWidth 1280 `
  -TargetHeight 720 `
  -TotalFrames 48

Write-Output "Generating 48 mobile scroll frames..."
New-HeroFrameSequence `
  -SourcePath (Join-Path $root "public\images\hero-mobile.jpg") `
  -OutDir (Join-Path $root "public\frames\hero-mobile") `
  -TargetWidth 720 `
  -TargetHeight 1280 `
  -TotalFrames 48

Write-Output "Done generating 96 scroll frames!"
