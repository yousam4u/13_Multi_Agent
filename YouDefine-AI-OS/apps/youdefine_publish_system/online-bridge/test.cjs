'use strict';
const assert=require('node:assert/strict'),http=require('node:http');const {createBridge}=require('./server.cjs');
(async()=>{
 let calls=0,lastHeaders;const upstream=http.createServer((req,res)=>{calls++;lastHeaders=req.headers;if(req.url==='/')res.end('<html><head></head><body>Book</body></html>');else if(req.url==='/ux.js'){res.setHeader('content-type','text/javascript');res.end("fetch('/api/status'); const maximum=200*1024*1024; // 200MB");}else {res.setHeader('content-type','application/json');res.end(JSON.stringify({ok:true,path:req.url}));}});await new Promise(r=>upstream.listen(0,'127.0.0.1',r));
 const config={prefix:'/bookstudio',publicOrigin:'https://youdefine.kr',upstreamPort:upstream.address().port};
 const bridge=createBridge(config,{authenticate:async req=>req.headers.cookie==='test=owner'?{allowed:true,id:'owner'}:req.headers.cookie==='test=other'?{allowed:false}:null});await new Promise(r=>bridge.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+bridge.address().port;
 try{
 for(const route of ['/bookstudio/','/bookstudio/api/project-library','/bookstudio/assets/image.png','/bookstudio/api/audio/file?id=x']){const r=await fetch(base+route);assert.equal(r.status,401);assert.match(r.headers.get('cache-control'),/no-store/);}assert.equal(calls,0);
 assert.equal((await fetch(base+'/bookstudio/api/ai-audio/start',{method:'POST',headers:{origin:'https://youdefine.kr'}})).status,401);assert.equal(calls,0);
 assert.equal((await fetch(base+'/bookstudio/',{headers:{cookie:'test=other'}})).status,403);assert.equal(calls,0);
 assert.equal((await fetch(base+'/bookstudio/api/test',{method:'POST',headers:{cookie:'test=owner',origin:'https://evil.example'}})).status,403);assert.equal(calls,0);
 let r=await fetch(base+'/bookstudio',{redirect:'manual',headers:{cookie:'test=owner'}});assert.equal(r.status,307);assert.equal(r.headers.get('location'),'/bookstudio/');
 r=await fetch(base+'/bookstudio/ux.js',{headers:{cookie:'test=owner'}});const js=await r.text();assert(js.includes('/bookstudio/api/status'));assert(js.includes('90*1024*1024'));assert(!lastHeaders.cookie);
 r=await fetch(base+'/bookstudio/api/check?x=1',{method:'POST',headers:{cookie:'test=owner',origin:'https://youdefine.kr','content-type':'application/json'},body:'{}'});assert.equal(r.status,200);assert.equal(lastHeaders.origin,'http://127.0.0.1:'+config.upstreamPort);assert.equal((await r.json()).path,'/api/check?x=1');
 assert.equal((await fetch(base+'/api/project-library',{headers:{cookie:'test=owner'}})).status,404);
 const real=createBridge({...config,supabaseUrl:'https://invalid.supabase.co',supabaseAnonKey:'test',ownerEmail:'owner@example.com'});await new Promise(r=>real.listen(0,'127.0.0.1',r));assert.equal((await fetch('http://127.0.0.1:'+real.address().port+'/bookstudio/api/project-library')).status,401);await new Promise(r=>real.close(r));
 console.log('PASS owner gate; anonymous API/files blocked; other user denied; cross-site POST denied; path and API rewriting; no upstream auth leak; no paid calls');
 }finally{await new Promise(r=>bridge.close(r));await new Promise(r=>upstream.close(r));}
})().catch(e=>{console.error(e);process.exitCode=1;});
