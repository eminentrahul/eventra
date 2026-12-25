import {serve,json,body,requireRole} from '../../shared/http.js'; import crypto from 'node:crypto';
const events=[{id:'evt_1',title:'Bangalore Tech Summit 2027',city:'Bengaluru',category:'Conference',startsAt:'2027-02-14T09:00:00Z',venue:'BIEC',priceFrom:1499,currency:'INR',status:'published',capacity:2000,sold:1240}];
serve('events',3003,[
 {method:'GET',pattern:/^\/events$/,handler:(req,res,u)=>{let d=events.filter(e=>e.status==='published');const q=(u.searchParams.get('q')||'').toLowerCase(),city=u.searchParams.get('city'),cat=u.searchParams.get('category');if(q)d=d.filter(e=>e.title.toLowerCase().includes(q));if(city)d=d.filter(e=>e.city===city);if(cat)d=d.filter(e=>e.category===cat);json(res,200,{data:d,total:d.length});}},
 {method:'GET',pattern:/^\/events\/(?<id>[^/]+)$/,handler:(req,res,u,g)=>{const e=events.find(x=>x.id===g.id);e?json(res,200,e):json(res,404,{error:{code:'NOT_FOUND'}});}},
 {method:'POST',pattern:/^\/events$/,handler:async(req,res)=>{const u=requireRole(req,res,['organizer','admin']);if(!u)return;const b=await body(req);if(!b.title||!b.startsAt)return json(res,400,{error:{code:'VALIDATION',message:'title, startsAt required'}});const e={id:'evt_'+crypto.randomUUID().slice(0,8),status:'pending_approval',sold:0,...b};events.push(e);json(res,201,e);}},
 {method:'POST',pattern:/^\/admin\/events\/(?<id>[^/]+)\/approve$/,handler:(req,res,u,g)=>{const usr=requireRole(req,res,['admin']);if(!usr)return;const e=events.find(x=>x.id===g.id);if(!e)return json(res,404,{error:{code:'NOT_FOUND'}});e.status='published';json(res,200,e);}},
]);
