# 방과후 자동화 통합 시스템

이 폴더는 방과후학교 서류 자동화를 하나의 시스템으로 운영하기 위한 작업 공간이다.

## 운영 기준 폴더

| 위치 | 역할 |
|---|---|
| `After-School-Python` | 표준 문서 생성 엔진. HWPX/XLSX 템플릿, 설정 JSON, 생성 스크립트, 산출물 저장 기준 |
| `AfterSchool-Pro` | 웹 화면과 API 서버. 문서 생성 요청을 Python 엔진으로 전달 |
| `방과후자동화_프로그램_구조일관화.md` | 전체 구조와 운영 규칙 |
| `방과후학교_태그치환규칙_정리.md` | HWPX/XLSX 태그 치환 기준 |
| `방과후자동화_노션용_정리.md` | Notion 정리용 요약 문서 |

## 실행 순서

### 1. Python 생성 엔진 직접 실행

```powershell
Set-Location -LiteralPath "G:\내 드라이브\12_Autosystem\After-School-Python"
python scripts\fill_plan.py 가야초 2026 5
python scripts\fill_journal.py 가야초 2026 5
```

### 2. 웹앱 실행

```powershell
Set-Location -LiteralPath "G:\내 드라이브\12_Autosystem\AfterSchool-Pro"
npm run dev
```

웹앱은 내부적으로 `..\After-School-Python`을 기준 엔진으로 사용한다.

## 보관 폴더

`_archive` 아래에는 이전 실험본, 임시 검증 산출물, 루트에 흩어져 있던 샘플 파일을 보관한다.
삭제하지 않고 이동만 했기 때문에 필요하면 다시 꺼내 확인할 수 있다.

## 운영 원칙

- 새 문서 생성 기능은 먼저 `After-School-Python\scripts`와 `config`에 연결한다.
- 웹앱은 직접 문서를 만들지 않고 `After-School-Python` 생성 스크립트를 호출한다.
- HWPX 태그 규칙은 `방과후학교_태그치환규칙_정리.md`를 기준으로 유지한다.
- 과거 실험본은 운영 코드와 섞지 않고 `_archive`에 둔다.

## Volt Lab 연결

방과후학교자동화시스템은 별도 프로그램으로 운영하며, 경로는 아래처럼 고정한다.

| 구분 | 위치 |
|---|---|
| 기준샘플 파일 | `G:\내 드라이브\12_Autosystem\After-School-Python\2026-학교별제출서류\template` |
| 원본 보관/비교 | `G:\내 드라이브\10_Agent_Team\yousam_agents\raw\학교양식` |
| 생성 문서 | `G:\내 드라이브\12_Autosystem\After-School-Python\2026-학교별제출서류\Output` |

Volt Lab/CLI에서 바로 확인할 수 있다.

```powershell
Set-Location -LiteralPath "G:\내 드라이브\12_Autosystem\After-School-Python"
python scripts\afterschool_crud.py paths
python scripts\afterschool_crud.py forms --school 가야초
python scripts\afterschool_crud.py docs --month 2026-07
```