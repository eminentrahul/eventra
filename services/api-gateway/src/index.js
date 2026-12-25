import http from 'node:http';
const routes={'/api/v1/auth':'http://auth:3001','/api/v1/users':'http://users:3002','/api/v1/events':'http://events:3003','/api/v1/bookings':'http://bookings:3004','/api/v1/payments':'http://payments:3005','/api/v1/admin':'http://analytics:3008'};
const hits=new Map();
http.createServer((req,res)=>{
  const ip=req.socket.remoteAddress; const now=Date.now(); const arr=(hits.get(ip)||[]).filter(t=>now-t<60000); arr.push(now); hits.set(ip,arr);
  if(arr.length>300){res.writeHead(429,{'Content-Type':'application/json'});return res.end(JSON.stringify({error:{code:'RATE_LIMITED'}}));}
  if(req.url==='/health'){res.writeHead(200,{'Content-Type':'application/json'});return res.end(JSON.stringify({status:'ok',service:'api-gateway'}));}
  const prefix=Object.keys(routes).find(p=>req.url.startsWith(p));
  if(!prefix){res.writeHead(404,{'Content-Type':'application/json'});return res.end(JSON.stringify({error:{code:'NOT_FOUND'}}));}
  const target=new URL(req.url.replace(prefix, prefix.endsWith('/auth')||prefix.endsWith('/users')?'':prefix.replace('/api/v1',''))||'/',routes[prefix]);
  const proxy=http.request(target,{method:req.method,headers:req.headers},pr=>{res.writeHead(pr.statusCode,pr.headers);pr.pipe(res);});
  proxy.on('error',()=>{res.writeHead(502,{'Content-Type':'application/json'});res.end(JSON.stringify({error:{code:'UPSTREAM_UNAVAILABLE'}}));});
  req.pipe(proxy);
}).listen(8080,()=>console.log('api-gateway on 8080'));
