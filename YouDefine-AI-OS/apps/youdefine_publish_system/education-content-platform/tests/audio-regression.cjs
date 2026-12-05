'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const audio=require('../audio.cjs'),projects=require('../project-files.cjs');
(async()=>{
 const id='audio-test-'+crypto.randomUUID();const p={id,title:'오디오 회귀 검증',grade:'성인',topic:'음성 검증',author:'',month:'',tools:'',source:'',minutes:40,built:true,updated:new Date().toISOString(),lessons:[{title:'테스트',goal:'확인',body:'원본은 그대로 보존합니다.',activity:'',reflection:'',teacher:'교사 전용'}]};
 const {folder}=await projects.saveProject(p,undefined,{auto:true});const original=fs.readFileSync(path.join(folder,'현재원본.json'));
 const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
 try{
 const voices=await audio.voices();assert(voices.some(v=>v.language==='ko-KR'));assert(voices.some(v=>v.language==='en-US'));
 await assert.rejects(audio.preview({projectId:id,text:'테스트',voice:'not-a-voice'}));
 await assert.rejects(audio.preview({projectId:id,text:'x'.repeat(30001),voice:voices[0].id}));
 const first=await audio.preview({projectId:id,text:'안녕하세요. 선택한 한국어 목소리입니다.',voice:voices.find(v=>v.language==='ko-KR').id});
 const saved=audio.save({projectId:id,id:first.id});assert.equal(saved.sha256,first.sha256);
 const before=fs.readFileSync(path.join(saved.folder,first.id+'.wav'));assert.equal(hash(before),first.sha256);assert.equal(before.toString('ascii',0,4),'RIFF');
 const second=await audio.preview({projectId:id,text:'Hello. This is the selected English voice.',voice:voices.find(v=>v.language==='en-US').id});audio.save({projectId:id,id:second.id});assert.notEqual(first.id,second.id);assert.notEqual(first.sha256,second.sha256);assert.equal(audio.list(id).length,2);assert.equal(hash(fs.readFileSync(path.join(saved.folder,first.id+'.wav'))),first.sha256);assert.equal(fs.readFileSync(path.join(folder,'현재원본.json')).compare(original),0);
 audio.save({projectId:id,id:first.id});assert.equal(audio.list(id).length,2);
 assert.throws(()=>audio.save({projectId:id,id:'../outside'}));
 const result={passed:true,voices:voices.map(v=>v.id),checks:['real WAV for both voices','preview/saved SHA256','immutable prior version','idempotent save','source unchanged','invalid voice and size rejected','path rejection']};
 fs.writeFileSync(path.join(folder,'검증결과.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
 }finally{const dest=path.resolve(__dirname,'../../archive/테스트산출물',id);assert(folder.startsWith(projects.ROOT+path.sep));fs.mkdirSync(path.dirname(dest),{recursive:true});fs.renameSync(folder,dest);}
})().catch(e=>{console.error(e);process.exitCode=1;});