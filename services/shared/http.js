import http from 'node:http'; import crypto from 'node:crypto';
export const json=(res,code,obj)=>{res.writeHead(code,{'Content-Type':'application/json','X-Request-Id':crypto.randomUUID()});res.end(JSON.stringify(obj));};
export const body=req=>new Promise(r=>{let d='';req.on('data',c=>d+=c);req.on('end',()=>{try{r(JSON.parse(d||'{}'))}catch{r({})}});});
export function serve(name,port,routes){
  const s=http.createServer(async(req,res)=>{
    const u=new URL(req.url,'http://x'); const key=`${req.method} ${u.pathname}`;
    try{
      if(u.pathname==='/health') return json(res,200,{status:'ok',service:name});
      if(u.pathname==='/ready') return json(res,200,{ready:true});
      if(u.pathname==='/metrics') return json(res,200,{service:name,uptime:process.uptime()});
      const m=routes.find(r=>r.method===req.method&&r.pattern.test(u.pathname));
      if(!m) return json(res,404,{error:{code:'NOT_FOUND',message:key}});
      await m.handler(req,res,u,u.pathname.match(m.pattern).groups||{});
    }catch(e){console.error(name,e);json(res,500,{error:{code:'INTERNAL',message:'Internal error'}});}
  });
  const listenPort=process.env.PORT||port; s.listen(listenPort,()=>console.log(`${name} listening on ${listenPort}`));
  for(const sig of ['SIGTERM','SIGINT']) process.on(sig,()=>s.close(()=>process.exit(0)));
  return s;
}
const b64=o=>Buffer.from(JSON.stringify(o)).toString('base64url');
export function signJwt(payload,secret,ttl=900){const h=b64({alg:'HS256',typ:'JWT'});const p=b64({...payload,exp:Math.floor(Date.now()/1000)+ttl});const sig=crypto.createHmac('sha256',secret).update(`${h}.${p}`).digest('base64url');return `${h}.${p}.${sig}`;}
export function verifyJwt(token,secret){try{const[h,p,s]=token.split('.');const exp=crypto.createHmac('sha256',secret).update(`${h}.${p}`).digest('base64url');if(!crypto.timingSafeEqual(Buffer.from(s),Buffer.from(exp)))return null;const o=JSON.parse(Buffer.from(p,'base64url'));return o.exp>Math.floor(Date.now()/1000)?o:null;}catch{return null;}}
export const requireRole=(req,res,roles)=>{const t=(req.headers.authorization||'').replace('Bearer ','');const u=verifyJwt(t,process.env.JWT_SECRET||'dev-secret-change-me');if(!u||!roles.includes(u.role)){json(res,403,{error:{code:'FORBIDDEN',message:'Insufficient role'}});return null;}return u;};
