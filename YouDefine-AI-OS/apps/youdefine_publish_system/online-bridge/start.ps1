$ErrorActionPreference = 'Stop'
$supervisor = Join-Path $PSScriptRoot 'supervise.ps1'
Start-Process -FilePath "$env:SystemRoot\System32\WindowsPowerShell\v1.0\powershell.exe" -ArgumentList ('-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "' + $supervisor + '"') -WindowStyle Hidden
$ready = $false
for ($attempt=0; $attempt -lt 15; $attempt++) {
    $app = Get-NetTCPConnection -LocalPort 18881 -State Listen -ErrorAction SilentlyContinue
    $bridge = Get-NetTCPConnection -LocalPort 18882 -State Listen -ErrorAction SilentlyContinue
    if ($app -and $bridge) { $ready=$true; break }
    Start-Sleep -Seconds 1
}
if (-not $ready) { throw 'Book Studio가 아직 준비되지 않았습니다. online-bridge/.runtime의 오류 기록을 확인하세요. 자동 재시도는 계속됩니다.' }
Write-Host 'Book Studio 앱과 로그인 보호 서버가 실행 중입니다.'
Write-Host '주소: https://youdefine.kr/bookstudio/'
Write-Host '이 창을 닫아도 서버는 계속 실행됩니다. PC 종료 또는 절전 중에는 접속할 수 없습니다.'
