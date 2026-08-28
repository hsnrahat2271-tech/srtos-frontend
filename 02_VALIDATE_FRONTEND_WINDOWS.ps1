$ErrorActionPreference='Stop'
$here=Split-Path -Parent $MyInvocation.MyCommand.Path
$paths=Get-Content (Join-Path $here 'FRONTEND_PATH.json') -Raw | ConvertFrom-Json
$frontend=$paths.frontend
if(-not (Test-Path $frontend)){throw 'Prepared frontend folder not found. Run 01 first.'}
Push-Location $frontend
try{
  npm.cmd install
  if($LASTEXITCODE -ne 0){throw 'npm install failed.'}
  npm.cmd run build
  if($LASTEXITCODE -ne 0){throw 'Frontend build failed.'}
  npm.cmd run lint
  if($LASTEXITCODE -ne 0){throw 'Frontend lint failed.'}
}finally{Pop-Location}
Write-Host ''
Write-Host 'FRONTEND VALIDATION: PASS' -ForegroundColor Green
