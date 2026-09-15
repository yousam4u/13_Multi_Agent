"""
Google OAuth 재인증 스크립트 (volt_lab 캘린더·할일 전용)
- 저장된 토큰(token.json)이 만료(invalid_grant)되어 새 refresh_token을 발급받기 위해 실행합니다.
- 실행하면 기본 브라우저가 열리고 Google 로그인/동의 화면이 뜹니다. 로그인 후 "계속" 또는 "허용"을 누르면
  이 창(터미널)이 자동으로 새 token.json을 저장하고 종료됩니다.
- 사용법: python reauth_google.py
"""
import json, os, urllib.parse, urllib.request, webbrowser
from http.server import BaseHTTPRequestHandler, HTTPServer

TOKEN_F = r"C:\Users\NAOS-02\.yousam_secrets\google_oauth\volt_lab\token.json"
SCOPES = ["https://www.googleapis.com/auth/calendar", "https://www.googleapis.com/auth/tasks"]

old = json.load(open(TOKEN_F, encoding="utf-8"))
client_id = old["client_id"]
client_secret = old["client_secret"]
token_uri = old["token_uri"]

_code = {}

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        q = urllib.parse.urlparse(self.path)
        params = dict(urllib.parse.parse_qsl(q.query))
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.end_headers()
        if "code" in params:
            _code["code"] = params["code"]
            self.wfile.write("<h2>인증 완료 — 이 창을 닫고 터미널로 돌아가세요.</h2>".encode("utf-8"))
        else:
            self.wfile.write(("<h2>인증 실패: " + params.get("error", "알 수 없는 오류") + "</h2>").encode("utf-8"))
    def log_message(self, *a): pass

srv = HTTPServer(("localhost", 0), Handler)
port = srv.server_address[1]
redirect_uri = f"http://localhost:{port}/"

auth_url = "https://accounts.google.com/o/oauth2/v2/auth?" + urllib.parse.urlencode({
    "client_id": client_id, "redirect_uri": redirect_uri, "response_type": "code",
    "scope": " ".join(SCOPES), "access_type": "offline", "prompt": "consent",
})

print("[reauth] 브라우저를 엽니다. 안 열리면 아래 주소를 직접 브라우저에 붙여넣으세요:")
print(auth_url)
webbrowser.open(auth_url)

print(f"[reauth] 로컬 콜백 대기중 (localhost:{port}) ... 브라우저에서 로그인/허용을 완료하세요.")
while "code" not in _code:
    srv.handle_request()

code = _code["code"]
body = urllib.parse.urlencode({
    "code": code, "client_id": client_id, "client_secret": client_secret,
    "redirect_uri": redirect_uri, "grant_type": "authorization_code",
}).encode()
req = urllib.request.Request(token_uri, method="POST", data=body,
    headers={"Content-Type": "application/x-www-form-urlencoded"})
with urllib.request.urlopen(req, timeout=15) as r:
    tok = json.loads(r.read().decode())

if "refresh_token" not in tok:
    print("[reauth][경고] 새 refresh_token이 응답에 없습니다 (이미 동의한 앱이라 재발급 안 될 수 있음).")
    print("  -> Google 계정 > 보안 > 타사 앱 액세스에서 이 앱 연결을 해제한 뒤 다시 실행해보세요.")
    print(json.dumps(tok, ensure_ascii=False, indent=2))
else:
    new_token = {
        "token": tok["access_token"],
        "refresh_token": tok["refresh_token"],
        "token_uri": token_uri,
        "client_id": client_id,
        "client_secret": client_secret,
        "scopes": SCOPES,
        "universe_domain": "googleapis.com",
        "account": old.get("account", ""),
        "expiry": "",
    }
    os.makedirs(os.path.dirname(TOKEN_F), exist_ok=True)
    with open(TOKEN_F, "w", encoding="utf-8") as f:
        json.dump(new_token, f, ensure_ascii=False, indent=2)
    print(f"[reauth] 성공 — 새 토큰을 저장했습니다: {TOKEN_F}")
    print("[reauth] 이제 대시보드에서 :8100 서버를 재시작하면 캘린더·할일 탭이 정상 작동합니다.")
