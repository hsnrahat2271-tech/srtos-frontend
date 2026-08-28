$ErrorActionPreference='Stop'
$here=Split-Path -Parent $MyInvocation.MyCommand.Path
Write-Host 'SRTOS QLD A3 FRONTEND - PREPARE' -ForegroundColor Cyan

if(-not (Get-Command node -ErrorAction SilentlyContinue)){throw 'Node.js is required.'}
if(-not (Get-Command npm.cmd -ErrorAction SilentlyContinue)){throw 'npm.cmd is required.'}

$sourceUrl='https://srtos-qld-brisbane-smart-commute.lovable.app/SRTOS-QLD-Website-Code-FINAL.zip'
$expectedHash='7234164b415b82b04178ae37d6dd71cef820171e29474c7f4dcad1ea98c130fe'
$sourceZip=Join-Path $here 'SRTOS-QLD-Website-Code-FINAL.zip'
if(-not (Test-Path $sourceZip)){
  Write-Host 'Downloading exact audited Assessment 2 Lovable source...' -ForegroundColor Yellow
  Invoke-WebRequest -Uri $sourceUrl -OutFile $sourceZip -UseBasicParsing
}
$actual=(Get-FileHash $sourceZip -Algorithm SHA256).Hash.ToLower()
if($actual -ne $expectedHash){throw "A2 baseline checksum mismatch. Expected $expectedHash, got $actual"}
Write-Host 'A2 baseline SHA-256: PASS' -ForegroundColor Green

$target=Join-Path $here 'SRTOS_QLD_A3_FRONTEND'
if(Test-Path $target){
  $old=Join-Path $here ('SRTOS_QLD_A3_FRONTEND_OLD_'+(Get-Date -Format 'yyyyMMdd_HHmmss'))
  Move-Item $target $old
  Write-Host "Previous frontend moved to $old" -ForegroundColor Yellow
}
New-Item -ItemType Directory -Path $target | Out-Null
Expand-Archive $sourceZip $target -Force

$indexFile=Get-ChildItem $target -Recurse -File -Filter 'index.tsx' | Where-Object {$_.FullName -match '[\\/]src[\\/]routes[\\/]index\.tsx$'} | Select-Object -First 1
if(-not $indexFile){throw 'Could not find src\routes\index.tsx in baseline.'}
$projectRoot=Split-Path (Split-Path (Split-Path $indexFile.FullName -Parent) -Parent) -Parent

& node (Join-Path $here 'apply-a3-overlay.mjs') "--target=$projectRoot"
if($LASTEXITCODE -ne 0){throw 'A3 frontend overlay failed.'}

$utf8=New-Object System.Text.UTF8Encoding($false)
$envPath=Join-Path $projectRoot '.env'
[System.IO.File]::WriteAllText($envPath,"VITE_ACCOUNT_API_URL=http://localhost:4173`r`n",$utf8)

# Restore current official static GTFS index omitted from the downloadable A2 source.
$gtfsZip=Join-Path $here '_SEQ_GTFS.zip'
$gtfsDir=Join-Path $here '_SEQ_GTFS_EXTRACTED'
if(Test-Path $gtfsDir){Remove-Item $gtfsDir -Recurse -Force}
Write-Host 'Downloading official Translink SEQ static GTFS...' -ForegroundColor Yellow
Invoke-WebRequest -Uri 'https://gtfsrt.api.translink.com.au/GTFS/SEQ_GTFS.zip' -OutFile $gtfsZip -UseBasicParsing
New-Item -ItemType Directory -Path $gtfsDir | Out-Null
Expand-Archive $gtfsZip $gtfsDir -Force
& node (Join-Path $here 'tools\build-gtfs-index.mjs') $gtfsDir (Join-Path $projectRoot 'src\data\gtfs-index.json')
if($LASTEXITCODE -ne 0){throw 'GTFS index generation failed.'}
Remove-Item $gtfsZip -Force
Remove-Item $gtfsDir -Recurse -Force

Copy-Item (Join-Path $here 'tools\eslint.config.js') (Join-Path $projectRoot 'eslint.config.js') -Force

$paths=@{frontend=$projectRoot}|ConvertTo-Json
[System.IO.File]::WriteAllText((Join-Path $here 'FRONTEND_PATH.json'),$paths,$utf8)

Write-Host ''
Write-Host 'FRONTEND PREPARATION: PASS' -ForegroundColor Green
Write-Host "Frontend project: $projectRoot"
Write-Host 'Next run 02_VALIDATE_FRONTEND_WINDOWS.ps1'
