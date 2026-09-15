# You쌤 업무자동화 에이전트 테스트

현재 시스템의 에이전트·봇·사용자 접점을 정리하고, 6개 핵심 업무자동화 팀의 실행 계약을 검증하는 작업 폴더다.

## 구성

- `docs/agent-inventory.md`: 전체 에이전트 인벤토리
- `docs/runtime-contact-map.md`: 실제 접점과 런타임 대응표
- `docs/core-team-routing.md`: 6개 핵심팀 흐름
- `docs/execution-contract.md`: 요청·결과·HOLD 계약
- `config/core-agent-team.yaml`: 팀과 라우팅 설정
- `contracts/`: 검사 가능한 요청·결과 예시
- `scripts/validate_contract.py`: 계약 검사
- `scripts/check_interfaces.py`: PM2와 로컬 HTTP 접점 검사

## 실행

```powershell
Set-Location -LiteralPath 'G:\내 드라이브\13_Multi_Agent\YouDefine-AI-OS\apps\agent-test'

python scripts\validate_contract.py request contracts\job-request.example.json
python scripts\validate_contract.py result contracts\job-result.example.json
python scripts\check_interfaces.py
```

상태 점검 스크립트는 환경변수, 토큰, API 키 또는 채팅 ID를 출력하지 않는다.

