import {serve,json,body,requireRole} from '../../shared/http.js'; import crypto from 'node:crypto';
const bookings=new Map(); const seen=new Map();
serve('bookings',3004,[
 {method:'POST',pattern:/^\/bookings$/,handler:async(req,res)=>{const u=requireRole(req,res,['user','organizer','admin']);if(!u)return;const key=req.headers['idempotency-key'];if(key&&seen.has(key))return json(res,200,seen.get(key));const b=await body(req);if(!b.eventId||!b.qty)return json(res,400,{error:{code:'VALIDATION',message:'eventId, qty required'}});const bk={id:'bk_'+crypto.randomUUID().slice(0,8),userId:u.sub,...b,status:'held',holdExpiresAt:new Date(Date.now()+10*60000).toISOString(),qrNonce:crypto.randomUUID()};bookings.set(bk.id,bk);if(key)seen.set(key,bk);json(res,201,bk);}},
 {method:'POST',pattern:/^\/checkin$/,handler:async(req,res)=>{const u=requireRole(req,res,['organizer','admin']);if(!u)return;const{qrNonce}=await body(req);const bk=[...bookings.values()].find(x=>x.qrNonce===qrNonce);if(!bk||bk.checkedIn)return json(res,409,{error:{code:'INVALID_OR_USED_QR'}});bk.checkedIn=true;json(res,200,{ok:true,bookingId:bk.id});}},
]);
