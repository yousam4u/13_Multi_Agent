# Book Studio 운영 배포

현재 운영 주소: https://youdefine.kr/bookstudio/

이 앱은 Windows PC의 음성 엔진과 영구 프로젝트 폴더를 사용하는 PC 연결형 배포입니다. GitHub 업로드가 Vercel의 별도 앱 빌드를 자동 실행하지 않습니다.

## 새 설치

1. Node.js와 Python, FFmpeg를 준비합니다.
2. education-content-platform 및 online-bridge에서 각각 `npm ci --ignore-scripts`를 실행합니다.
3. 각 폴더의 `*.config.example.json`을 해당 `*.config.json`으로 복사하고 로컬 설정을 입력합니다. 실제 키는 커밋하지 않습니다.
4. `projects` 폴더를 만들고 별도 보관한 교재를 복원합니다. 교재와 녹음은 Git 저장소에 포함하지 않습니다.
5. 녹음 인식은 education-content-platform/requirements-speech.txt의 로컬 Python 환경과 음성 모델을 별도 설치해야 합니다.
6. 최상위 `온라인실행.cmd`를 실행합니다. 18881 앱 및 18882 로그인 보호 서버가 실행됩니다.
7. Cloudflare 호스트 bookstudio-pc.youdefine.kr을 127.0.0.1:18882에 연결하고, 기존 youdefine 사이트의 /bookstudio 경로만 이 호스트에 연결합니다. 본인 인증을 우회해 18881 포트를 외부로 직접 노출하지 않습니다.

## 운영 검증

`node online-bridge/test.cjs`는 모의 인증·차단 검사를 수행합니다. `node education-content-platform/tests/ai-audio.cjs`는 유료 API 호출 없이 음성 작업을 검증합니다.
익명 온라인 접속은 로그인 안내 401이 정상입니다. 로그인 사용자에 대해서는 서버에서 계정과 관리자 역할을 확인합니다.
PC 종료·절전 중에는 사용할 수 없습니다. 브라우저 저장과 PC 프로젝트 폴더 저장은 별개이며, 기존 자료는 별도 백업해야 합니다.
