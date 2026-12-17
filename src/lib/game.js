import {SOUNDS,PRICES,EMOJI,RANKS,MAJ,CROWDS,PCT,YEARS,ODD,LINKS,EVENTS,ZOOM} from './data.js';

export const LAUNCH='2026-12-17';
export const CATS=[
 {n:'Ballpark',t:['price','crowd','pct']},
 {n:'Where & When',t:['sound','year']},
 {n:'Wordplay',t:['odd','link','emoji']},
 {n:'Pecking Order',t:['rank','time']},
 {n:'Wild Card',t:['zoom','maj']}
];
const POOL={crowd:CROWDS,pct:PCT,sound:SOUNDS,year:YEARS,odd:ODD,emoji:EMOJI,rank:RANKS,zoom:ZOOM,maj:MAJ};

export const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
export const rng=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const shuffle=(a,r)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=(a,r)=>a[Math.floor(r()*a.length)];
/* use: for the daily puzzle, how many earlier days picked this type. Each type walks its pool in a fixed
   shuffled order, so nothing repeats until that pool has been used up. */
/* Pools grew after launch. The first BASE[t] items keep their original shuffled order (so past and
   current days don't change); items added later are shuffled and queued after them. */
const BASE={sound:14};
const ORD={};
function poolOrder(t){
 if(ORD[t])return ORD[t];
 const P=POOL[t],b=BASE[t]||P.length;
 return ORD[t]=shuffle(P.slice(0,b),rng(hash('order-'+t))).concat(shuffle(P.slice(b),rng(hash('order2-'+t))));
}
export function makeRound(t,r,use){
 let p;
 if(t==='price')p=shuffle(PRICES,r).slice(0,3);
 else if(t==='link')p=shuffle(LINKS,r).slice(0,3);
 else if(t==='time')p=shuffle(EVENTS,r).slice(0,5);
 else if(t==='crowd')p=40+Math.floor(r()*420);
 else if(use!=null){const order=poolOrder(t);p=order[use%order.length]}
 else p=pick(POOL[t],r);
 return {t,p,seed:Math.floor(r()*1e9)};
}
const dateOf=n=>new Date(Date.parse(LAUNCH+'T12:00:00Z')+(n-1)*864e5).toISOString().slice(0,10);
function plan(date){const r=rng(hash('rb'+date));return CATS.map(c=>({t:pick(c.t,r),seed:Math.floor(r()*1e9)}))}
export function dailyRounds(date){
 const day=dayNumber(date),used={};
 for(let n=1;n<day;n++)for(const x of plan(dateOf(n)))used[x.t]=(used[x.t]||0)+1;
 return plan(date).map(x=>makeRound(x.t,rng(x.seed),used[x.t]||0));
}
export function endlessRound(avoid){
 const r=Math.random;let c;
 do{c=CATS[Math.floor(r()*5)]}while(c.n===avoid&&r()<.9);
 return makeRound(pick(c.t,r),rng(Math.floor(r()*1e9)));
}
export const dayNumber=date=>Math.round((Date.parse(date+'T12:00:00Z')-Date.parse(LAUNCH+'T12:00:00Z'))/864e5)+1;
export function dateAllowed(date){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date))return false;
 const d=Date.parse(date+'T00:00:00Z');if(isNaN(d))return false;
 const now=Date.now();
 /* local dates around the world run from UTC-12 to UTC+14 */
 return d>=Date.parse(LAUNCH+'T00:00:00Z')&&d<=now+14*36e5&&d>=now-36*36e5;
}
/* Majority Rules: once a question has 200+ player votes, use the live split */
export async function liveMajority(db,p){
 if(!db||!p.qid)return p;
 try{
  const {results}=await db.prepare('SELECT option, COUNT(*) AS n FROM votes WHERE qid=? GROUP BY option').bind(p.qid).all();
  const total=results.reduce((a,x)=>a+x.n,0);
  if(total<200)return p;
  const by=Object.fromEntries(results.map(x=>[x.option,x.n]));
  return {...p,o:p.o.map(([t])=>[t,Math.round(100*(by[t]||0)/total)]),live:total};
 }catch(e){return p}
}
export const json=(data,status=200,extra={})=>new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json','cache-control':'no-store',...extra}});
