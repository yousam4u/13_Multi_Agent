"""비밀정보를 출력하지 않고 사용자 접점의 실행 상태를 확인한다."""

from __future__ import annotations

import json
import shutil
import subprocess
import sys
import urllib.error
import urllib.request


EXPECTED_PM2 = {
    "yd_slack_jarvis": "Slack 공식 접점",
    "yd_genesis_bot": "Telegram 총괄",
    "yd_volt_class": "Telegram 수업",
    "yd_volt_lab": "Telegram 개발",
    "yd_volt_studio": "Telegram 콘텐츠",
    "yd_genesis_handoff": "Genesis 인계 보조",
    "youdefine_proactive_nudge": "선제 알림 보조",
}

HTTP_CHECKS = {
    "Executive Dashboard": ("http://127.0.0.1:8100/", {200}),
    "afterschool-engine": ("http://127.0.0.1:8000/health", {200}),
    "Genesis OpenClaw gateway": ("http://127.0.0.1:18790/", {200}),
}


def read_pm2_status() -> dict[str, str]:
    executable = shutil.which("pm2.cmd") or shutil.which("pm2")
    if not executable:
        raise RuntimeError("pm2 실행 파일을 찾을 수 없음")
    completed = subprocess.run(
        [executable, "jlist"],
        check=True,
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    apps = json.loads(completed.stdout)
    return {app.get("name", ""): app.get("pm2_env", {}).get("status", "unknown") for app in apps}


def check_http(url: str) -> int | None:
    request = urllib.request.Request(url, headers={"User-Agent": "YouSam-Interface-Check/1.0"})
    try:
        with urllib.request.urlopen(request, timeout=5) as response:
            return response.status
    except urllib.error.HTTPError as exc:
        return exc.code
    except (urllib.error.URLError, TimeoutError):
        return None


def main() -> int:
    failed = False
    print("[PM2]")
    try:
        statuses = read_pm2_status()
    except (RuntimeError, subprocess.SubprocessError, json.JSONDecodeError) as exc:
        print(f"FAIL PM2 상태 확인: {exc}")
        statuses = {}
        failed = True

    for name, role in EXPECTED_PM2.items():
        status = statuses.get(name, "missing")
        ok = status == "online"
        print(f"{'PASS' if ok else 'FAIL'} {name}: {status} ({role})")
        failed = failed or not ok

    print("\n[HTTP]")
    for name, (url, accepted) in HTTP_CHECKS.items():
        status = check_http(url)
        ok = status in accepted
        print(f"{'PASS' if ok else 'FAIL'} {name}: HTTP {status}")
        failed = failed or not ok

    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())

