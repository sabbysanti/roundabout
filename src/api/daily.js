import {dailyRounds,dateAllowed,dayNumber,liveMajority,json} from '../lib/game.js';
export async function onRequestGet({request,env}){
 const date=new URL(request.url).searchParams.get('date')||'';
 if(!dateAllowed(date))return json({error:'That puzzle is not available.'},404);
 const rounds=dailyRounds(date);
 for(const r of rounds)if(r.t==='maj')r.p=await liveMajority(env.DB,r.p);
 return json({date,day:dayNumber(date),rounds});
}
