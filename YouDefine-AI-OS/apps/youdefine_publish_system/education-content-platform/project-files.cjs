'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const reading=require('./reading.js');
const ROOT=path.resolve(process.env.BOOKSTUDIO_PROJECTS||path.join(__dirname,'../projects'));
function validate(p){if(!p||typeof p.id!=='string'||!p.id||p.id.length>200||typeof p.title!=='string'||p.title.length>200||!Array.isArray(p.lessons)||(p.lessons.length<1||p.lessons.length>12))throw Error('프로젝트 형식을 확인해 주세요.');for(const k of ['grade','topic','author','month','tools','source'])if(typeof p[k]!=='string'||p[k].length>50000)throw Error('원고 형식이 올바르지 않습니다.');for(const l of p.lessons){if(l.screenshots!==undefined&&(!Array.isArray(l.screenshots)||l.screenshots.length>6||l.screenshots.some(x=>!reading.validImage(x))))throw Error("화면 캡처 형식을 확인해 주세요.");for(const k of ['title','goal','body','activity','reflection','teacher'])if(typeof l[k]!=='string'||l[k].length>50000)throw Error('차시 원고를 확인해 주세요.');if(l.image&&!reading.validImage(l.image))throw Error('그림 형식이 올바르지 않습니다.');}if(p.cover){for(const k of ['subtitle','backText','closing'])if(p.cover[k]!==undefined&&(typeof p.cover[k]!=='string'||p.cover[k].length>600))throw Error('표지 문구를 확인해 주세요.');}return p;}
async function writeProject(p,root=ROOT,settings={}){validate(p);
 let student,teacher,front,back;
 if(!settings.auto&&!settings.checkpoint){
 const {createBookPdf}=require('./pdf-export.js'),pdfLib=require('./vendor/pdf-lib.min.js');
 const options={pdfLib,fontkit:require('./vendor/fontkit.umd.min.js'),fontBytes:fs.readFileSync(path.join(__dirname,'assets',reading.fontFile(p)))};
 student=await createBookPdf(p,'student',options),teacher=await createBookPdf(p,'teacher',options);
 const src=await pdfLib.PDFDocument.load(student.bytes);async function single(i){const d=await pdfLib.PDFDocument.create();d.addPage((await d.copyPages(src,[i]))[0]);return d.save();}
 front=await single(0),back=await single(src.getPageCount()-1);
 }
 const suffix='--'+crypto.createHash('sha256').update(p.id).digest('hex').slice(0,12);
 fs.mkdirSync(root,{recursive:true});const name=fs.readdirSync(root,{withFileTypes:true}).find(d=>d.isDirectory()&&d.name.endsWith(suffix))?.name||(p.title||'제목 없는 교재').replace(/[<>:"/\\|?*\x00-\x1f]/g,'_').replace(/[. ]+$/g,'').slice(0,70)+suffix;
 const dir=path.join(root,name);for(const sub of ['원고','이미지','표지','출력','백업'])fs.mkdirSync(path.join(dir,sub),{recursive:true});
 if(settings.checkpoint){const checkpoint=path.join(dir,'백업','수정전-'+new Date().toISOString().replace(/[:.]/g,'-')+'-'+crypto.randomBytes(4).toString('hex')+'.json');fs.writeFileSync(checkpoint,JSON.stringify({version:1,projects:[p]},null,2),{flag:'wx'});return {checkpoint:true,folder:dir};}
 const current=path.join(dir,'현재원본.json');
 const prior=fs.existsSync(current)?JSON.parse(fs.readFileSync(current,'utf8')):null;
 const comparable=x=>{const v=structuredClone(x);delete v.updated;delete v.reviewed;return JSON.stringify(v);};
 if(settings.auto&&prior&&comparable(prior)===comparable(p))return {folder:dir,unchanged:true};
 if(prior&&Date.parse(prior.updated)>Date.parse(p.updated))throw Error('폴더에 더 최신 원고가 있습니다. 다른 탭의 저장 상태를 확인해 주세요.');
 const stamp=new Date().toISOString().replace(/[:.]/g,'-')+'-'+crypto.randomBytes(3).toString('hex');
 if(fs.existsSync(path.join(dir,'프로젝트.json'))){const previous=path.join(dir,'백업',stamp+'-이전버전');fs.mkdirSync(previous,{recursive:true});for(const name of ['프로젝트.json','현재원본.json','원고','이미지','표지','출력']){const source=path.join(dir,name);if(fs.existsSync(source))fs.cpSync(source,path.join(previous,name),{recursive:true});}}
 fs.writeFileSync(path.join(dir,'백업',stamp+'.json'),JSON.stringify({version:1,projects:[p]},null,2));
 const manifest=structuredClone(p);for(let i=0;i<p.lessons.length;i++){const l=p.lessons[i],n=String(i+1).padStart(2,'0');fs.writeFileSync(path.join(dir,'원고',n+'차시.md'),`# ${l.title}\n\n## 학습 목표\n${l.goal}\n\n## 개념 설명·예시\n${l.body}\n\n## 실습·활동 안내\n${l.activity}\n\n## 복습·자기평가\n${l.reflection}\n`);fs.writeFileSync(path.join(dir,'원고',n+'차시_교사용.md'),`# ${l.title}\n\n${l.teacher}\n`);if(l.image){const ext=l.image.src.startsWith('data:image/png')?'png':'jpg',file=`이미지/${n}차시.${ext}`;fs.writeFileSync(path.join(dir,file),Buffer.from(l.image.src.split(',')[1],'base64'));manifest.lessons[i].image={...l.image,src:file};}}
 for(let i=0;i<p.lessons.length;i++){for(let j=0;j<(p.lessons[i].screenshots||[]).length;j++){const im=p.lessons[i].screenshots[j],file=`이미지/${String(i+1).padStart(2,'0')}차시_캡처${j+1}.${im.src.startsWith('data:image/png')?'png':'jpg'}`;fs.writeFileSync(path.join(dir,file),Buffer.from(im.src.split(',')[1],'base64'));manifest.lessons[i].screenshots[j].src=file;}}
 fs.writeFileSync(path.join(dir,'원고','검토지원.md'),p.reviewSupport||'');
 fs.writeFileSync(path.join(dir,'원고','강사용_참고자료.md'),p.source||'');
 manifest.folderStatus={savedAt:new Date().toISOString(),pdfNeedsRefresh:!!settings.auto};fs.writeFileSync(path.join(dir,'프로젝트.json'),JSON.stringify(manifest,null,2));fs.writeFileSync(current,JSON.stringify(p,null,2));fs.writeFileSync(path.join(dir,'표지','표지설정.json'),JSON.stringify(reading.cover(p),null,2));
 if(!settings.auto)for(const [file,bytes] of [['출력/학생용_초안.pdf',student.bytes],['출력/교사용_초안.pdf',teacher.bytes],['표지/앞표지.pdf',front],['표지/뒷표지.pdf',back]])fs.writeFileSync(path.join(dir,file),bytes);
 fs.writeFileSync(path.join(dir,'읽어주세요.md'),'# 프로젝트 자료\n\n원고와 이미지는 차시 번호로 연결됩니다. 프로젝트.json은 상대 경로를 사용하는 파일 목록입니다. 앱 복원에는 백업 폴더의 JSON을 사용하세요.\n\n브라우저 원고·이미지는 입력을 멈춘 뒤 자동 저장됩니다. 이전 원고·이미지·표지·출력은 백업의 이전버전 폴더에 보관됩니다. 자동 저장 시 PDF는 다시 생성하지 않으며 폴더 저장 버튼으로 PDF까지 갱신할 수 있습니다. 폴더 파일을 직접 수정해도 브라우저에 자동 반영되지는 않습니다. 다시 폴더 저장하면 원고·표지·출력 파일이 갱신됩니다. 삭제된 그림의 이전 파일은 보존될 수 있으므로 현재 연결은 프로젝트.json을 기준으로 확인하세요. 앱 프로젝트 삭제는 이 폴더를 삭제하지 않습니다.\n\n출력 PDF는 검토용 초안이며 최종 교재 검토를 대신하지 않습니다.\n');
 return {folder:dir,pages:student?.pages,pdfNeedsRefresh:!!settings.auto};
}
const saving=new Map();
function saveProject(p,root=ROOT,settings={}){const key=path.resolve(root)+'/'+p.id,snapshot=structuredClone(p);const previous=saving.get(key)||Promise.resolve();const next=previous.catch(()=>{}).then(()=>writeProject(snapshot,root,settings));saving.set(key,next);next.finally(()=>{if(saving.get(key)===next)saving.delete(key);}).catch(()=>{});return next;}
module.exports={saveProject,validate,ROOT};
function listProjects(root=ROOT){const projects=[],errors=[];if(!fs.existsSync(root))return {projects,errors};for(const d of fs.readdirSync(root,{withFileTypes:true})){if(!d.isDirectory()||d.isSymbolicLink())continue;const file=path.join(root,d.name,'현재원본.json');if(!fs.existsSync(file))continue;try{projects.push(validate(JSON.parse(fs.readFileSync(file,'utf8'))));}catch{errors.push(d.name);}}return {projects,errors};}
module.exports.listProjects=listProjects;

// Avoid blocking the web server while a remote filesystem enumerates projects.
async function listProjectsAsync(root=ROOT){
 const io=fs.promises,projects=[],errors=[];
 let dirs;try{dirs=await io.readdir(root,{withFileTypes:true});}catch(e){if(e.code==='ENOENT')return {projects,errors};throw e;}
 const candidates=dirs.filter(d=>d.isDirectory()&&!d.isSymbolicLink()&&/--[a-f0-9]{12}$/.test(d.name));
 for(let i=0;i<candidates.length;i+=4){await Promise.all(candidates.slice(i,i+4).map(async d=>{
  try{const dir=path.join(root,d.name);if(!(await io.readdir(dir)).includes('현재원본.json'))return;
   projects.push(validate(JSON.parse(await io.readFile(path.join(dir,'현재원본.json'),'utf8'))));
  }catch{errors.push(d.name);}
 }));}
 return {projects,errors};
}
module.exports.listProjectsAsync=listProjectsAsync;
