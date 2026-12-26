/* =====================================================================
   lagoslife.js — LAGOS city pass stage 4: daily life (Dec 26)
   Sources are in the Lagos city sheet. Only in Lagos (G.rg==="lagos").
   1. Go-slow hawkers: after a rush-hour keke / danfo / ride-app trip, hawkers
      run beside you in traffic. Buying from street traders is an offence in
      Lagos (Street Trading law 2003; buyers targeted again from Sept 2026,
      fine up to ₦90,000) — a small chance KAI officers show up: the hawker
      runs, you drop what you bought and get a warning. BRT has its own lane:
      no go-slow, no hawkers.
   2. Environmental sanitation: last Saturday of the month 6:30–8:30am
      (resumed April 2026). No restriction of movement and no fine — joining
      the neighbours is your choice. Game month = 4 game weeks.
   3. Owambe: some Fridays a neighbour invites you to a Saturday party
      (12–6pm). Aso-ebi optional. Spraying naira is illegal under the CBN Act
      2007 s.21 — the game offers a transfer gift and warns about spraying.
      Menu event for now (no walk-in event hall yet).
   4. Ajo (Lagos name; "akawo" is the Okrika/PH word): an alajo collects a
      fixed amount every morning (8–11am); after 31 days you get it all back
      minus ONE day's contribution (the collector's fee). Small risk the
      collector disappears (2% a cycle).
   Saved fields: G.llD (hawker day count), G.sanD, G.ow {d,aso,st}, G.owW,
   G.ajo {a,s,n,miss,last}, G.ajoAsk.
   Prices "to be checked" by a Lagos local: hawker items, aso-ebi, gifts.
   ===================================================================== */
const LAGOS=(()=>{
const nm=v=>"₦"+Math.round(v).toLocaleString("en-NG");
const T=p=>typeof SOC!=="undefined"?SOC.t(p):p[1];
const H=()=>(G.t%1440)/60,D=()=>day(),dow=()=>(day()-1)%7; /* 0 = Monday, 5 = Saturday */
const inLagos=()=>G.rg==="lagos"&&!G.sel&&!G.end;
function busy(){return !G||G.sel||G.end||(typeof ACTV!=="undefined"&&ACTV)||cur||(typeof Q!=="undefined"&&Q.length)||G.sleeping||document.getElementById("nudge")||box}
/* ---------- small chat box (same look as the money tips) ---------- */
let box=null;
function close(){if(box){box.remove();box=null}}
function show(title,text,rows){close();box=document.createElement("div");box.id="llbox";
 box.innerHTML='<div class="nh"><span>'+title+'</span><button data-x>✕</button></div><p class="nd">'+text+'</p>'+
  rows.map((r,i)=>'<div class="nr"><span>'+r[0]+'</span><p>'+r[1]+'</p><button data-i="'+i+'"'+(r[3]?' disabled':'')+'>'+(r[4]||"Ok")+' ›</button></div>').join("");
 box.onclick=e=>{if(e.target.closest("[data-x]")){close();return}const b=e.target.closest("[data-i]");if(!b||b.disabled)return;const r=rows[+b.dataset.i];close();const m=r[2]&&r[2]();if(typeof m==="string"&&m)toast(m);if(typeof hud==="function")hud();if(typeof save==="function")save()};
 document.body.appendChild(box)}
const st=document.createElement("style");st.textContent=
 "#llbox{position:fixed;left:10px;right:10px;bottom:150px;z-index:61;background:#fff;color:#123;border-radius:14px;box-shadow:0 6px 24px #0005;font:14px/1.35 system-ui,sans-serif;max-width:440px;margin:auto;overflow:hidden;animation:nuIn .25s}"+
 "@keyframes nuIn{from{transform:translateY(20px);opacity:0}}"+
 "#llbox .nh{display:flex;justify-content:space-between;align-items:center;background:#008751;color:#fff;padding:7px 12px;font-weight:700}"+
 "#llbox .nh button{background:none;border:0;color:#fff;font-size:17px}#llbox .nd{margin:8px 12px 4px}"+
 "#llbox .nr{display:flex;gap:8px;align-items:center;padding:6px 12px;border-top:1px solid #e3efe8}#llbox .nr span{font-size:20px}#llbox .nr p{flex:1;margin:0;font-size:13px}"+
 "#llbox .nr button{background:#008751;color:#fff;border:0;border-radius:16px;padding:6px 12px;font-weight:700;white-space:nowrap}#llbox .nr button:disabled{background:#9bb}";
document.head.appendChild(st);
function cash(p){return (G.cash||0)>=p}
function pay(p){G.cash-=p}

/* ================= 1. go-slow hawkers ================= */
const HAWK=[ /* [icon, name, price, effect, line] — 2026 street prices, to be checked */
 ["💧","Pure water (sachet)",100,{th:12},"Ice-cold pure water. You tore it with your teeth like a true Lagosian."],
 ["🥖","Sausage roll",500,{f:8},"Soft sausage roll, a bit squashed from the hawker's tray. Still sweet."],
 ["🍌","Plantain chips",500,{f:6},"Crunchy plantain chips. The pack finished before the next bus stop."],
 ["🥜","Groundnuts",300,{f:5},"Roasted groundnuts in a small bottle. Your hand smells of groundnut now."],
 ["🥤","Cold malt drink",700,{th:10,f:4},"Cold malt. The hawker ran three cars to bring your change."]];
function hawkers(r){if(!inLagos()||!r||!["keke","bus","cab"].includes(r.id)||!r.rush)return;
 const d=D();if((G.llD||0)===d)return; /* once a day is enough */
 if(Math.random()>.6)return;G.llD=d;
 const t0=Date.now(),tryShow=()=>{if(busy()){if(Date.now()-t0<12000)setTimeout(tryShow,700);return}
  const veh=r.id==="cab"?"car":r.id==="keke"?"keke":"danfo";
  show("🚦 "+T(["Go-slow!","Go-slow!"]),T(["Traffic no gree move. Hawkers dey run between the motors, tray for head.","Traffic isn't moving. Hawkers weave between the cars with trays on their heads."])+" <small>"+T(["(Lagos law say make you no buy from street traders: fine fit reach ₦90,000.)","(Lagos law bans buying from street traders: the fine can reach ₦90,000.)"])+"</small>",
   HAWK.map(h=>[h[0],h[1]+" · "+nm(h[2])+" <small>through the "+veh+" window</small>",()=>buyHawk(h),!cash(h[2]),"Buy"]))};
 setTimeout(tryShow,600)}
function buyHawk(h){if(!cash(h[2]))return "You need "+nm(h[2])+".";pay(h[2]);
 if(Math.random()<.06){use({mo:-3});return T(["KAI officers! The hawker run comot, your "+h[1].toLowerCase()+" fall for road. Officer warn you: buying from street hawkers na offence for Lagos.","KAI officers! The hawker ran off and you dropped your "+h[1].toLowerCase()+". The officer warned you: buying from street hawkers is an offence in Lagos."])}
 use(Object.assign({},h[3]));return h[4]}

/* ================= 2. environmental sanitation ================= */
function sanDay(){return dow()===5&&Math.floor((D()-1)/7)%4===3} /* last Saturday of each 4-week game month */
function sanitation(){if(!inLagos()||G.away||!sanDay())return;const h=H();if(h<6.5||h>=8.5||G.sanD===D())return;
 if(!(MODE==="out"||MODE==="home"))return;G.sanD=D();
 show("🧹 "+T(["Sanitation Saturday","Sanitation Saturday"]),T(["Na last Saturday of the month: environmental sanitation, 6:30 to 8:30am. Your neighbours dey pack dirt from the gutter. Nobody go arrest you, but people dey look who come out.","It's the last Saturday of the month: environmental sanitation, 6:30–8:30am. Your neighbours are clearing the gutter. Movement isn't restricted and there's no fine, but people notice who helps."]),[
  ["🧹",T(["Join them, clear the gutter (1h 30m) · Rep +4, Mood +4, Hygiene −10","Join them and clear the gutter (1h 30m) · Rep +4, Mood +4, Hygiene −10"]),()=>{use({t:1.5,rep:4,mo:4,hy:-10,fam:2,e:-6});return T(["Una pack sand, cut grass, clear the gutter. Baba Landlord shake your hand. The street clean now!","You shovelled sand, cut grass and cleared the gutter. The landlord shook your hand. The street looks clean!"])},false,"Join"],
  ["🚶🏾",T(["Make I face my own thing","Carry on with your day"]),()=>T(["You greet them and waka pass. Next month, maybe.","You greeted them and walked on. Maybe next month."]),false,"Ok"]])}

/* ================= 3. owambe ================= */
const HOST=[["Mama Tunde","daughter's wedding"],["Alhaji Bello","60th birthday"],["Mrs Okafor","son's wedding"],["Baba Ade","father's burial (a celebration of life)"],["Aunty Kemi","50th birthday"]];
const ASO=25000,RIDE=1200; /* to be checked */
function owInvite(){if(!inLagos()||G.away)return;const d=D(),w=Math.floor((d-1)/7);if(dow()!==4||H()<17||H()>=21||G.owW===w)return;G.owW=w;
 if(Math.random()>.45)return;const hst=HOST[Math.floor(Math.random()*HOST.length)];
 show("🎉 "+T(["Owambe invitation","Owambe invitation"]),hst[0]+"'s "+hst[1]+T([" na tomorrow, Saturday, 12 to 6pm. Everybody go wear the same aso-ebi."," is tomorrow, Saturday, 12–6pm. The family's guests wear matching aso-ebi."]),[
  ["👗",T(["Buy the aso-ebi · ","Buy the aso-ebi · "])+nm(ASO)+" <small>Rep +3 at the party</small>",()=>{if(!cash(ASO))return "You need "+nm(ASO)+".";pay(ASO);G.ow={d:d+1,aso:1,h:hst[0],w:hst[1]};return T(["You don collect your aso-ebi. Tailor go sew am sharp sharp.","You collected your aso-ebi fabric. The tailor will sew it overnight."])},!cash(ASO),"Buy"],
  ["👔",T(["I go come with my own cloth","I'll come in my own clothes"]),()=>{G.ow={d:d+1,aso:0,h:hst[0],w:hst[1]};return T(["Okay. See you tomorrow!","Okay, see you tomorrow!"])},false,"Ok"],
  ["🙅🏾",T(["I no fit come","I can't make it"]),()=>{G.ow=null;return T(["You send your apologies.","You sent your apologies."])},false,"Ok"]])}
function owReady(){if(!inLagos()||!G.ow||G.ow.st)return;const d=D();if(d>G.ow.d){G.ow=null;return}if(d!==G.ow.d||H()<12||H()>=17)return;G.ow.st=1;
 show("🎉 "+T(["The owambe don start!","The owambe has started!"]),G.ow.h+"'s "+G.ow.w+T([". Music loud, jollof dey. Transport about ",". Music is loud and the jollof is ready. The ride there is about "])+nm(RIDE)+".",[
  ["🚕",T(["Go to the party","Go to the party"]),()=>{if(!cash(RIDE))return "You need "+nm(RIDE)+" for the ride.";pay(RIDE);use({t:.5});G.ow.at=1;cur={fn:owView};G.pm="";draw();return ""},!cash(RIDE),"Go"],
  ["🏠",T(["Skip am","Skip it"]),()=>{G.ow=null;return T(["You stay back. You go hear the gist on Monday.","You stayed back. You'll hear the gist on Monday."])},false,"Ok"]])}
function owView(){const o=G.ow||{};const done=k=>o[k];
 return{t:"🎉 "+T(["Owambe","Owambe"])+" · "+(o.h||""),d:(o.aso?T(["You fine for your aso-ebi! Everybody dey hail you.","You look sharp in your aso-ebi! People keep greeting you."]):T(["You come with your own cloth. Nobody vex, but camera people no dey snap you.","You came in your own clothes. Nobody minds, but the photographers skip you."]))+T([" Live band dey play, MC dey shout."," The live band is playing and the MC is hyping the crowd."]),o:[
  ["🍛 "+T(["Chop jollof, small chops and moi moi (1h)","Eat jollof, small chops and moi moi (1h)"]),done("ate")?"Your plate is clean":"Energy +35, Thirst +15 · free",()=>{o.ate=1;return go({t:1,f:35,th:15,mo:4},T(["Party jollof! Smoky, with fried meat and plantain. You collect second plate.","Party jollof: smoky, with fried meat and plantain. You went back for seconds."]))},done("ate")],
  ["💃🏾 "+T(["Dance (1h)","Dance (1h)"]),"Mood +10, Fitness +1",()=>go({t:1,mo:10,fit:1,e:-8,th:-6},T(["You and the celebrant dance till your shirt wet. DJ play your song!","You danced with the celebrant till you were soaked. The DJ played your song!"]))],
  ["📲 "+T(["Gift the celebrant by transfer · ","Send the celebrant a gift by transfer · "])+nm(5000),done("gift")?"Gift sent":"Rep +"+(o.aso?5:3)+" · the legal way",()=>{if(!cash(5000))return "You need "+nm(5000)+".";pay(5000);o.gift=1;use({rep:o.aso?5:3,mo:3});return T(["You scan the account number on the card and send am. The celebrant hug you.","You scanned the account number on the gift card and sent it. The celebrant hugged you."])},done("gift")||!cash(5000)],
  ["💵 "+T(["Spray naira notes · ","Spray naira notes · "])+nm(5000),done("spray")?"Done":"Rep +3 · illegal under the CBN Act (naira abuse)",()=>{if(!cash(5000))return "You need "+nm(5000)+".";pay(5000);o.spray=1;
    if(Math.random()<.08){use({rep:-6,mo:-6});return T(["Somebody video you as you dey spray, e don trend: \"naira abuse\". People dey talk.","Someone filmed you spraying and it went viral as \"naira abuse\". People are talking."])}
    use({rep:3,mo:5});return T(["The notes fly, the band shout your name. (Spraying naira is against the CBN Act: up to 6 months or a fine.)","The notes flew and the band sang your name. (Spraying naira is against the CBN Act: up to 6 months in jail or a fine.)"])},done("spray")||!cash(5000)],
  ["🤝 "+T(["Network with guests (1h)","Network with the guests (1h)"]),"Rep +2, meet people",()=>go({t:1,rep:2,mo:3},"",()=>T(["You collect three business cards.","You collected three business cards."])+(typeof meet==="function"?meet():""))],
  ["🛍️ "+T(["Collect souvenir and go home","Collect your souvenir and go home"]),T(["Take-away pack + souvenir","Take-away pack + souvenir"]),()=>{G.ow=null;cur=null;draw();if(G.cash>=RIDE){G.cash-=RIDE}use({t:.5,f:5});return T(["You carry your souvenir (plastic bowl with the celebrant name) and take-away pack go house.","You took your souvenir (a plastic bowl with the celebrant's name on it) and a take-away pack home."])}]]}}

/* ================= 4. ajo ================= */
const AJO=[500,1000,2000,5000],CYC=31;
function ajoOffer(){if(!inLagos()||G.away||G.ajo||G.ajoAsk)return;const h=H();if(h<8||h>=11||!(MODE==="out"||MODE==="home"))return;
 if(!(G.job||G.trade||G.su)&&(G.cash||0)<20000)return;G.ajoAsk=D();
 show("🪙 "+T(["Mama Alajo don come","The alajo is here"]),T(["Mama Alajo with her card: \"My pikin, join my ajo. You go dey drop small every morning, end of month you collect everything. I only take one day own.\"","Mama Alajo, the ajo collector, shows you her card: \"Save with me. Drop a little every morning, collect it all after a month. I keep one day's contribution as my fee.\""]),
  AJO.map(a=>["🪙",nm(a)+T([" every day · collect "," a day · collect "])+nm(a*(CYC-1))+T([" after 31 days"," after 31 days"]),()=>{G.ajo={a,s:D(),n:0,miss:0,last:0};return T(["Mama Alajo write your name for her book. She go come every morning.","Mama Alajo wrote your name in her book. She'll come every morning."])},false,"Join"]).concat([["🙅🏾",T(["No, thank you","No, thank you"]),()=>"",false,"Ok"]]))}
function ajoTick(){const a=G.ajo;if(!a||G.rg!=="lagos"||G.sel||G.end)return;const d=D(),h=H();
 if(d-a.s>=CYC){ajoPay();return}
 if(a.last===d||h<8||h>=11||G.sleeping)return;a.last=d;
 if((G.cash||0)>=a.a){G.cash-=a.a;a.n++;toast("🪙 "+T(["Ajo: you drop ","Ajo: you paid "])+nm(a.a)+" ("+a.n+"/"+CYC+")")}
 else{a.miss++;toast("🪙 "+T(["Ajo: you no get "+nm(a.a)+" today. Mama Alajo mark am.","Ajo: you didn't have "+nm(a.a)+" today. Mama Alajo marked it as missed."]))}
 if(typeof hud==="function")hud()}
function ajoPay(){const a=G.ajo;if(busy())return;G.ajo=null;const tot=a.a*a.n,fee=Math.min(tot,a.a),out=tot-fee;
 if(tot>0&&Math.random()<.02){show("😱 Ajo",T(["Wahala! Mama Alajo don japa with everybody money. Her shop lock, phone off. You lose "+nm(tot)+".","Disaster! Mama Alajo has vanished with everyone's savings. Her shop is locked and her phone is off. You lost "+nm(tot)+"."]),[["😤","Report her to the market association",()=>{use({mo:-12,st:10});return T(["Market people say make you wait. Next time, use bank app too.","The market association says to wait. Maybe split your savings with a bank app next time."])},false,"Ok"]]);return}
 G.cash+=out;
 show("🪙 "+T(["Ajo month don finish!","Your ajo month is done!"]),T(["Mama Alajo count am give you: "+nm(out)+" ("+a.n+" days × "+nm(a.a)+", minus one day "+nm(fee)+" for her fee).","Mama Alajo paid you "+nm(out)+": "+a.n+" days × "+nm(a.a)+", minus one day's "+nm(fee)+" as her fee."]),[
  ["🔁",T(["Start another month","Start another month"]),()=>{G.ajo={a:a.a,s:D(),n:0,miss:0,last:0};return "Ajo: new month started."},false,"Yes"],
  ["✋🏾",T(["Stop for now","Stop for now"]),()=>"",false,"Ok"]])}
function ajoText(){const a=G.ajo;if(!a)return "";return nm(a.a)+" a day · "+a.n+" paid"+(a.miss?", "+a.miss+" missed":"")+" · payout in "+Math.max(0,CYC-(D()-a.s))+" days ("+nm(Math.max(0,a.a*a.n-a.a))+" so far after the fee)"}

/* ---------- hooks ---------- */
(function hook(){if(typeof AIR==="undefined"||!AIR.rideRow)return setTimeout(hook,500);if(AIR._ll)return;AIR._ll=1;const orig=AIR.rideRow;
 AIR.rideRow=function(r,go,loc){const row=orig(r,go,loc),f=row[2];row[2]=function(){const res=f.apply(this,arguments);try{hawkers(r)}catch(e){console.warn(e)}return res};return row}})();
setInterval(()=>{try{if(!G||G.sel)return;ajoTick();if(busy())return;sanitation();if(busy())return;owReady();if(busy())return;owInvite();if(busy())return;ajoOffer()}catch(e){console.warn("lagos",e)}},1500);
return{show,close,hawkers,sanDay,sanitation,owInvite,owReady,owView,ajoOffer,ajoTick,ajoPay,ajoText,HAWK}})();
