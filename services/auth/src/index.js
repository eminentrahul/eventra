import {serve,json,body,signJwt} from '../../shared/http.js'; import crypto from 'node:crypto';
const users=new Map(); const hash=p=>crypto.createHash('sha256').update(p).digest('hex'); // prod: argon2id
serve('auth',3001,[
 {method:'POST',pattern:/^\/register$/,handler:async(req,res)=>{const{name,email,password,role='user'}=await body(req);if(!email||!password||password.length<8)return json(res,400,{error:{code:'VALIDATION',message:'email + password>=8 required'}});if(users.has(email))return json(res,409,{error:{code:'EXISTS',message:'Email already registered'}});const u={id:crypto.randomUUID(),name,email,role:['user','organizer'].includes(role)?role:'user',pw:hash(password)};users.set(email,u);json(res,201,{id:u.id,email,role:u.role});}},
 {method:'POST',pattern:/^\/login$/,handler:async(req,res)=>{const{email,password}=await body(req);const u=users.get(email);if(!u||u.pw!==hash(password||''))return json(res,401,{error:{code:'UNAUTHORIZED',message:'Invalid credentials'}});json(res,200,{accessToken:signJwt({sub:u.id,role:u.role},process.env.JWT_SECRET||'dev-secret-change-me'),refreshToken:crypto.randomUUID(),user:{id:u.id,name:u.name,email,role:u.role}});}},
 {method:'POST',pattern:/^\/refresh$/,handler:async(req,res)=>json(res,200,{ok:true,note:'Rotate refresh token; store hashed in DB'})},
]);
