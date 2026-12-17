import {VOTEQ} from '../lib/data.js';
import {dateAllowed,hash,json} from '../lib/game.js';
/* GET ?date= -> today's opinion question. POST {qid, option, cid} -> stored vote */
export async function onRequestGet({request}){
 const date=new URL(request.url).searchParams.get('date')||'';
 if(!dateAllowed(date))return json({error:'not available'},404);
 const q=VOTEQ[hash('vote'+date)%VOTEQ.length];
 return json({qid:q.qid,q:q.q,o:q.o});
}
export async function onRequestPost({request,env}){
 if(!env.DB)return json({ok:false});
 let b;try{b=await request.json()}catch(e){return json({error:'bad json'},400)}
 const q=VOTEQ.find(x=>x.qid===b.qid);
 if(!q||!q.o.includes(b.option)||!/^[a-z0-9-]{8,40}$/i.test(b.cid||''))return json({error:'bad vote'},400);
 await env.DB.prepare('INSERT OR REPLACE INTO votes (qid,cid,option,created) VALUES (?,?,?,?)').bind(q.qid,b.cid,b.option,Date.now()).run();
 const {results}=await env.DB.prepare('SELECT option, COUNT(*) AS n FROM votes WHERE qid=? GROUP BY option').bind(q.qid).all();
 return json({ok:true,split:results});
}
