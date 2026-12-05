set -eu
base=/home/ubuntu/bookstudio
units=/home/ubuntu/.config/systemd/user
cat > "$units/bookstudio-app.service" <<'EOF'
[Unit]
Description=Book Studio server application
[Service]
WorkingDirectory=/home/ubuntu/bookstudio/app/education-content-platform
Environment=PORT=18881
Environment=BOOKSTUDIO_AI_DISABLED=1
Environment=BOOKSTUDIO_CONFIG=/home/ubuntu/.config/bookstudio/server.config.json
Environment=BOOKSTUDIO_PROJECTS=/home/ubuntu/bookstudio/working
Environment=BOOKSTUDIO_SYNC_STATUS=/home/ubuntu/bookstudio/sync-status.json
Environment=BOOKSTUDIO_PYTHON=/home/ubuntu/bookstudio/speech/bin/python
Environment=BOOKSTUDIO_SPEECH_MODEL=/home/ubuntu/bookstudio/models/small
Environment=BOOKSTUDIO_SPEECH_THREADS=1
ExecStartPre=/usr/bin/test -f /home/ubuntu/bookstudio/initial-copy.complete
ExecStart=/usr/bin/node server.cjs
Restart=on-failure
RestartSec=5
TimeoutStopSec=15
UMask=0077
MemoryMax=1100M
CPUQuota=100%
[Install]
WantedBy=default.target
EOF
cat > "$units/bookstudio-sync.service" <<'EOF'
[Unit]
Description=Book Studio non-deleting Google Drive sync
[Service]
Type=oneshot
ExecStartPre=/usr/bin/test -f /home/ubuntu/bookstudio/initial-copy.complete
ExecStart=/usr/bin/python3 /home/ubuntu/bookstudio/drive-sync.py
UMask=0077
Nice=10
CPUQuota=50%
MemoryMax=256M
TimeoutStartSec=30min
EOF
cat > "$units/bookstudio-sync.timer" <<'EOF'
[Unit]
Description=Sync Book Studio working files to existing Google Drive
[Timer]
OnBootSec=45s
OnUnitInactiveSec=30s
Unit=bookstudio-sync.service
[Install]
WantedBy=timers.target
EOF
systemctl --user daemon-reload
sudo -n loginctl enable-linger ubuntu
python3 - <<'PY'
import importlib.util
s=importlib.util.spec_from_file_location('sync','/home/ubuntu/bookstudio/drive-sync.py'); m=importlib.util.module_from_spec(s); s.loader.exec_module(m)
assert m.decision('a','a',None)=='same'
assert m.decision('b','a',{'local':'a','remote':'a'})=='push'
assert m.decision('a','b',{'local':'a','remote':'a'})=='pull'
assert m.decision('b','c',{'local':'a','remote':'a'})=='conflict'
assert m.decision('b','c',None)=='conflict'
assert m.decision(None,'a',{'local':'a','remote':'a'})=='pull'
assert m.decision('a',None,{'local':'a','remote':'a'})=='push'
assert not m.included('../secret') and not m.included('/secret') and not m.included('보관된이전버전/x')
print('PASS conflicts, non-deleting recovery, directional updates, path boundaries')
PY
