"""공용 실행 파이프라인 — CLI(run.py)와 Slack(slack_app.py)이 함께 사용.

목표 1건을 받아 ① JARVIS 분배 → ② 구현된 전문 에이전트 위임 실행 → ③ 저장소 기록까지 수행한다.
"""
from __future__ import annotations

import json
import os
import time
from dataclasses import dataclass

from agents import Runner

from app.agents.jarvis import jarvis_agent
from app.metrics import extract_usage
from app.orchestrator import ExecutionReport, execute_plan
from app.schemas import JarvisPlan
from app.store import Store


@dataclass
class RunResult:
    project_id: str
    plan: JarvisPlan
    exec_report: ExecutionReport


def _to_json(output: object) -> str:
    if hasattr(output, "model_dump"):
        return json.dumps(output.model_dump(), ensure_ascii=False)
    return json.dumps({"text": str(output)}, ensure_ascii=False)


async def run_goal(goal: str, store: Store | None = None) -> RunResult:
    """목표 → (project_id, JARVIS 분배안, 전문 에이전트 실행 결과). 진행 과정은 저장소에 기록."""
    store = store or Store()
    project_id = store.create_project(objective=goal)

    # 1) JARVIS 분배 (실행 로그·비용 포함 기록)
    _t0 = time.perf_counter()
    jarvis_result = await Runner.run(jarvis_agent, goal)
    plan: JarvisPlan = jarvis_result.final_output
    jarvis_usage = extract_usage(jarvis_result, getattr(jarvis_agent, "model", ""),
                                 int((time.perf_counter() - _t0) * 1000))
    store.add_decision(project_id, made_by="JARVIS", summary=plan.project_summary,
                       rationale=" / ".join(plan.success_criteria))
    store.add_agent_run(project_id, task_ref="-", agent_name="JARVIS", usage=jarvis_usage)
    for t in plan.task_breakdown:
        store.add_task(project_id, t)

    # 2) 전문 에이전트 실행 + 산출물 기록 (실행 로그·비용 포함)
    exec_report = await execute_plan(plan)
    for tr in exec_report.executed:
        store.add_artifact(project_id, task_ref=tr.task.id, type=tr.task.assigned_agent,
                           content=_to_json(tr.output), created_by=tr.task.assigned_agent)
        store.add_agent_run(project_id, task_ref=tr.task.id,
                            agent_name=tr.task.assigned_agent, usage=tr.usage)

    # 3) Obsidian 자동 내보내기 (OBSIDIAN_VAULT 설정 시에만, 실패해도 파이프라인은 진행)
    if os.getenv("OBSIDIAN_VAULT"):
        try:
            from app.obsidian import export_project
            export_project(project_id, store)
        except Exception:
            pass

    return RunResult(project_id=project_id, plan=plan, exec_report=exec_report)
