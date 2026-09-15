# 업무자동화 공통 실행 계약

## 상태

`RECEIVED -> RUNNING -> REVIEW -> APPROVAL -> DONE`

자료나 권한이 부족하면 `HOLD`, 복구할 수 없는 실행 오류는 `FAILED`로 기록한다.

## 입력

- 요청 ID, 요청자, 접점, 업무 유형, 요약
- 승인된 원본 경로
- 마감과 승인 필요 여부
- 개인정보 포함 여부

## 출력

- 상태, 담당자, 검수자
- 결과 파일 경로와 근거
- 보류 사유 또는 다음 행동
- 시작·종료 시각

## 안전 규칙

- 근거 없는 날짜·숫자·담당자를 만들지 않는다.
- 원본이 없거나 중복이면 `HOLD`한다.
- 개인정보 업무는 승인 없이 완료 처리하지 않는다.
- `DONE`에는 실제 결과 파일이 있어야 한다.
- 외부 발송과 학교 제출은 Slack 승인 또는 검수 확인 이후 실행한다.

## 검사 명령

```powershell
python scripts\validate_contract.py request contracts\job-request.example.json
python scripts\validate_contract.py result contracts\job-result.example.json
```

