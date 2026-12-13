$files = @('equipo-coheteria.png')
Add-Type -AssemblyName System.Drawing
foreach ($name in $files) {
  $f = Join-Path (Join-Path $PWD 'public') $name
  $i = [System.Drawing.Image]::FromFile($f)
  Write-Output ("{0}: {1} x {2}" -f $name, $i.Width, $i.Height)
  $i.Dispose()
}
