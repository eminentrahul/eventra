import {serve,json,requireRole} from '../../shared/http.js';
serve('users',3002,[{method:'GET',pattern:/^\/me$/,handler:(req,res)=>{const u=requireRole(req,res,['user','organizer','admin']);if(u)json(res,200,{id:u.sub,role:u.role});}}]);
