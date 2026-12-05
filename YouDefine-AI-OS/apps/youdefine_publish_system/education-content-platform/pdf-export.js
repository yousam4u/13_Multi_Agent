(function(root){
'use strict';
async function createBookPdf(p,kind,options={}){
 if(!['student','teacher'].includes(kind))throw Error('출력 종류를 다시 선택해 주세요.');
 const drafts=root.YouDefineDraft||(typeof require==='function'?require('./draft.js'):null);drafts.assertReady(p,kind);
 const reading=root.YouDefineReading||(typeof require==='function'?require('./reading.js'):null);
 const layout=reading.layout(p,kind),bodySize=layout.size;
 const highlight=root.YouDefineHighlight||(typeof require==='function'?require('./highlight.js'):null);
 const {PDFDocument,rgb}=options.pdfLib||root.PDFLib,kit=options.fontkit||root.fontkit;
 const bytes=options.fontBytes||await loadFont('./assets/'+reading.fontFile(p));
 const doc=await PDFDocument.create();doc.registerFontkit(kit);const font=await doc.embedFont(bytes,{subset:false}),supported=new Set(font.getCharacterSet());
 const clean=value=>{const t=String(value??'').normalize('NFC').replace(/\r\n?/g,'\n').replace(/\t/g,'    ').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g,'');const missing=[...new Set([...t].filter(c=>c!=='\n'&&!supported.has(c.codePointAt(0))))];if(missing.length)throw Error(`PDF 글꼴이 지원하지 않는 문자(${missing.slice(0,5).join(' ')})가 있습니다. 해당 문자를 바꾼 뒤 다시 저장해 주세요.`);return t;};
 const blue=rgb(26/255,86/255,219/255),ink=rgb(.059,.09,.165),gray=rgb(.38,.43,.51),lineColor=rgb(.88,.9,.93);
 const mm=72/25.4,W=layout.a5?148*mm:595.28,H=layout.a5?210*mm:841.89;
 const inner=layout.a5?layout.inner*mm:54,outer=layout.a5?layout.outer*mm:54;
 const top=layout.a5?layout.top*mm:54,bottom=layout.a5?layout.bottom*mm:62,width=W-inner-outer;
 const leftAt=pageNumber=>pageNumber%2?inner:outer;
 let page,y,left;const pageTexts=[];
 const label=kind==='teacher'?'교사용 지도서':'학생용 교재';doc.setTitle(`${p.title} - ${label}`);doc.setAuthor(p.author||'');doc.setCreator('YouDefine Book Studio');doc.setLanguage('ko-KR');
 function newPage(){page=doc.addPage([W,H]);pageTexts.push([]);left=leftAt(pageTexts.length);y=H-top;}
 function ensure(space){if(y-space<bottom)newPage();}
 function lines(value,size,marks){const rows=[];let row=[];for(const run of highlight.runs(value,marks)){for(const ch of clean(run.text)){if(ch==='\n'){rows.push(row);row=[];continue;}if(row.length&&font.widthOfTextAtSize(row.map(c=>c.ch).join('')+ch,size)>width){rows.push(row);row=[];}row.push({ch,highlight:run.highlight});}}rows.push(row);return rows;}
 function text(value,size=bodySize,color=ink,gap=6,marks=[],leading=layout.leading){for(const row of lines(value,size,marks)){ensure(leading);const content=row.map(c=>c.ch).join('');let start=-1;for(let i=0;i<=row.length;i++){if(i<row.length&&row[i].highlight){if(start<0)start=i;}else if(start>=0){const before=row.slice(0,start).map(c=>c.ch).join('');const through=row.slice(0,i).map(c=>c.ch).join('');const x=font.widthOfTextAtSize(before,size);const right=font.widthOfTextAtSize(through,size);page.drawRectangle({x:left+x,y:y-size-size*.08,width:right-x,height:size*.4,color:rgb(253/255,230/255,138/255)});start=-1;}}if(content)pageTexts[pageTexts.length-1].push(content);if(content)page.drawText(content,{x:left,y:y-size,font,size,color});y-=leading;}y-=gap;}
 function section(title,value,marks=[]){const headingSize=Math.max(16,bodySize+1);ensure(layout.a5?headingSize*1.7+2+2*layout.leading:20*1.7+bodySize*3.4);text(title,headingSize,blue,2,[],headingSize*1.7);text(value||' ',bodySize,ink,12,marks);}

 async function illustration(l,intro=''){
  if(!l.image)return;
  if(!reading.validImage(l.image))throw Error('그림 데이터 형식이 올바르지 않습니다. 그림을 다시 올려 주세요.');
  let embedded;try{embedded=await(l.image.src.startsWith('data:image/png')?doc.embedPng(l.image.src):doc.embedJpg(l.image.src));}catch{throw Error('PDF에 넣을 그림을 읽지 못했습니다. 그림을 다시 올려 주세요.');}
  const h=embedded.height*width/embedded.width,capacity=H-top-bottom;
  const captionRows=l.image.caption?lines(l.image.caption,12,[]):[],captionHeight=captionRows.length*20.4+22;
  const introHeight=intro?lines(intro,bodySize,[]).length*layout.leading+6:0;
  if(h+captionHeight+introHeight<=capacity)ensure(h+captionHeight+introHeight);
  else if(y<H-top)newPage();
  if(intro)text(intro);
  if(h+captionHeight<=y-bottom){page.drawImage(embedded,{x:left,y:y-h,width,height:h});y-=h;}
  else{
   // Clip successive full-width views of the same image; every source row is retained.
   const source=await PDFDocument.create(),sourcePage=source.addPage([width,h]);
   const im=await(l.image.src.startsWith('data:image/png')?source.embedPng(l.image.src):source.embedJpg(l.image.src));
   sourcePage.drawImage(im,{x:0,y:0,width,height:h});await source.flush();
   let offset=0;
   while(offset<h-.001){
    let available=y-bottom,remaining=h-offset;
    if(available<40){newPage();available=y-bottom;}
    let slice=Math.min(remaining,available);
    if(remaining<=available&&remaining+captionHeight>available)slice=remaining/2;
    const part=await doc.embedPage(sourcePage,{left:0,bottom:h-offset-slice,right:width,top:h-offset});
    page.drawPage(part,{x:left,y:y-slice,width,height:slice});y-=slice;offset+=slice;
    if(offset<h-.001)newPage();
   }
  }
  y-=10;
  for(const row of captionRows){const content=row.map(c=>c.ch).join('');ensure(20.4);if(content){pageTexts[pageTexts.length-1].push(content);page.drawText(content,{x:left+(width-font.widthOfTextAtSize(content,12))/2,y:y-12,font,size:12,color:gray});}y-=20.4;}y-=12;
 }
 async function captures(l){const images=l.screenshots||[];if(!images.length&&l.captureIntro)text(l.captureIntro);for(let i=0;i<images.length;i++)await illustration({image:images[i]},i===0?l.captureIntro||'':'');}
 function answerSpace(){ensure(108);for(let i=0;i<4;i++){y-=23;page.drawLine({start:{x:left,y},end:{x:left+width,y},thickness:.5,color:lineColor});}y-=16;}
 async function drawCover(back=false){
  newPage();const scaleY=H/841.89;const c=reading.cover(p),mint=c.theme==='mint',accent=mint?rgb(.03,.5,.46):blue;
  page.drawRectangle({x:0,y:0,width:W,height:H,color:mint?rgb(.925,.984,.961):rgb(.929,.965,1)});
  page.drawRectangle({x:0,y:H-18,width:W,height:18,color:accent});
  function box(value,top,size,maxHeight,color=ink){top*=scaleY;maxHeight*=scaleY;size*=scaleY;let rows=lines(value,size,[]);while((rows.length*size*1.4>maxHeight||(rows.length>1&&rows[rows.length-1].length<3))&&size>7){size-=.5;rows=lines(value,size,[]);}if(rows.length*size*1.4>maxHeight)throw Error('표지 문구가 너무 깁니다. 표지 소개를 줄여 주세요.');pageTexts[pageTexts.length-1].push(clean(value));let yy=top;for(const row of rows){page.drawText(row.map(x=>x.ch).join(''),{x:left,y:yy-size,size,font,color});yy-=size*1.4;}}
  box(back?'EXPLORE · CREATE · GROW':label,841.89-75,12,32,accent);
  box(back?c.closing:p.title,841.89-135,32,145);
  box(back?c.backText:c.subtitle,841.89-300,14,145,gray);
  if(back){box(p.lessons.map((l,i)=>`${String(i+1).padStart(2,'0')} · ${l.title}`).join('\n'),841.89-475,13,210,ink);}
  else {const im=reading.coverImage(p);if(im){const embedded=await(im.src.startsWith('data:image/png')?doc.embedPng(im.src):doc.embedJpg(im.src));const scale=Math.min(width/embedded.width,(220*scaleY)/embedded.height);const w=embedded.width*scale,h=embedded.height*scale;page.drawImage(embedded,{x:left+(width-w)/2,y:170*scaleY+(220*scaleY-h)/2,width:w,height:h});}box(`${p.grade} · ${p.month||''} · ${p.lessons.length}차시`,145,11,40,gray);}
  box(p.author||'',90,12,40,accent);
 }
 await drawCover();
 for(let i=0;i<p.lessons.length;i++){const l=p.lessons[i];newPage();text(`LESSON ${String(i+1).padStart(2,'0')} · ${p.minutes}분`,10,blue,12,[],17);text(l.title,22,blue,14,l.highlights?.title,37.4);section('학습 목표',l.goal,l.highlights?.goal);section('함께 알아봐요',l.body,l.highlights?.body);if(l.imageOrder==='screenshots-first'){await captures(l);await illustration(l);}else{await illustration(l);await captures(l);}section('직접 해 봐요',l.activity,l.highlights?.activity);answerSpace();section('배움을 돌아봐요',l.reflection,l.highlights?.reflection);if(kind==='teacher')section('교사용 지도·정답·해설',l.teacher,l.highlights?.teacher);}
 if(kind==='teacher'&&p.source){newPage();text('강사용 참고 자료',22,blue,18,[],37.4);text(p.source);}
 await drawCover(true);
 const pages=doc.getPages();for(let i=1;i<pages.length-1;i++)pages[i].drawText(`${label} · ${i+1} / ${pages.length}`,{x:leftAt(i+1),y:layout.a5?10*mm:30,size:9,font,color:gray});
 return {bytes:await doc.save(),pages:pages.length,pageTexts:pageTexts.map(rows=>rows.join("\n"))};
}
const cache=new Map();async function loadFont(url){if(!cache.has(url))cache.set(url,(async()=>{const res=await fetch(url,{signal:AbortSignal.timeout(20000)});if(!res.ok)throw Error('PDF 글꼴 파일을 읽지 못했습니다. 새로고침 후 다시 시도해 주세요.');return new Uint8Array(await res.arrayBuffer());})());try{return await cache.get(url);}catch(e){cache.delete(url);throw e;}}
root.YouDefinePDF={createBookPdf};if(typeof module!=='undefined')module.exports={createBookPdf};
})(typeof window!=='undefined'?window:globalThis);



