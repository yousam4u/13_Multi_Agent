"""Non-deleting, hash-based Drive sync. Conflicting edits remain on both sides."""
import datetime, fcntl, hashlib, json, os, pathlib, shutil, subprocess, tempfile, time

BASE = pathlib.Path(os.environ.get('BOOKSTUDIO_BASE', '/home/ubuntu/bookstudio'))
WORK = BASE / 'working'
STATE = BASE / 'sync-state.json'
STATUS = BASE / 'sync-status.json'
RCLONE = str(BASE / 'tools/rclone-v1.73.0-linux-amd64/rclone')
CONFIG = '/home/ubuntu/.config/bookstudio/rclone.conf'
REMOTE = 'bookstudio:'
IGNORED_ROOTS = set(json.loads((BASE / 'sync-ignore.json').read_text())) if (BASE / 'sync-ignore.json').exists() else set()

def now():
    return datetime.datetime.now(datetime.timezone.utc).isoformat()

def atomic(path, data):
    tmp = path.with_suffix('.tmp')
    tmp.write_text(json.dumps(data, ensure_ascii=False), encoding='utf-8')
    os.replace(tmp, path)

def invoke(args):
    for attempt in range(5):
        result = subprocess.run([RCLONE, *args, '--config', CONFIG, '--timeout', '30s',
                                 '--retries', '2', '--low-level-retries', '2', '--tpslimit', '2'],
                                capture_output=True, text=True, timeout=240)
        if result.returncode == 0 or not any(x in result.stderr for x in ['rateLimitExceeded', 'RATE_LIMIT_EXCEEDED', 'Error 429']):
            return result
        if attempt < 4:
            time.sleep(min(10 * 2**attempt, 60))
    return result

def run(*args):
    result = invoke(args)
    if result.returncode:
        first = result.stderr.splitlines()[0] if result.stderr else 'no diagnostic'
        raise RuntimeError('Drive ' + args[0] + ' failed: ' + first[:400])
    return result.stdout

def digest(path):
    if not path.is_file() or path.is_symlink():
        return None
    h = hashlib.md5()
    with path.open('rb') as f:
        for block in iter(lambda: f.read(1024 * 1024), b''):
            h.update(block)
    return h.hexdigest()

def included(name):
    p = pathlib.PurePosixPath(name)
    return (not p.is_absolute() and '..' not in p.parts
            and p.parts[0] != '보관된이전버전'
            and p.parts[0] not in IGNORED_ROOTS
            and not p.name.endswith('.tmp')
            and not p.name.startswith('.bookstudio-'))

def remote_files():
    rows = json.loads(run('lsjson', REMOTE, '--recursive', '--files-only', '--hash', '--fast-list',
                         '--exclude', '/보관된이전버전/**'))
    return {r['Path']: r.get('Hashes', {}).get('md5') for r in rows if included(r['Path'])}

def remote_hash(name):
    result = invoke(['lsjson', REMOTE + name, '--stat', '--hash'])
    if result.returncode in (3, 4):
        return None
    if result.returncode:
        raise RuntimeError('Drive verification unavailable')
    return json.loads(result.stdout).get('Hashes', {}).get('md5')

def decision(local, remote, previous):
    if local == remote:
        return 'same'
    if local is None:
        return 'pull' if remote else 'same'
    if remote is None:
        return 'push'
    if not previous:
        return 'conflict'
    lc, rc = local != previous.get('local'), remote != previous.get('remote')
    return 'conflict' if lc and rc else 'push' if lc else 'pull' if rc else 'conflict'

def sync():
    BASE.mkdir(parents=True, exist_ok=True)
    lock = (BASE / 'sync.lock').open('w')
    try:
        fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
    except BlockingIOError:
        return
    previous_status = json.loads(STATUS.read_text()) if STATUS.exists() else {}
    status = {'state': 'syncing', 'startedAt': now(),
              'lastSuccessAt': previous_status.get('lastSuccessAt'), 'conflicts': [], 'transferred': 0}
    atomic(STATUS, status)
    state = json.loads(STATE.read_text()) if STATE.exists() else {}
    try:
        remote = remote_files()
        local = {p.relative_to(WORK).as_posix(): digest(p) for p in WORK.rglob('*')
                 if p.is_file() and not p.is_symlink() and included(p.relative_to(WORK).as_posix())}
        stamp = datetime.datetime.now(datetime.timezone.utc).strftime('%Y%m%dT%H%M%S%f')
        for name in sorted(local.keys() | remote.keys()):
            lh, rh = local.get(name), remote.get(name)
            # Historical Drive backups stay in Drive. New local backups still upload.
            if lh is None and '백업' in pathlib.PurePosixPath(name).parts:
                state[name] = {'local': None, 'remote': rh}
                continue
            if name in remote and rh is None:
                status['conflicts'].append(name)
                continue
            action = decision(lh, rh, state.get(name))
            if action == 'same':
                state[name] = {'local': lh, 'remote': rh}
                continue
            if action == 'conflict':
                status['conflicts'].append(name)
                continue
            path = WORK / name
            with tempfile.TemporaryDirectory(dir=BASE) as tmp:
                staged = pathlib.Path(tmp) / 'content'
                if action == 'pull':
                    result = invoke(['copyto', REMOTE + name, str(staged)])
                    if result.returncode in (3, 4) or (result.returncode and any(x in result.stderr for x in ['directory not found', 'object not found', 'notFound'])):
                        # The Drive owner may move a file after the inventory was read.
                        continue
                    if result.returncode:
                        raise RuntimeError('Drive download failed; retry scheduled')
                    if digest(staged) != rh or digest(path) != lh:
                        status['conflicts'].append(name)
                        continue
                    path.parent.mkdir(parents=True, exist_ok=True)
                    if path.exists():
                        backup = BASE / 'sync-history' / stamp / name
                        backup.parent.mkdir(parents=True, exist_ok=True)
                        shutil.copy2(path, backup)
                    os.replace(staged, path)
                    state[name] = {'local': rh, 'remote': rh}
                else:
                    shutil.copy2(path, staged)
                    if digest(staged) != lh:
                        continue
                    if remote_hash(name) != rh:
                        status['conflicts'].append(name)
                        continue
                    if rh:
                        run('copyto', REMOTE + name, REMOTE + '보관된이전버전/서버동기화/' + stamp + '/' + name)
                    run('copyto', str(staged), REMOTE + name)
                    if remote_hash(name) != lh:
                        raise RuntimeError('Drive verification failed; retry scheduled')
                    state[name] = {'local': lh, 'remote': lh}
                status['transferred'] += 1
                atomic(STATE, state)
                atomic(STATUS, status)
        atomic(STATE, state)
        status.update(state='conflict' if status['conflicts'] else 'synced', finishedAt=now())
        if not status['conflicts']:
            status['lastSuccessAt'] = status['finishedAt']
    except Exception:
        status.update(state='error', message='Drive 동기화 지연 · 서버 저장본 유지 · 자동 재시도', finishedAt=now())
        raise
    finally:
        atomic(STATUS, status)

if __name__ == '__main__':
    sync()
