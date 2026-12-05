'use strict';
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const {createServerClient,parseCookieHeader,serializeCookieHeader}=require('@supabase/ssr');
function authenticator(config){return async(req,res)=>{
 const updates=[];const cookies=parseCookieHeader(req.headers.cookie||'');
 if(!cookies.some(c=>c.name.startsWith('sb-')))return null;
 const client=createServerClient(config.supabaseUrl,config.supabaseAnonKey,{global:{fetch:(url,options)=>fetch(url,{...options,signal:AbortSignal.timeout(10000)})},cookies:{getAll:()=>cookies,setAll:items=>updates.push(...items)}});
 const {data:{user},error}=await client.auth.getUser();
 if(updates.length)res.setHeader('set-cookie',updates.map(({name,value,options})=>serializeCookieHeader(name,value,{...options,secure:true,sameSite:'lax',path:'/'})));
 if(error||!user)return null;
 if(!user.email_confirmed_at||user.email?.toLowerCase()!==config.ownerEmail.toLowerCase())return {allowed:false};
 const {data:profile,error:roleError}=await client.from('profiles').select('role').eq('user_id',user.id).maybeSingle();
 if(roleError)throw Error('권한 확인 실패');
 return {allowed:['admin','super_admin'].includes(profile?.role),id:user.id};
};}
const page=(title,body)=>`<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} · Book Studio</title><style>body{font:17px/1.7 system-ui,sans-serif;background:#f5f8ff;color:#152845;margin:0;padding:10vh 24px}main{max-width:620px;margin:auto;background:white;padding:36px;border-radius:20px}a{display:inline-block;color:#1a56db;margin:12px 18px 0 0}h1{font-size:28px}</style><main><h1>${title}</h1>${body}</main></html>`;
const loginPage=page('내 Book Studio 로그인','<p>현재는 운영자 본인만 사용하는 작업실입니다.</p><p>기존 YouDefine 계정으로 로그인하세요. 로그인 창을 닫고 아래 ‘작업실 열기’를 누르면 이어서 사용할 수 있습니다.</p><a href="/admin/login" target="_blank" rel="noopener">YouDefine 로그인</a><a href="/bookstudio/">작업실 열기</a><p>승인된 본인 계정으로만 교재와 음성 자료에 접근할 수 있습니다.</p>');
function createBridge(config,{authenticate=authenticator(config)}={}){
 const prefix=config.prefix,publicOrigin=config.publicOrigin;
 const server=http.createServer(async(req,res)=>{
  if(config.cloud)res.setHeader('x-bookstudio-runtime','tencent');res.setHeader('cache-control','private, no-store, max-age=0');res.setHeader('x-content-type-options','nosniff');res.setHeader('x-frame-options','DENY');res.setHeader('referrer-policy','same-origin');res.setHeader('x-robots-tag','noindex, nofollow');
  const send=(status,body,type='text/html; charset=utf-8')=>{res.writeHead(status,{'content-type':type});res.end(body);};
  try{
   const url=new URL(req.url,'http://localhost');
   if(![prefix,prefix+'/'].includes(url.pathname)&&!url.pathname.startsWith(prefix+'/'))return send(404,'Not found','text/plain');
   if(!['GET','HEAD','POST'].includes(req.method))return send(405,'Method not allowed','text/plain');
   if(req.method==='POST'&&(req.headers.origin!==publicOrigin||req.headers['sec-fetch-site']==='cross-site'))return send(403,JSON.stringify({error:'현재 Book Studio 화면에서 다시 요청해 주세요.'}),'application/json');
   const user=await authenticate(req,res);
   if(!user){if(url.pathname.includes('/api/')||req.method!=='GET')return send(401,JSON.stringify({error:'YouDefine에 로그인한 뒤 Book Studio를 다시 열어 주세요.'}),'application/json');return send(401,loginPage);}
   if(!user.allowed)return send(403,url.pathname.includes('/api/')?JSON.stringify({error:'현재는 운영자 본인만 사용할 수 있습니다.'}):page('접근 권한이 없습니다','<p>현재는 운영자 본인만 사용할 수 있습니다.</p>'),url.pathname.includes('/api/')?'application/json':'text/html; charset=utf-8');
   if(url.pathname===prefix){res.writeHead(307,{location:prefix+'/'+url.search});return res.end();}
   const upstreamPath=url.pathname.slice(prefix.length)||'/';
   if(/%2f|%5c|%2e/i.test(req.url)||upstreamPath.includes('\\')||upstreamPath.startsWith('//'))return send(400,'Invalid path','text/plain');
   const headers={host:`127.0.0.1:${config.upstreamPort}`};
   for(const key of ['content-type','content-length','range','if-range'])if(req.headers[key])headers[key]=req.headers[key];
   if(req.method==='POST')headers.origin=`http://${headers.host}`;
   const proxy=http.request({hostname:'127.0.0.1',port:config.upstreamPort,path:upstreamPath+url.search,method:req.method,headers,timeout:250000},up=>{
    const type=String(up.headers['content-type']||'application/octet-stream');
    const transform=upstreamPath==='/'||upstreamPath==='/index.html'||(/^\/[\w-]+\.js$/.test(upstreamPath));
    for(const key of ['content-type','content-disposition','accept-ranges','content-range'])if(up.headers[key])res.setHeader(key,up.headers[key]);
    if(!transform){if(up.headers['content-length'])res.setHeader('content-length',up.headers['content-length']);res.writeHead(up.statusCode);return up.pipe(res);}
    const parts=[];let size=0;up.on('data',chunk=>{size+=chunk.length;if(size>6000000){up.destroy();res.destroy();}else parts.push(chunk);});
    up.on('end',()=>{let content=Buffer.concat(parts).toString('utf8');if(type.includes('html'))content=content.replace('<head>','<head><base href="'+prefix+'/">'+(config.cloud?'<script defer src="'+prefix+'/cloud-ui.js"></script>':'')).replace('<body>','<body><div id="bookstudio-cloud-status" role="status" style="position:fixed;right:20px;bottom:12px;z-index:2000;background:white;border:1px solid #ccd7e8;padding:7px 12px;border-radius:9px;font-size:12px">본인 전용 · '+(config.cloud?'서버 실행 · Google Drive 동기화':'PC 연결 중')+' · <a href="/admin" target="_blank" rel="noopener">계정</a></div>');else content=content.replaceAll('/api/',prefix+'/api/').replaceAll('200*1024*1024','90*1024*1024').replaceAll('200MB','90MB');res.writeHead(up.statusCode);res.end(content);});
    up.on('error',()=>res.destroy());
   });
   proxy.on('timeout',()=>proxy.destroy(Error('timeout')));proxy.on('error',()=>{if(!res.headersSent)send(503,url.pathname.includes('/api/')?JSON.stringify({error:'Book Studio 서버 연결을 확인해 주세요. 처리 결과가 불확실하면 작업 목록을 먼저 확인하세요.'}):page('서버 연결을 확인해 주세요','<p>잠시 후 다시 열어 주세요. 저장 상태를 먼저 확인해 주세요.</p>'),url.pathname.includes('/api/')?'application/json':'text/html; charset=utf-8');else res.destroy();});
   req.on('aborted',()=>proxy.destroy());res.on('close',()=>{if(!res.writableEnded)proxy.destroy();});req.pipe(proxy);
  }catch{if(!res.headersSent)send(503,JSON.stringify({error:'로그인 정보를 확인할 수 없습니다. 잠시 후 다시 시도해 주세요.'}),'application/json');else res.destroy();}
 });server.requestTimeout=300000;return server;
}
if(require.main===module){const config=JSON.parse(fs.readFileSync(process.env.BOOKSTUDIO_BRIDGE_CONFIG||path.join(__dirname,'bridge.config.json'),'utf8'));createBridge(config).listen(config.port,'127.0.0.1',()=>console.log('Book Studio protected bridge ready'));}
module.exports={createBridge,authenticator};
