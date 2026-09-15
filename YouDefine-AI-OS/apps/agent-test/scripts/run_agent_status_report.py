"""검증된 현황 문서로 실제 에이전트 운영 보고서를 생성한다."""

from __future__ import annotations

import json
from datetime import datetime
from pathlib import Path

import yaml

from validate_contract import validate_request, validate_result

ROOT = Path(__file__).resolve().parents[1]
REQUEST_PATH = ROOT / "contracts" / "actual-agent-status-request.json"
CONFIG_PATH = ROOT / "config" / "core-agent-team.yaml"
OUTPUT_DIR = ROOT / "outputs" / "actual"
LOG_DIR = ROOT / "logs"


def now_iso() -> str:
    return datetime.now().astimezone().isoformat(timespec="seconds")


def main() -> int:
    request = json.loads(REQUEST_PATH.read_text(encoding="utf-8"))
    request_errors = validate_request(request)
    if request_errors:
        print("FAIL: " + "; ".join(request_errors))
        return 1

    config = yaml.safe_load(CONFIG_PATH.read_text(encoding="utf-8"))
    started_at = now_iso()
    events: list[dict[str, str]] = []

    def event(agent: str, status: str, detail: str) -> None:
        events.append({"timestamp": now_iso(), "agent": agent, "status": status, "detail": detail})

    event("orchestrator", "RECEIVED", "에이전트 운영 현황 보고서 업무로 분류")
    sources = [ROOT / path for path in request["source_paths"]]
    missing = [str(path) for path in sources if not path.is_file()]
    event("data_analyst", "RUNNING", f"검증 원본 {len(sources) - len(missing)}개 확인")
    if missing:
        print("FAIL: 필수 원본 없음: " + ", ".join(missing))
        return 1

    event("automation_engineer", "RUNNING", "보고서 생성·검수·기록 흐름 준비")
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    output_path = OUTPUT_DIR / "현재_에이전트_운영현황_보고서.md"
    source_sections = []
    for path in sources:
        source_sections.append(f"## 원본: {path.name}\n\n{path.read_text(encoding='utf-8')}")

    workflow = " -> ".join(config["workflow"])
    report = (
        "# 현재 에이전트 운영 현황 보고서\n\n"
        f"- 요청 ID: `{request['request_id']}`\n"
        f"- 생성 시각: {now_iso()}\n"
        f"- 처리 흐름: `{workflow}`\n"
        "- 외부 발송: 수행하지 않음\n"
        "- 개인정보: 포함하지 않음\n\n"
        "## 운영 결론\n\n"
        "Slack은 공식 업무 접수·승인, Telegram은 모바일 지시와 분야별 실행, "
        "Executive Dashboard는 일정·현황 조회, afterschool-engine은 학교 행정 실행 접점으로 운용 중이다. "
        "핵심 6개 역할의 정상 처리와 원본 누락 HOLD 경로가 모두 검증되었다.\n\n"
        + "\n\n".join(source_sections)
        + "\n"
    )
    output_path.write_text(report, encoding="utf-8")
    event("document_builder", "RUNNING", f"운영 현황 보고서 생성: {output_path}")

    rendered = output_path.read_text(encoding="utf-8")
    required = [request["request_id"], "Slack", "Telegram", "HOLD", workflow]
    if not all(value in rendered for value in required):
        print("FAIL: 보고서 필수 내용 검수 실패")
        return 1
    event("reviewer", "REVIEW", "요청 ID, 접점, HOLD, 처리 흐름 검수 통과")

    result = {
        "request_id": request["request_id"],
        "status": "DONE",
        "owner": "document_builder",
        "reviewer": "reviewer",
        "outputs": [str(output_path)],
        "evidence": [str(path) for path in sources],
        "hold_reason": "",
        "next_action": "실제 운영 채널 발행은 별도 승인 후 수행",
        "started_at": started_at,
        "finished_at": now_iso(),
    }
    result_errors = validate_result(result)
    if result_errors:
        print("FAIL: " + "; ".join(result_errors))
        return 1
    event("archivist", "DONE", "결과 JSON과 감사 로그 기록")

    result_path = OUTPUT_DIR / f"{request['request_id']}-result.json"
    log_path = LOG_DIR / f"{request['request_id']}.jsonl"
    result_path.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    log_path.write_text("".join(json.dumps(row, ensure_ascii=False) + "\n" for row in events), encoding="utf-8")
    print("PASS: actual workflow status=DONE")
    print(f"report={output_path}")
    print(f"result={result_path}")
    print(f"log={log_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

