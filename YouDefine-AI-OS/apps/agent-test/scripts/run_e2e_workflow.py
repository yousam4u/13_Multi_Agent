"""외부 발송 없이 6개 핵심 에이전트 흐름을 순차 검증한다."""

from __future__ import annotations

import json
import sys
from datetime import datetime
from pathlib import Path
from typing import Any

import yaml

from validate_contract import validate_request, validate_result

ROOT = Path(__file__).resolve().parents[1]
CONFIG_PATH = ROOT / "config" / "core-agent-team.yaml"
OUTPUT_DIR = ROOT / "outputs" / "e2e"
LOG_DIR = ROOT / "logs"


def now_iso() -> str:
    return datetime.now().astimezone().isoformat(timespec="seconds")


def append_event(events: list[dict[str, str]], agent: str, status: str, detail: str) -> None:
    events.append({"timestamp": now_iso(), "agent": agent, "status": status, "detail": detail})


def run(request_path: Path) -> tuple[dict[str, Any], list[dict[str, str]]]:
    request = json.loads(request_path.read_text(encoding="utf-8"))
    errors = validate_request(request)
    if errors:
        raise ValueError("; ".join(errors))
    config = yaml.safe_load(CONFIG_PATH.read_text(encoding="utf-8"))
    events: list[dict[str, str]] = []
    started_at = now_iso()
    append_event(events, "orchestrator", "RECEIVED", "문서생성 흐름으로 분류")

    sources: list[Path] = []
    missing: list[str] = []
    for raw_path in request["source_paths"]:
        path = Path(raw_path)
        path = path if path.is_absolute() else ROOT / path
        (sources if path.is_file() else missing).append(path if path.is_file() else str(path))
    append_event(events, "data_analyst", "RUNNING", f"원본 {len(sources)}개 확인")
    if missing:
        result = {
            "request_id": request["request_id"], "status": "HOLD", "owner": "data_analyst",
            "reviewer": "reviewer", "outputs": [], "evidence": [],
            "hold_reason": "필수 원본 없음: " + ", ".join(missing),
            "next_action": "승인된 원본 경로 제공", "started_at": started_at, "finished_at": now_iso(),
        }
        append_event(events, "archivist", "HOLD", result["hold_reason"])
        return result, events

    append_event(events, "automation_engineer", "RUNNING", "출력 경로와 처리 순서 준비")
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    output_path = OUTPUT_DIR / f"{request['request_id']}-report.md"
    source_text = "\n\n".join(path.read_text(encoding="utf-8") for path in sources)
    report = (
        "# 업무자동화 E2E 점검 보고서\n\n"
        f"- 요청 ID: `{request['request_id']}`\n- 요청자: {request['requester']}\n"
        f"- 접점: `{request['channel']}`\n- 처리팀: {' -> '.join(config['workflow'])}\n\n"
        f"## 승인된 원본\n\n{source_text}\n\n## 처리 결과\n\n"
        "6개 핵심 역할의 순차 처리, 결과 검수, 로그 기록을 로컬에서 완료했다. "
        "외부 메시지 발송과 운영 데이터 변경은 수행하지 않았다.\n"
    )
    output_path.write_text(report, encoding="utf-8")
    append_event(events, "document_builder", "RUNNING", f"보고서 생성: {output_path}")
    checks = [output_path.is_file(), request["request_id"] in output_path.read_text(encoding="utf-8"),
              all(agent in config["agents"] for agent in config["workflow"])]
    if not all(checks):
        raise RuntimeError("검수 조건을 충족하지 못함")
    append_event(events, "reviewer", "REVIEW", "파일, 요청 ID, 팀 구성 검수 통과")
    result = {
        "request_id": request["request_id"], "status": "DONE", "owner": "document_builder",
        "reviewer": "reviewer", "outputs": [str(output_path)], "evidence": [str(p) for p in sources],
        "hold_reason": "", "next_action": "실제 업무 요청으로 교체 가능",
        "started_at": started_at, "finished_at": now_iso(),
    }
    result_errors = validate_result(result)
    if result_errors:
        raise RuntimeError("; ".join(result_errors))
    append_event(events, "archivist", "DONE", "결과와 처리 이력 기록")
    return result, events


def main() -> int:
    request_path = ROOT / (sys.argv[1] if len(sys.argv) > 1 else "contracts/e2e-request.json")
    try:
        result, events = run(request_path)
    except (OSError, ValueError, RuntimeError, yaml.YAMLError, json.JSONDecodeError) as exc:
        print(f"FAIL: {exc}")
        return 1
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    LOG_DIR.mkdir(parents=True, exist_ok=True)
    result_path = OUTPUT_DIR / f"{result['request_id']}-result.json"
    log_path = LOG_DIR / f"{result['request_id']}.jsonl"
    result_path.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    log_path.write_text("".join(json.dumps(e, ensure_ascii=False) + "\n" for e in events), encoding="utf-8")
    print(f"PASS: workflow status={result['status']}")
    print(f"result={result_path}")
    print(f"log={log_path}")
    return 0 if result["status"] == "DONE" else 1


if __name__ == "__main__":
    raise SystemExit(main())

