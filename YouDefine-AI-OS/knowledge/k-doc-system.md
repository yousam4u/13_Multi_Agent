---
id: k-doc-system
title: 문서 시스템 운영 판단 노트
type: knowledge
status: confirmed
version: 1.28
updated: 2026-09-16
owner: You쌤
scope: YouDefine-AI-OS 문서 작성·운영 전반
relations:
  part_of: [youdefine-ai-os]
  related: [double-entry-knowledge, doc-writing-principles]
ledger: action-ledger
---

# 문서 시스템 운영 판단 노트

> **정의** | 이 문서는 YouDefine-AI-OS 문서 시스템을 운영하며 내린 판단을
> 버전으로 축적하는 지식 원장이다.

## 현재 유효한 판단 (v1.26)

1. 문서 구조는 혼합형 3층(지도/개념/설계)으로 한다 — 원자적 문서가 온톨로지의 전제.
2. 개념 문서는 공식 문서를 먼저 리서치하고 출처를 frontmatter `sources`에 기록한다.
3. 관계어 4종(part_of, has_part, depends_on, related)은 하네스·루프 문서 작성까지 부족함이 없었다 — 확장 보류.
4. 노션은 열람용 사본, G드라이브 파일이 원본(SSOT) — 수정은 항상 파일 먼저.
5. 민감정보는 `C:\YouDefine-Secrets\.env`에만 보관, 문서에는 변수명만.
6. AKM은 7레이어 전체가 아니라 원장 2개(knowledge/, ledger/)만 경량 도입한다 — 기존 3층 구조와 중복 방지.
7. 기존 문서를 종합하는 비교 문서는 새 리서치 없이 원문서의 sources를 참조로 넘긴다 — 출처 중복 기재 방지.
8. 하네스/루프 판별 규칙: "세션이 끝나도 남아야 하면 하네스, 매 실행 반복 순서면 루프".
9. 우리 문서 시스템은 Karpathy llm-wiki 3계층과 1:1 대응 — 새 구조 추가 없이 qmd 검색 연결만 하면 됨.
10. 프로젝트 지침의 "qmd"는 tobi의 로컬 마크다운 검색 엔진을 가리킴 — 사용자 확정(2026-07-30).
11. 모든 문서는 .md로 통일 (설계층 포함). qmd는 향후 위키 검색 엔진으로 연결.
12. 멀티에이전트는 병렬화 가능한 고가치 작업에만 적용 (토큰 15배) — 문서 작성 병렬화는 good fit, 단일 알림장 작성은 bad fit.
13. 시스템은 3평면(실행/지식/규칙)으로 조직화. 모든 작업은 5단계 수명주기(선조회→실행→검증→복식 기입→동기화)를 따른다.
14. 설계서의 링크 무결성 검수: 개념 설명 복사 발견 시 실패, 상태 아이콘은 INDEX와 일치해야 함.
15. case 문서는 개념에 depends_on으로 연결 — instance_of 관계어 확장 불필요 (case-drone-notice로 검증).
16. case 작성 시 내부 스킬·자료가 1차 출처 — 반드시 원본을 읽고 대조 후 작성 (기억으로 쓰지 않음).
17. 실행 코드/앱은 개념·원장과 별도 층(apps/)으로 편입한다 — 문서 3층에 코드를 섞지 않음. 방과후 앱을 apps/afterschool로 편입해 검증.
18. 엔진이 매번 읽는 살아있는 의존성(예: sync_templates 마스터 경로)은 이동 시 하드코딩을 env 변수로 이탈시킨다 — dry-run + health로 재배선 검증 후 확정. 이후 이동은 env 한 줄만 수정.
19. 파일 삭제는 즉시 삭제 대신 _to_delete/로 격리하고 사용자 최종 확인 후 실제 삭제 — 중복 실행·오삭제 방지(사용자 선호).
20. 상태 아이콘뿐 아니라 스키마(type 관계 등)도 실사용과 다르면 발견 즉시 정정한다 — 온톨로지 노드 유형은 개념 5종에 knowledge·ledger 2종을 더해 7종으로 확정(v0.1의 누락 정정). confirmed 승격은 임의로 하지 않고 로드맵 3단계 조건(검수 체크리스트 + case 검증)을 실제로 충족했을 때만 한다.
21. case 문서의 "다음 단계" 체크리스트 항목을 완료하면 (1) 체크박스를 갱신하고 (2) 신설된 지식원장이 있으면 case의 relations.related에 대칭으로 추가하며 (3) action-ledger에 별도 행으로 기록한다 — 세 가지 중 하나라도 빠지면 대차 불일치.
22. 외부 경로(C드라이브, 이 세션에 연결되지 않은 G드라이브 하위 폴더 등)에 있는 살아있는 의존성은 이 세션에서 직접 검증·수정할 수 없다 — 접근 가능한 범위(이 프로젝트 폴더) 안의 정본만 갱신하고, 외부 파일과의 동기화는 "사용자 확인 필요(수동)" 항목으로 명시해 남긴다.
23. 접근 불가능한 파일의 내용이 필요하면, 사용자에게 직접 붙여넣기를 요청하는 것이 폴더 연결 재시도를 반복하는 것보다 낫다 — 같은 방식으로 3회 이상 실패하면 대안(사용자 붙여넣기·업로드)으로 전환한다(사용자 선호: 동일 업무 중복 실행 회피).
24. 세션 내 스테이징 캐시(`/mnt/user-data/uploads/...`)는 동일 devicePath를 반복 재요청할 때 갱신되지 않을 수 있다 — 파일 내용 검증은 `device_list_dir`의 size·mtime을 1차 근거로 삼고, 재스테이징 후 Read/Bash 결과와 어긋나면 스테이징 캐시를 의심한다(2026-08-03 case-content-pipeline.md에서 실제 발생 — 데이터 유실은 아니었음).
25. `get_device_info`의 `connectedFolders`에 나열된 폴더라도 그 자체로 YouDefine-AI-OS 설계에 포함되는 것은 아니다 — 저장소 지형(설계서 §5)·INDEX.md 앱층에 명시적으로 등록된 경로만 SSOT로 인정한다. 또한 `device_stage_files`의 stat 실패는 폴더 미연결이 아니라 개별 파일 단위로도 발생할 수 있다(2026-08-03, `D:\OpenClawData\Claude\YouDefine` 내 파일에서 재현) — 이 경우도 판단 23의 "3회 실패 시 전환" 규칙을 적용하고, 이동·삭제가 필요하면 사용자에게 수동 처리를 요청한다.
26. 산출물(문서 아닌 실제 업무 결과물) 저장 위치는 도메인(방과후·콘텐츠 등)이 아니라 case-id로 나눈다 — `outputs/<case-id>/<YYYY-MM>/` (문서 작성 원칙 §1-2). 그 case가 늘어나는 만큼 폴더도 자동으로 늘어나 다른 도메인의 case가 추가돼도 구조를 다시 설계할 필요가 없다. 산출물 파일을 저장하면 반드시 해당 ledger 행의 `산출물` 열에 경로를 적어 연결한다 — 안 그러면 복식 기입 대차가 끊긴다.
27. confirmed 승격 시 그 문서가 `depends_on`으로 의존하는 대상도 모두 confirmed(또는 의존 없음)여야 한다 — draft에 의존한 채 이 문서만 확정되면, 확정 문서가 미확정 근거 위에 서게 된다(`related`는 종속이 아니므로 이 규칙에서 제외). 이 규칙 때문에 의존 사슬의 뿌리(예: harness-engineering)가 아직 확정 못 하면, 그것에 의존하는 하류 문서들도 함께 보류된다 — 임의로 하류만 먼저 올리지 않는다.
28. "case 검증"(판단 20)의 실무 기준은 "예시로 언급됨"이 아니라 "다른 날짜·다른 작업에서 독립적으로 재사용(reused)된 기록이 델타 이력에 있음"이다. 2026-08-03 1차 confirmed 심사: 이 기준 + 판단 27(의존 일관성)을 모두 충족한 문서는 ontology(7종 스키마가 20여 개 문서에서 반복 검증됨)와 이 문서(k-doc-system, 판단 재사용 기록 자체가 증거) 둘뿐이었다. harness-engineering·loop-engineering 등 나머지는 case-drone-notice·case-content-pipeline이 아직 실제로 한 번도 끝까지 실행되지 않아 판단 20의 "실제로 한 바퀴 돎" 기준을 충족하지 못했고, 의존 사슬로 연결된 harness-vs-loop·multi-agent·double-entry-knowledge도 판단 27에 따라 함께 보류했다.
29. `D:\10_Agent_Team\yousam_agents\skills`처럼 폴더 목록(`device_list_dir`)은 보이는데 파일 스테이징만 계속 실패하는 경로는, 클라우드 동기화 클라이언트의 온라인 전용 placeholder일 가능성이 높다(추정 — 확진 아님) — G드라이브·`C:\YouDefine-Local\`처럼 정상 읽히는 경로와 대조된다. 이런 경로를 이 세션에서 직접 읽는 시도를 반복하는 대신, `C:\YouDefine-Local\`(클라우드 동기화 없는 순수 로컬 티어)에 사용자가 직접 옮겨두면 그걸 경유해 접근한다 — 원본은 그대로 G:가 SSOT, C:는 이 세션의 읽기 문제를 우회하는 다리일 뿐 새 SSOT가 아니다.
30. 외부 시스템을 "한 곳에서 관리"하고 싶을 때, 그 외부 시스템 자신이 이미 "원본 복제 금지·포인터만" 정책을 갖고 있다면(예: yousam_agents/skills의 POLICY.md) 물리적으로 파일을 옮겨오지 않는다 — 두 시스템의 SSOT 원칙이 충돌한다. 이럴 땐 INDEX.md에 포인터 한 줄만 등록해 "한눈에 보이게" 하는 것으로 목적(중복 실행 방지, 흩어진 시스템 조망)을 달성한다 — 물리 통합과 인덱스 통합은 다르다.
31. 외부 시스템의 물리 위치가 사용자에 의해 재배치됐다는 진술을 받으면, 그대로 문서에 반영하기 전에 `device_list_dir`로 신·구 경로를 대조해 파일 목록·크기·mtime이 일치하는지 먼저 확인한다 — 일치를 확인한 뒤에만 설계서 §5·§5-1과 INDEX.md의 해당 행을 새 경로로 갱신하고, 구 경로는 괄호로 병기해 추적 가능하게 남긴다. 2026-08-03: `D:\10_Agent_Team\yousam_agents\skills` → `C:\YouDefine-Local\skills` 재배치를 이 방식으로 확인·반영(전체 항목 파일명·크기·mtime 완전 일치 — 다만 두 경로가 별칭/동기화 관계인지 물리적으로 분리된 별도 폴더인지는 미확진).
32. 외부 경로를 설계 문서에서 다룰 때는 두 갈래로 갈린다 — (a) 자체 SSOT 정책이 있는 별도 시스템은 포인터만 등록(판단 30), (b) 자체 정책이 없고 이 시스템에 흡수돼야 할 지식층은 OS 안으로 이관해 경계를 없앤다. 또한 사용자가 "무관한 프로젝트"로 확인한 경로(예: `D:\Project\gyeongnam_ai`)는 SKILL.md 등 다른 문서가 그 경로를 명시하더라도 설계 문서에서 제외하되, "왜 여기 없는지"를 한 줄 배제 기록으로 남겨 다른 문서를 보고 다시 추가하는 혼선을 막는다. 2026-08-03: gyeongnam_ai를 §5-1에서 제외(배제 기록만 남김), AKM-You는 OS 내부로 이관 결정.
33. 외부 지식 자산이 "프레임워크(엔진)"와 "인스턴스(실제 지식)"로 분리돼 있으면 이관·통합 대상은 인스턴스뿐이고 프레임워크는 포인터만 등록한다(판단 30). AKM 사례(2026-08-03, 사용자 README·운영포인터 확인): `D:\Workspace\Projects\youdefine-akm`은 git·7계층·어댑터를 배포하는 범용 프레임워크(인스턴스 데이터는 gitignore)이고, `D:\Project\AKM-You`가 You쌤의 실제 전역 지식 인스턴스다 → AKM-You만 이관, youdefine-akm은 포인터. 이로써 구 판단 6·AKM 역할경계 HOLD도 해소됨 — 경계 기준은 인스턴스의 운영포인터가 이미 정의한다: "다른 프로젝트에서도 쓰이는가? 예→AKM-You(전역 재사용 지식), 아니오→해당 프로젝트 wiki", 애매하면 프로젝트 wiki에 두고 두 번째 프로젝트에서 필요해질 때 전역으로 승격. (참고: 이 기준상 YouDefine-AI-OS는 하나의 "프로젝트 wiki"에 해당하나, 사용자 요청으로 AKM-You 인스턴스를 이 OS 안으로 이관한다.)
34. 자체 INDEX·MEMORY·도구·헤더규격(`> 상태: · 최종갱신: · 다음점검:`)을 가진 **자립형 인스턴스**(예: AKM-You)를 OS 안으로 이관할 때는, 내부 파일을 YouDefine YAML 스키마로 갈아엎지 않는다 — 이미 동등한 상태·신선도 메타데이터를 자기 규격으로 갖고 있어 이중 스키마는 AKM-You 자신이 경계하는 중복이 된다(그 안 노션·옵시디언 가이드 §0 "지식의 원본은 한 곳에만", MEMORY "전역 층을 여기 외에 또 만들지 말 것"). 대신 자립 모듈로 편입하고 OS의 INDEX·설계서에 진입점만 등록한다. 지식노트에 온톨로지 인식용 frontmatter가 필요하면 기존 헤더 위에 비파괴로 얹는다(본문·자체 헤더 보존). 반입 노트의 status는 이 온톨로지 기준 신규라 draft로 두되(원 상태 "활성"은 본문에 유지), 자립 모듈의 INDEX/MEMORY 같은 운영 파일은 draft/confirmed 대신 그 모듈 고유 상태를 그대로 둔다. (판단 30·33과 같은 계열 — 물리 위치는 안으로, 스키마는 갈아엎지 않음.)

35. 공용 파일(특히 append-only 원장)을 편집하기 전에는 로컬 미러가 최신이라고 가정하지 말고, `device_list_dir`의 크기·mtime 또는 재스테이징으로 현재 G: 버전과 먼저 대조한다 — 병렬 세션이 그 사이 G:를 진전시켰을 수 있고, 낡은 미러 기반 커밋은 그 진전을 조용히 덮는다. 2026-08-04 실제 발생: action-ledger가 (A)문서·AKM 분기와 (B)방과후 운영 분기로 갈렸는데, #20 시점 낡은 미러에서 이어 쓴 AKM 분기 커밋이 운영 분기의 #23~#26(ops-dashboard 제작·api.py 라우터 분리·12_Autosystem 삭제·Slack 확인)을 덮어버렸다. 다행히 내용이 ops-dashboard.html에 보존돼 있어 #26~#29로 복구·재수록(추가 전용 유지). 스테이징 캐시는 옛 사본을 줄 수 있으므로(판단 24) 크기 대조를 1차 근거로 삼는다.

36. 이 OS의 하네스(훅 4종·리뷰어 4명·/review·5단계 수명주기)는 이 폴더 전용이 아니라 **모든 시스템의 공통 표준**이다 — 원본 규칙은 여기 `rules/`에만 두고, 다른 프로젝트에는 `AKM-You/harness-kit`으로 설정 기반 복사본(훅·리뷰어·스킬·wiki 뼈대)을 심되 규칙은 `os_root` 포인터로 읽게 한다(표준: [[akm-system-standard]]). 이 OS 자체도 키트 설치본이다(2026-09-14 교체 — "참조 구현"으로 두 벌을 유지하면 2026-07-10 AKM-You 이중화와 같은 구조가 되어 폐기). 훅·리뷰어·스킬은 키트에서 고치고 `install.mjs --force`로 OS에 갱신한다. 루트 `harness.config.json`이 OS 고유 경로(wiki가 루트·동결 파일·원전 보관 폴더 제외·AKM-You 색인 포함)를 정한다. 새 프로젝트는 설치→AKM-You/INDEX 등록→audit→첫 /review→원장 5단계를 끝내기 전에는 "만들었다"고 하지 않는다.

37. "에이전트가 만든 산출물이 어디에 저장돼야 하는가"는 만든 도구(Claude/Midjourney/Codex 등)가 아니라 **어떤 업무(case)에서 나왔는지**로만 판별한다(판단 26의 구체화, 문서 작성 원칙 §1-3 신설) — 맞는 case가 아직 없으면 outputs 폴더부터 만들지 않고 concepts/에 case 문서를 먼저 만든다. TOKKIZ 등 브랜드·캐릭터 이미지 자산은 ContentFlow(텍스트 7플랫폼)와 성격이 달라 새 case([[case-character-assets]])로 분리했다. 외부 도구(Midjourney·Claude Chat)의 산출물은 이 세션이 직접 가져올 수 없으므로, 생성 직후 사람이 최종본을 `outputs/<case-id>/<YYYY-MM>/`로 옮기는 수동 단계가 항상 필요하다 — 이 저장소 안에서 할 수 있는 건 "규칙과 빈 폴더·로그를 만들어 두는 것"까지다.

38. 외부 정본 파일이 재확인 결과 더 이상 존재하지 않는다고 확정되면(3회 이상 경로 탐색 실패 + 사용자도 위치를 모름), 이 저장소 안의 스펙 사본을 "참고용 사본"에서 "새 정본"으로 승격시켜 실제 실행 파일을 만든다 — 사라진 외부 정본이 돌아오길 기다리며 무기한 HOLD로 남기지 않는다. `/content-flow` 사례(2026-09-16): `D:\OpenClawData\Skill\.claude\commands\content-flow.md`가 D드라이브 초기화(2026-07-29 안전계획 실행, E:\_migration_report.txt 2026-09-09)로 유실 확인 → `knowledge/contentflow-command.md`(그동안 실제 갱신이 반영되고 있던 스펙 사본)를 원본 삼아 `.claude/commands/content-flow.md`를 이 프로젝트의 새 정본으로 신설, 스펙 사본은 "정본의 읽기용 사본"으로 역할 전환.

39. `apps/<app>/` 아래 정본 문서를 고치기 전에는 **그 폴더 전체 파일 목록**부터 봐야 한다 — `MOVED.md`처럼 "여기는 스냅샷, 정본은 다른 경로"라고 알려주는 포인터 파일이 있을 수 있다. 2026-09-16 실제 사고: `apps/youdefine-platform/MOVED.md`(2026-09-05 작성, "정본은 E:\Workspace\Projects\youdefine-platform, 여기는 이전 시점 스냅샷이라 더 이상 갱신 안 함")가 이미 있었는데 이걸 못 보고 이 G: 사본의 DECISIONS.md에 D-17~D-19를 새로 지어 넣었다 — 실제 E: 쪽 DECISIONS.md는 이미 D-59까지 있었고 번호가 충돌했다(진짜 D-17은 "프로젝트 위치 이전" 결정 그 자체였음). 나중에 E: 쪽의 진짜 문서를 발견하고 나서야 G: 쪽 오기입을 되돌렸다. 교훈: 문서 편집 전 `ls`로 폴더 전체를 먼저 훑고, `MOVED.md`·`DOCS_INDEX.md`·"정본 위치" 같은 표현이 있는지 확인한다 — 파일 하나만 열어보고 바로 고치지 않는다.

## HOLD (미확인 보류)

- TOKKIZ 기존 산출물(`tokki-sheet.png` 2026-09-02, 디자인 시스템 v3 2026-09-03 등)의 **현재 실제 로컬 저장 위치** — workboard 작업 이력에만 남아있고 경로는 미기록. owner 확인 후 `outputs/case-character-assets/2026-09/`로 이동하거나 포인터 등록.
- 옵시디언 볼트 — **위치는 owner 결정(2026-09-14): `G:\내 드라이브\13_Multi_Agent\YouDefine-AI-OS`**. 아직 `.obsidian` 폴더가 없으므로 owner가 옵시디언에서 열면 해소. 구글 드라이브 폴더 안 정션(`_vault-links`) 취급은 볼트를 연 뒤 owner 실측 대기 ([[akm-system-standard]] §5).
- ~~로컬 `D:\Project\AKM-You` 이관~~ → **2026-08-03 이관 완료**. 사용자가 폴더를 `G:\...\YouDefine-AI-OS\AKM-You\`로 옮김 → G:에서 정상 스테이징돼 전체 읽음. 자립 모듈로 편입, INDEX.md에 진입점 등록, 지식노트 3개에 frontmatter 비파괴 추가(판단 34). 파일명 영문화(2026-08-03): 4개 노트를 akm-* 영문명으로 통일하고 내부 참조 전부 갱신(실행 원장 #25). 잔여: (a) ~~you-ssem frontmatter~~ → 단건 재스테이징 성공해 akm-operating-pointers.md로 frontmatter 추가 완료; (b) AKM-You/tools의 포인터 검증기·예약작업(AKM-You-PointerCheck 매주 월 09:00)은 옛 D: 위치 기준이라 사용자가 경로 재설정 또는 해제 필요; (c) 키-회전-체크리스트(akm-key-rotation)의 실제 키 회전은 여전히 You쌤 콘솔 대기; (d) 영문화로 남은 구 한글파일 4개 삭제는 사용자 몫(세션 삭제 불가).
- qmd 실제 설치·컬렉션 연결 시점 — 문서가 더 쌓인 뒤 도입 (설치 절차는 [[llm-wiki]] 4장).
- ContentFlow 슬래시 명령 정본의 정확한 로컬 경로 — `D:\OpenClawData\Skill`, `D:\10_Agent_Team\yousam_agents\skills`(2026-08-03부터 `C:\YouDefine-Local\skills`로 재배치) 모두 확인 실패. 갱신본은 파일로 전달했으나 정본에 실제 반영됐는지는 사용자 확인 필요 — 재배치된 C: 경로에서 다시 시도 가능.
- Telegram 봇(telegram-mobile-command)의 실제 실행 위치 — `D:\Project\gyeongnam_ai`는 사용자가 무관 프로젝트로 확인해 후보에서 제외. 사용자는 `G:\...\yousam_agents`를 지목했으나 이 세션에 미연결이라 날짜 오류(2026-07-18 고정 표시, 실제와 16일 차이) 원인 코드를 확인 못함 — 정확한 실행 폴더를 연결해줘야 다음 단계 진행 가능.

## delta 이력

### v1.27 → v1.28 (2026-09-16, content-flow 정본 유실 확정·재신설)

| 분류 | 내용 | 근거 |
|---|---|---|
| added | 판단 38(외부 정본 유실 확정 시 스펙 사본을 새 정본으로 승격) | `/content-flow` 정본 경로가 D드라이브 초기화로 사라진 것을 확정한 뒤 실제로 적용 |
| held(해소) | `/content-flow` 정본 실제 위치 HOLD 해소 — `.claude/commands/content-flow.md`를 이 프로젝트의 새 정본으로 신설, `knowledge/contentflow-command.md`는 읽기용 사본으로 전환(status confirmed) | 사용자 지시 "스펙 사본대로 새로 만들어줘" |

### v1.26 → v1.27 (2026-09-16, 산출물 저장 규칙 명확화)

| 분류 | 내용 | 근거 |
|---|---|---|
| added | 판단 37(산출물 위치는 도구가 아니라 case로 판별, TOKKIZ는 새 case로 분리, 외부 도구 산출물은 수동 이관 필수) | 사용자 질문 "콘텐츠·tokkiz 저장소가 일정하지 않다" → 규칙 원인(§1-2는 있으나 §1-3 판별 기준 공백, ContentFlow 단계9 저장 단계 미구현, TOKKIZ case 부재 3가지) 확인 |
| added | doc-writing-principles §1-3(산출물 종류 판별 4단계) 신설 | 위와 동일 |
| added | case-character-assets(concepts), character-assets-log(ledger), outputs/case-character-assets/ 신설 | 판단 37 |
| modified | contentflow-command.md 단계 9를 "9-1 파일 저장 → 9-2 로그 기입"으로 분리 — 지금까지 변환 초안이 파일로 저장되지 않던 공백 해소 | outputs/case-content-pipeline/README.md의 기존 미해결 메모(2026-08-03) |
| held | TOKKIZ 기존 산출물 실제 경로, content-flow.md 정본 반영 여부 | 둘 다 이 세션 접근 범위 밖 |

### v1.25 → v1.26 (2026-09-14, 중복 제거 · [[knowledge-delta-harness-kit-2026-09-13]] 갱신)

| 분류 | 내용 | 근거 |
|---|---|---|
| modified | 판단 36 — "OS는 참조 구현" 폐기, OS도 키트 설치본. 훅·리뷰어·스킬 11개 파일 두 벌 → 한 벌 | owner 결정 "1번 진행", 교체 후 lint 98 통과·audit L4 동일 |
| modified | 키트 템플릿 사본 3개(evidence·delta·k-템플릿) 삭제, 설치기가 OS 원본을 읽음 | 바이트 동일 사본 |

### v1.24 → v1.25 (2026-09-13, 실행 원장 행 owner INSERT 대기 · [[knowledge-delta-harness-kit-2026-09-13]])

| 분류 | 내용 | 근거 |
|---|---|---|
| added | 판단 36(하네스는 전 시스템 공통 표준 · harness-kit · OS는 참조 구현 · 5단계 전 "만들었다" 금지) | akm-system-standard 신설, 스크래치 설치·audit 실측 |
| held | 옵시디언 볼트 위치·드라이브 정션 취급 | `.obsidian` 부재 확인 |
| modified | 훅 `_lib.mjs` SKIP_DIRS에 `.obsidian`, id 색인에서 `harness-kit` 제외 · `.gitignore`에 `.env` | lint 오탐 2건 → 0건 |

### v1.23 → v1.24 (2026-08-04, 실행 원장 #26~#29 복구)

| 분류 | 내용 | 근거 |
|---|---|---|
| added | 판단 35(공용 원장 편집 전 현재 G: 대조 — 낡은 미러 커밋이 병렬 분기를 덮는 사고 방지) | action-ledger 분기 병합 중 발견 |
| held(해소) | action-ledger 운영 분기 #23~#26 유실 → ops-dashboard.html에서 복구해 #26~#29로 재수록(정합화) | ops-dashboard.html 대조 |

### v1.22 → v1.23 (2026-08-03, 실행 원장 #25)

| 분류 | 내용 | 근거 |
|---|---|---|
| reused | 판단 31·34 계열 — 파일명 변경 시 내부 참조(INDEX·MEMORY·위키링크·발행기록) 동시 갱신, 자립 모듈 규격 보존 | AKM-You 노트 4개 영문화 |
| held(해소) | you-ssem frontmatter 보류 해소 — 단건 재스테이징 성공, akm-operating-pointers.md로 통합 | G: 단일 파일 스테이징 성공 |

### v1.21 → v1.22 (2026-08-03, 실행 원장 #24)

| 분류 | 내용 | 근거 |
|---|---|---|
| added | 판단 34(자립형 인스턴스는 스키마 갈아엎지 말고 모듈로 편입 — 진입점만 등록, frontmatter는 비파괴) | AKM-You 실제 내용 확인 결과 자체 INDEX·MEMORY·도구·헤더규격 보유 |
| reused | 판단 16(원본 대조 후 작성 — AKM-You 9개 파일 실제로 읽고 통합) | G: 이관 후 정상 스테이징 |
| held(해소) | AKM-You 이관 HOLD 해소 — 이관 완료(모듈 편입·INDEX 등록·지식노트 3 frontmatter). 잔여는 you-ssem frontmatter·tools 예약작업 경로·키 회전 | 물리 이관 완료 |

### v1.20 → v1.21 (2026-08-03, 실행 원장 #23)

| 분류 | 내용 | 근거 |
|---|---|---|
| added | 판단 33(외부 지식 자산의 프레임워크/인스턴스 분리 — 인스턴스만 이관, 프레임워크는 포인터) | 사용자가 youdefine-akm README·AKM-You 운영포인터 붙여넣기로 정체 확인 |
| modified | AKM 두 폴더 정체 확정 — youdefine-akm=프레임워크(포인터), AKM-You=본체(이관 대상). 설계서 §5 2행 분리 | README·운영포인터 대조 |
| held(해소) | 구 판단 6·AKM 역할경계 HOLD 해소 — 경계 기준은 AKM-You 운영포인터가 이미 정의(전역 재사용→AKM-You, 프로젝트 전용→프로젝트 wiki) | 운영포인터 §저장 위치 포인터 |

### v1.19 → v1.20 (2026-08-03, 실행 원장 #22)

| 분류 | 내용 | 근거 |
|---|---|---|
| added | 판단 32(외부 경로 3분류 — 포인터 등록 / OS 이관 / 무관 배제) | 사용자의 "무관 폴더 제외" 지시 + AKM 이관 요청 |
| modified | `D:\Project\gyeongnam_ai`를 설계서 §5-1에서 제외(배제 기록만 유지), Telegram HOLD에서도 후보 제외 | 사용자가 "다른 프로젝트"로 확인 |
| held | AKM-You OS 내부 이관 — 파일이 D: placeholder라 사용자가 G:로 이동 후 통합 예정 | 사용자 "G:\...\YouDefine-AI-OS로 이관하면 좋겠어" |

### v1.18 → v1.19 (2026-08-03, 실행 원장 #21)

| 분류 | 내용 | 근거 |
|---|---|---|
| added | 판단 31(외부 시스템 재배치 진술은 신·구 경로 device_list_dir 대조 후 반영) | 사용자가 yousam_agents/skills를 C:\YouDefine-Local\skills로 재배치했다고 알림 |
| modified | yousam_agents/skills 저장소의 SSOT 표기를 `D:\10_Agent_Team\...` → `C:\YouDefine-Local\skills`로 갱신(설계서 §5·§5-1, INDEX.md 앱층) | device_list_dir 대조 결과 신·구 경로 파일 목록·크기·mtime 완전 일치 |

### v1.17 → v1.18 (2026-08-03, 실행 원장 #20)

| 분류 | 내용 | 근거 |
|---|---|---|
| reused | 판단 30(외부 시스템은 포인터만 등록) — yousam_agents 생태계 전체에 확장 적용 | 설계서 §5-1 신설 |
| held | Telegram 봇 실행 위치 불일치(G: vault 지목 vs SKILL.md의 D:\Project\gyeongnam_ai) — 사용자 재확인 필요 | 날짜 오류(16일 차이) 조사 중 발견 |

### v1.16 → v1.17 (2026-08-03, 실행 원장 #19)

| 분류 | 내용 | 근거 |
|---|---|---|
| reused | 판단 16(내부 자료는 원본 대조 후 작성 — README·AGENTS·POLICY·감사표를 실제로 읽고 판단) | yousam_agents/skills 내용 확인 |
| added | 판단 30(외부 시스템이 자체 SSOT 정책을 가지면 물리 통합 대신 인덱스 포인터만 등록) | skills 저장소 POLICY.md의 "다른 프로젝트 복제 금지" 규칙과 05_Modules 물리 통합 계획의 충돌 발견 |

### v1.15 → v1.16 (2026-08-03, 실행 원장 #18)

| 분류 | 내용 | 근거 |
|---|---|---|
| reused | 판단 22·23(외부/미접근 경로는 우회 경로로 전환) — 이번엔 사용자가 직접 만든 C드라이브 폴더로 구체화 | D:\10_Agent_Team\yousam_agents\skills 재시도 실패 |
| added | 판단 29(C:\YouDefine-Local\을 순수 로컬 경유지로 신설 — 새 SSOT 아님) | 사용자가 C:\YouDefine-Local 생성·연결 |

### v1.14 → v1.15 (2026-08-03, 실행 원장 #17)

| 분류 | 내용 | 근거 |
|---|---|---|
| reused | 판단 20("실제로 한 바퀴 돎" 기준을 이번 심사에 직접 적용) | confirmed 승격 심사 |
| added | 판단 27(confirmed는 depends_on 대상도 confirmed여야 함), 판단 28(case 검증의 실무 기준 = 델타 이력의 독립 재사용 기록, 1차 심사 결과) | 사용자 요청으로 진행한 draft→confirmed 승격 작업 |
| modified | 이 문서 자신의 status를 draft→confirmed로 승격 — action-ledger와 같은 이유(원장류는 계속 갱신되면서도 confirmed일 수 있음, 문서 작성 원칙 §5-3) | 판단 재사용 기록 자체가 실사용 증거 |

### v1.13 → v1.14 (2026-08-03, 실행 원장 #16)

| 분류 | 내용 | 근거 |
|---|---|---|
| reused | 판단 21(case 완료 시 체크박스+relations+ledger 동시 갱신 — outputs 반영에도 동일 패턴 적용) | case-drone-notice, case-content-pipeline 갱신 |
| added | 판단 26(산출물은 case-id 단위 폴더, ledger의 `산출물` 열로 연결) | `outputs/<case-id>/<YYYY-MM>/` 구조 신설, feedback_domain_scope 교정사항 실제 반영 |

### v1.12 → v1.13 (2026-08-03, 실행 원장 #15)

| 분류 | 내용 | 근거 |
|---|---|---|
| reused | 판단 25(등록 안 된 폴더는 설계 밖) | `D:\OpenClawData\Claude\YouDefine` 정리 마무리 |
| held | 신규 held 없음 — 고아 파일 HOLD 항목 해소(사용자가 engine `_superseded`로 직접 이동 완료, `device_list_dir`로 원본 폴더 빈 것 확인) | 사용자 "이동완료" 확인 |

### v1.11 → v1.12 (2026-08-03, 실행 원장 #14)

| 분류 | 내용 | 근거 |
|---|---|---|
| reused | 판단 22(외부/미등록 경로는 이 세션에서 직접 수정 불가), 판단 23(3회 실패 시 사용자 수동 처리로 전환) | `D:\OpenClawData\Claude\YouDefine` 고아 파일 이동 시도 |
| added | 판단 25(connectedFolders 등록 ≠ 설계 포함, 스테이징 stat 실패는 파일 단위로도 발생) | 사용자 질문 "D:\OpenClawData\Claude\YouDefine 왜 사용하지?"에 답하며 저장소 지형 재확인 |

### v1.10 → v1.11 (2026-08-03, 실행 원장 #13)

| 분류 | 내용 | 근거 |
|---|---|---|
| reused | 판단 22(외부 경로는 검증 불가 — 사용자 확인 항목으로 명시) | content-flow.md 정본 경로 재탐색 시도(D:\OpenClawData\Skill, D:\10_Agent_Team\yousam_agents\skills 모두 실패) |
| added | 판단 23(3회 실패 시 접근 재시도 대신 사용자 붙여넣기로 전환), 판단 24(스테이징 캐시는 device_list_dir로 교차검증) | 정본 경로 탐색 반복 실패 및 case-content-pipeline.md 검증 오탐 사건에서 도출 |

### v1.9 → v1.10 (2026-08-03, 실행 원장 #12)

| 분류 | 내용 | 근거 |
|---|---|---|
| reused | 판단 4(SSOT — 파일 먼저), 판단 6(AKM 경량 원장 — contentflow-log를 action-ledger와 별도 도메인 원장으로 분리) | double-entry-knowledge.md 4장 |
| added | 판단 22(외부/미연결 경로는 검증 불가 — 접근 가능 범위만 갱신하고 나머지는 수동 확인 항목으로 명시) | ContentFlow 경로 재배선 작업 중 D:\OpenClawData\Skill, G:\...\AfterSchool-Pro 접근 불가 확인 |
| held | ContentFlow 슬래시 명령 정본 동기화 — 연결 폴더 밖 | 신규 HOLD |

### v1.8 → v1.9 (2026-08-03, 실행 원장 #11)

| 분류 | 내용 | 근거 |
|---|---|---|
| reused | 판단 8(하네스/루프 판별 규칙), 판단 15(case는 depends_on 연결) | case-drone-notice.md 1·6장 |
| added | 판단 21(case의 "다음 단계" 완료 시 체크박스+relations+action-ledger 동시 갱신) | case-drone-notice.md §7 실행 과정에서 도출 |

### v1.7 → v1.8 (2026-08-03, 실행 원장 #10)

| 분류 | 내용 | 근거 |
|---|---|---|
| reused | 판단 14(설계서 상태 아이콘은 INDEX와 일치해야 함) — 이번엔 반대로 설계서가 실제와 달라 정정 | youdefine-os-design.md 8장 |
| added | 판단 20(스키마 수준 불일치도 발견 즉시 정정, confirmed 승격은 로드맵 조건 충족 시에만) | ontology.md 노드 유형 5종→7종 정정 작업 |

### v1.6 → v1.7 (2026-07-31, 실행 원장 #8~9)

| 분류 | 내용 | 근거 |
|---|---|---|
| reused | 판단 6(AKM 경량 원장) — 통합 작업을 실행/지식 두 원장에 복식 기입, 판단 4(SSOT — 파일 먼저 수정 후 동기화) | 2026-07-31 통합 세션 |
| added | 판단 17(코드/앱은 apps/ 별도 층), 판단 18(살아있는 의존성은 env 이탈+검증), 판단 19(삭제는 _to_delete 격리 후 확인) | 방과후 3폴더 통합·정리 |

### v1.5 → v1.6 (2026-07-30, 실행 원장 #7)

| 분류 | 내용 | 근거 |
|---|---|---|
| reused | 판단 8(하네스/루프 판별 규칙 — 업무 분해에 실사용), 판단 12(멀티에이전트 bad fit 판정 적용) | case-drone-notice.md 1·3장 |
| modified | HOLD "관계어 확장(instance_of) 재검토" 해소 → 판단 15로 확정 (불필요) | case-drone-notice.md 6장 |
| added | 판단 15(case는 depends_on으로 연결), 판단 16(내부 자료도 원본 대조 후 작성) | case 작성 과정 |

### v1.4 → v1.5 (2026-07-30, 실행 원장 #6)

| 분류 | 내용 | 근거 |
|---|---|---|
| reused | 판단 1(3층 구조 — 설계층이 개념을 링크로만 인용, 복사 0건), 판단 8(하네스 먼저 — 수명주기 ②에 반영) | youdefine-os-design.md 2·4장 |
| added | 판단 13(3평면 + 5단계 수명주기), 판단 14(설계서 링크 무결성 검수) | youdefine-os-design.md 2·4·8장 |

### v1.3 → v1.4 (2026-07-30, 실행 원장 #5)

| 분류 | 내용 | 근거 |
|---|---|---|
| reused | 판단 2(공식문서 참조), 판단 3(관계어 4종 충분 — depends_on 2개 대상도 문제없음) | multi-agent.md sources·frontmatter |
| added | 판단 12(멀티에이전트 적용 기준 — good fit/bad fit) | multi-agent.md 2장 |

### v1.2 → v1.3 (2026-07-30, 실행 원장 #4)

| 분류 | 내용 | 근거 |
|---|---|---|
| modified | 판단 10 — HOLD 해제, "qmd = 검색 엔진"으로 사용자 확정 | 사용자 답변 (2026-07-30) |
| added | 판단 11 — 모든 문서 .md 통일, qmd는 검색 엔진으로 향후 연결 | doc-writing-principles v1.2 반영 |
| held | qmd 실제 설치 시점 — 문서량 증가 후 도입 | 신규 HOLD |

### v1.1 → v1.2 (2026-07-30, 실행 원장 #3)

| 분류 | 내용 | 근거 |
|---|---|---|
| reused | 판단 2(공식문서 참조) — Karpathy gist를 1차 출처로 확보 후 작성 | llm-wiki.md sources |
| added | 판단 9(3계층 1:1 대응, qmd 연결만 필요), 판단 10(qmd = 검색 엔진) | llm-wiki.md 4~5장 |
| held | 판단 10 관련 — 설계층 확장자(.qmd vs .md) 최종 결정은 사용자 확인 대기 | 프로젝트 지침 "llm wiki + qmd" 재해석 필요 |

### v1.0 → v1.1 (2026-07-30, 실행 원장 #2)

| 분류 | 내용 | 근거 |
|---|---|---|
| reused | 판단 2(공식문서 참조) — 새 리서치 대신 기존 출처 재사용으로 적용 | harness-vs-loop.md 참고 문헌 섹션 |
| reused | 판단 3(관계어 4종 충분) — depends_on 한 방향으로 비교 관계 표현 성공 | harness-vs-loop.md 3장 |
| added | 판단 7(종합 문서의 출처 참조 방식), 판단 8(하네스/루프 30초 판별 규칙) | harness-vs-loop.md 작성 과정 |

### 신설 v1.0 (2026-07-30, 실행 원장 #1)

| 분류 | 내용 | 근거 |
|---|---|---|
| added | 위 판단 1~6 전체 | 2026-07-30 문서 시스템 구축 세션의 결정 사항 |
