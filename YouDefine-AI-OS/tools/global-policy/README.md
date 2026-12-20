# 전역 작업 지침과 경로 검사

정책 정본: [You쌤 전역 작업 운영헌장](../../rules/yousam-global-policy.md).
이 폴더는 도구 코드이며 사용자 산출물은 프로젝트 `outputs/`에 저장한다.

## 사용

```powershell
node "G:\내 드라이브\13_Multi_Agent\YouDefine-AI-OS\tools\global-policy\check-output.mjs" --root "G:\내 드라이브\13_Multi_Agent\YouDefine-AI-OS" --path "G:\내 드라이브\13_Multi_Agent\YouDefine-AI-OS\outputs\2026-09-26_global-governance\draft\example_v001.md"
```

종료 코드 0은 경로 허용, 2는 차단이다. 파일은 생성·수정하지 않는다. `final/` 경로 허용도 최종 품질·사람 승인 확인을 뜻하지 않는다.

민감 작업은 `--sensitive`로 검사한다. 소유자가 비동기화 저장소임을 확인한 경우에만 `--local-only`를 함께 사용한다. 이 플래그는 에이전트가 자동 판단해서 넣을 값이 아니며, G:는 플래그와 관계없이 차단된다. 다른 드라이브의 동기화 여부를 이 도구가 자동 증명하지 않는다.

## 검증

```powershell
node --test "G:\내 드라이브\13_Multi_Agent\YouDefine-AI-OS\tools\global-policy\check-output.test.mjs"
```

## 연결 범위

- Codex: 사용자 전역 `C:\Users\NAOS-02\.codex\AGENTS.md`의 관리 블록.
- Claude Code: 사용자 전역 `C:\Users\NAOS-02\.claude\CLAUDE.md`의 관리 블록.
- Cowork: 별도 전역 설정에 이번 산출물의 `cowork-instructions_v001.md`를 적용하고 실제 새 작업에서 확인해야 한다. Claude Code의 파일과 자동 공유된다고 가정하지 않는다.
- 기타 앱·봇: 실행기의 지침 로더와 쓰기 경계에 별도 연결 후 확인한다. 이 스크립트는 OS 파일시스템 방화벽이 아니다.

관리 블록은 `YOUSAM-GLOBAL-POLICY:START/END` 사이만 갱신한다. 다른 플러그인·OMX·개인 지침은 보존한다. 새 세션에서 정본 경로와 버전을 읽었다는 확인 전에는 loaded로 보고하지 않는다.

## 복구

전역 파일 변경 전 백업은 이번 작업의 `work/2026-09-26_global-governance/backups/`에 둔다. 적용 뒤 다른 변경이 없음을 비교한 경우만 백업으로 복원한다. 이후 변경이 있으면 이번 관리 블록만 제거한다. 새로 만든 파일 역시 이후 사용자 내용이 추가되었으면 삭제하지 않는다.
