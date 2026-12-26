/* =====================================================================
   nudge.js — NUDGE: a small money-advice chat box (Stage E, Dec 19)
   When your money is running out (less than ~3 days of living costs, or
   rent owed), a small chat box pops up once a game day with 2–3 tips that
   fit YOUR situation, each with a "Go" button:
     - a better job you already qualify for (and where to apply)
     - a bank loan (only if you can risk it; 10% interest, 7 days)
     - grow your fans on social media (Tech Hub content corner;
       brand deals open at 5,000 fans)
     - move back to the family house if rent + transport is eating you
   Daily cost = rent + transport (jumia.js area) + about ₦4,000 food/water.
   G.ntD = day last shown, G.ntOff = 1 turns the tips off (link in the box).
   Only suggests things that exist in the game. Load after travel.js.
   ===================================================================== */
const NUDGE=(()=>{
const FOOD=4000;
const T=p=>typeof SOC!=="undefined"?SOC.t(p):p[1];
const nm=v=>"₦"+Math.round(v).toLocaleString("en-NG");
function burn(){let r=0,tr=0;try{const a=JUMIA.area();r=G.house?0:JUMIA.rentOf(a);tr=a.tr||0}catch(e){}return{r,tr,all:r+tr+FOOD}}
function funds(){return (G.cash||0)+((G.bank&&G.bank.bal)||0)}
function better(){const cp=G.job&&JOBS[G.job]?JOBS[G.job].p:0;let best=null;
 Object.keys(JOBS).forEach(k=>{const J=JOBS[k];if(k===G.job||J.rg&&J.rg!==G.rg)return;let ok=0;try{ok=J.ok()}catch(e){}
  if(ok&&J.p>cp&&(!best||J.p>JOBS[best].p))best=k});return best}
function placeOf(k){const J=JOBS[k];return J.at||(k==="remote"?"tech":"office")}
function tips(){const b=burn(),L=[];
 /* owners: grow the business, not a job advert */
 if(G.su&&typeof SU!=="undefined"){const x=G.su;L.push(["🏢",T(["Run "+x.n+": "+(x.k==="film"?"shoot for Naija Lights Film Studios, get contracts.":"go your office, close deals, do marketing.")+" You fit pay yourself small from the company.","Run "+x.n+": "+(x.k==="film"?"shoot at Naija Lights Film Studios and take contracts.":"go to your office, close deals and market.")+" You can pay yourself a little from company money."]),x.k==="film"?"studio":x.off?"hq":"tech"])}
 else if(G.trade)L.push(["🏪",T(["Open your shop for Market: customers dey.","Open your shop at the Market: customers are waiting."]),"market"]);
 const j=(G.su||G.trade)?null:better();
 if(j){const J=JOBS[j],at=placeOf(j),BN={bank:"Bank",super:"Supermarket",resto:"Restaurant",gym:"Gym",club:"Club",campus:"CBT Centre",univ:"University",market:"Market",office:"Office",tech:"Tech Hub"};
  L.push(["💼",T(["Better work dey: "+J.n+" — "+nm(J.p)+" per shift. Apply for the "+BN[at]+".","Get a better job: "+J.n+" pays "+nm(J.p)+" a shift. Apply at the "+BN[at]+"."]),at])}
 else if(!G.job&&!G.su&&!G.trade)L.push(["💼",T(["Find work quick. Even Market loader na money.","Find any job for now. Even a market loader shift pays."]),"market"]);
 if(typeof BANK!=="undefined"){const k=G.bank||{};
  if(k.loan)L.push(["🏦",T(["You still get loan for bank. Pay am before e due, or penalty go dey add.","You still have a bank loan. Repay it before it's due or penalties pile up."]),"bank"]);
  else L.push(["🏦",T(["You fit collect small loan for Trust Bank if you sure say you fit pay back. 10% interest, 7 days.","Take a small loan at Trust Bank if you can risk it. 10% interest, due in 7 days."])+(k.acct?"":T([" (Open account first: ₦2,000.)"," (You need an account first: ₦2,000.)"])),"bank"])}
 const f=Math.round(G.fans||0);
 L.push(["📱",T(["Grow your fans for social media: shoot skit for Tech Hub content corner. From 5,000 fans, brand deal go start to come.","Grow your fan base on social media: shoot skits at the Tech Hub content corner. Brand deals start at 5,000 fans."])+" ("+f.toLocaleString("en-NG")+" "+T(["fans now","fans now"])+")","tech"]);
 try{const a=JUMIA.area();if(a.k!=="family"&&!G.house&&b.r+b.tr>2000)L.push(["🏠",T(["Rent and transport dey chop "+nm(b.r+b.tr)+" every day. Family house go cost you less.","Rent and transport cost you "+nm(b.r+b.tr)+" a day. Moving back to the family house would cut that."]),"home"])}catch(e){}
 return L.slice(0,4)}
function busy(){return !G||G.sel||G.end||(typeof ACTV!=="undefined"&&ACTV)||cur||(typeof Q!=="undefined"&&Q.length)||G.sleeping}
let box=null;
function close(){if(box){box.remove();box=null}}
function show(force){const b=burn(),fu=funds(),days=fu/b.all;close();
 box=document.createElement("div");box.id="nudge";
 const sapa=G.rg==="lagos"&&!(G.owe>0)?T(["Sapa don land! ","Sapa (broke season) has landed! "]):"";
 const head=sapa+(G.owe>0?T(["Landlord dey wait: you owe "+nm(G.owe)+".","You owe "+nm(G.owe)+" in rent."]):
  T(["Money dey finish! You get "+nm(fu)+", e fit last about "+Math.max(0,days).toFixed(1)+" day.","Your money is running out: "+nm(fu)+" lasts about "+Math.max(0,days).toFixed(1)+" days."]));
 box.innerHTML='<div class="nh"><span>💬 '+T(["Money talk","Money check"])+'</span><button data-x>✕</button></div><p class="nd">'+head+' <small>'+T(["Every day you dey spend about ","You spend about "])+nm(b.all)+T([" (food, rent, transport)."," a day (food, rent, transport)."])+'</small></p>'+
  tips().map((t,i)=>'<div class="nr"><span>'+t[0]+'</span><p>'+t[1]+'</p><button data-g="'+t[2]+'">'+T(["Go","Go"])+' ›</button></div>').join("")+
  '<a data-off>'+T(["No show me these tips again","Don't show money tips"])+'</a>';
 box.onclick=e=>{const g=e.target.closest("[data-g]");
  if(e.target.closest("[data-x]")){close();return}
  if(e.target.closest("[data-off]")){G.ntOff=1;close();if(typeof toast==="function")toast("Money tips off.");return}
  if(g){close();const k=g.dataset.g;if(k==="home"&&MODE==="home"&&JUMIA.homes){cur={fn:JUMIA.homes};G.pm="";draw();return}if(k==="hq"){SU.HQ.trip();return}if(k==="studio"){const pin=(MKTS.PLACES[G.rg]||{p:[]}).p.find(p=>/Film Studios/.test(p[0]));if(pin&&typeof LMK!=="undefined"&&LMK.trip)LMK.trip({n:pin[0],k:pin[1],x:pin[2],z:pin[3],note:pin[4]});else if(typeof CMAP!=="undefined")CMAP.open();return}if(k==="univ"){const pin=(MKTS.PLACES[G.rg]||{p:[]}).p.find(p=>p[1]==="uni"&&UNI.mine(p[0]));if(pin)UNI.trip(pin[0],pin[2],pin[3]);return}if(typeof TRAVEL!=="undefined")TRAVEL.go(k)}};
 document.body.appendChild(box)}
function check(){if(busy()||G.ntOff)return;const d=day();if(G.ntD===d)return;const h=(G.t%1440)/60;if(h<7||h>21)return;
 const b=burn();if(!(G.owe>0||funds()<b.all*3))return;G.ntD=d;show()}
const st=document.createElement("style");st.textContent=
 "#nudge{position:fixed;left:10px;right:10px;bottom:150px;z-index:60;background:#fff;color:#123;border-radius:14px;box-shadow:0 6px 24px #0005;font:14px/1.35 system-ui,sans-serif;max-width:440px;margin:auto;overflow:hidden;animation:nuIn .25s}"+
 "@keyframes nuIn{from{transform:translateY(20px);opacity:0}}"+
 "#nudge .nh{display:flex;justify-content:space-between;align-items:center;background:#008751;color:#fff;padding:7px 12px;font-weight:700}"+
 "#nudge .nh button{background:none;border:0;color:#fff;font-size:17px}#nudge .nd{margin:8px 12px 4px}#nudge .nd small{color:#567;display:block}"+
 "#nudge .nr{display:flex;gap:8px;align-items:center;padding:6px 12px;border-top:1px solid #e3efe8}#nudge .nr span{font-size:20px}#nudge .nr p{flex:1;margin:0;font-size:13px}"+
 "#nudge .nr button{background:#008751;color:#fff;border:0;border-radius:16px;padding:6px 12px;font-weight:700;white-space:nowrap}"+
 "#nudge a{display:block;text-align:center;font-size:12px;color:#789;padding:6px;text-decoration:underline}";
document.head.appendChild(st);
setInterval(()=>{try{check()}catch(e){}},1500);
return{show,close,tips,burn,check}})();
