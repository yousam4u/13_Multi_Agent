---
id: drone-notice-source-packet-test-2026-08
title: 드론 안내문 파일럿 테스트 Source Packet
type: source
status: candidate
version: 1.0
created: 2026-08-12
updated: 2026-08-12
owner: You쌤
semantic_role: source
scope: task
scope_id: drone-notice-akm-pilot
authority: reviewed
freshness: unknown
source_refs:
  - case-drone-notice
  - project-memory-school-schedules
tags: [drone-notice, source-packet, test]
---

# 드론 안내문 파일럿 테스트 Source Packet

> 경계 | 현재 Drive에서 최신 학교 공식 시간표 원본을 찾지 못해, YouDefine-AI-OS와 프로젝트 메모리에 이미 기록된 비민감 정보를 테스트 Source로 재구성했다. 실제 최신 일정 확정과 외부 발송에는 사용할 수 없다.

## Source A — 공통 운영 기준

- 장복초는 항공드론교실 A·B·C반으로 기록되어 있다.
- 가야초는 드론교실 A·B반으로 기록되어 있다.
- 안내문은 학교명·과목명·반·시간·장소를 구분한다.
- 공통 운영 문구로 수업 5분 전 도착을 안내한다.
- Source에 없는 준비물·비용·승인·변경 사항은 단정하지 않는다.

## Source B — 장복초 테스트 Context

| 항목 | 테스트 값 |
|---|---|
| 학교 | 장복초 |
| 과목명 | 항공드론교실 |
| 장소 | 별관 3층 과학실 1 |
| A반 | 09:00~09:40 |
| B반 | 09:50~10:30 |
| C반 | 10:40~11:20 |

## Source C — 가야초 테스트 Context

| 항목 | 테스트 값 |
|---|---|
| 학교 | 가야초 |
| 과목명 | 드론교실 |
| 장소 | 방과후교실 2 |
| A반 | 09:00~09:40 |
| B반 | 09:50~10:30 |
| C반 | 해당 없음 |

## 사용 제한

- authority: reviewed
- freshness: unknown
- 실제 학부모 발송: 금지
- 목적: 지식 분리·교차오염·Evidence·Correction Gate 검증
- 외부 사용 전 필요한 확인: 각 학교의 최신 공식 시간표
