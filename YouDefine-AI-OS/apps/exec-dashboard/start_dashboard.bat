@echo off
chcp 65001 >nul
title You쌤 Executive Dashboard (:8100)
cd /d "%~dp0"
echo [exec-dashboard] 서버 시작 - http://127.0.0.1:8100
start "" http://127.0.0.1:8100
python server.py
pause
