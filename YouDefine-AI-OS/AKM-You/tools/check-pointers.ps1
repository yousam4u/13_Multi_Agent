<#
.SYNOPSIS
  AKM-You INDEX.md 포인터 유효성 검사기.
  INDEX.md 안의 백틱(`)으로 감싼 경로 포인터가 실제로 존재하는지 대조한다.

.DESCRIPTION
  "3번 반복 → 자동화" 원칙의 첫 적용. 사람이 눈으로 하던 INDEX-실물 대조를 대체한다.
  경로 해석 규칙:
    - `D:\...` 처럼 드라이브로 시작            → 절대경로 그대로
    - 첫 세그먼트가 AKM-You의 실제 하위 폴더    → AKM-You 기준 상대경로 (예: knowledge/, tools/)
    - 그 외 (예: multi-platform\CLAUDE.md)      → D:\Project 기준 상대경로

.EXAMPLE
  pwsh D:\Project\AKM-You\tools\check-pointers.ps1
  종료 코드 0 = 모두 유효, 1 = 끊긴 포인터 있음.
#>

[CmdletBinding()]
param(
    # INDEX.md 경로. 기본값은 이 스크립트의 부모 폴더(AKM-You)의 INDEX.md
    [string]$IndexPath = (Join-Path $PSScriptRoot '..\INDEX.md')
)

$ErrorActionPreference = 'Stop'

$akmRoot     = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path   # ...\AKM-You
$projectRoot = 'E:\Workspace\Projects'                               # 2026-09-06: D드라이브 포맷·코드 정본 E: 이전(INDEX 전면 개정)에 맞춰 D:\Project → E:\Workspace\Projects
$backupRoot  = 'G:\내 드라이브\D드라이브'                            # 옛 D드라이브 백업 — [Backup] 포인터 기준

if (-not (Test-Path $IndexPath)) {
    Write-Error "INDEX.md 를 찾을 수 없습니다: $IndexPath"
    exit 2
}
$IndexPath = (Resolve-Path $IndexPath).Path

# INDEX.md 를 줄 단위로 읽으며 백틱 안의 '경로처럼 보이는' 토큰만 추출
$lines = Get-Content -LiteralPath $IndexPath -Encoding UTF8
$pointerRegex = '`([^`]+)`'   # 백틱으로 감싼 스팬

$results = New-Object System.Collections.Generic.List[object]
$seen    = New-Object System.Collections.Generic.HashSet[string]

$inHistory = $false   # 「정리 이력」 섹션의 옛 경로는 역사 기록이므로 검사 제외
$inBackup  = $false   # 「옛 D드라이브 백업 지도」 표의 "원래 위치" 열도 옛 경로 — 백업 폴더 열만 검사
for ($i = 0; $i -lt $lines.Count; $i++) {
    $lineNo = $i + 1
    if ($lines[$i] -match '^##\s') {
        $inHistory = $lines[$i] -match '정리 이력'
        $inBackup  = $lines[$i] -match '백업 지도'
    }
    if ($inHistory) { continue }
    foreach ($m in [regex]::Matches($lines[$i], $pointerRegex)) {
        $raw = $m.Groups[1].Value.Trim()

        # 경로처럼 보이는 것만: 슬래시/백슬래시를 포함하거나 .md 로 끝남
        if ($raw -notmatch '[\\/]' -and $raw -notmatch '\.md$') { continue }
        # 코드 조각/명령·URL 배제 (공백 포함, http/127.0.0.1, /로 시작하는 웹 경로)
        if ($raw -match '\s') { continue }
        if ($raw -match '^(https?:|/)') { continue }
        # 백업 지도 섹션의 옛 D:\ 절대경로는 역사 기록 — 건너뜀 (백업 상대경로는 검사)
        if ($inBackup -and $raw -match '^[Dd]:[\\/]') { continue }

        # 중복 포인터는 한 번만 (첫 등장 줄 기준)
        if (-not $seen.Add($raw)) { continue }

        # 경로 해석
        if ($raw -match '^[A-Za-z]:[\\/]') {
            $resolved = $raw
            $base     = '절대'
        }
        else {
            # 첫 세그먼트가 AKM-You의 실제 하위 폴더면 AKM-You 기준, 아니면 Project 기준
            $firstSeg = ($raw -split '[\\/]', 2)[0]
            if ($firstSeg -and (Test-Path -LiteralPath (Join-Path $akmRoot $firstSeg) -PathType Container)) {
                $resolved = Join-Path $akmRoot $raw
                $base     = 'AKM-You'
            }
            elseif ($inBackup) {
                $resolved = Join-Path $backupRoot $raw
                $base     = 'Backup'
            }
            else {
                $resolved = Join-Path $projectRoot $raw
                $base     = 'Project'
            }
        }

        $exists = Test-Path -LiteralPath $resolved
        $results.Add([pscustomobject]@{
            Line     = $lineNo
            Base     = $base
            Pointer  = $raw
            Exists   = $exists
            Resolved = $resolved
        })
    }
}

if ($results.Count -eq 0) {
    Write-Host "INDEX.md 에서 검사할 포인터를 찾지 못했습니다." -ForegroundColor Yellow
    exit 0
}

$broken = @($results | Where-Object { -not $_.Exists })

Write-Host ""
Write-Host "AKM-You 포인터 검증  —  $IndexPath" -ForegroundColor Cyan
Write-Host ("검사 {0}건 · 유효 {1} · 끊김 {2}" -f $results.Count, ($results.Count - $broken.Count), $broken.Count)
Write-Host ("-" * 72)

foreach ($r in $results) {
    if ($r.Exists) {
        Write-Host ("  OK    L{0,-4} [{1,-7}] {2}" -f $r.Line, $r.Base, $r.Pointer) -ForegroundColor Green
    } else {
        Write-Host ("  MISS  L{0,-4} [{1,-7}] {2}" -f $r.Line, $r.Base, $r.Pointer) -ForegroundColor Red
        Write-Host ("        -> 해석 경로: {0}" -f $r.Resolved) -ForegroundColor DarkGray
    }
}
Write-Host ("-" * 72)

if ($broken.Count -gt 0) {
    Write-Host ("끊긴 포인터 {0}건 — INDEX.md 를 갱신하세요." -f $broken.Count) -ForegroundColor Red
    exit 1
}
Write-Host "모든 포인터가 유효합니다." -ForegroundColor Green
exit 0
