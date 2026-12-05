# Book Studio 서버 운영

운영 주소: https://youdefine.kr/bookstudio/

텐센트 서버에서 앱과 본인 전용 로그인 게이트를 실행한다. PC 실행과 별개이며, 기존 Supabase 계정·관리자 역할 확인을 유지한다. Vercel은 /bookstudio 경로만 Cloudflare 텐센트 전용 터널에 전달한다. 운영 전환 검증 기록은 deployment/tencent/STATUS.md를 확인한다.

## 자료 저장

- 브라우저 원고: 브라우저 로컬 저장. 다른 기기에 자동 복제되는 데이터가 아니다.
- 서버 작업용 사본: /home/ubuntu/bookstudio/working. 현재 원고·이미지·PDF·음성을 사용한다.
- Google Drive: 기존 projects 폴더를 유지한다. 실제 폴더 식별자는 비공개 서버 설정에서 관리한다.
- 동기화: 실행 종료 후 30초마다 변경 파일을 양방향 비교한다. 서버/Drive가 동시에 수정되면 충돌로 표시하고 자동 덮어쓰기하지 않는다. 삭제는 전파하지 않는다. 이전 버전은 별도 보관한다.
- 과거 Drive 백업은 Drive에서 보존한다. 서버에서 새로 생성되는 백업은 Drive로 전송한다.
- 화면 아래의 Drive 최근 동기화 시각을 확인한다. 서버 저장 완료와 Drive 반영 완료는 다르다. API 한도·네트워크 문제 시 서버 사본을 유지하고 재시도한다.
- 다른 기기에서는 내 프로젝트의 폴더 보관본 복구로 서버 자료를 가져온다. 기존 브라우저 원고를 무조건 덮어쓰지 않는다.

## 서비스

systemd 사용자 서비스 bookstudio-app, bookstudio-bridge, bookstudio-tunnel 및 bookstudio-sync.timer를 사용한다. loginctl linger로 SSH 접속 없이도 실행한다. 구 bookstudio-drive 직접 마운트는 사용하지 않는다.

실행 설정은 /home/ubuntu/.config/bookstudio 아래에 보관하고 0600 권한을 적용한다. 인증·실제 설정·교재는 Git에 포함하지 않는다.

AI 연결은 사용자 요청으로 보류한다. BOOKSTUDIO_AI_DISABLED=1이며 OpenAI 키는 서버로 전송하지 않는다. 유료 AI 원고·그림·목소리 생성 요청을 서버에서 차단한다. Windows 내장 음성은 Windows PC 앱에서만 제공한다. 서버에는 녹음 업로드·분할용 FFmpeg, Python faster-whisper 및 small 모델을 설치한다.

## 배포와 복구

1. 앱 소스만 배포한다. projects, node_modules, .runtime, 실제 config와 비밀 키는 소스 패키지에 포함하지 않는다.
2. 각 앱 폴더에서 npm ci --ignore-scripts로 종속성을 설치한다.
3. 승인된 Google OAuth를 rclone.conf로 구성하고 기존 Drive 폴더의 현재 파일을 작업용 사본에 복사한다. 오래된 백업은 Drive에 남긴다.
4. deployment/tencent/install-working-copy.sh로 서비스 구성을 준비한다. 초기 복사 검증 후 initial-copy.complete가 있어야 앱이 시작된다.
5. drive-sync.py와 test-drive-sync.py로 실제 왕복·충돌 보존을 검증한다. 동기화 기준은 sync-state.json에 지속 저장한다.
6. 앱 재시작, 인증 차단, 교재 복원, AI 보류, 동기화를 검증한 뒤 /bookstudio 라우트만 전환한다.

문제가 생겨도 서버 working과 Drive 폴더를 삭제하지 않는다. 이전 PC 연결 대상은 비공개 운영 기록에 보관된 이전 PC 연결 대상 이며, 임시 롤백 시에도 서버의 미전송 원고를 먼저 보존해야 한다. 다른 Vercel 경로·토키 서비스는 변경하지 않는다.
