from __future__ import annotations

import argparse
import json
import sys
from datetime import datetime
from pathlib import Path
from typing import Any

from pyshacl import validate
from rdflib import Graph


ROOT = Path(__file__).resolve().parents[1]
ONTOLOGY_FILES = [
    ROOT / "ontology" / "akm.ttl",
    ROOT / "ontology" / "vocabulary.ttl",
]
SHAPES_FILE = ROOT / "ontology" / "shapes.ttl"
QUERIES_DIR = ROOT / "queries"
REPORTS_DIR = ROOT / "reports"


def load_graph(data_path: Path) -> Graph:
    """온톨로지, 통제 어휘, 샘플 데이터를 하나의 그래프로 읽는다."""
    graph = Graph()
    for path in [*ONTOLOGY_FILES, data_path]:
        graph.parse(path, format="turtle")
    return graph


def run_validation(graph: Graph) -> tuple[bool, str]:
    """SHACL 검증을 실행하고 통과 여부와 사람이 읽을 보고서를 반환한다."""
    conforms, _, report_text = validate(
        data_graph=graph,
        shacl_graph=str(SHAPES_FILE),
        ont_graph=str(ONTOLOGY_FILES[0]),
        inference="rdfs",
        advanced=True,
        abort_on_first=False,
        allow_infos=True,
        allow_warnings=True,
    )
    return bool(conforms), str(report_text)


def serialize_value(value: Any) -> str | None:
    if value is None:
        return None
    return str(value)


def run_queries(graph: Graph) -> dict[str, list[dict[str, str | None]]]:
    """queries 폴더의 SPARQL SELECT를 파일명 순서로 실행한다."""
    results: dict[str, list[dict[str, str | None]]] = {}
    for query_path in sorted(QUERIES_DIR.glob("*.rq")):
        query_result = graph.query(query_path.read_text(encoding="utf-8"))
        rows = []
        for row in query_result:
            rows.append(
                {
                    str(variable): serialize_value(row[index])
                    for index, variable in enumerate(query_result.vars)
                }
            )
        results[query_path.name] = rows
    return results


def write_reports(
    data_path: Path,
    conforms: bool,
    validation_text: str,
    query_results: dict[str, list[dict[str, str | None]]],
) -> None:
    REPORTS_DIR.mkdir(parents=True, exist_ok=True)
    timestamp = datetime.now().astimezone().isoformat(timespec="seconds")
    payload = {
        "generated_at": timestamp,
        "data_file": str(data_path),
        "verdict": "PASS" if conforms else "HOLD",
        "query_counts": {name: len(rows) for name, rows in query_results.items()},
        "query_results": query_results,
        "validation_report": validation_text,
    }
    (REPORTS_DIR / "latest-results.json").write_text(
        json.dumps(payload, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )

    lines = [
        "# AKM 파일럿 검증 보고서",
        "",
        f"- 생성 시각: {timestamp}",
        f"- 데이터: `{data_path}`",
        f"- 판정: **{'PASS' if conforms else 'HOLD'}**",
        "",
        "## 질의 결과 수",
        "",
    ]
    for name, rows in query_results.items():
        lines.append(f"- `{name}`: {len(rows)}건")
    lines.extend(["", "## SHACL 보고서", "", "```text", validation_text, "```", ""])
    (REPORTS_DIR / "latest-validation.md").write_text(
        "\n".join(lines), encoding="utf-8"
    )


def execute(data_path: Path, write_report_files: bool = True) -> dict[str, Any]:
    if not data_path.exists():
        raise FileNotFoundError(f"데이터 파일을 찾을 수 없습니다: {data_path}")
    graph = load_graph(data_path)
    conforms, validation_text = run_validation(graph)
    query_results = run_queries(graph)
    if write_report_files:
        write_reports(data_path, conforms, validation_text, query_results)
    return {
        "conforms": conforms,
        "validation_text": validation_text,
        "query_results": query_results,
        "triple_count": len(graph),
    }


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="AKM 파일럿 RDF를 SHACL로 검증하고 competency query를 실행합니다."
    )
    parser.add_argument(
        "--data",
        type=Path,
        default=ROOT / "data" / "sample-valid.ttl",
        help="검증할 Turtle 파일 경로",
    )
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    data_path = args.data if args.data.is_absolute() else (Path.cwd() / args.data)
    try:
        result = execute(data_path.resolve())
    except Exception as exc:
        print(f"실행 실패: {exc}", file=sys.stderr)
        return 2

    print("AKM 온톨로지 파일럿")
    print(f"데이터: {data_path}")
    print(f"트리플: {result['triple_count']}개")
    print(f"SHACL 판정: {'PASS' if result['conforms'] else 'HOLD'}")
    for name, rows in result["query_results"].items():
        print(f"- {name}: {len(rows)}건")
    print(f"보고서: {REPORTS_DIR / 'latest-validation.md'}")
    return 0 if result["conforms"] else 1


if __name__ == "__main__":
    raise SystemExit(main())

