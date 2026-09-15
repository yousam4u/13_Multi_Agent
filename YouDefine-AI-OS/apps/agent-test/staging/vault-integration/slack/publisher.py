"""발행 액션 — You쌤 승인 시 확정 문안을 산출물로 발행한다.

기본 구현은 '로컬 마크다운 파일' 발행기다(외부 API 키 불필요, 자체 호스팅에 적합).
발행 결과는 저장소에 published 아티팩트 + 승인 + 의사결정으로 기록된다.

설계서 8장: '외부 발행은 항상 사람 승인 필요' — 이 함수는 승인 이후에만 호출한다.

확장: Notion/Gmail 발행기는 publish_approved 의 _write 단계만 교체하면 된다(같은 인터페이스).
"""
from __future__ import annotations

import json
import os
from dataclasses import dataclass
from datetime import datetime
from pathlib import Path

from app.store import Store

_ROOT = Path(__file__).resolve().parent.parent


@dataclass
class PublishResult:
    path: str
    count: int  # 발행한 문안 수


def _render_copy(d: dict) -> str:
    """저장된 CopyMaker 산출물(dict)을 발행용 마크다운으로."""
    L = [f"# {d.get('key_message', '(제목 미정)')}", ""]
    L.append(f"- 대상: {d.get('audience', '')}")
    L.append(f"- 톤: {d.get('tone', '')}")
    if d.get("headlines"):
        L.append("\n## 헤드라인 후보")
        L += [f"- {h}" for h in d["headlines"]]
    L.append("\n## 본문")
    L.append(d.get("body", ""))
    if d.get("variants"):
        L.append("\n## 채널별 변형")
        for v in d["variants"]:
            L.append(f"- [{v.get('channel', '')}] {v.get('text', '')}")
    if d.get("cta"):
        L.append(f"\n## CTA\n{d['cta']}")
    return "\n".join(L)


def publish_approved(project_id: str, approver: str, store: Store,
                     publish_dir: str | None = None) -> PublishResult:
    """승인된 프로젝트의 CopyMaker 문안을 발행하고 기록한다."""
    out_dir = Path(publish_dir or os.getenv("YOUSAM_PUBLISH_DIR") or (_ROOT / "published"))
    out_dir.mkdir(parents=True, exist_ok=True)
    path = out_dir / f"{project_id}.md"

    sections: list[str] = []
    title: str | None = None
    for art in store.get_artifacts(project_id, type="CopyMaker"):
        try:
            draft = json.loads(art["content"])
        except (ValueError, TypeError):
            continue
        if title is None:
            title = draft.get("key_message")
        sections.append(_render_copy(draft))

    body = "\n\n---\n\n".join(sections) if sections else "_발행할 CopyMaker 문안이 없습니다._"
    header = f"<!-- project={project_id} approver={approver} at={datetime.now().isoformat(timespec='seconds')} -->\n\n"
    path.write_text(header + body, encoding="utf-8")

    # 저장소 기록: 발행 아티팩트 + 승인 + 의사결정
    store.add_artifact(project_id, task_ref="-", type="published", version="final",
                       created_by=approver, content=str(path))
    store.add_approval(project_id, approver=approver, decision="approved",
                       comment=f"published:{path}")
    store.add_decision(project_id, made_by=approver, summary="외부 발행 승인 및 발행 완료",
                       rationale=str(path))

    # 발행본을 Obsidian 노트로도 반영 (설정 시, 실패해도 발행은 유지)
    if os.getenv("OBSIDIAN_VAULT"):
        try:
            from app.obsidian import export_project
            export_project(project_id, store)
        except Exception:
            pass

    # 카카오 새글 알림 (설정 시에만, 실패해도 발행은 유지)
    try:
        from app.kakao_notify import announce
        announce(title or f"프로젝트 {project_id}")
    except Exception:
        pass

    return PublishResult(path=str(path), count=len(sections))
