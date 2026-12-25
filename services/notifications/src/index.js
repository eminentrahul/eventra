import {serve,json,body} from '../../shared/http.js';
serve('notifications',3006,[{method:'POST',pattern:/^\/notify$/,handler:async(req,res)=>{const b=await body(req);json(res,202,{queued:true,channel:b.channel||'email',template:b.template});}}]);
