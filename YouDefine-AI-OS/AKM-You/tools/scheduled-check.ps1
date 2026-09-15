<#
.SYNOPSIS
  포인터 검증기 정기 실행 래퍼 (Windows 작업 스케줄러용).
  check-pointers.ps1 을 자식 프로세스로 돌려 결과를 로그에 남기고,
  끊긴 포인터가 있으면 BROKEN-POINTERS.txt 로 눈에 띄게 남긴다.
.NOTES
  작업 스케줄러 등록: tools/register-schedule.ps1 참조.
  로그: tools/check-pointers.log (실행 이력 누적)
#>
$ErrorActionPreference = 'Stop'
$here    = $PSScriptRoot
$checker = Join-Path $here 'check-pointers.ps1'
$log     = Join-Path $here 'check-pointers.log'
$broken  = Join-Path $here 'BROKEN-POINTERS.txt'
$pwsh    = (Get-Process -Id $PID).Path   # 현재 pwsh 실행 파일 경로

# 검증기를 자식 프로세스로 실행 (exit 코드 격리)
$out  = & $pwsh -NoProfile -ExecutionPolicy Bypass -File $checker 2>&1
$code = $LASTEXITCODE

$stamp   = Get-Date -Format 'yyyy-MM-dd HH:mm:ss'
$summary = (($out | Select-String -Pattern '검사|끊긴|모든').Line -join '  ')
Add-Content -LiteralPath $log -Value "[$stamp] exit=$code  $summary"

if ($code -ne 0) {
    # 끊긴 포인터 발견 → 전체 출력을 별도 파일로 남겨 티나게
    $out | Out-File -LiteralPath $broken -Encoding UTF8
} else {
    # 정상 → 이전 경고 파일 제거
    if (Test-Path -LiteralPath $broken) { Remove-Item -LiteralPath $broken -Force }
}
exit $code
