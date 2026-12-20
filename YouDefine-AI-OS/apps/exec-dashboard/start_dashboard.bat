@echo off
chcp 65001 >nul
title You쌤 Executive Dashboard (:8100)
cd /d "%~dp0"
set "PYTHONUTF8=1"
set "PYTHONIOENCODING=utf-8"

rem 'python' 명령은 이 PC에서 MS Store 바로가기라 실행되지 않는다. 실제 파이썬을 찾아 쓴다.
rem 순서: 설치된 파이썬(가장 최신 Python3xx) → 방과후 엔진 가상환경(.venv)
set "PY="
for /d %%D in ("%LOCALAPPDATA%\Programs\Python\Python3*") do if exist "%%D\python.exe" set "PY=%%D\python.exe"
if not defined PY if exist "E:\Workspace\Projects\afterschool-engine\.venv\Scripts\python.exe" set "PY=E:\Workspace\Projects\afterschool-engine\.venv\Scripts\python.exe"
if not defined PY (
  echo [exec-dashboard] 파이썬을 찾지 못했습니다. Python 3를 설치하세요.
  pause
  exit /b 1
)

echo [exec-dashboard] 서버 시작 - http://127.0.0.1:8100  (%PY%)
start "" http://127.0.0.1:8100
"%PY%" -X utf8 server.py
pause
