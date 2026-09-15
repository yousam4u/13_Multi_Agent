---
id: integration-architecture
title: 연동 아키텍처
type: design
status: draft
version: 0.1
updated: 2026-08-06
owner: You쌤
tags: [연동, 통합, supabase, notion, slack, telegram, fan-out]
relations:
  part_of: [youdefine-ai-os]
  has_part: []
  depends_on: [double-entry-knowledge, harness-engineering]
  related: [case-drone-notice, multi-agent, index]
aliases: [integration architecture, 통합 레이어, 4채널 연동, fan-out 아키텍처]
sources:
  - title: "Supabase AfterSchool-Pro (project arhykgctsixmgtvntlrj) — 방과후 정형 DB"
    url: ""
  - title: "Notion '수업기록' DB (collection ab432204-5dfb-4a8f-947f-0959bcdae607)"
    url: https://app.notion.com/p/dc04ec39974848c1b4acba1f3ff499ec
---

# 연동 아키텍처 (Integration Architecture)

> **정의** | 이 문서는 YouDefine-AI-OS의 데이터를 슈퍼베이스·노션·슬랙·텔레그램 4개 시스템에
> 잇는 통합 레이어 설계로, "허브(슈퍼베이스)에 한 번 쓰면 나머지 채널로 퍼지는(fan-out)"
> 단일-원본 방식을 채택한다.

---

## 1. 왜 이 구조인가 — 양방향의 함정

사용자 요구는 "4개 시스템 양방향 실시간 동기화"였다. 그러나 진짜 4-way 양방향 실시간 동기화는
충돌 해소·무한 루프·필드별 우선순위를 각 시스템에 두어야 하는 분산시스템 난제이고,
[[double-entry-knowledge]]의 SSOT(원본 단일화) 원칙과도 정면으로 충돌한다.

그래서 이 설계는 **허브-앤-스포크(hub-and-spoke)** 로 시작한다: 정형 데이터의 원본은
슈퍼베이스 하나로 고정하고, 나머지 3개는 그 원본을 비추는 "창구"다. 양방향이 필요한 곳
(노션 편집 → 허브 반영)만 선택적으로 역방향을 붙인다. 원본이 하나라 어긋남이 원천 차단된다.

## 2. 역할 배치 (4채널)

| 시스템 | 역할 | 현재 상태 (2026-08-06) |
|---|---|---|
| **슈퍼베이스** (AfterSchool-Pro) | 정형 데이터 **허브(원본/SSOT)** | ✅ 6개교·학생 123·출결 302 이미 구축 |
| **노션** ("수업기록" 등) | 사람이 보는 **뷰·편집면** | ✅ 미러 성공. `notion_page_id`로 양방향 링크 |
| **슬랙** (Jarvis, #10-class) | 팀 **알림·승인** 채널 | ✅ 알림 발송 성공 |
| **텔레그램** (클래스봇) | **명령·발송** 인터페이스 | ✅ 발송 성공. `TELEGRAM_HOME_CHANNEL` 저장 |

슈퍼베이스 스키마에 `students`·`class_sessions`·`youth_center_records`가 이미
`notion_page_id` 컬럼을 갖고 있어, 노션 연동은 신설이 아니라 **원래 설계된 훅을 잇는 일**이다.

## 3. fan-out 패턴 (재사용 단위)

하나의 사건(수업 기록·알림장 발송 등)이 흐르는 표준 경로:

```
① 허브 기입   : 슈퍼베이스에 INSERT (원본 1행 생성) — 예: class_sessions
② 노션 미러   : "수업기록" DB에 페이지 생성 → 페이지 id를 허브 행 notion_page_id에 UPDATE (링크 닫기)
③ 슬랙 알림   : #10-class에 요약 + 노션 링크 발송
④ 텔레그램    : 클래스봇 홈채널(또는 대상 챗)로 발송
⑤ 복식 기입   : 실행 원장(action-ledger)에 1행 (참조 지식 + 산출물)
```

②에서 id를 되써넣는 것이 핵심이다 — 허브와 노션이 서로를 가리켜, 한쪽에서 다른 쪽을 추적할 수 있다.

## 4. 파일럿 검증 결과 (2026-08-06, 실제 데이터 1건 관통)

가야초 드론교실 2026-08-06(목) 세션으로 5단계를 실제 실행해 4채널 전부 통과 확인:

- ① 슈퍼베이스 `class_sessions` **id=45** 생성
- ② 노션 "수업기록" 페이지 생성(id `3b4aa757-6c6f-81d7-b3fc-f7529eb82730`) → 허브에 역기입 완료
- ③ 슬랙 #10-class 발송(ts `1786008009.065539`)
- ④ 텔레그램 클래스봇 발송(message 377) + 홈채널 저장
- ⑤ 실행 원장 기입 → [[action-ledger]]

즉 fan-out 패턴이 실 데이터로 작동함이 증명됨. 단, **현재는 수동 실행**이다(각 단계를 사람이 트리거).

## 5. 자동화 로드맵 (수동 → 자동 fan-out)

파일럿은 손으로 돌렸다. "매번 자동으로 도는" 동기화로 가려면 단계적으로:

| 단계 | 내용 | 트리거 위치 | 상태 |
|---|---|---|---|
| P0 | 수동 fan-out (파일럿) | 사람/AI가 각 단계 실행 | ✅ 완료 |
| P1 | 허브 기입 자동화 | 방과후 엔진이 세션 생성 시 슈퍼베이스에 직접 INSERT | ⬜ |
| P2 | 노션 미러 자동화 | Supabase Edge Function 또는 엔진 워커가 INSERT 감지 → 노션 upsert + id 역기입 | ⬜ |
| P3 | 알림 자동화 | 같은 트리거가 슬랙·텔레그램으로 요약 발송 | ⬜ |
| P4 | 역방향(선택) | 노션에서 편집 시 → 허브 반영 (충돌 규칙 필요, 필드 한정) | ⬜ |

원칙: **역방향(P4)은 반드시 필드를 한정**하고(예: 노션에서 '수업 내용'만 편집 허용),
나머지는 허브가 이긴다. 전 필드 양방향은 도입하지 않는다(1장 참조).

## 6. 보안 경계

- 봇 토큰·DB 키 등 시크릿은 [[doc-writing-principles]] §6에 따라 **G드라이브 금지**,
  로컬에만 보관한다. 실제 위치: 텔레그램 토큰 = `~/.yousam_secrets/telegram.env`
  (`VOLT_CLASS_TOKEN`, `TELEGRAM_HOME_CHANNEL`).
- 문서·원장에는 **변수명만** 남기고 값은 절대 기록하지 않는다.
- 텔레그램/카카오 실제 발송은 **운영·확인용 채널**을 대상으로 하고, 학부모 단톡 자동 발송은
  별도 승인 절차 뒤에만 연결한다([[case-content-pipeline]] Strict Harness와 동일 원칙).

## 7. 다른 개념과의 관계

- [[double-entry-knowledge]]에 **의존한다** — 허브=원본, 나머지=창구라는 단일-원본 규칙이
  이 아키텍처의 뼈대다.
- [[harness-engineering]]에 **의존한다** — 각 fan-out 단계에 검증 게이트(발송 전 대조·중복 차단)를 둔다.
- [[case-drone-notice]]와 **연관된다** — 이 아키텍처의 첫 실증 사례가 드론 알림장이다.

---

## 참고

- 슈퍼베이스 AfterSchool-Pro: project `arhykgctsixmgtvntlrj` (11개 테이블, notion_page_id 훅 내장)
- 노션 "수업기록" DB: collection `ab432204-5dfb-4a8f-947f-0959bcdae607`
- 슬랙 #10-class: `C0B7ETU4KFW` / 텔레그램 봇: `@W_Hermers_Volt_Class_Bot`
