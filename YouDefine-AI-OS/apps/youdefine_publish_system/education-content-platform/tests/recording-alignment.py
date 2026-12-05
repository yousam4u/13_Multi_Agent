import importlib.util
from pathlib import Path
spec=importlib.util.spec_from_file_location('alignment',Path(__file__).parents[1]/'recording-align.py')
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
pages=['안전한 비밀번호는 다른 사람이 알아맞힐 수 없도록 길게 만듭니다.','친구의 사진을 올릴 때는 먼저 허락을 받습니다.']
words=[dict(word=t,start=i,end=i+.8) for i,t in enumerate(('안전한 비밀번호는 다른 사람이 알아맞힐 수 없도록 길게 만듭니다 친구의 사진을 올릴 때는 먼저 허락을 받습니다').split())]
rows=m.align(pages,words,30)
assert all(r['confidence']>.9 and not r['review'] for r in rows)
assert rows[0]['end']<=rows[1]['start']
assert all(r['review'] for r in m.align(pages,[dict(word='산속에서새들이노래해요',start=0,end=3)],4))
assert all(r['start'] is None for r in m.align(pages,[],4))
print('PASS Korean ordered alignment, non-overlap, unrelated recording flagged, silence unmapped')