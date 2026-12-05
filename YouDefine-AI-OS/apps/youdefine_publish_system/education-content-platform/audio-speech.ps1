param([string]$InputFile)
$ErrorActionPreference='Stop'
[Console]::OutputEncoding=New-Object System.Text.UTF8Encoding($false)
Add-Type -AssemblyName System.Speech
$s=New-Object System.Speech.Synthesis.SpeechSynthesizer
try {
 if(!$InputFile){$voices=@($s.GetInstalledVoices() | Where-Object {$_.Enabled} | ForEach-Object {@{id=$_.VoiceInfo.Name;name=$_.VoiceInfo.Name;language=$_.VoiceInfo.Culture.Name}});ConvertTo-Json -InputObject $voices -Compress;exit}
 $job=Get-Content -LiteralPath $InputFile -Raw -Encoding UTF8 | ConvertFrom-Json
 $s.SelectVoice($job.voice)
 $s.Rate=0
 $s.SetOutputToWaveFile($job.output)
 $s.Speak([string]$job.text)
 $s.SetOutputToNull()
} finally {$s.Dispose()}