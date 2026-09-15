# 공통 접수 라우터

Slack, Telegram, 로컬 UI의 입력을 동일한 업무 요청 계약으로 변환한다.

## 검증 결과

| 채널 | 테스트 요청 | 배정 결과 | 승인 |
| --- | --- | --- | --- |
| Slack | 운영 현황 보고서 검수 후 게시 | 서류생성샘 | 필요 |
| Telegram | 반복 파일 정리 자동화 | 자동화샘 | 불필요 |
| 로컬 UI | 지난 처리 결과 분석 | 분석샘 | 불필요 |

`게시`, `발송`, `제출`, `정산` 또는 개인정보 키워드가 있으면 승인 필요 상태로 변환한다.

## 실행 예시

```powershell
python scripts\intake_router.py `
  --channel telegram `
  --text "반복되는 파일 정리 업무를 자동화해줘" `
  --output outputs\intake\telegram.json
```

이 라우터는 접수와 배정만 수행한다. Slack·Telegram에 응답을 보내거나 운영 업무를 자동 실행하지 않는다.

