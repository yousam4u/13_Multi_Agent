(function(root){
'use strict';
const fields=['body','activity','reflection','teacher'];
const marker=/\[강사 작성\]/;
function needs(value){return !String(value||'').trim()||marker.test(value);}
function clean(value){return String(value||'').split('\n').filter(line=>!marker.test(line)).join('\n').trim();}
function snippets(p,l){
 const tokens=[...new Set((l.title+' '+l.goal).match(/[가-힣A-Za-z]{2,}/g)||[])].filter(t=>!['차시','활동','있다','한다','수업','학습','목표'].includes(t));
 return String(p.source||'').split(/\n\s*\n/).map((text,index)=>({text:text.trim(),index,score:tokens.reduce((n,t)=>n+(text.includes(t)?1:0),0)})).filter(x=>x.score>0&&!/정답|해설|평가|강사 준비|코드[:：]|잠금 코드/.test(x.text)&&!marker.test(x.text)).sort((a,b)=>b.score-a.score||a.index-b.index).slice(0,2).sort((a,b)=>a.index-b.index).map(x=>x.text).join('\n\n').slice(0,3500);
}
function generated(p,l){
 const excerpt=snippets(p,l),title=l.title||p.topic||'이번 활동',goal=l.goal||p.aiObjective||'관찰한 내용을 근거와 함께 설명하기';
 const activitySteps=/방법|순서|활동|진행|분[:：]/.test(excerpt)?excerpt.split(/\n|(?<=[.!?])\s+/).map(x=>x.trim()).filter(x=>/선택|기록|이동|읽|듣|설명|나누|찾|만들|확인|정리|발표|준비|입력|접속|참여|작성/.test(x)&&x.length>12&&!/^[【#]|정답|해설|자료.*없/.test(x)).slice(0,6):[];
 const concreteActivity=activitySteps.length>=2?'제공 자료를 바탕으로 한 활동 순서 초안\n'+activitySteps.map((x,i)=>`${i+1}. ${x.replace(/^\d+[.)]\s*/,'')}`).join('\n')+'\n'+`${activitySteps.length+1}. 활동 결과와 그 근거를 기록하고 오늘의 목표와 연결해 설명합니다.`:null;
 const note=excerpt?'제공 자료에서 관련 문단을 발췌했습니다. 학습자 수준과 자료의 정확성을 검토하세요.':'관련 개념을 설명할 자료가 부족합니다. 아래 내용은 목표를 바탕으로 구성한 탐구 활동 초안이며, 전문 개념·정답·수치는 추가 자료로 확인해야 합니다.';
 return {body:excerpt?`이번 활동의 목표\n${goal}\n\n제공 자료에서 살펴볼 내용\n${excerpt}\n\n자료의 핵심 표현을 찾아 자신의 말로 설명하고, 설명의 근거가 되는 문장을 함께 짚어 봅시다.`:`이번 활동에서는 ‘${title}’을 살펴봅니다. 목표는 다음과 같습니다.\n${goal}\n\n관찰한 사실과 자신의 생각을 구분해 기록해 봅시다. 관찰은 자료에서 실제로 보거나 읽은 내용이고, 생각은 그 내용을 보고 자신이 해석한 것입니다.\n기록 예시: “자료에서 확인한 내용은 ___입니다. 이를 보고 ___라고 생각했습니다. 근거는 ___입니다.”\n\n자료 확인: 구체적인 개념 설명과 사례는 수업 자료를 확인한 뒤 보완합니다.`,activity:concreteActivity||`1. ‘${title}’의 목표를 읽고 오늘 확인할 질문을 한 문장으로 정합니다.\n2. ${excerpt?'위의 제공 자료를 읽고':'선생님이 준비한 자료를 살펴보고'} 질문과 관련된 표현이나 장면을 찾습니다. 자료가 없으면 먼저 필요한 자료의 종류를 정합니다.\n3. 찾은 내용과 자신의 해석을 구분하여 활동지에 기록합니다. 기록 예시: “확인한 내용 ___ / 나의 생각 ___ / 근거 ___”.\n4. 짝에게 기록을 설명하고, 서로 근거가 충분한지 질문합니다. 확인하지 못한 내용에는 ‘추가 확인’이라고 적습니다.\n5. 의견을 반영해 기록을 고친 뒤 오늘 목표에 도달했는지 확인합니다.`,reflection:`오늘 확인한 내용과 그 근거를 한 가지씩 적어 봅시다.\n처음 생각과 달라진 점은 무엇인가요?\n다음에 더 확인하고 싶은 질문은 무엇인가요?`,teacher:`목표: ${goal}\n준비물: ${p.tools||'관련 수업 자료와 기록 도구'}\n진행: 목표 확인 → 자료 관찰 → 근거 기록 → 짝과 검토 → 수정 및 성찰. 수업 시간 ${p.minutes||''}분에 맞춰 단계별 시간을 조정합니다.\n관찰 기준: 목표와 관련된 내용을 찾는지, 자료와 해석을 구분하는지, 근거를 설명하는지 확인합니다.\n검토 사항: ${note}`,note};
}
function isLegacy(field,value,l){
 const compact=s=>String(s||'').replace(/\s/g,'');
 if(field==='body'){const rest=clean(value);return !rest||compact(rest)===compact(`오늘의 주제는 ‘${l.title}’입니다.\n학습 목표\n${l.goal}`);}
 if(field==='activity')return compact(clean(value))===compact('1. 오늘의 목표를 읽고 알고 있는 내용을 이야기해 봅시다.\n3. 활동 결과를 아래에 기록해 봅시다.');
 return !clean(value);
}
function propose(p,saved,index){
 const changes=[],notes=[];
 p.lessons.forEach((l,i)=>{if(index!==undefined&&i!==index)return;const fallback=generated(p,l);const prior=saved?.id===p.id?saved.lessons.find(x=>x.title===l.title):null;
 for(const field of fields){const before=l[field]||'';if(!needs(before))continue;const reusable=prior?.[field]&&!needs(prior[field]);let content=reusable?prior[field]:fallback[field];
 if(before.trim()&&!isLegacy(field,before,l)){let inserted=false;content=before.split('\n').map(line=>{if(!marker.test(line))return line;if(inserted)return '';inserted=true;return content;}).join('\n').trim();}
 if(content.length>20000){notes.push(`${i+1}차시: 보완 결과가 길어 직접 수정이 필요합니다.`);continue;}
 changes.push({index:i,field,before,after:content,source:reusable?'같은 교재의 폴더 보관 원고':'제목·목표·제공 자료 기반 무료 초안'});
 }
 if(changes.some(c=>c.index===i&&c.source.includes('무료')))notes.push(`${i+1}차시: ${fallback.note}`);
 });return {changes,notes:[...new Set(notes)]};
}
function apply(p,proposal){for(const c of proposal.changes){if(p.lessons[c.index][c.field]!==c.before)throw Error('원고가 변경되어 초안을 다시 확인해야 합니다.');}for(const c of proposal.changes){p.lessons[c.index][c.field]=c.after;if(p.lessons[c.index].highlights)delete p.lessons[c.index].highlights[c.field];}p.draftNotes=proposal.notes;p.draftMethod='local-source-v1';return p;}
function assertReady(p,kind){const required=kind==='teacher'?fields:fields.filter(k=>k!=='teacher');for(let i=0;i<p.lessons.length;i++)for(const k of required)if(needs(p.lessons[i][k]))throw Error(`${i+1}차시의 미완성 원고를 먼저 보완해 주세요. ‘빈칸·안내문 자동 채우기’ 또는 ‘본문 수정’을 사용할 수 있습니다.`);}
function narration(p){assertReady(p,'student');return [p.title,...p.lessons.map((l,i)=>[`${i+1}차시. ${l.title}`,l.goal,l.body,l.captureIntro,l.activity,l.reflection].filter(Boolean).join('\n\n'))].join('\n\n');}
const api={fields,needs,clean,generated,propose,apply,assertReady,narration};root.YouDefineDraft=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);