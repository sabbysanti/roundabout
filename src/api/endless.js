import {endlessRound,liveMajority,json} from '../lib/game.js';
export async function onRequestGet({request,env}){
 const r=endlessRound(new URL(request.url).searchParams.get('avoid')||'');
 if(r.t==='maj')r.p=await liveMajority(env.DB,r.p);
 return json(r);
}
