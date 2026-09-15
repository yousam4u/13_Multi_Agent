"""업무자동화 요청/결과 JSON의 최소 실행 계약을 검사한다."""

from __future__ import annotations

import json
import sys
from pathlib import Path
from typing import Any


REQUEST_FIELDS = {
    "request_id": str,
    "requester": str,
    "channel": str,
    "request_type": str,
    "summary": str,
    "source_paths": list,
    "approval_required": bool,
    "contains_personal_data": bool,
}

RESULT_FIELDS = {
    "request_id": str,
    "status": str,
    "owner": str,
    "outputs": list,
    "evidence": list,
    "next_action": str,
    "started_at": str,
    "finished_at": str,
}

ALLOWED_CHANNELS = {"slack", "telegram", "local_ui", "api", "manual"}
ALLOWED_STATUSES = {"RECEIVED", "RUNNING", "REVIEW", "APPROVAL", "DONE", "HOLD", "FAILED"}


def load_json(path: Path) -> dict[str, Any]:
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except FileNotFoundError as exc:
        raise ValueError(f"파일 없음: {path}") from exc
    except json.JSONDecodeError as exc:
        raise ValueError(f"JSON 형식 오류: {path} ({exc})") from exc
    if not isinstance(data, dict):
        raise ValueError(f"최상위 값은 객체여야 함: {path}")
    return data


def require_fields(data: dict[str, Any], fields: dict[str, type]) -> list[str]:
    errors: list[str] = []
    for name, expected_type in fields.items():
        if name not in data:
            errors.append(f"필수 항목 누락: {name}")
        elif not isinstance(data[name], expected_type):
            errors.append(f"형식 오류: {name}은 {expected_type.__name__}이어야 함")
    return errors


def validate_request(data: dict[str, Any]) -> list[str]:
    errors = require_fields(data, REQUEST_FIELDS)
    if data.get("channel") not in ALLOWED_CHANNELS:
        errors.append(f"지원하지 않는 channel: {data.get('channel')}")
    if data.get("contains_personal_data") and not data.get("approval_required"):
        errors.append("개인정보 포함 요청은 approval_required=true여야 함")
    return errors


def validate_result(data: dict[str, Any]) -> list[str]:
    errors = require_fields(data, RESULT_FIELDS)
    status = data.get("status")
    if status not in ALLOWED_STATUSES:
        errors.append(f"지원하지 않는 status: {status}")
    if status == "DONE" and not data.get("outputs"):
        errors.append("DONE 결과에는 outputs가 1개 이상 필요함")
    if status == "HOLD" and not data.get("hold_reason"):
        errors.append("HOLD 결과에는 hold_reason이 필요함")
    return errors


def main() -> int:
    if len(sys.argv) != 3 or sys.argv[1] not in {"request", "result"}:
        print("사용법: python scripts/validate_contract.py request|result <json-path>")
        return 2
    kind, raw_path = sys.argv[1], sys.argv[2]
    try:
        data = load_json(Path(raw_path))
        errors = validate_request(data) if kind == "request" else validate_result(data)
    except ValueError as exc:
        print(f"FAIL: {exc}")
        return 1
    if errors:
        for error in errors:
            print(f"FAIL: {error}")
        return 1
    print(f"PASS: {kind} contract")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

