# -*- coding: utf-8 -*-
"""
bridge/obsidian_bridge.py — 옵시디언 볼트 동기화 (노션과 동일한 데이터를 로컬 마크다운 노트로 반영)

.env 필요 항목:
  OBSIDIAN_VAULT_DIR   옵시디언 볼트(또는 그 안의 하위 폴더) 절대경로
                       비어있으면 조용히 건너뜀(콘솔 출력만) — 노션/텔레그램과 동일한 패턴.

구조:
  {VAULT}/학생명단/{학교}.md      — 학교별 학생명단 표 (Supabase 기준, 동기화마다 덮어씀)
  {VAULT}/수업기록/{학교}/{날짜}_{반}.md  — 수업기록 1건당 노트 1개 (노션 수업기록 DB와 1:1)
"""
import os
from pathlib import Path


def _vault_dir() -> Path | None:
    raw = os.getenv("OBSIDIAN_VAULT_DIR", "").strip()
    return Path(raw) if raw else None


def configured() -> bool:
    return _vault_dir() is not None


def _write(path: Path, content: str):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding="utf-8")


# ---------- 학생명단 (노션 학생명단 DB와 동일한 데이터) ----------
def sync_students(students: list[dict]) -> int:
    """
    Supabase students 테이블 rows를 학교별 마크다운 노트로 반영.
    students: [{"이름":..,"학교":..,"학년":..,"반":..,"번호":..,"수강반":..,"상태":..}, ...]
    (sync_notion.sync_students()에서 Notion→Supabase 동기화 직후 호출)
    """
    vault = _vault_dir()
    if not vault:
        print(f"[obsidian_bridge] ⚠️ OBSIDIAN_VAULT_DIR 미설정 — 학생명단 동기화 생략({len(students)}명)")
        return 0

    by_school: dict[str, list[dict]] = {}
    for s in students:
        by_school.setdefault(s.get("학교") or "미지정", []).append(s)

    count = 0
    for school, rows in by_school.items():
        lines = [f"# {school} 학생명단", "", f"> 자동 생성 · Supabase 동기화 기준 {len(rows)}명", ""]
        lines.append("| 이름 | 학년 | 반 | 번호 | 수강반 | 상태 |")
        lines.append("|---|---|---|---|---|---|")
        for r in sorted(rows, key=lambda x: (x.get("수강반") or "", x.get("번호") or 0)):
            lines.append(
                f"| {r.get('이름', '')} | {r.get('학년') or ''} | {r.get('반') or ''} "
                f"| {r.get('번호') or ''} | {r.get('수강반') or ''} | {r.get('상태') or ''} |"
            )
        _write(vault / "학생명단" / f"{school}.md", "\n".join(lines) + "\n")
        count += len(rows)
    print(f"[obsidian_bridge] ✅ 학생명단 {count}명 → {vault}\\학생명단\\")
    return count


# ---------- 수업기록 (노션 수업기록 DB와 동일한 데이터) ----------
def write_record(parsed: dict, matches: list[dict] | None = None) -> str | None:
    """
    notion_bridge.create_record()와 동일한 입력을 받아 노트 1건 작성.
    (bot_listener._handle의 '기록' 분기에서 notion_bridge.create_record()와 나란히 호출)
    """
    vault = _vault_dir()
    if not vault:
        print(f"[obsidian_bridge] ⚠️ OBSIDIAN_VAULT_DIR 미설정 — 수업기록 저장 생략: "
              f"{parsed.get('학교')} {parsed.get('날짜')}")
        return None

    classes = [c for c in parsed["반별"].keys() if c != "공통"] or ["전체"]
    classes_display = "·".join(classes)
    fname = f"{parsed['날짜']}_{classes_display}.md".replace("/", "-")

    def _absentee_text(m: dict) -> str:
        return f"{m['이름']}({m['반']}, {m['사유']})" if m.get("사유") else f"{m['이름']}({m['반']})"

    if matches:
        absentees = ", ".join(_absentee_text(m) for m in matches)
    elif parsed.get("결석전체"):
        absentees = ", ".join(_absentee_text(a) for a in parsed["결석전체"])
    else:
        absentees = "없음"

    content_parts = [parsed.get("공통내용", "")]
    for c, info in parsed["반별"].items():
        if info.get("특이사항"):
            content_parts.append(f"- {c}: {info['특이사항']}")
    content = "\n".join(p for p in content_parts if p)

    lines = [
        f"# {parsed['학교']} {parsed['날짜']} ({classes_display})",
        "",
        f"- 차시: {parsed.get('차시')}",
        f"- 결석: {absentees}",
        "",
        "## 수업 내용",
        content or "(내용 없음)",
        "",
    ]
    path = vault / "수업기록" / parsed["학교"] / fname
    _write(path, "\n".join(lines))
    print(f"[obsidian_bridge] ✅ 수업기록 저장 → {path}")
    return str(path)
