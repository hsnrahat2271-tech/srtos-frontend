$ErrorActionPreference='Stop'
$here=Split-Path -Parent $MyInvocation.MyCommand.Path
$paths=Get-Content (Join-Path $here 'FRONTEND_PATH.json') -Raw | ConvertFrom-Json
$frontend=$paths.frontend
if(-not (Test-Path $frontend)){throw 'Prepared frontend folder not found. Run 01 first.'}
Write-Host 'Starting SRTOS QLD A3 frontend on http://localhost:8080/' -ForegroundColor Green
Set-Location $frontend
npm.cmd run dev -- --host localhost --port 8080 --strictPort
