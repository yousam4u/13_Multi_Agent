#!/usr/bin/env node
// harness-kit 준수 검사 — 프로젝트가 표준 5요소(하네스·루프·지식관리·AKM·독립검수)를 갖췄는지 기계적으로 검사해 등급을 매긴다. 읽기 전용.
// 사용: node audit.mjs <프로젝트 폴더> [...]        단일/복수 프로젝트
//       node audit.mjs --all <루트 폴더> [--depth 2] 루트 아래 프로젝트(.git·CLAUDE.md·package.json·requirements.txt·pyproject.toml 중 하나가 있는 폴더)를 전부
//       --json  기계용 출력
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const KIT = path.dirname(fileURLToPath(import.meta.url));
const OS_ROOT = path.resolve(KIT, "..", "..");
const KIT_VERSION = JSON.parse(fs.readFileSync(path.join(KIT, "kit.json"), "utf8")).version;
const args = process.argv.slice(2);
const JSON_OUT = args.includes("--json");
const ex = p => fs.existsSync(p);
const rd = p => { try { return fs.readFileSync(p, "utf8"); } catch { return ""; } };
const isProject = d => ["CLAUDE.md", ".git", "package.json", "requirements.txt", "pyproject.toml", "harness.config.json"].some(f => ex(path.join(d, f)));

function discover(root, depth) {
  const out = [];
  (function walk(d, lv) {
    if (isProject(d)) { out.push(d); return; }
    if (lv >= depth) return;
    let es = []; try { es = fs.readdirSync(d, { withFileTypes: true }); } catch {}
    for (const e of es) if (e.isDirectory() && !e.name.startsWith(".") && !["node_modules", "__pycache__", "_trash", "_archive"].includes(e.name)) walk(path.join(d, e.name), lv + 1);
  })(root, 0);
  return out;
}

function audit(T) {
  const cfgPath = path.join(T, "harness.config.json");
  let cfg = null; try { cfg = JSON.parse(rd(cfgPath)); } catch {}
  const wiki = cfg?.wiki_dir || "wiki";
  const ledger = cfg?.ledger_dir || `${wiki}/ledger`;
  const index = cfg?.index_file || `${wiki}/INDEX.md`;
  let settings = null; try { settings = JSON.parse(rd(path.join(T, ".claude", "settings.json"))); } catch {}
  const hookEv = ev => JSON.stringify(settings?.hooks?.[ev] || "").includes("tools/hooks/");
  const claude = rd(path.join(T, "CLAUDE.md"));
  const gi = rd(path.join(T, ".gitignore"));
  const agents = ["evidence", "safety", "reader", "structure"].map(a => ex(path.join(T, ".claude", "agents", `reviewer-${a}.md`)));
  const evidenceCount = (() => { try { return fs.readdirSync(path.join(T, ledger)).filter(f => f.startsWith("evidence-") && !f.includes("template")).length; } catch { return 0; } })();
  const akmIndex = rd(path.join(OS_ROOT, "AKM-You", "INDEX.md"));
  const base = path.basename(T);
  const lint = (() => {
    const s = path.join(T, "tools", "hooks", "lint-md.mjs"); if (!ex(s)) return { ok: false, msg: "lint-md 없음" };
    const r = spawnSync(process.execPath, [s, "--all"], { cwd: T, env: { ...process.env, CLAUDE_PROJECT_DIR: T }, encoding: "utf8", timeout: 60000 });
    return { ok: r.status === 0, msg: (r.stdout + r.stderr).trim().split("\n")[0] || `exit ${r.status}` };
  })();

  // 항목: [그룹, id, 설명, 통과여부, 근거]
  const C = [
    ["H 하네스", "H1", "CLAUDE.md 스키마층 존재", !!claude, "CLAUDE.md"],
    ["H 하네스", "H2", "harness.config.json 존재·kit_version 최신", !!cfg && cfg.kit_version === KIT_VERSION, cfg ? `kit_version=${cfg.kit_version} (최신 ${KIT_VERSION})` : "없음"],
    ["H 하네스", "H3", "훅 4종 등록(SessionStart·PreToolUse·PostToolUse·Stop)", ["SessionStart", "PreToolUse", "PostToolUse", "Stop"].every(hookEv), ".claude/settings.json"],
    ["H 하네스", "H4", "훅 스크립트 5파일 존재", ["_lib", "session-start", "guard-frozen", "lint-md", "stop-balance"].every(f => ex(path.join(T, "tools", "hooks", f + ".mjs"))), "tools/hooks/"],
    ["H 하네스", "H5", ".env 가 git 에서 제외", /(^|\n)\s*\.env(\s|$)/.test(gi), ".gitignore"],
    ["L 루프", "L1", "CLAUDE.md 에 5단계 수명주기(선조회→실행→검증→복식기입→동기화)", /선조회[\s\S]*검증[\s\S]*복식/.test(claude), "CLAUDE.md §작업 수명주기"],
    ["L 루프", "L2", "루프 계약 4필드(시작·검증·재시도 상한·종료)", !!cfg?.loop?.start_condition && !!cfg?.loop?.verify && !!cfg?.loop?.retry_cap && !!cfg?.loop?.stop_condition, "harness.config.json loop"],
    ["K 지식관리", "K1", "지도(INDEX) 존재", ex(path.join(T, index)), index],
    ["K 지식관리", "K2", "판단 노트(k-문서, HOLD 절 포함)", (() => { const f = rd(path.join(T, cfg?.hold_file || `${wiki}/knowledge/k-${cfg?.project_id || base}.md`)); return f.includes("## HOLD"); })(), cfg?.hold_file || `${wiki}/knowledge/k-*.md`],
    ["K 지식관리", "K3", "원장 폴더 + 템플릿 2종", ex(path.join(T, ledger, "evidence-ledger-template.md")) && ex(path.join(T, ledger, "knowledge-delta-template.md")), ledger],
    ["K 지식관리", "K4", "wiki 문서 lint 전부 통과", lint.ok, lint.msg],
    ["A AKM", "A1", "AKM-You/INDEX.md 에 이 프로젝트 포인터", akmIndex.includes(base) || (cfg?.project_id && akmIndex.includes(cfg.project_id)), "AKM-You/INDEX.md"],
    ["A AKM", "A2", "규칙 원본을 복사하지 않음(rules/verification-policy.md 등 사본 없음)", !ex(path.join(T, "rules", "verification-policy.md")) && !ex(path.join(T, wiki, "rules", "verification-policy.md")) || T === OS_ROOT, "rules/ 사본 검사"],
    ["R 독립검수", "R1", "리뷰어 4명(evidence·safety·reader·structure)", agents.every(Boolean), `.claude/agents/ ${agents.filter(Boolean).length}/4`],
    ["R 독립검수", "R2", "/review 스킬", ex(path.join(T, ".claude", "skills", "review", "SKILL.md")), ".claude/skills/review/SKILL.md"],
    ["R 독립검수", "R3", "evidence ledger 1건 이상(검수를 실제로 돌렸는가)", evidenceCount > 0, `${ledger}/evidence-* ${evidenceCount}건`],
    ["O 옵시디언", "O1", ".obsidian 을 훅 스캔에서 제외", (cfg?.skip_dirs || []).includes(".obsidian"), "harness.config.json skip_dirs"],
  ];
  const pass = C.filter(c => c[3]).length;
  const grp = g => C.filter(c => c[0].startsWith(g)).every(c => c[3]);
  const level = grp("H") && grp("L") && grp("K") && grp("A") && grp("R") && grp("O") ? "L4 완비" : grp("H") && grp("K") && grp("R") ? "L3 검수까지" : grp("H") && grp("K") ? "L2 지식관리까지" : grp("H") ? "L1 하네스만" : "L0 미적용";
  return { project: T, level, pass, total: C.length, checks: C.map(([g, id, desc, ok, why]) => ({ group: g, id, desc, ok, why })) };
}

let targets = [];
if (args.includes("--all")) { const root = args[args.indexOf("--all") + 1]; const depth = Number(args[args.indexOf("--depth") + 1]) || 2; targets = discover(path.resolve(root), depth); }
else targets = args.filter(a => !a.startsWith("--")).map(a => path.resolve(a));
if (!targets.length) { console.error("사용: node audit.mjs <프로젝트 폴더>...  |  --all <루트> [--depth 2]  [--json]"); process.exit(1); }

const results = targets.map(audit);
if (JSON_OUT) { console.log(JSON.stringify(results, null, 2)); process.exit(0); }
if (results.length === 1) {
  const r = results[0];
  console.log(`# ${r.project}\n등급: ${r.level}  (${r.pass}/${r.total})\n\n| 항목 | 검사 | 결과 | 근거 |\n|---|---|---|---|`);
  for (const c of r.checks) console.log(`| ${c.id} | ${c.desc} | ${c.ok ? "✅" : "❌"} | ${c.why} |`);
} else {
  console.log(`# harness-kit v${KIT_VERSION} 준수 현황 (${results.length}개 프로젝트)\n\n| 프로젝트 | 등급 | 통과 | 빠진 것 |\n|---|---|---|---|`);
  for (const r of results) console.log(`| ${path.basename(r.project)} | ${r.level} | ${r.pass}/${r.total} | ${r.checks.filter(c => !c.ok).map(c => c.id).join(" ") || "-"} |`);
  console.log(`\n등급: L0 미적용 → L1 하네스(H) → L2 +지식관리(K) → L3 +독립검수(R) → L4 전부(H·L·K·A·R·O)`);
}
process.exit(results.every(r => r.level.startsWith("L4")) ? 0 : 1);
