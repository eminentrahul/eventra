import {serve,json,body,requireRole} from '../../shared/http.js';
serve('media',3007,[{method:'POST',pattern:/^\/media\/presign$/,handler:async(req,res)=>{const u=requireRole(req,res,['organizer','admin']);if(!u)return;json(res,200,{note:'Return S3 presigned PUT URL (5m), validate mime/size, scan + moderate on upload'});}}]);
