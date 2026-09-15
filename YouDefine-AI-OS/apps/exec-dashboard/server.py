# -*- coding: utf-8 -*-
"""
You쌤 Executive Dashboard 서버 (토큰 0 · 의존성 0)
- 순수 파이썬 표준 라이브러리만 사용 (pip 설치 불필요)
- 실행: python server.py  →  http://127.0.0.1:8100
- 데이터:
    업무 보드   → data/tasks.json          (로컬 JSON)
    워크보드    → <OS루트>/workboard/*.md   (옵시디언에서 그대로 열림)
    지식망 문서 → <OS루트>/{concepts,knowledge,ledger,rules,designs,AKM-You}/*.md (조회·수정)
    실행 원장   → Supabase action_ledger    (조회·추가 기입, env 키 있을 때)
    상태(압축)  → data/state.json
"""
import json, os, re, sys, secrets, subprocess, urllib.request, urllib.parse, urllib.error, datetime
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

APP_DIR = os.path.dirname(os.path.abspath(__file__))
OS_ROOT = os.path.abspath(os.path.join(APP_DIR, "..", ".."))       # YouDefine-AI-OS
DATA_DIR = os.path.join(APP_DIR, "data")
WORKBOARD = os.path.join(OS_ROOT, "workboard")
TASKS_F = os.path.join(DATA_DIR, "tasks.json")
PROJ_F = os.path.join(DATA_DIR, "projects.json")
CRED_F = os.path.join(DATA_DIR, "credits.json")
CRED_SEED = [
    {"id": 1, "provider": "Claude (Cowork·Max)", "used_by": "Cowork 세션·문서작업", "remain": "", "unit": "주간 한도 %", "check_url": "https://claude.ai/settings/usage", "note": "구독제 — 사용량 페이지에서 확인", "updated": ""},
    {"id": 2, "provider": "ChatGPT (OpenClaw genesis)", "used_by": "genesis_bot 총괄", "remain": "", "unit": "구독 한도", "check_url": "https://chatgpt.com", "note": "OAuth 구독 — 잔여 조회 API 없음", "updated": ""},
    {"id": 3, "provider": "OpenAI API (gpt-4.1)", "used_by": "slack_jarvis", "remain": "", "unit": "USD 크레딧", "check_url": "https://platform.openai.com/usage", "note": "Usage 페이지에서 잔액·사용량 확인", "updated": ""},
    {"id": 4, "provider": "Gemini API (2.5-flash)", "used_by": "volt_class·lab·studio", "remain": "", "unit": "RPD 무료쿼터", "check_url": "https://aistudio.google.com/usage", "note": "무료 티어 일일 한도 — AI Studio에서 확인", "updated": ""},
]
PROJ_SEED = [
    {"id": 1, "name": "YouDefine-AI-OS", "status": "진행", "progress": 70,
     "overview": "You쌤 전체 업무(방과후·콘텐츠·멀티에이전트)를 하나의 개념층+대시보드로 통합 운영하는 본 시스템.",
     "detail": "개념층 7종 완성 · 4채널(캘린더·메시징·메일·로그) 연동 진행중",
     "next": "지식망 문서 정리 마무리 → 스냅샷 대시보드에도 인트라넷 스타일 이식",
     "path": "G:\\내 드라이브\\13_Multi_Agent\\YouDefine-AI-OS", "note": "본 시스템 — 개념층 7종 완성, 4채널 연동 진행"},
    {"id": 2, "name": "방과후 자동화", "status": "운영", "progress": 90,
     "overview": "5개교 드론 방과후 수업의 서류 생성·알림장·출결을 엔진(파이썬)으로 자동화.",
     "detail": "2세대 엔진 안정 운영 · Jarvis 봇 통합 완료(08-10)",
     "next": "월말 청구서 자동 생성 검증 → 9월 개학 시간표 반영",
     "path": "D:\\Workspace\\Projects\\afterschool-engine\\data\\output", "note": "2세대 엔진 · Jarvis 봇 통합(08-10)"},
    {"id": 3, "name": "스토리팩토리", "status": "진행", "progress": 40,
     "overview": "학생 작품을 book.pdf로 자동 제작·아카이빙하는 파이프라인.",
     "detail": "작품별 book.pdf 생성 파이프라인 · library 정리중",
     "next": "library 폴더 구조 정리 → 최근 작품 book.pdf 일괄 재생성",
     "path": "D:\\Project\\...\\works", "note": "작품별 book.pdf · library 보유"},
    {"id": 4, "name": "멀티에이전트", "status": "진행", "progress": 55,
     "overview": "6본부 24샘 체계로 역할별 AI 봇(Slack/Telegram)을 운영하는 멀티에이전트 팀 구조.",
     "detail": "6본부 24샘 구성 · 봇 플릿 순차 배치중",
     "next": "미배치 본부 봇 순차 배치 → PM2 상태 안정화 확인",
     "path": "G:\\내 드라이브\\10_Agent_Team\\yousam_agents", "note": "6본부 24샘 · 봇 플릿"},
    {"id": 5, "name": "콘텐츠공방", "status": "진행", "progress": 50,
     "overview": "블로그·SNS 원고를 ContentFlow로 다채널 변환·발행하고 강의 pptx를 제작.",
     "detail": "ContentFlow 연계 · 강의 pptx 제작 진행중",
     "next": "이번달 강의 pptx 3종 마감 → 발행 로그 탭과 연동 점검",
     "path": "content-own\\outputs", "note": "ContentFlow 연계 · 강의 pptx"},
    {"id": 6, "name": "Fable", "status": "진행", "progress": 30,
     "overview": "일상·업무 기록을 블로그 초안으로 자동 변환하는 개인 아카이빙 파이프라인.",
     "detail": "블로그 초안 파이프라인 초기 구축중",
     "next": "초안 생성 트리거 자동화 → 첫 발행 테스트",
     "path": "drafts\\blog-draft_<날짜>.md", "note": "블로그 초안 파이프라인"},
]
STATE_F = os.path.join(DATA_DIR, "state.json")
DOC_DIRS = ["concepts", "knowledge", "ledger", "rules", "designs", "AKM-You"]
ENV_CANDIDATES = [r"C:\YouDefine\config\.env", r"C:\YouDefine-Secrets\.env"]
ENGINE_DASH = r"D:\Workspace\Projects\afterschool-engine\dashboard"
BROWSE_ROOTS = ["C:\\", "D:\\", "G:\\"]
GOOGLE_TOKEN_F = r"C:\Users\NAOS-02\.yousam_secrets\google_oauth\volt_lab\token.json"
NOTICE_LOG_F = os.path.join(OS_ROOT, "ledger", "notice-log.md")
CONTENTFLOW_LOG_F = os.path.join(OS_ROOT, "ledger", "contentflow-log.md")
AI_USAGE_LOG_F = os.path.join(OS_ROOT, "ledger", "ai-usage-log.md")
PORT = 8100

os.makedirs(DATA_DIR, exist_ok=True)
os.makedirs(WORKBOARD, exist_ok=True)

# ---------- 유틸 ----------
def jload(path, default):
    try:
        with open(path, encoding="utf-8") as f: return json.load(f)
    except Exception: return default

def jsave(path, obj):
    with open(path, "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, indent=2)

def now(): return datetime.datetime.now().strftime("%Y-%m-%d %H:%M")

def load_env():
    env = {}
    for p in ENV_CANDIDATES:
        if os.path.exists(p):
            try:
                for line in open(p, encoding="utf-8", errors="ignore"):
                    line = line.strip()
                    if line and not line.startswith("#") and "=" in line:
                        k, v = line.split("=", 1)
                        env.setdefault(k.strip(), v.strip().strip('"').strip("'"))
            except Exception: pass
    return env

_ENV = load_env()

# ---------- 접속 비밀번호 게이트 ----------
# EXEC_DASHBOARD_PASSWORD 가 설정되어 있을 때만 로그인을 요구하고, 그때만 LAN(0.0.0.0)에 연다.
# 비밀번호가 없으면 지금까지처럼 이 컴퓨터 전용(127.0.0.1)으로만 뜬다 = 실수로 노출될 일 없음.
# EXEC_DASHBOARD_HOST 로 바인딩 주소를 직접 지정할 수도 있다.
DASH_PW = (os.environ.get("EXEC_DASHBOARD_PASSWORD") or _ENV.get("EXEC_DASHBOARD_PASSWORD") or "").strip()
HOST = (os.environ.get("EXEC_DASHBOARD_HOST") or _ENV.get("EXEC_DASHBOARD_HOST")
        or ("0.0.0.0" if DASH_PW else "127.0.0.1")).strip()

_LOGIN_HTML = """<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Executive Dashboard 로그인</title>
<style>
body{font-family:'Malgun Gothic','Apple SD Gothic Neo',sans-serif;background:#0f172a;display:flex;
min-height:100vh;align-items:center;justify-content:center;margin:0;color:#e2e8f0}
.box{background:#1e293b;border:1px solid #334155;border-radius:14px;padding:28px;width:300px}
h1{font-size:18px;margin:0 0 4px}p{font-size:12px;color:#94a3b8;margin:0 0 16px}
input{width:100%;padding:11px;border:1px solid #334155;border-radius:9px;font-size:15px;
box-sizing:border-box;background:#0f172a;color:#e2e8f0}
button{width:100%;margin-top:12px;padding:12px;background:#2563eb;color:#fff;border:0;border-radius:9px;
font-size:15px;font-weight:700;cursor:pointer}
.err{color:#f87171;font-size:12px;margin-top:10px;text-align:center}
</style></head>
<body><form class="box" method="post" action="/login">
<h1>&#129517; Executive Dashboard</h1><p>접속 비밀번호를 입력하세요</p>
<input type="password" name="password" placeholder="비밀번호" autofocus>
<input type="hidden" name="next" value="__NEXT__">
<button>로그인</button>__ERR__</form></body></html>"""


def _login_page(next_url="/", error=False):
    html = _LOGIN_HTML.replace("__NEXT__", next_url or "/")
    return html.replace("__ERR__", '<div class="err">비밀번호가 올바르지 않습니다</div>' if error else "")


def sb_conf():
    url = next((v for k, v in _ENV.items() if "SUPABASE" in k.upper() and "URL" in k.upper()), None)
    key = next((v for k, v in _ENV.items() if "SUPABASE" in k.upper() and any(t in k.upper() for t in ("SERVICE", "KEY", "ANON")) and "URL" not in k.upper()), None)
    return url, key

def sb_req(method, path, body=None):
    url, key = sb_conf()
    if not url or not key:
        return None, "Supabase 키를 찾지 못했습니다 (C:\\YouDefine\\config\\.env 확인)"
    req = urllib.request.Request(url.rstrip("/") + path, method=method,
        headers={"apikey": key, "Authorization": "Bearer " + key,
                 "Content-Type": "application/json", "Prefer": "return=representation"},
        data=json.dumps(body).encode() if body is not None else None)
    try:
        with urllib.request.urlopen(req, timeout=10) as r:
            return json.loads(r.read().decode() or "null"), None
    except Exception as e:
        return None, str(e)

BOARDS = os.path.join(WORKBOARD, "_boards")
os.makedirs(BOARDS, exist_ok=True)

def md_mirror():
    """업무·프로젝트·크레딧 JSON을 옵시디언용 md 표로 미러 (저장 시마다 자동)."""
    try:
        ts = now()
        # 2026-09-13 owner 결정(modular-system-map §4-2): 업무보드 원본은 Supabase board_tasks
        # (플랫폼 /admin/board). 로컬 tasks.json 미러는 폐기 — 여기서는 포인터만 남긴다.
        m = (f"# 업무 보드 (포인터 · {ts})\n\n"
             "원본은 Supabase `board_tasks` — 플랫폼 관리자 화면 `/admin/board`에서 관리한다.\n"
             "이 파일은 더 이상 로컬 JSON을 미러하지 않는다 (2026-09-13, modular-system-map §4-2 결정).\n")
        open(os.path.join(BOARDS, "업무보드.md"), "w", encoding="utf-8").write(m)
        ps = jload(PROJ_F, [])
        m = f"# 프로젝트 포트폴리오 (자동 미러 · {ts})\n\n| # | 프로젝트 | 상태 | 경로 | 비고 |\n|---|---|---|---|---|\n"
        for p in ps:
            m += f"| {p['id']} | {p['name']} | {p['status']} | {p.get('path','')} | {p.get('note','')} |\n"
        open(os.path.join(BOARDS, "프로젝트.md"), "w", encoding="utf-8").write(m)
        cs = jload(CRED_F, [])
        m = f"# 토큰·크레딧 (자동 미러 · {ts})\n\n| 제공사 | 잔여량 | 단위 | 확인일 |\n|---|---|---|---|\n"
        for c in cs:
            m += f"| {c['provider']} | {c.get('remain','') or '미입력'} | {c.get('unit','')} | {c.get('updated','') or '-'} |\n"
        open(os.path.join(BOARDS, "토큰크레딧.md"), "w", encoding="utf-8").write(m)
    except Exception:
        pass

def notion_publish():
    """업무·프로젝트 현황을 노션 페이지로 발행 (NOTION_TOKEN + NOTION_HUB_PAGE_ID 필요)."""
    token = _ENV.get("NOTION_TOKEN")
    hub = _ENV.get("NOTION_HUB_PAGE_ID")
    if not token: return False, "NOTION_TOKEN 없음 (C:\\YouDefine\\config\\.env)"
    if not hub: return False, "NOTION_HUB_PAGE_ID를 .env에 추가해 주세요 (발행 대상 부모 페이지 ID)"
    tasks = jload(TASKS_F, []); ps = jload(PROJ_F, [])
    kids = [{"object": "block", "type": "heading_2", "heading_2": {"rich_text": [{"text": {"content": "📋 업무 보드"}}]}}]
    for t in tasks[:50]:
        kids.append({"object": "block", "type": "bulleted_list_item", "bulleted_list_item":
            {"rich_text": [{"text": {"content": f"[{t['status']}] {t['title']} ({t.get('owner','')}{' ~'+t['due'] if t.get('due') else ''}) {t.get('note','')}"}}]}})
    kids.append({"object": "block", "type": "heading_2", "heading_2": {"rich_text": [{"text": {"content": "📁 프로젝트"}}]}})
    for p in ps[:30]:
        kids.append({"object": "block", "type": "bulleted_list_item", "bulleted_list_item":
            {"rich_text": [{"text": {"content": f"[{p['status']}] {p['name']} — {p.get('note','')}"}}]}})
    body = {"parent": {"page_id": hub},
            "properties": {"title": {"title": [{"text": {"content": f"Exec Dashboard 현황 {now()}"}}]}},
            "children": kids[:100]}
    req = urllib.request.Request("https://api.notion.com/v1/pages", method="POST",
        headers={"Authorization": "Bearer " + token, "Notion-Version": "2022-06-28",
                 "Content-Type": "application/json"}, data=json.dumps(body).encode())
    try:
        with urllib.request.urlopen(req, timeout=15) as r:
            return True, json.loads(r.read().decode()).get("url", "발행 완료")
    except Exception as e:
        return False, str(e)[:200]

def google_token():
    """저장된 refresh_token으로 access_token 갱신 (calendar+tasks 스코프만 있음, gmail 스코프 없음)."""
    try:
        tok = json.load(open(GOOGLE_TOKEN_F, encoding="utf-8"))
    except Exception as e:
        return None, f"토큰 파일 없음: {e}", []
    body = urllib.parse.urlencode({
        "client_id": tok["client_id"], "client_secret": tok["client_secret"],
        "refresh_token": tok["refresh_token"], "grant_type": "refresh_token"}).encode()
    req = urllib.request.Request(tok["token_uri"], method="POST", data=body,
        headers={"Content-Type": "application/x-www-form-urlencoded"})
    try:
        with urllib.request.urlopen(req, timeout=10) as r:
            new_tok = json.loads(r.read().decode())
            return new_tok["access_token"], None, tok.get("scopes", [])
    except Exception as e:
        return None, str(e), tok.get("scopes", [])

def gcal_event_body(b):
    """캘린더 등록/수정 요청 바디를 구성. 종일(allDay)이면 date만, 아니면 dateTime을 사용."""
    body = {"summary": b.get("summary", ""), "location": b.get("location", "")}
    if b.get("allDay"):
        start_date = (b.get("start") or "")[:10]
        end_date = (b.get("end") or "")[:10] or start_date
        try:
            end_dt = datetime.datetime.strptime(end_date, "%Y-%m-%d") + datetime.timedelta(days=1)
            end_date = end_dt.strftime("%Y-%m-%d")
        except Exception:
            pass
        body["start"] = {"date": start_date}
        body["end"] = {"date": end_date}
    else:
        body["start"] = {"dateTime": b.get("start")}
        body["end"] = {"dateTime": b.get("end")}
    return body

def gcal_req(method, path, body=None, params=None):
    at, err, scopes = google_token()
    if not at:
        return None, "Google 인증 실패: " + err
    if "https://www.googleapis.com/auth/calendar" not in scopes:
        return None, "저장된 토큰에 캘린더 권한 스코프가 없습니다"
    qs = ("?" + urllib.parse.urlencode(params)) if params else ""
    req = urllib.request.Request("https://www.googleapis.com/calendar/v3" + path + qs, method=method,
        headers={"Authorization": "Bearer " + at, "Content-Type": "application/json"},
        data=json.dumps(body).encode() if body is not None else None)
    try:
        with urllib.request.urlopen(req, timeout=15) as r:
            raw = r.read().decode().strip()
            return (json.loads(raw) if raw else {}), None
    except urllib.error.HTTPError as e:
        return None, f"HTTP {e.code}: {e.read().decode()[:200]}"
    except Exception as e:
        return None, str(e)

def gtasks_req(method, path, body=None, params=None):
    at, err, scopes = google_token()
    if not at:
        return None, "Google 인증 실패: " + err
    if not any("tasks" in s for s in scopes):
        return None, "저장된 토큰에 할일(Tasks) 권한 스코프가 없습니다"
    qs = ("?" + urllib.parse.urlencode(params)) if params else ""
    req = urllib.request.Request("https://tasks.googleapis.com/tasks/v1" + path + qs, method=method,
        headers={"Authorization": "Bearer " + at, "Content-Type": "application/json"},
        data=json.dumps(body).encode() if body is not None else None)
    try:
        with urllib.request.urlopen(req, timeout=15) as r:
            raw = r.read().decode().strip()
            return (json.loads(raw) if raw else {}), None
    except urllib.error.HTTPError as e:
        return None, f"HTTP {e.code}: {e.read().decode()[:200]}"
    except Exception as e:
        return None, str(e)

def gmail_check():
    at, err, scopes = google_token()
    gmail_scopes = [s for s in scopes if "gmail" in s]
    if not gmail_scopes:
        return {"ok": False, "reason": "저장된 Google 토큰에 Gmail 스코프가 없습니다 (calendar·tasks만 있음). "
                "Gmail을 쓰려면 gmail.readonly/gmail.send 스코프로 재인증이 필요합니다.", "scopes": scopes}
    return {"ok": True, "scopes": scopes}

def slack_send(text, channel=None):
    tok = _ENV.get("SLACK_BOT_TOKEN")
    ch = channel or _ENV.get("SLACK_CHANNEL_ID")
    if not tok or not ch:
        return False, "SLACK_BOT_TOKEN/SLACK_CHANNEL_ID 없음"
    req = urllib.request.Request("https://slack.com/api/chat.postMessage", method="POST",
        headers={"Authorization": "Bearer " + tok, "Content-Type": "application/json; charset=utf-8"},
        data=json.dumps({"channel": ch, "text": text}).encode())
    try:
        with urllib.request.urlopen(req, timeout=10) as r:
            d = json.loads(r.read().decode())
            return d.get("ok", False), d.get("error", "발송 완료")
    except Exception as e:
        return False, str(e)

def telegram_send(text, chat_id=None):
    tok = _ENV.get("TELEGRAM_BOT_TOKEN")
    cid = chat_id or _ENV.get("TELEGRAM_HOME_CHANNEL") or _ENV.get("TELEGRAM_CHAT_ID")
    if not tok or not cid:
        return False, "TELEGRAM_BOT_TOKEN/TELEGRAM_CHAT_ID 없음"
    req = urllib.request.Request(f"https://api.telegram.org/bot{tok}/sendMessage", method="POST",
        headers={"Content-Type": "application/json"},
        data=json.dumps({"chat_id": cid, "text": text}).encode())
    try:
        with urllib.request.urlopen(req, timeout=10) as r:
            d = json.loads(r.read().decode())
            return d.get("ok", False), d.get("description", "발송 완료")
    except Exception as e:
        return False, str(e)

def md_table_rows(path):
    """`| a | b |` 형식 md 표를 파싱해 헤더+행 리스트로 반환 (구분선·placeholder 행 제외)."""
    if not os.path.exists(path): return [], []
    lines = [l.rstrip("\n") for l in open(path, encoding="utf-8") if l.strip().startswith("|")]
    if len(lines) < 2: return [], []
    header = [c.strip() for c in lines[0].strip("|").split("|")]
    rows = []
    for l in lines[2:]:
        cells = [c.strip() for c in l.strip("|").split("|")]
        if len(cells) == len(header) and not all(c in ("—", "-", "") for c in cells):
            rows.append(cells)
    return header, rows

def md_table_append(path, row_cells):
    if not os.path.exists(path): return False, "파일 없음: " + path
    lines = open(path, encoding="utf-8").read().splitlines()
    line = "| " + " | ".join(row_cells) + " |"
    # 마지막 표 행(placeholder 포함) 뒤에 새 행 추가
    idx = max(i for i, l in enumerate(lines) if l.strip().startswith("|"))
    lines.insert(idx + 1, line)
    open(path, "w", encoding="utf-8").write("\n".join(lines) + "\n")
    return True, None

def pm2_jlist():
    try:
        r = subprocess.run("pm2 jlist", shell=True, capture_output=True, text=True, timeout=15)
        txt = r.stdout.strip()
        # pm2 배너 등 잡음 제거: 첫 '[' 부터 파싱
        i = txt.find("[")
        return (json.loads(txt[i:]) if i >= 0 else []), None
    except Exception as e:
        return [], str(e)

def engine_health():
    try:
        with urllib.request.urlopen("http://127.0.0.1:8000/health", timeout=3) as r:
            return {"on": True, "detail": r.read().decode()[:200]}
    except Exception as e:
        return {"on": False, "detail": str(e)}

def safe_doc(rel):
    rel = rel.replace("\\", "/").lstrip("/")
    if ".." in rel or not rel.endswith(".md"): return None
    if rel.split("/")[0] not in DOC_DIRS and rel != "INDEX.md": return None
    p = os.path.abspath(os.path.join(OS_ROOT, rel))
    return p if p.startswith(OS_ROOT) else None

def slug(t):
    s = re.sub(r"[^\w가-힣\- ]", "", t).strip().replace(" ", "-")
    return s[:40] or "note"

# ---------- 핸들러 ----------
class H(BaseHTTPRequestHandler):
    def log_message(self, *a): pass

    def _send(self, code, obj, ctype="application/json"):
        body = obj if isinstance(obj, bytes) else json.dumps(obj, ensure_ascii=False).encode()
        self.send_response(code)
        self.send_header("Content-Type", ctype + "; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def _body(self):
        n = int(self.headers.get("Content-Length") or 0)
        return json.loads(self.rfile.read(n).decode()) if n else {}

    # ---------- 접속 비밀번호 게이트 ----------
    def _authed(self):
        if not DASH_PW:
            return True
        for part in (self.headers.get("Cookie") or "").split(";"):
            if "=" in part:
                k, v = part.strip().split("=", 1)
                if k == "exec_key" and secrets.compare_digest(v, DASH_PW):
                    return True
        return False

    def _deny(self, path):
        # 화면 이동은 로그인 페이지로, API 호출(fetch)은 401
        if "text/html" in (self.headers.get("Accept") or ""):
            self.send_response(302)
            self.send_header("Location", "/login?next=" + urllib.parse.quote(path))
            self.send_header("Content-Length", "0")
            self.end_headers()
            return
        return self._send(401, {"ok": False, "error": "로그인이 필요합니다"})

    def _login_submit(self):
        n = int(self.headers.get("Content-Length") or 0)
        data = urllib.parse.parse_qs(self.rfile.read(n).decode("utf-8")) if n else {}
        pw = (data.get("password") or [""])[0]
        nxt = (data.get("next") or ["/"])[0]
        if DASH_PW and secrets.compare_digest(pw, DASH_PW):
            self.send_response(302)
            self.send_header("Location", nxt or "/")
            self.send_header("Set-Cookie",
                             "exec_key=" + DASH_PW + "; HttpOnly; Path=/; Max-Age=2592000; SameSite=Lax")
            self.send_header("Content-Length", "0")
            self.end_headers()
            return
        return self._send(401, _login_page(nxt, True).encode(), "text/html")

    # ---------- GET ----------
    def do_GET(self):
        u = urllib.parse.urlparse(self.path); q = dict(urllib.parse.parse_qsl(u.query))
        if u.path == "/login":
            return self._send(200, _login_page(q.get("next", "/")).encode(), "text/html")
        if not self._authed():
            return self._deny(self.path)
        if u.path in ("/", "/index.html"):
            try:
                return self._send(200, open(os.path.join(APP_DIR, "index.html"), "rb").read(), "text/html")
            except Exception:
                return self._send(500, {"error": "index.html 없음"})
        if u.path.startswith("/engine/"):
            fn = os.path.basename(u.path[len("/engine/"):]) or "index.html"
            p = os.path.join(ENGINE_DASH, fn)
            if not os.path.exists(p) or not fn.endswith((".html", ".css", ".js")):
                return self._send(404, {"error": "엔진 대시보드 파일 없음: " + fn})
            ct = "text/html" if fn.endswith(".html") else ("text/css" if fn.endswith(".css") else "application/javascript")
            return self._send(200, open(p, "rb").read(), ct)
        if u.path == "/api/open-folder":
            path = q.get("path", "")
            if not path:
                return self._send(400, {"ok": False, "error": "경로 없음"})
            target = path if os.path.isdir(path) else os.path.dirname(path)
            if not target or not os.path.isdir(target):
                return self._send(404, {"ok": False, "error": "폴더를 찾을 수 없음: " + path})
            try:
                os.startfile(target)
                return self._send(200, {"ok": True, "opened": target})
            except Exception as e:
                return self._send(500, {"ok": False, "error": str(e)})
        if u.path == "/api/browse":
            path = q.get("path", "")
            if not path:
                return self._send(200, {"path": "", "parent": None,
                                        "dirs": [r for r in BROWSE_ROOTS if os.path.isdir(r)]})
            path = os.path.abspath(path)
            if not any(path.upper().startswith(r.upper().rstrip("\\")) for r in BROWSE_ROOTS) or not os.path.isdir(path):
                return self._send(400, {"error": "경로 불가"})
            try:
                dirs = sorted(os.path.join(path, d) for d in os.listdir(path)
                              if os.path.isdir(os.path.join(path, d)) and not d.startswith(("$", ".")))[:200]
            except PermissionError:
                dirs = []
            parent = os.path.dirname(path.rstrip("\\")) or None
            if parent == path: parent = ""
            return self._send(200, {"path": path, "parent": parent if parent != path else "", "dirs": dirs})
        if u.path == "/api/tasks":
            return self._send(200, jload(TASKS_F, []))
        if u.path == "/api/state":
            return self._send(200, jload(STATE_F, {"compress": 0, "updated": ""}))
        if u.path == "/api/projects":
            if not os.path.exists(PROJ_F): jsave(PROJ_F, PROJ_SEED)
            return self._send(200, jload(PROJ_F, []))
        if u.path == "/api/credits":
            if not os.path.exists(CRED_F): jsave(CRED_F, CRED_SEED)
            return self._send(200, jload(CRED_F, []))
        if u.path == "/api/notes":
            out = []
            for fn in sorted(os.listdir(WORKBOARD), reverse=True):
                if fn.endswith(".md"):
                    p = os.path.join(WORKBOARD, fn)
                    try: txt = open(p, encoding="utf-8").read()
                    except Exception: txt = ""
                    out.append({"file": fn, "mtime": datetime.datetime.fromtimestamp(os.path.getmtime(p)).strftime("%m-%d %H:%M"),
                                "preview": txt[:120]})
            return self._send(200, out)
        if u.path == "/api/notes/read":
            p = os.path.join(WORKBOARD, os.path.basename(q.get("file", "")))
            if not os.path.exists(p): return self._send(404, {"error": "없음"})
            return self._send(200, {"file": os.path.basename(p), "content": open(p, encoding="utf-8").read()})
        if u.path == "/api/docs":
            out = []
            for d in ["."] + DOC_DIRS:
                base = os.path.join(OS_ROOT, d)
                if not os.path.isdir(base): continue
                for root, dirs, files in os.walk(base):
                    dirs[:] = [x for x in dirs if not x.startswith((".", "_"))]
                    for fn in files:
                        if fn.endswith(".md"):
                            rel = os.path.relpath(os.path.join(root, fn), OS_ROOT).replace("\\", "/")
                            if d == "." and "/" in rel: continue
                            if rel.split("/")[0] in DOC_DIRS or rel == "INDEX.md":
                                out.append(rel)
                if d == ".": pass
            return self._send(200, sorted(set(out)))
        if u.path == "/api/docs/graph":
            docs = []
            for d in ["."] + DOC_DIRS:
                base = os.path.join(OS_ROOT, d)
                if not os.path.isdir(base): continue
                for root, dirs, files in os.walk(base):
                    dirs[:] = [x for x in dirs if not x.startswith((".", "_"))]
                    for fn in files:
                        if fn.endswith(".md"):
                            rel = os.path.relpath(os.path.join(root, fn), OS_ROOT).replace("\\", "/")
                            if d == "." and "/" in rel: continue
                            if rel.split("/")[0] in DOC_DIRS or rel == "INDEX.md":
                                docs.append(rel)
            docs = sorted(set(docs))
            id_by_path = {}
            wiki_index = {}
            nodes = []
            for i, rel in enumerate(docs):
                layer = rel.split("/")[0] if "/" in rel else "root"
                base_name = os.path.splitext(os.path.basename(rel))[0]
                id_by_path[rel] = i
                wiki_index.setdefault(base_name.lower(), rel)
                nodes.append({"id": i, "path": rel, "layer": layer, "label": base_name})
            link_md = re.compile(r"\[[^\]]*\]\(([^)\s]+\.md)[^)]*\)")
            link_wiki = re.compile(r"\[\[([^\]|#]+)")
            seen, edges = set(), []
            for rel in docs:
                p = os.path.join(OS_ROOT, rel)
                try:
                    txt = open(p, encoding="utf-8").read()
                except Exception:
                    continue
                src = id_by_path[rel]
                targets = set()
                for m in link_md.findall(txt):
                    cand_abs = os.path.normpath(os.path.join(os.path.dirname(p), m.strip()))
                    try:
                        cand_rel = os.path.relpath(cand_abs, OS_ROOT).replace("\\", "/")
                    except ValueError:
                        continue
                    if cand_rel in id_by_path: targets.add(cand_rel)
                for m in link_wiki.findall(txt):
                    key = m.strip().lower()
                    if key in wiki_index: targets.add(wiki_index[key])
                for t in targets:
                    if t == rel: continue
                    dst = id_by_path[t]
                    ek = (min(src, dst), max(src, dst))
                    if ek in seen: continue
                    seen.add(ek); edges.append({"source": src, "target": dst})
            return self._send(200, {"nodes": nodes, "edges": edges})
        if u.path == "/api/docs/read":
            p = safe_doc(q.get("path", ""))
            if not p or not os.path.exists(p): return self._send(404, {"error": "경로 불가"})
            return self._send(200, {"path": q["path"], "content": open(p, encoding="utf-8").read()})
        if u.path == "/api/calendar":
            if q.get("year") and q.get("month"):
                y, m = int(q["year"]), int(q["month"])
                start_dt = datetime.datetime(y, m, 1)
                end_dt = datetime.datetime(y + (1 if m == 12 else 0), 1 if m == 12 else m + 1, 1)
                # 달력 그리드는 이전/다음 달 일부도 걸치므로 앞뒤 1주씩 여유를 둔다
                start_dt -= datetime.timedelta(days=7)
                end_dt += datetime.timedelta(days=7)
                time_min = start_dt.strftime("%Y-%m-%dT00:00:00Z")
                time_max = end_dt.strftime("%Y-%m-%dT00:00:00Z")
            else:
                time_min = datetime.datetime.utcnow().strftime("%Y-%m-%dT%H:%M:%SZ")
                time_max = (datetime.datetime.utcnow() + datetime.timedelta(days=int(q.get("days", 7)))).strftime("%Y-%m-%dT%H:%M:%SZ")
            data, err = gcal_req("GET", "/calendars/primary/events", params={
                "timeMin": time_min, "timeMax": time_max, "singleEvents": "true", "orderBy": "startTime", "maxResults": 250})
            if err: return self._send(200, {"events": [], "error": err})
            evs = [{"id": e.get("id"), "summary": e.get("summary", "(제목 없음)"),
                    "start": (e.get("start", {}).get("dateTime") or e.get("start", {}).get("date", "")),
                    "end": (e.get("end", {}).get("dateTime") or e.get("end", {}).get("date", "")),
                    "location": e.get("location", ""),
                    "allDay": "date" in e.get("start", {})} for e in (data or {}).get("items", [])]
            return self._send(200, {"events": evs})
        if u.path == "/api/gmail/status":
            return self._send(200, gmail_check())
        if u.path == "/api/gtasks":
            data, err = gtasks_req("GET", "/lists/@default/tasks", params={
                "showCompleted": "true", "showHidden": "true", "maxResults": "100"})
            if err: return self._send(200, {"tasks": [], "error": err})
            items = sorted((data or {}).get("items", []),
                key=lambda t: (t.get("status") == "completed", t.get("position", "")))
            tasks = [{"id": t.get("id"), "title": t.get("title", "(제목 없음)"),
                      "status": t.get("status", "needsAction"), "due": t.get("due", ""),
                      "notes": t.get("notes", "")} for t in items]
            return self._send(200, {"tasks": tasks})
        if u.path == "/api/logs/notice":
            header, rows = md_table_rows(NOTICE_LOG_F)
            return self._send(200, {"header": header, "rows": rows})
        if u.path == "/api/logs/contentflow":
            header, rows = md_table_rows(CONTENTFLOW_LOG_F)
            return self._send(200, {"header": header, "rows": rows})
        if u.path == "/api/logs/aiusage":
            header, rows = md_table_rows(AI_USAGE_LOG_F)
            return self._send(200, {"header": header, "rows": rows})
        if u.path == "/api/agents":
            procs, err = pm2_jlist()
            bots = []
            for p in procs:
                env = p.get("pm2_env", {})
                mono = p.get("monit", {})
                up = env.get("pm_uptime", 0)
                uptime = ""
                if up:
                    secs = max(0, (datetime.datetime.now().timestamp() * 1000 - up) / 1000)
                    uptime = f"{int(secs//86400)}d {int(secs%86400//3600)}h" if secs >= 86400 else f"{int(secs//3600)}h {int(secs%3600//60)}m"
                bots.append({"name": p.get("name"), "status": env.get("status"),
                             "restarts": env.get("restart_time", 0), "uptime": uptime,
                             "cpu": mono.get("cpu", 0), "mem_mb": round(mono.get("memory", 0) / 1048576)})
            return self._send(200, {"bots": bots, "pm2_error": err, "engine": engine_health()})
        if u.path == "/api/ledger":
            data, err = sb_req("GET", "/rest/v1/action_ledger?select=*&order=id.desc&limit=40")
            if err: return self._send(200, {"rows": [], "error": err})
            return self._send(200, {"rows": data or []})
        return self._send(404, {"error": "not found"})

    # ---------- POST ----------
    def do_POST(self):
        u = urllib.parse.urlparse(self.path)
        if u.path == "/login":
            return self._login_submit()
        if not self._authed():
            return self._deny(self.path)
        b = self._body()
        if u.path == "/api/tasks":
            tasks = jload(TASKS_F, [])
            tid = (max([t["id"] for t in tasks]) + 1) if tasks else 1
            tasks.append({"id": tid, "title": b.get("title", "").strip(), "status": b.get("status", "대기"),
                          "owner": b.get("owner", "You쌤"), "due": b.get("due", ""), "note": b.get("note", ""),
                          "created": now()})
            jsave(TASKS_F, tasks); md_mirror()
            return self._send(200, {"ok": True, "id": tid})
        if u.path == "/api/state":
            st = jload(STATE_F, {})
            st.update({"compress": int(b.get("compress", 0)), "updated": now()})
            jsave(STATE_F, st)
            return self._send(200, {"ok": True})
        if u.path == "/api/notes":
            fn = datetime.datetime.now().strftime("%Y-%m-%d_") + slug(b.get("title", "메모")) + ".md"
            p = os.path.join(WORKBOARD, fn)
            with open(p, "w", encoding="utf-8") as f:
                f.write(b.get("content", ""))
            return self._send(200, {"ok": True, "file": fn})
        if u.path == "/api/notes/save":
            p = os.path.join(WORKBOARD, os.path.basename(b.get("file", "")))
            with open(p, "w", encoding="utf-8") as f:
                f.write(b.get("content", ""))
            return self._send(200, {"ok": True})
        if u.path == "/api/docs/save":
            p = safe_doc(b.get("path", ""))
            if not p: return self._send(400, {"error": "경로 불가"})
            bak = p + ".bak_dashboard"
            if os.path.exists(p) and not os.path.exists(bak):
                try:
                    open(bak, "w", encoding="utf-8").write(open(p, encoding="utf-8").read())
                except Exception: pass
            with open(p, "w", encoding="utf-8") as f:
                f.write(b.get("content", ""))
            return self._send(200, {"ok": True, "backup": os.path.basename(bak)})
        if u.path == "/api/projects":
            ps = jload(PROJ_F, [])
            pid = (max([p["id"] for p in ps]) + 1) if ps else 1
            try: prog = max(0, min(100, int(b.get("progress", 0) or 0)))
            except Exception: prog = 0
            ps.append({"id": pid, "name": b.get("name", "").strip(), "status": b.get("status", "진행"),
                       "progress": prog, "overview": b.get("overview", ""), "detail": b.get("detail", ""),
                       "next": b.get("next", ""), "path": b.get("path", ""), "note": b.get("note", "")})
            jsave(PROJ_F, ps); md_mirror()
            return self._send(200, {"ok": True, "id": pid})
        if u.path == "/api/calendar":
            body = gcal_event_body(b)
            data, err = gcal_req("POST", "/calendars/primary/events", body=body)
            if err: return self._send(200, {"ok": False, "error": err})
            return self._send(200, {"ok": True, "id": data.get("id")})
        if u.path == "/api/message/send":
            channel = b.get("channel"); text = b.get("text", "").strip()
            if not text: return self._send(400, {"error": "내용 없음"})
            if channel == "slack":
                ok, msg = slack_send(text)
            elif channel == "telegram":
                ok, msg = telegram_send(text)
            else:
                return self._send(400, {"error": "channel은 slack|telegram"})
            return self._send(200, {"ok": ok, "msg": msg})
        if u.path == "/api/logs/notice":
            row = [b.get("date") or datetime.date.today().isoformat(), b.get("school", ""), b.get("class", ""),
                   b.get("sent", "발송"), b.get("output", "-"), b.get("note", "")]
            ok, err = md_table_append(NOTICE_LOG_F, row)
            return self._send(200, {"ok": ok, "error": err})
        if u.path == "/api/logs/contentflow":
            row = [now(), b.get("title", ""), b.get("url", ""), b.get("platforms", ""),
                   b.get("fact_check", "-"), b.get("tone_check", "-"), b.get("output", "-"), b.get("note", "")]
            ok, err = md_table_append(CONTENTFLOW_LOG_F, row)
            return self._send(200, {"ok": ok, "error": err})
        if u.path == "/api/logs/aiusage":
            row = [now(), b.get("ai", ""), b.get("channel", ""), b.get("summary", ""), b.get("note", "-")]
            ok, err = md_table_append(AI_USAGE_LOG_F, row)
            return self._send(200, {"ok": ok, "error": err})
        if u.path == "/api/gtasks":
            body = {"title": b.get("title", "").strip()}
            if b.get("due"): body["due"] = b["due"]
            if b.get("notes"): body["notes"] = b["notes"]
            data, err = gtasks_req("POST", "/lists/@default/tasks", body=body)
            if err: return self._send(200, {"ok": False, "error": err})
            return self._send(200, {"ok": True, "id": data.get("id")})
        if u.path == "/api/notion/publish":
            ok, msg = notion_publish()
            return self._send(200, {"ok": ok, "msg": msg})
        if u.path == "/api/afterschool/generate":
            try:
                req = urllib.request.Request("http://127.0.0.1:8000/monthly/generate",
                    method="POST", headers={"Content-Type": "application/json"},
                    data=json.dumps({"school": b.get("school"), "year": int(b.get("year")),
                                     "month": int(b.get("month")), "doc_types": b.get("doc_types", [])}).encode())
                with urllib.request.urlopen(req, timeout=120) as r:
                    return self._send(200, {"ok": True, "result": json.loads(r.read().decode())})
            except Exception as e:
                return self._send(200, {"ok": False, "error": str(e)})
        if u.path == "/api/agents/action":
            name = re.sub(r"[^\w\-]", "", b.get("name", ""))
            act = b.get("action", "")
            if not name or act not in ("restart", "stop", "start"):
                return self._send(400, {"error": "name/action 불가"})
            try:
                r = subprocess.run(f"pm2 {act} {name}", shell=True, capture_output=True, text=True, timeout=30)
                return self._send(200, {"ok": r.returncode == 0, "out": (r.stdout + r.stderr)[-300:]})
            except Exception as e:
                return self._send(200, {"ok": False, "out": str(e)})
        if u.path == "/api/ledger":
            row = {"date": b.get("date") or datetime.date.today().isoformat(),
                   "work": b.get("work", ""), "ref_knowledge": b.get("ref", ""),
                   "delta": b.get("delta", "-"), "output": b.get("output", "")}
            data, err = sb_req("POST", "/rest/v1/action_ledger", row)
            if err: return self._send(200, {"ok": False, "error": err})
            return self._send(200, {"ok": True, "row": data})
        return self._send(404, {"error": "not found"})

    # ---------- PUT / DELETE ----------
    def do_PUT(self):
        u = urllib.parse.urlparse(self.path)
        if not self._authed():
            return self._deny(self.path)
        b = self._body()
        if u.path == "/api/tasks":
            tasks = jload(TASKS_F, [])
            for t in tasks:
                if t["id"] == b.get("id"):
                    for k in ("title", "status", "owner", "due", "note"):
                        if k in b: t[k] = b[k]
            jsave(TASKS_F, tasks); md_mirror()
            return self._send(200, {"ok": True})
        if u.path == "/api/credits":
            cs = jload(CRED_F, [])
            for c in cs:
                if c["id"] == b.get("id"):
                    for k in ("remain", "unit", "note"):
                        if k in b: c[k] = b[k]
                    c["updated"] = now()
            jsave(CRED_F, cs); md_mirror()
            return self._send(200, {"ok": True})
        if u.path == "/api/projects":
            ps = jload(PROJ_F, [])
            for p in ps:
                if p["id"] == b.get("id"):
                    for k in ("name", "status", "path", "note", "detail", "overview", "next"):
                        if k in b: p[k] = b[k]
                    if "progress" in b:
                        try: p["progress"] = max(0, min(100, int(b["progress"] or 0)))
                        except Exception: pass
            jsave(PROJ_F, ps); md_mirror()
            return self._send(200, {"ok": True})
        if u.path == "/api/gtasks":
            status = b.get("status", "completed")
            data, err = gtasks_req("PATCH", "/lists/@default/tasks/" + urllib.parse.quote(b.get("id", "")),
                body={"status": status})
            return self._send(200, {"ok": err is None, "error": err})
        if u.path == "/api/calendar":
            body = gcal_event_body(b)
            data, err = gcal_req("PATCH", "/calendars/primary/events/" + urllib.parse.quote(b.get("id", "")), body=body)
            return self._send(200, {"ok": err is None, "error": err})
        return self._send(404, {"error": "not found"})

    def do_DELETE(self):
        u = urllib.parse.urlparse(self.path); q = dict(urllib.parse.parse_qsl(u.query))
        if not self._authed():
            return self._deny(self.path)
        if u.path == "/api/tasks":
            tasks = [t for t in jload(TASKS_F, []) if t["id"] != int(q.get("id", -1))]
            jsave(TASKS_F, tasks); md_mirror()
            return self._send(200, {"ok": True})
        if u.path == "/api/projects":
            ps = [p for p in jload(PROJ_F, []) if p["id"] != int(q.get("id", -1))]
            jsave(PROJ_F, ps); md_mirror()
            return self._send(200, {"ok": True})
        if u.path == "/api/calendar":
            data, err = gcal_req("DELETE", "/calendars/primary/events/" + urllib.parse.quote(q.get("id", "")))
            return self._send(200, {"ok": err is None, "error": err})
        if u.path == "/api/gtasks":
            data, err = gtasks_req("DELETE", "/lists/@default/tasks/" + urllib.parse.quote(q.get("id", "")))
            return self._send(200, {"ok": err is None, "error": err})
        if u.path == "/api/notes":
            p = os.path.join(WORKBOARD, os.path.basename(q.get("file", "")))
            trash = os.path.join(WORKBOARD, "_trash")
            os.makedirs(trash, exist_ok=True)
            if os.path.exists(p):
                os.replace(p, os.path.join(trash, os.path.basename(p)))
            return self._send(200, {"ok": True, "moved": "_trash"})
        return self._send(404, {"error": "not found"})

if __name__ == "__main__":
    url, key = sb_conf()
    print(f"[exec-dashboard] OS_ROOT = {OS_ROOT}")
    print(f"[exec-dashboard] Supabase = {'연결설정 발견' if url and key else '미설정(원장 조회 비활성)'}")
    print(f"[exec-dashboard] 접속 비밀번호 = {'설정됨(로그인 필요)' if DASH_PW else '없음(이 컴퓨터 전용)'}")
    print(f"[exec-dashboard] bind {HOST}:{PORT}  →  http://127.0.0.1:{PORT}  (Ctrl+C 종료)")
    ThreadingHTTPServer((HOST, PORT), H).serve_forever()
