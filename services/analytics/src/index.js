import {serve,json,requireRole} from '../../shared/http.js';
serve('analytics',3008,[{method:'GET',pattern:/^\/admin\/dashboard$/,handler:(req,res)=>{const u=requireRole(req,res,['admin']);if(u)json(res,200,{revenue:0,bookings:0,events:0,note:'Aggregate from read models fed by domain events'});}}]);
