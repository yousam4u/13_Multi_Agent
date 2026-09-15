"""Slack, Telegram, 로컬 UI 입력을 공통 요청 계약으로 변환한다."""

from __future__ import annotations

import argparse
import json
import re
from datetime import datetime
from pathlib import Path
from typing import Any

import yaml

from validate_contract import validate_request

ROOT = Path(__file__).resolve().parents[1]
CONFIG_PATH = ROOT / "config" / "core-agent-team.yaml"


def now_id() -> str:
    return datetime.now().astimezone().strftime("%Y%m%d-%H%M%S")


def normalize_type(text: str) -> str:
    rules = [
        ("문서생성", ("문서", "보고서", "안내장", "계획서", "명단")),
        ("자동화", ("자동화", "연동", "스크립트", "오류")),
        ("분석", ("분석", "비교", "집계", "통계")),
        ("검수", ("검수", "확인", "제출", "개인정보")),
        ("기록", ("기록", "로그", "색인", "보관")),
    ]
    lowered = text.lower()
    for request_type, keywords in rules:
        if any(keyword.lower() in lowered for keyword in keywords):
            return request_type
    return "총괄"


def normalize_sources(values: list[str]) -> list[str]:
    return [value.strip() for value in values if value.strip()]


def build_request(args: argparse.Namespace) -> dict[str, Any]:
    request_type = args.request_type or normalize_type(args.text)
    contains_personal_data = bool(re.search(r"개인정보|학생명|전화번호|주소|주민", args.text))
    approval_required = args.approval_required or contains_personal_data or any(
        keyword in args.text for keyword in ("발송", "제출", "정산", "게시")
    )
    return {
        "request_id": args.request_id or f"REQ-{now_id()}",
        "requester": args.requester,
        "channel": args.channel,
        "request_type": request_type,
        "summary": args.text.strip(),
        "source_paths": normalize_sources(args.source),
        "deadline": args.deadline or "",
        "approval_required": approval_required,
        "contains_personal_data": contains_personal_data,
    }


def find_owner(config: dict[str, Any], request_type: str) -> str:
    for route in config["routing"]:
        if request_type in route["request_types"]:
            return route["owner"]
    return "orchestrator"


def main() -> int:
    parser = argparse.ArgumentParser(description="You쌤 업무자동화 공통 접수 라우터")
    parser.add_argument("--channel", choices=("slack", "telegram", "local_ui"), required=True)
    parser.add_argument("--text", required=True)
    parser.add_argument("--requester", default="You쌤")
    parser.add_argument("--request-id")
    parser.add_argument("--request-type")
    parser.add_argument("--source", action="append", default=[])
    parser.add_argument("--deadline")
    parser.add_argument("--approval-required", action="store_true")
    parser.add_argument("--output")
    args = parser.parse_args()

    request = build_request(args)
    errors = validate_request(request)
    if errors:
        for error in errors:
            print(f"FAIL: {error}")
        return 1

    config = yaml.safe_load(CONFIG_PATH.read_text(encoding="utf-8"))
    owner = find_owner(config, request["request_type"])
    envelope = {
        "request": request,
        "routing": {
            "owner": owner,
            "display_name": config["agents"][owner]["display_name"],
            "approval_required": request["approval_required"],
        },
    }
    output = json.dumps(envelope, ensure_ascii=False, indent=2)
    if args.output:
        output_path = Path(args.output)
        if not output_path.is_absolute():
            output_path = ROOT / output_path
        output_path.parent.mkdir(parents=True, exist_ok=True)
        output_path.write_text(output, encoding="utf-8")
        print(f"PASS: {args.channel} -> {owner}")
        print(f"output={output_path}")
    else:
        print(output)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

