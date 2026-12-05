"""Live round-trip test using only an isolated deployment-test folder."""
import importlib.util, json, pathlib, tempfile, uuid

spec = importlib.util.spec_from_file_location('sync', '/home/ubuntu/bookstudio/drive-sync.py')
s = importlib.util.module_from_spec(spec)
spec.loader.exec_module(s)
base = pathlib.Path(tempfile.mkdtemp(prefix='bookstudio-sync-test-'))
s.BASE, s.WORK = base, base / 'working'
s.WORK.mkdir()
s.STATE, s.STATUS = base / 'state.json', base / 'status.json'
s.REMOTE = 'bookstudio:보관된이전버전/서버배포검증/' + str(uuid.uuid4()) + '/'
s.run('mkdir', s.REMOTE)
file = s.WORK / 'roundtrip.txt'
file.write_text('server first', encoding='utf-8')
s.sync()
assert s.run('cat', s.REMOTE + file.name) == 'server first'
external = base / 'external.txt'
external.write_text('drive second', encoding='utf-8')
s.run('copyto', str(external), s.REMOTE + file.name)
s.sync()
assert file.read_text() == 'drive second'
file.write_text('server conflict', encoding='utf-8')
external.write_text('drive conflict', encoding='utf-8')
s.run('copyto', str(external), s.REMOTE + file.name)
s.sync()
assert json.loads(s.STATUS.read_text())['state'] == 'conflict'
assert file.read_text() == 'server conflict'
assert s.run('cat', s.REMOTE + file.name) == 'drive conflict'
print('PASS real server-to-Drive upload, Drive-to-server restore, conflicting edits preserved')
