param([switch]$Queue)
$name = if ($Queue) { "ComCamp25-Queue" } else { "ComCamp25-SmartRoom" }
$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath (Split-Path -Parent $PSScriptRoot)
npm.cmd run build
if ($LASTEXITCODE -ne 0) { throw 'Build failed' }
$stage = Join-Path ([System.IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString())
$pack = New-Item -ItemType Directory -Path (Join-Path $stage $name) -Force
$site = New-Item -ItemType Directory -Path (Join-Path $pack.FullName 'build')
Copy-Item -LiteralPath 'build/index.html','build/deck.js','build/deck.css','build/images' -Destination $site.FullName -Recurse
Get-ChildItem -LiteralPath build -Filter '*.woff2' | Copy-Item -Destination $site.FullName
if ($Queue) {
Copy-Item -LiteralPath 'sketches/HelloQueue','sketches/QueueButton','sketches/QueueWiFi','sketches/TeamProject','src/queue-book.md','QUEUE_GUIDE.md' -Destination $pack.FullName -Recurse
} else {
  Copy-Item -LiteralPath 'sketches/HelpDesk','sketches/DoorTimer','sketches/ColourStick','sketches/RoomLog','sketches/ClapSwitch','sketches/SmartRoom','sketches/RoomProject','SMART_ROOM_GUIDE.md' -Destination $pack.FullName -Recurse
}
Compress-Archive -LiteralPath $pack.FullName -DestinationPath "build/$name.zip" -Force
Write-Output "build/$name.zip"

