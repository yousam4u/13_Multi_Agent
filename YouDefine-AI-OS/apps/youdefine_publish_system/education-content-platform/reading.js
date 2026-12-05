(function(root){
 const profiles={
 low:{label:'초등 1–2학년',size:16,min:250,max:400,target:1300,rule:'짧은 문장과 일상적인 낱말을 사용하고 한 문장에 한 가지 뜻만 담으세요. 구체적인 그림과 순서 그림으로 이해를 도우세요.'},
 middle:{label:'초등 3–4학년',size:14,min:400,max:650,target:2100,rule:'쉬운 설명 뒤에 구체적인 예시를 제시하세요. 과정과 이유를 짧게 연결하고 어려운 낱말은 풀어 쓰세요.'},
 upper:{label:'초등 5–6학년',size:13.5,min:600,max:850,target:2900,rule:'개념과 비교, 원인과 결과를 설명하되 새로운 용어는 정의하세요. 스스로 생각하는 질문을 포함하세요.'},
 secondary:{label:'중학생 이상',size:12.5,min:800,max:1100,target:3800,rule:'핵심 개념, 근거, 적용 사례를 연결하세요. 도표나 구조도로 관계를 정리할 수 있도록 작성하세요.'}
 };
 function get(p={}){if(Object.hasOwn(profiles,p.readingLevel))return profiles[p.readingLevel];const g=p.grade||'';if(/중|고등|성인/.test(g))return profiles.secondary;if(/[1１2２]/.test(g))return profiles.low;if(/[5５6６]/.test(g))return profiles.upper;return profiles.middle;}
 function key(p){return Object.keys(profiles).find(k=>profiles[k]===get(p));}
 function validImage(x){return !!x&&typeof x.src==='string'&&x.src.length<=280000&&/^data:image\/(jpeg|png);base64,[A-Za-z0-9+/]+=*$/.test(x.src)&&typeof x.caption==='string'&&x.caption.length<=300&&typeof x.alt==='string'&&x.alt.length<=500;}
 function cover(p){const c=p.cover||{};return {theme:c.theme==='mint'?'mint':'blue',subtitle:typeof c.subtitle==='string'?c.subtitle:(p.topic||''),backText:typeof c.backText==='string'?c.backText:(p.topic||'배운 내용을 직접 해 보고, 나의 생각으로 정리해 보세요.'),closing:typeof c.closing==='string'?c.closing:'함께 탐험하고, 나의 가능성을 발견해요.',imageLesson:Number.isInteger(c.imageLesson)?c.imageLesson:0};}
 function coverImage(p){const c=cover(p);return c.imageLesson>=0&&validImage(p.lessons?.[c.imageLesson]?.image)?p.lessons[c.imageLesson].image:null;}
 const api={profiles,get,key,validImage,cover,coverImage};root.YouDefineReading=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);

