$ErrorActionPreference = 'Stop'
$workspace = Split-Path -Parent $PSScriptRoot
$runtime = Join-Path $PSScriptRoot '.runtime'
New-Item -ItemType Directory -Force -Path $runtime | Out-Null
$mutex = New-Object System.Threading.Mutex($false, 'Local\YouDefineBookStudioSupervisor')
if (-not $mutex.WaitOne(0)) { $mutex.Dispose(); exit 0 }
function Write-Status([string]$message) {
    Add-Content -LiteralPath (Join-Path $runtime 'supervisor.log') -Encoding UTF8 -Value ((Get-Date -Format 'yyyy-MM-dd HH:mm:ss') + ' ' + $message)
}
try {
    Write-Status 'Supervisor started.'
    $nextTry = @{}
    while ($true) {
        foreach ($service in @(@{Port=18881;Folder='education-content-platform';Name='app'}, @{Port=18882;Folder='online-bridge';Name='bridge'})) {
            try {
                $listener = Get-NetTCPConnection -LocalPort $service.Port -State Listen -ErrorAction SilentlyContinue
                if ($listener) { continue }
                if ($nextTry.ContainsKey($service.Name) -and (Get-Date) -lt $nextTry[$service.Name]) { continue }
                $nextTry[$service.Name] = (Get-Date).AddSeconds(60)
                $folder = Join-Path $workspace $service.Folder
                if (-not (Test-Path -LiteralPath (Join-Path $folder 'server.cjs'))) { Write-Status ($service.Name + ': workspace unavailable; will retry.'); continue }
                $node = (Get-Command node.exe -ErrorAction Stop).Source
                $stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
                $process = Start-Process -FilePath $node -ArgumentList 'server.cjs' -WorkingDirectory $folder -WindowStyle Hidden -PassThru -RedirectStandardOutput (Join-Path $runtime ($service.Name+'-'+$stamp+'.out.log')) -RedirectStandardError (Join-Path $runtime ($service.Name+'-'+$stamp+'.err.log'))
                Write-Status ($service.Name + ': started PID ' + $process.Id)
            } catch { Write-Status ($service.Name + ': could not start; will retry. ' + $_.Exception.GetType().Name) }
        }
        Start-Sleep -Seconds 15
    }
} finally { $mutex.ReleaseMutex(); $mutex.Dispose() }
