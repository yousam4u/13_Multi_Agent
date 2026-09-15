---
id: k-kakao-notice-automation
title: 카카오채널 알림장 자동 발송 방식 조사
type: knowledge
status: draft
version: 1.0
updated: 2026-07-30
owner: You쌤
tags: [조사, 카카오, 알림장, 자동화, 방과후]
relations:
  related: [case-drone-notice, case-afterschool-3gen]
---

# 카카오채널 알림장 자동 발송 방식 조사

> **목적** | 방과후 알림장(학부모 공지)의 카카오 발송을 현재 수동 → 자동/반자동으로 전환하기 위한 방식 비교. 사용자 결정: "현행 유지 + 사전 조사 후 결정"(2026-07-30).

## 발송 유형 3가지 비교

| 방식 | 대상 | 승인 절차 | 내용 자유도 | 방과후 알림장 적합성 |
|---|---|---|---|---|
| **알림톡** | 채널 친구 아니어도 발송(전화번호 기반) | 비즈니스 채널 + 템플릿 사전 승인 필수 | 낮음(템플릿 변수만 치환) | 매주 내용이 바뀌는 알림장엔 부분적합 — 템플릿 변수 설계 필요 |
| **친구톡** | 채널 친구에게만 | 채널 등록(템플릿 승인은 완화) | 높음(내용 자유) | 학부모가 채널 친구면 적합 |
| **채널 게시/관리자센터 자동화** | 채널 구독자 | 승인 불필요(공식 API 아님) | 높음 | Apps Script·브라우저 자동화 가능, 비공식 |

## 실무 경로(대행사)

알림톡·친구톡은 카카오 직접이 아니라 **대행사 API**로 보낸다: SOLAPI, bizgo, kakao i connect message 등. 이 중 **SOLAPI는 Google Apps Script 연동 튜토리얼을 공식 제공** → 기존 `drone-notice-writer` 스킬의 Apps Script 접근과 자연스럽게 연결된다.

### 추천 후보: Apps Script(트리거) → SOLAPI → 알림톡/친구톡
- 엔진이 알림장 초안 생성 → Google Sheet에 적재 → Apps Script 트리거가 SOLAPI API로 발송
- 반자동~완전자동, 기존 스킬 자산 재활용

## 사전 준비물(공통)

1. 카카오 **비즈니스 채널** 전환(일반 채널 → 비즈니스)
2. 대행사(SOLAPI 등) 가입 + 발신 프로필 등록
3. (알림톡) **템플릿 승인** — 고정 문구 + 변수({학교}{날짜}{반}{시간}) 설계
4. 학부모 **전화번호 수집 + 발송 동의**(개인정보) — 개인정보 원칙상 별도 안전 보관 필요

## 결정 포인트(다음 단계에서 확정)

- 학부모가 **채널 친구인가?** → 예: 친구톡(내용 자유) 유리 / 아니오: 알림톡(전화번호)
- 알림장은 **매주 내용이 달라짐** → 알림톡 템플릿 변수만으로 커버되는지 확인. 안 되면 친구톡 또는 채널게시 자동화
- **비용**: SOLAPI 알림톡 건당 소액(문자보다 저렴). 정확 요금은 solapi.com/pricing에서 인원×횟수로 산정
- **개인정보**: 전화번호 수집·보관·발송동의 절차(방과후 3세대 P0 개인정보 원칙과 연계)

## 출처(조사 2026-07-30)

- 카카오 비즈니스 알림톡 가이드: kakaobusiness.gitbook.io/main/ad/infotalk
- SOLAPI 알림톡 가이드·요금: solapi.com/guides/kakao-ata-guide, solapi.com/pricing
- SOLAPI × Google Apps Script 튜토리얼: developers.solapi.dev (send-with-google-apps-script)
- 비즈니스 채널 전환 가이드(2026): blog.bizgo.io/howto/create-kakaotalk-business-channel-guide-2026

> ⚠️ 요금·정책·승인 절차는 시점에 따라 바뀌므로 실제 도입 직전 각 출처에서 재확인.