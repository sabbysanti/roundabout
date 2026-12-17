import {dateAllowed,json} from '../lib/game.js';
/* POST {date, cid, total, scores[5]} -> {percentile, players} */
export async function onRequestPost({request,env}){
 if(!env.DB)return json({ok:false});
 let b;try{b=await request.json()}catch(e){return json({error:'bad json'},400)}
 const {date,cid}=b,total=Math.round(+b.total),scores=Array.isArray(b.scores)?b.scores.slice(0,5).map(x=>Math.max(0,Math.min(1000,Math.round(+x)||0))):[];
 if(!dateAllowed(date)||!/^[a-z0-9-]{8,40}$/i.test(cid||'')||scores.length!==5||total!==scores.reduce((a,x)=>a+x,0))return json({error:'bad result'},400);
 await env.DB.prepare('INSERT OR IGNORE INTO results (date,cid,total,scores,created) VALUES (?,?,?,?,?)').bind(date,cid,total,JSON.stringify(scores),Date.now()).run();
 const row=await env.DB.prepare('SELECT COUNT(*) AS n, SUM(CASE WHEN total<? THEN 1 ELSE 0 END) AS below FROM results WHERE date=?').bind(total,date).first();
 const n=row?.n||1;
 return json({ok:true,players:n,percentile:n>1?Math.round(100*(row.below||0)/(n-1)):null});
}
