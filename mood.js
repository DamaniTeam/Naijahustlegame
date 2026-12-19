/* Naija Hustle — mood.js (MOOD) · Needs Stage D: feelings with real causes + Smarts that fade without study.
   G.ml={k:untilGameMinute}. Timed feelings: Well rested (woke with Sleep 85+, 6h), Paid (cash jumped ₦5,000+, 8h),
   Family love (Family 70+ at morning, 12h). State feelings: Fresh (Hygiene 85+), Broke (cash < ₦3,000), Full (Energy 85+).
   Each game hour the active feelings move Mood by their value (needs.js already lowers Mood for low needs, so those
   are not counted twice). Smarts: −1 each morning after 3 days with no study (never below 10); use() with sm>0 = study. */
const MOOD=(()=>{
const DEF={rest:["😴","Well rested",+3],paid:["💸","Just got paid",+4],fam:["🏠","Family love",+2],fresh:["🚿","Fresh",+2],full:["😋","Belly full",+1],broke:["🪫","Broke",-3]};
let lastT=null,lastCash=null,lastEn=null,lastD=null;
function ml(){if(!G.ml)G.ml={};return G.ml}
function add(k,hrs){const was=ml()[k]>G.t;ml()[k]=G.t+hrs*60;if(!was&&typeof toast==="function")toast(DEF[k][0]+" "+DEF[k][1]+" (Mood "+(DEF[k][2]>0?"+":"")+DEF[k][2]+"/h)")}
function active(){const L=[];const m=ml();for(const k in m)if(m[k]>G.t)L.push(k);
 if((G.hy??0)>=85)L.push("fresh");if((G.fd??0)>=85)L.push("full");if((G.cash??0)<3000)L.push("broke");return L}
function list(){return active().map(k=>DEF[k][0]+" "+DEF[k][1]+" <small>("+(DEF[k][2]>0?"+":"")+DEF[k][2]+"/h)</small>")}
function tick(){if(typeof G==="undefined"||!G||G.sel||G.end)return;
 if(lastT==null){lastT=G.t;lastCash=G.cash;lastEn=G.en;lastD=day();return}
 const dh=(G.t-lastT)/60;
 if((G.cash||0)-(lastCash||0)>=5000)add("paid",8);
 if(lastEn<60&&G.en>=85&&dh>=4)add("rest",6);
 if(day()!==lastD){lastD=day();if((G.fam||0)>=70)add("fam",12);
  if(G.smT==null)G.smT=day();if(day()-G.smT>3&&(G.sm||0)>10){G.sm=Math.max(10,G.sm-1);if(typeof toast==="function")toast("🧠 You haven't studied in "+(day()-G.smT)+" days. Smarts −1.")}}
 if(dh>0&&dh<48&&!G.sleeping){const v=active().reduce((s,k)=>s+DEF[k][2],0);G.mo=Math.max(0,Math.min(100,(G.mo||0)+v*dh))}
 lastT=G.t;lastCash=G.cash;lastEn=G.en}
setInterval(()=>{try{tick()}catch(e){}},700);
return{DEF,list,active,add};
})();
