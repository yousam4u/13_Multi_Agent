import json, sys, re, difflib, os
from pathlib import Path

def norm(s):
    return ''.join(c.lower() for c in s if c.isalnum())

def align(pages, words, duration):
    a=''; spans=[]
    for p in pages:
        t=norm(p); spans.append((len(a),len(a)+len(t))); a+=t
    chars=[]; times=[]
    for i,w in enumerate(words):
        t=norm(w['word']); chars.extend(t); times.extend([i]*len(t))
    b=''.join(chars)
    if len(a)>250000 or len(b)>250000: raise ValueError('원고나 녹음이 너무 깁니다. 교재를 나누어 주세요.')
    blocks=difflib.SequenceMatcher(None,a,b,autojunk=False).get_matching_blocks()
    result=[]
    for page,(lo,hi) in enumerate(spans):
        hits=[]; count=0
        for block in blocks:
            start=max(lo,block.a); end=min(hi,block.a+block.size)
            if end>start:
                count+=end-start
                hits.extend(times[block.b+start-block.a:block.b+end-block.a])
        score=count/max(1,hi-lo)
        good=bool(hits) and count>=min(12,max(1,hi-lo)) and score>=.25
        start=max(0,words[min(hits)]['start']-.1) if good else None
        end=min(duration,words[max(hits)]['end']+.1) if good else None
        result.append(dict(page=page+1,text=pages[page],confidence=round(score,3),start=start,end=end,review=not good or score<.6,matchedText=' '.join(words[i]['word'] for i in sorted(set(hits))) if good else ''))
    mapped=[r for r in result if r['start'] is not None]
    for prev,nxt in zip(mapped,mapped[1:]):
        if prev['end']>nxt['start']:
            boundary=(prev['end']+nxt['start'])/2
            prev['end']=boundary;nxt['start']=boundary
    for row in result:
        if row['start'] is not None:
            row['start']=round(row['start'],3);row['end']=round(row['end'],3)
            if row['end']<=row['start']:row.update(start=None,end=None,review=True)
    return result

def main(jobfile):
    job=Path(jobfile); data=json.loads(job.read_text(encoding='utf-8')); root=job.parent
    def progress(message,percent):
        tmp=root/'progress.tmp';tmp.write_text(json.dumps(dict(message=message,percent=percent),ensure_ascii=False),encoding='utf-8');os.replace(tmp,root/'progress.json')
    transcript=root/'transcript.json'
    if transcript.exists(): words=json.loads(transcript.read_text(encoding='utf-8'))['words']
    else:
        from faster_whisper import WhisperModel
        progress('음성을 인식할 준비를 하고 있습니다.',2)
        model=WhisperModel(os.environ.get('BOOKSTUDIO_SPEECH_MODEL', str(Path(__file__).parent/'.runtime/models/small')),device='cpu',compute_type='int8',cpu_threads=int(os.environ.get('BOOKSTUDIO_SPEECH_THREADS', '2')))
        segments,info=model.transcribe(str(root/data['sourceFile']),language='ko',word_timestamps=True,vad_filter=True,beam_size=5)
        words=[]
        for seg in segments:
            words.extend(dict(word=w.word,start=w.start,end=w.end,probability=w.probability) for w in (seg.words or []))
            progress('녹음에서 말한 내용을 인식하고 있습니다.',min(90,round(seg.end/data['duration']*90)))
        transcript.write_text(json.dumps(dict(words=words,language=info.language),ensure_ascii=False),encoding='utf-8')
    if not words:raise ValueError('녹음에서 음성을 찾지 못했습니다.')
    progress('실제 PDF 페이지의 원고와 녹음을 대조하고 있습니다.',92)
    rows=align(data['pageTexts'],words,data['duration'])
    (root/'alignment.json').write_text(json.dumps(dict(rows=rows,engine='faster-whisper small / CPU int8',duration=data['duration']),ensure_ascii=False),encoding='utf-8')
    progress('페이지별 구간을 찾았습니다. 미리 듣고 경계를 확인해 주세요.',100)
if __name__=='__main__':
    main(sys.argv[1])