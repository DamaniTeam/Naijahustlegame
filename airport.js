/* Naija Hustle — the airport (stage 2 of "interactive places").
   A walk-in terminal in every city: airline check-in (fly to another city: visit or relocate, chosen each time),
   the international desk (japa, needs the visa from the Tech Hub), helicopter charter on the helipad, and the
   private-jet centre (hire a jet, or buy one and park it in a hangar). Getting there: Trek / Keke / Bus / Cab
   (or your own car) from the city map. Changing city saves the game and reloads the page so every scene is
   rebuilt for the new city; on reload the game continues by itself and you walk out of the arrival hall.
   Airline, charter and jet-centre names are made up. */
const AIR=(function(){
const CITY={lagos:[6.52,3.35],abuja:[9.06,7.49],kano:[12.00,8.52],ph:[4.85,7.02],enugu:[6.47,7.56],ibadan:[7.36,3.97]};
const AIRP={ibadan:["Ibadan Airport","airport",16,4,"Alakia · small domestic airport"]};
const LINES=[["Kolanut Air","#0f6b3f"],["Udara Wings","#a3361f"],["Ofada Airways","#1f4e8c"]];
const SLOTS=[7.17,9.75,12.5,15.33,18.08,20.5]; /* departures each day, per destination (shifted a little per city) */
const CFG={trip:{trek:6},guest:15000,japaTicket:1350000,tour:450000,jetPrice:1900000000,hangar:150000,biz:2.6};
const nm=n=>"₦"+Math.round(n).toLocaleString("en-NG");
const RGN=k=>(typeof RG!=="undefined"&&RG[k]?RG[k].n:k);
function km(a,b){const p=CITY[a],q=CITY[b];if(!p||!q)return 500;const dy=(p[0]-q[0])*111,dx=(p[1]-q[1])*111*Math.cos((p[0]+q[0])/2*Math.PI/180);return Math.round(Math.hypot(dx,dy))}
function fare(to){return Math.round((70000+km(G.rg,to)*120)/500)*500}
function flyMin(to){return Math.round(35+km(G.rg,to)*.09)}
function chopFare(to){return Math.round((600000+km(G.rg,to)*4500)/10000)*10000}
function chopMin(to){return Math.round(20+km(G.rg,to)*.25)}
function jetFare(to){return Math.round((4500000+km(G.rg,to)*9000)/10000)*10000}
function ownFuel(to){return Math.round((1200000+km(G.rg,to)*2500)/10000)*10000}
function others(){return Object.keys(CITY).filter(k=>k!==G.rg)}
function name(rg){const P=typeof MKTS!=="undefined"&&MKTS.PLACES[rg||G.rg];const a=P&&P.p.find(p=>p[1]==="airport");return a?a[0]:RGN(rg||G.rg)+" Airport"}
/* Ibadan's map had no airport pin yet */
(function(){try{if(typeof MKTS!=="undefined"&&MKTS.PLACES.ibadan&&!MKTS.PLACES.ibadan.p.some(p=>p[1]==="airport"))MKTS.PLACES.ibadan.p.push(AIRP.ibadan)}catch(e){}})();

/* ---------- money: cash first, then the bank account ---------- */
function canPay(v){return G.cash+((G.bank&&G.bank.acct&&G.bank.bal)||0)>=v}
function pay(v){if(!canPay(v))return false;const c=Math.min(G.cash,v);G.cash-=c;if(v>c)G.bank.bal-=v-c;return true}
function funds(){return G.cash+((G.bank&&G.bank.acct&&G.bank.bal)||0)}

/* ---------- distance from where you are to the airport, from the city map layout ---------- */
function roadKm(){try{const P=MKTS.PLACES[G.rg],a=P.p.find(p=>p[1]==="airport");let h;
  if(MODE==="island"){const m=P.p.find(p=>p[5]==="market");h=m?[0,m[2],m[3]]:null}
  if(!h){const ra=(rg().a||"").toLowerCase();const ha=(P.areas||[]).find(x=>ra.includes(x[0].toLowerCase().split(" ")[0]))||(P.areas||[])[0];h=[0,ha[1]+2.5,ha[2]+2]}
  return Math.max(4,Math.min(40,Math.round(Math.hypot(a[2]-h[1],a[3]-h[2])*.8)))}catch(e){return 15}}
function rides(k){k=+k;if(!isFinite(k)||k<0)k=1; /* Dec 28: a missing distance must never turn fares/cash into NaN */
 const jam=G.rg==="lagos"?1.5:G.rg==="kano"||G.rg==="ibadan"?1:1.2,h=hr(),rush=(h>=7&&h<10)||(h>=16&&h<20)?1.4:1,l=[];
 l.push({id:"trek",i:"🚶🏾",n:"Trek",p:0,m:Math.round(k*12),ok:k<=CFG.trip.trek,why:"Too far to trek ("+k+" km)",o:{f:-Math.round(k*1.5),e:-Math.round(k*1.2),th:-Math.round(k*2)}});
 /* Lagos city pass (Dec 26): rush hour (7–10am, 4–8pm) makes danfo, keke and cabs dearer, not only slower; the BRT keeps
    its government fare (₦430–1,710 since March 2026) and its own lane, but you wait at the terminal */
 const lg=G.rg==="lagos",rp=lg&&rush>1?1.3:1,rr=v=>Math.round(v*rp/50)*50;
 l.push({id:"keke",i:"🛺",n:"Keke",p:rr(Math.max(500,Math.round(k*150/50)*50)),m:Math.round((k*4+10)*rush),rush:rp>1});
 l.push({id:"bus",i:"🚌",n:lg?"Danfo":"Bus",p:rr(Math.max(300,Math.round(k*60/50)*50)),m:Math.round((k*5+20)*jam*rush),rush:rp>1});
 if(lg&&k>=3)l.push({id:"brt",i:"🚍",n:"BRT bus",p:Math.min(1710,Math.max(430,Math.round(k*45/10)*10)),m:Math.round((k*3.5+25)*(rush>1?1.15:1))});
 l.push({id:"cab",i:"🚕",n:lg?"Ride app car":"Cab",p:Math.max(2500,Math.round(k*450*rp/100)*100),m:Math.round((k*2.5+5)*jam*rush),rush:rp>1});
 if((G.car||0)>0)l.push({id:"car",i:"🚗",n:"Drive your car",p:Math.round(k*120/50)*50,m:Math.round((k*2.5+5)*jam*rush),fuel:1});
 return l}
/* Dec 26 (owner): a ride is judged by when you ARRIVE, not when you leave. late(row,r,[open,close]) greys out a
   ride that gets you there after closing (or before opening). close may pass midnight (club 18–26). */
function clockM(m){m=((m%1440)+1440)%1440;const h=Math.floor(m/60),mi=Math.round(m%60);return(h%12||12)+":"+String(mi).padStart(2,"0")+(h<12?"am":"pm")}
function openAt(o,m){const h=(((m%1440)+1440)%1440)/60;if(o[0]===0&&o[1]>=24)return true;return o[1]>24?(h>=o[0]||h<o[1]-24):(h>=o[0]&&h<o[1])}
function late(row,r,o){if(!o||row[3]&&r.ok===false)return row;const a=G.t+r.m;if(!openAt(o,a)){row[3]=true;row[1]="You'd get there at "+clockM(a)+" · closed then (open "+clockM(o[0]*60)+"–"+clockM(o[1]*60)+")"}return row}
/* Dec 26 (owner): our own ride look — a green-and-white "motor park ticket" (not the competitor's white sheet with
   prices on the right): emoji badge, ride name with the ARRIVAL time, a tilted fare stamp, dashed tear line.
   CSS keys on .tk inside the button (:has), so other menus keep the normal look. */
(function(){if(document.getElementById("tkcss"))return;const st=document.createElement("style");st.id="tkcss";st.textContent=
 "#pn button.a:has(.tk){position:relative;background:#fbfff9;color:#0d3b22;border:2px solid #008751;border-radius:12px;padding:8px 12px 8px 14px;box-shadow:0 2px 0 #00602f}"+
 "#pn button.a:has(.tk)::before,#pn button.a:has(.tk)::after{content:'';position:absolute;top:50%;width:12px;height:12px;margin-top:-6px;border-radius:50%;background:var(--bg,#2a2140);border:2px solid #008751}"+
 "#pn button.a:has(.tk)::before{left:-8px}#pn button.a:has(.tk)::after{right:-8px}"+
 "#pn button.a:has(.tk) small{color:#3c6b51;border-top:1.5px dashed #9fd0b3;margin-top:6px;padding-top:5px}"+
 "#pn button.a:has(.tk):disabled{opacity:.55;filter:grayscale(.8);box-shadow:none}"+
 ".tk{display:flex;align-items:center;gap:10px}.tki{font-style:normal;font-size:24px;width:40px;height:40px;display:grid;place-items:center;background:#e3f4ea;border-radius:50%;flex:none}"+
 ".tkn{flex:1;font-weight:700;font-size:16px;line-height:1.15}.tkn em{display:block;font-style:normal;font-weight:500;font-size:12.5px;color:#2f7a52}"+
 ".tkp{flex:none;transform:rotate(-5deg);border:2px dashed #008751;color:#008751;border-radius:8px;padding:2px 8px;font-weight:800;font-size:15px;background:#fff}"+
 ".tkp.fr{border-color:#c79a00;color:#8a6a00}";document.head.appendChild(st)})();
function rideRow(r,go,loc){const ar=r.ok===false?"":"Arrive about "+clockM(G.t+r.m);return['<span class="tk"><i class="tki">'+r.i+'</i><span class="tkn">'+r.n+(ar?"<em>"+ar+"</em>":"")+'</span><b class="tkp'+(r.p?"":" fr")+'">'+(r.p?nm(r.p):"free")+"</b></span>",r.ok===false?r.why:"About "+r.m+" min"+(r.fuel?" · fuel":"")+(r.rush?" · rush-hour fare":"")+(r.id==="brt"?" · fixed government fare, wait at the terminal":"")+(r.id==="cab"&&G.rg==="lagos"&&!loc?" · "+((typeof MKTS!=="undefined"&&MKTS.cur().jam)||"traffic"):""),()=>{if(r.id==="car")G.dirt=Math.min(100,(G.dirt||0)+12);return go(r)},r.ok===false||(r.p>G.cash)]}

/* ---------- getting to the airport (called from the city map, the Tech Hub, anywhere outside) ---------- */
let busy=0;
function trip(){if(typeof ACTV!=="undefined"&&ACTV){toast("Finish what you're doing first.");return}
 if(MODE==="airport"){toast("📍 You're already at the airport.");return}
 const k=roadKm();cur={fn:()=>({t:"✈️ Go to "+name(),d:"The airport is about <b>"+k+" km</b> away. How will you go?"+(G.cash<300?" You need cash for transport.":""),o:rides(k).map(r=>rideRow(r,goRide)).concat([["⬅ Not now","",()=>{cur=null;draw();return null}]])})};G.pm="";draw()}
function goRide(r){const after=()=>{cur=null;draw();if(MODE!=="out")exitInt();G.cash-=r.p;use(Object.assign({t:r.m/60},r.o||{}));enterInt("airport");G.pm="";toast(r.i+" "+(r.id==="trek"?"You trekked":"You took a "+r.n.toLowerCase())+" to the airport"+(r.p?" ("+nm(r.p)+")":"")+".");hud();save()};
 if(MODE==="home"&&typeof NEEDS!=="undefined"&&NEEDS.door(()=>after()))return null;after();return null}
/* leaving the terminal by the main door */
function leave(){if(busy)return true;cur={fn:()=>({t:"🚪 Leave the airport",d:"Ride back to "+(G.away?"your guest house":"your street")+" ("+roadKm()+" km).",o:rides(roadKm()).map(r=>rideRow(r,goBack)).concat([["⬅ Stay inside","",()=>{cur=null;draw();return null}]])})};G.pm="";draw();return true}
function goBack(r){cur=null;draw();G.cash-=r.p;use(Object.assign({t:r.m/60},r.o||{}));exitInt();toast(r.i+" Back on your street"+(r.p?" ("+nm(r.p)+")":"")+".");hud();save();return null}

/* ---------- flights ---------- */
function nextDep(to){const h=hr()+.75,off=(others().indexOf(to)*.37)%1.2;for(const s of SLOTS){const d=s+off;if(d>=h)return{at:d,wait:d-hr()}}return{at:SLOTS[0]+off,wait:24-hr()+SLOTS[0]+off,tom:1}}
const clock=h=>{const H=Math.floor(h)%24,M=Math.round((h%1)*60);return (H%12||12)+":"+String(M).padStart(2,"0")+(H<12?"am":"pm")};
function student(){return !!(G.crs&&!G.deg)}
function deskView(){const l=others().map(to=>{const d=nextDep(to),f=fare(to);return["✈️ "+RGN(to)+" · from "+nm(f),"Next flight "+clock(d.at)+(d.tom?" tomorrow":"")+" · "+flyMin(to)+" min in the air · "+km(G.rg,to)+" km",()=>{cur={fn:()=>whyView(to,"flight")};G.pm="";return ""}]});
 return{t:"🛫 Airline check-in",d:"Three airlines share this hall: "+LINES.map(x=>x[0]).join(", ")+". Pick where you're flying. Economy or business on the next screen."+(G.away?" <br>📍 You're visiting. Your home is in <b>"+RGN(G.away.rg)+"</b>.":""),o:l}}
/* visiting or relocating? asked every time */
function whyView(to,how){const home=G.away?G.away.rg:G.rg,back=to===home;
 const ttl=how==="flight"?"✈️ "+RGN(to):how==="chop"?"🚁 "+RGN(to):"🛩️ "+RGN(to);
 if(back)return{t:ttl,d:"This is your home city. Fly back home?",o:[["🏠 Fly home","Your visit ends",()=>{cur={fn:()=>classView(to,how,"home")};return ""}],["⬅ Back","",()=>{cur={fn:how==="flight"?deskView:how==="chop"?chopView:jetView};return ""}]]};
 const why=relocWhy(to);
 return{t:ttl,d:"Is this a visit, or are you moving there?",o:[["🧳 Just visiting","Keep your home in "+RGN(home)+". Guest house "+nm(CFG.guest)+" a night. Rent at home still runs.",()=>{cur={fn:()=>classView(to,how,"visit")};return ""}],
  ["📦 Relocating",why||"Move your life to "+RGN(to)+". You'll pick a new place to live.",()=>{cur={fn:()=>areaView(to,how)};return ""},!!why],
  ["⬅ Back","",()=>{cur={fn:how==="flight"?deskView:how==="chop"?chopView:jetView};return ""}]]}}
function relocWhy(to){if(student())return "You're still in school here. Finish (or drop out) before you relocate.";if(G.house)return "You own your house here. Selling a house comes in a later update, so you can visit but not relocate yet.";if(G.owe>0)return "Pay the "+nm(G.owe)+" rent you owe first.";return null}
function jobNote(to){if(!G.job||typeof JOBS==="undefined")return "";const J=JOBS[G.job];if(J&&J.rg&&J.rg!==to)return " ⚠️ Your job as "+J.n+" is only in "+RGN(J.rg)+". Relocating ends it.";return " Your job as "+(J?J.n:"worker")+" moves with you."}
function areaView(to,how){const L=to==="lagos"?JUMIA_L():JUMIA_O(),n=(G.rms||[]).length;
 return{t:"📦 Where will you live in "+RGN(to)+"?",d:"Moving in costs 3 days' rent. Your family stays in "+RGN(G.away?G.away.rg:G.rg)+(n?" and your roommate"+(n>1?"s":"")+" stay"+(n>1?"":"s")+" behind":"")+"."+jobNote(to),
  o:L.filter(a=>a.k!=="family").map(a=>{const fee=a.rent*3;return["🏠 "+a.n+(a.w?", "+a.w:"")+" · move-in "+nm(fee),nm(a.rent)+" rent a day · "+a.fx,()=>{cur={fn:()=>classView(to,how,"move",a.k)};return ""}]}).concat([["⬅ Back","",()=>{cur={fn:()=>whyView(to,how)};return ""}]])}}
function JUMIA_L(){return JUMIA.AREAS("lagos")}
function JUMIA_O(){return JUMIA.AREAS("abuja")}
function moveFee(to,ak){const a=(to==="lagos"?JUMIA_L():JUMIA_O()).find(x=>x.k===ak);return a?a.rent*(to==="lagos"?20:3):0}
function classView(to,how,why,ak){const mf=why==="move"?moveFee(to,ak):0,tag=why==="move"?" + move-in "+nm(mf):"";
 if(how==="flight"){const f=fare(to),b=Math.round(f*CFG.biz/500)*500,d=nextDep(to);
  return{t:"🎫 "+RGN(G.rg)+" → "+RGN(to),d:"Departs "+clock(d.at)+(d.tom?" tomorrow":"")+", "+flyMin(to)+" min flight. Check-in closes 45 min before. You have "+nm(funds())+" (cash + bank).",
   o:[["💺 Economy · "+nm(f)+tag,"Snacks and a small bottle of water",()=>fly(to,"flight",why,ak,f+mf,{t:d.wait+flyMin(to)/60,mo:-2,th:6,f:3}),!canPay(f+mf)],
    ["🥂 Business · "+nm(b)+tag,"Lounge, hot meal, comfy seat. Mood +6, Rep +2",()=>fly(to,"flight",why,ak,b+mf,{t:d.wait+flyMin(to)/60,mo:6,rep:2,th:15,f:20,e:4}),!canPay(b+mf)],
    ["⬅ Back","",()=>{cur={fn:()=>whyView(to,how)};return ""}]]}}
 if(how==="chop"){const f=chopFare(to);return{t:"🚁 Charter to "+RGN(to),d:"Straight from the helipad, no queue. "+chopMin(to)+" min.",o:[["🚁 Fly now · "+nm(f)+tag,"Rep +4, Mood +8",()=>fly(to,"chop",why,ak,f+mf,{t:chopMin(to)/60+.25,mo:8,rep:4}),!canPay(f+mf)],["⬅ Back","",()=>{cur={fn:()=>whyView(to,how)};return ""}]]}}
 const own=G.jet&&G.jet.at===G.rg,f=own?ownFuel(to):jetFare(to);
 return{t:"🛩️ Private jet to "+RGN(to),d:own?"Your own jet: you pay fuel, crew and landing fees.":"A chartered jet with crew. Leaves when you are ready.",o:[["🛩️ Fly now · "+nm(f)+tag,own?"Fuel, crew and landing":"Rep +6, Mood +10",()=>fly(to,own?"own":"jet",why,ak,f+mf,{t:flyMin(to)/60+.25,mo:10,rep:own?5:6}),!canPay(f+mf)],["⬅ Back","",()=>{cur={fn:()=>whyView(to,how)};return ""}]]}}
/* take off: pay, spend the time, set the new city, save, reload */
function fly(to,how,why,ak,cost,o){if(!pay(cost))return "You don't have enough money for this.";
 const from=G.rg;use(o);G.pm="";
 if(why==="home"){G.away=null}
 else if(why==="visit"){if(!G.away)G.away={rg:from,d:day()}}
 else if(why==="move"){if(G.job&&typeof JOBS!=="undefined"&&JOBS[G.job]&&JOBS[G.job].rg&&JOBS[G.job].rg!==to){G.job=null}G.away=null;G.area=ak;G.rms=[];G.rm=null;G.rentX=0;G.rentArea=null;G.late=0;G.uni=null}
 G.rg=to;if(how==="own")G.jet.at=to;G.land={to,how,why,from};G.at=null;
 if(G.rg!==from)ms0();save();takeoff(to,how);return null}
function ms0(){G.flights=(G.flights||0)+1}
function takeoff(to,how){busy=1;cur=null;draw();const d=document.createElement("div");d.id="airgo";
 d.style.cssText="position:fixed;inset:0;z-index:9999;background:linear-gradient(#0b3d2a,#008751);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font:600 20px system-ui,sans-serif;text-align:center;padding:24px";
 d.innerHTML='<div style="font-size:64px;animation:airf 1.6s ease-in-out infinite">'+(how==="chop"?"🚁":"✈️")+'</div><div style="margin-top:14px">'+(how==="chop"?"Flying":"In the air")+" to "+RGN(to)+'…</div><div style="font-weight:400;font-size:14px;opacity:.85;margin-top:8px">Your game is saved. The new city is loading.</div><style>@keyframes airf{0%,100%{transform:translate(-40px,6px) rotate(-6deg)}50%{transform:translate(40px,-6px) rotate(6deg)}}</style>';
 document.body.appendChild(d);setTimeout(()=>{try{location.reload()}catch(e){d.remove();busy=0}},1800)}
/* after the reload: continue the saved game and walk out of the arrival hall */
function boot(){let s=null;try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(!s||!s.G||!s.G.land||s.G.sel||s.G.end)return;
 try{loadGame();const L=G.land;G.land=null;G.tm="";G.tt=0;enterInt("airport");
  const msg=L.why==="move"?"Welcome to your new life in "+RGN(L.to)+"! Your new place is waiting. Take a ride to your street from the main door.":L.why==="home"?"Welcome home to "+RGN(L.to)+".":"Welcome to "+RGN(L.to)+"! You're visiting, so you'll sleep at a guest house ("+nm(CFG.guest)+" a night). Your home in "+RGN(G.away?G.away.rg:L.from)+" still charges rent. Fly back from any check-in desk.";
  Q.push({t:(L.how==="chop"?"🚁 ":"🛬 ")+"Landed at "+name(L.to),d:msg+(L.how==="own"?" Your jet is now parked here.":""),o:[["Oya!",""]],pop:1});nextQ();save()}catch(e){console.warn("airport arrival",e)}}

/* ---------- the international desk ---------- */
function japaView(){const ok=G.visa,t=CFG.japaTicket,l=[];
 if(ok)l.push(["✈️ Board the international flight · "+nm(t),"This ends your Naija life",()=>{if(!pay(t))return "You need "+nm(t)+" for the ticket.";ending("japa");return ""},!canPay(t)]);
 l.push(["📋 What you need","IELTS "+(G.ielts?"✅":"❌")+" · Visa "+(G.visa?"✅":"❌")+" · Ticket "+nm(t),()=>"The IELTS exam and the visa application are at the Tech Hub. Proof of funds for the visa is "+nm(3000000)+". Come back here with the visa to fly out."]);
 return{t:"🛂 International departures",d:ok?"Passport, visa, two Ghana-must-go bags. This is it.":"The officer looks at your passport. “Where is your visa?”",o:l}}

/* ---------- helicopter charter ---------- */
function chopView(){const l=others().map(to=>["🚁 "+RGN(to)+" · "+nm(chopFare(to)),chopMin(to)+" min · lands at a city helipad",()=>{cur={fn:()=>whyView(to,"chop")};return ""}]);
 l.unshift(["🌆 City tour, 30 min · "+nm(CFG.tour),"See "+RGN(G.rg)+" from the sky. Mood +15, Rep +3",()=>{if(!pay(CFG.tour))return "Not enough money.";use({t:.75,mo:15,rep:3});return rnd(["The pilot flew you low over "+((typeof MKTS!=="undefined"&&MKTS.cur().mk)||"the market")+". Everybody looked up.","You filmed everything. Your status is on fire tonight. 🔥","Traffic looks small from up here. You laughed."])},!canPay(CFG.tour)]);
 return{t:"🚁 Skyline Choppers",d:"Helicopter charter from the helipad. Fast, loud and not cheap.",o:l}}

/* ---------- private jets: hire, or buy one and park it ---------- */
function jetView(){const l=[],own=G.jet;
 if(own){if(own.at===G.rg){l.push(...others().map(to=>["🛩️ Fly your jet to "+RGN(to)+" · "+nm(ownFuel(to)),flyMin(to)+" min · fuel, crew, landing",()=>{cur={fn:()=>whyView(to,"jet")};return ""}]))}
  else l.push(["Your jet is parked in "+RGN(own.at),"Fly there to use it, or bring it here",()=>"",true],["🔁 Ferry your jet here · "+nm(ownFuel(own.at)),"The crew flies it over. Ready in "+flyMin(own.at)+" min.",()=>{const f=ownFuel(own.at);if(!pay(f))return "Not enough money.";const m=flyMin(own.at);own.at=G.rg;use({t:m/60});return "Your jet has landed and is parked in hangar 2. ✨"},!canPay(ownFuel(own.at))]);
  l.push(["💰 Sell your jet · "+nm(CFG.jetPrice*.7),"70% of what you paid",()=>{G.jet=null;G.cash+=CFG.jetPrice*.7;return "Sold. The money is in your hand."}])}
 else{l.push(...others().map(to=>["🛩️ Hire a jet to "+RGN(to)+" · "+nm(jetFare(to)),flyMin(to)+" min · crew included",()=>{cur={fn:()=>whyView(to,"jet")};return ""},!canPay(jetFare(to))]));
  l.push(["🛩️ Buy a light jet · "+nm(CFG.jetPrice),"Parked here · hangar "+nm(CFG.hangar)+" a day",()=>{if(!pay(CFG.jetPrice))return "Not enough money. Keep hustling.";G.jet={at:G.rg,owe:0};G.rep=cl(G.rep+15);return "🛩️ You own a private jet! It's parked in hangar 2. Hangar and crew cost "+nm(CFG.hangar)+" a day."},!canPay(CFG.jetPrice)])}
 return{t:"🛩️ Naija Jet Centre",d:own?"Your jet is in hangar 2"+(own.at===G.rg?" here.":" in "+RGN(own.at)+".")+(own.owe?" ⚠️ Hangar fees owed: "+nm(own.owe)+".":""):"Hire a jet with crew, or buy one and park it here. You have "+nm(funds())+".",o:l}}

/* ---------- food kiosk ---------- */
function kioskView(){return{t:"🥧 Mama Put Express",d:"Airport prices. Everything costs double, but you're hungry.",o:[
 ["Meat pie and a Coke · "+nm(3500),"Energy +18, Thirst +20",()=>go({c:-3500,f:18,th:20,t:.2},"Hot meat pie. Cold Coke. Life is good.")],
 ["Jollof rice and chicken · "+nm(7500),"Energy +40, Mood +4",()=>go({c:-7500,f:40,mo:4,t:.4},"Airport jollof. Not like mama's, but it'll do.")],
 ["Bottle of water · "+nm(800),"Thirst +30",()=>go({c:-800,th:30},"Cold water. Ahh.")]]}}

/* ---------- daily costs: guest house while visiting, hangar for your jet ---------- */
let lastDay=0,homeTold=0;
function tick(){if(typeof G==="undefined"||!G||G.sel||G.end)return;const d=day();if(!lastDay)lastDay=d;
 if(d>lastDay){lastDay=d;const m=[];
  if(G.away&&!(G.hotel>=d-1)){if(pay(CFG.guest))m.push("Guest house: "+nm(CFG.guest)+".");else{G.mo=cl(G.mo-8);m.push("You couldn't pay the guest house, so you slept in a friend's parlour. Mood −8.")}}
  if(G.jet){if(G.jet.owe)G.jet.owe+=CFG.hangar;else if(!pay(CFG.hangar))G.jet.owe=CFG.hangar;if(G.jet.owe&&pay(G.jet.owe))G.jet.owe=0;
   if(G.jet.owe>=CFG.hangar*5){const back=CFG.jetPrice*.5-G.jet.owe;G.jet=null;G.cash+=Math.max(0,back);m.push("😢 Unpaid hangar fees: the jet centre sold your jet. You got "+nm(Math.max(0,back))+".")}
   else if(G.jet.owe)m.push("⚠️ Hangar fees owed: "+nm(G.jet.owe)+".")}
  if(m.length)toast(m.join(" "))}
 if(G.away&&MODE==="home"&&!homeTold){homeTold=1;toast("🏨 Your guest house in "+RGN(G.rg)+". Home is "+RGN(G.away.rg)+".")}if(MODE!=="home")homeTold=0}

/* ---------- the terminal ---------- */
function canvasBoard(){const c=document.createElement("canvas");c.width=1024;c.height=320;const q=c.getContext("2d");q.fillStyle="#0b1b33";q.fillRect(0,0,1024,320);
 q.fillStyle="#ffd166";q.font="bold 34px system-ui,sans-serif";q.fillText("DEPARTURES",28,46);q.fillStyle="#8fb3d9";q.font="22px system-ui,sans-serif";q.fillText(name(),330,44);
 q.font="bold 24px ui-monospace,monospace";const st=["ON TIME","BOARDING","ON TIME","DELAYED","ON TIME"];
 others().forEach((to,i)=>{const y=96+i*44,d=SLOTS[(i+2)%SLOTS.length]+(i*.37)%1.2;q.fillStyle=i%2?"#10243f":"#0d203a";q.fillRect(16,y-30,992,40);
  q.fillStyle="#fff";q.fillText(clock(d),28,y);q.fillText(RGN(to).toUpperCase(),190,y);q.fillStyle="#9fd1ff";q.fillText(LINES[i%3][0].toUpperCase()+" "+(100+i*37),470,y);
  q.fillStyle="#fff";q.fillText("GATE "+(i+1),770,y);q.fillStyle=st[i]==="DELAYED"?"#ff6b6b":st[i]==="BOARDING"?"#7bd88f":"#ffd166";q.fillText(st[i],880,y)});
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}
function signTex(txt,bg,fg){const c=document.createElement("canvas");c.width=512;c.height=96;const q=c.getContext("2d");q.fillStyle=bg;q.fillRect(0,0,512,96);q.fillStyle=fg||"#fff";q.font="bold 40px system-ui,sans-serif";q.textAlign="center";q.textBaseline="middle";q.fillText(txt,256,50);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}
function build(){const W=26,D=18,I=room("airport",W,D,0xd8d4cc,0xeef0ec),b=I.b,sc=I.sc;I.follow=1;I.tagR=3.4;
 const M=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c},o||{}));
 /* polished floor bands and the apron (right side) */
 for(let x=-12.5;x<6;x+=2)b(1,.012,D-.4,0xcfcac0,x,.007,0);
 b(7,.015,D-.4,0x6d7178,9.5,.008,0);[-6,-2,2,6].forEach(z=>b(6.6,.02,.1,0xf6c90e,9.5,.02,z));
 /* glass wall between hall and apron, with a gap to walk through */
 const gl=M(0x9fd6ee,{transparent:true,opacity:.28,metalness:.2,roughness:.05});[[-5.5,7],[5.5,7]].forEach(([z,l])=>{b(.08,2.2,l,gl,6.1,1.1,z,1)});b(.16,.1,D,0x9a9da3,6.1,2.25,0);
 /* departures board on the back wall */
 b(.12,3.2,.12,0x444,-2.6,1.6,-8.5);b(.12,3.2,.12,0x444,2.6,1.6,-8.5);const bd=new THREE.Mesh(new THREE.PlaneGeometry(5.6,1.75),new THREE.MeshBasicMaterial({map:canvasBoard()}));bd.position.set(0,2.35,-8.42);sc.add(bd);b(5.8,1.9,.08,0x1c2533,0,2.35,-8.5);
 I.spot("Departures board","🖥️",0,-7.2,()=>({t:"🖥️ Departures",d:"Flights from "+name()+" today. Times are the same every day.",o:others().map(to=>{const d=nextDep(to);return[RGN(to)+" · next "+clock(d.at)+(d.tom?" tomorrow":""),flyMin(to)+" min · from "+nm(fare(to)),null,true]})}),1.4);
 /* three airline check-in counters */
 LINES.forEach((ln,i)=>{const x=-10+i*2.6;b(2.2,1,.7,0xe9e4da,x,.5,-5.6,1);b(2.2,.06,.75,0x3b3f46,x,1.03,-5.6);
  const s=new THREE.Mesh(new THREE.PlaneGeometry(2.1,.4),new THREE.MeshBasicMaterial({map:signTex(ln[0],ln[1])}));s.position.set(x,1.9,-6.3);sc.add(s);b(2.2,.46,.05,0x222,x,1.9,-6.34);
  b(.5,.12,.4,0x2a2a2a,x+.6,1.12,-5.7);I.npc({fem:i%2,skin:(i*2+1)%6,hair:i%2?3:0,out:3,col:[2,0,5][i]},x,-6.45,0,"idle",0);
  [-1.3,-.4,.5].forEach((dz,k)=>{I.c(.04,.9,0x9a9aa0,x-1.1+k*1.1,.45,-4.4);});b(2.2,.04,.04,0xb3123a,x,.85,-4.4)});
 I.spot("Check-in & tickets","🛫",-7.4,-4.4,deskView,1.5);
 /* international desk */
 b(3,1,.7,0x0f6b3f,1.8,.5,-5.6,1);b(3,.06,.75,0x2f3237,1.8,1.03,-5.6);const js=new THREE.Mesh(new THREE.PlaneGeometry(2.9,.42),new THREE.MeshBasicMaterial({map:signTex("INTERNATIONAL · IMMIGRATION","#0f6b3f")}));js.position.set(1.8,1.9,-6.3);sc.add(js);
 I.npc({fem:0,skin:4,hair:0,out:4,col:0},1.8,-6.45,0,"idle",0);b(.9,.1,.6,0x9c8c6c,3.6,.05,-4.6);
 I.spot("International / Japa","🛂",1.8,-4.4,japaView,1.3);
 /* waiting seats */
 const seat=M(0x1f4e8c);[-1,1.6].forEach(z=>{for(let k=0;k<5;k++){const x=-5+k*.9;b(.8,.08,.6,seat,x,.45,z);b(.8,.6,.08,seat,x,.75,z+.32);I.c(.03,.42,0x888,x,.21,z)}I.sol.push([-5.5,-1+.4,z-.35,z+.45])});
 I.spot("Waiting seats","💺",-3.2,.35,()=>({t:"💺 Waiting area",d:"Sit and rest while you wait. Phones charging everywhere, somebody's baby crying.",o:[["Rest a bit (30 min)","Sleep +3, Stress down",()=>go({t:.5,e:3,mo:1},"You rested your legs. A man beside you is shouting on the phone about a contract.")]]}),.9,{x:-3.2,z:-1.05,ry:Math.PI});
 /* food kiosk */
 b(2.4,1,.8,0xc0392b,-10.8,.5,2.4,1);b(2.6,.12,1.1,0xf4d03f,-10.8,2.2,2.4);I.c(.05,1.2,0x777,-11.9,1.6,2.9);I.c(.05,1.2,0x777,-9.7,1.6,2.9);
 [0,1,2].forEach(k=>{b(.25,.25,.25,[0xd4a373,0xe9c46a,0x8d5524][k],-11.4+k*.5,1.13,2.3)});I.npc({fem:1,skin:2,hair:4,out:5,col:3},-10.8,1.75,0,"talk",0);
 I.spot("Food kiosk","🥧",-10.8,3.5,kioskView,1.2);
 /* travellers with suitcases */
 const bag=(x,z,c)=>{b(.42,.6,.25,c,x,.34,z);b(.04,.3,.04,0x222,x,.79,z)};
 [[-6.5,4.3,.8,{fem:1,skin:3,hair:1,out:1,col:4}],[-1.6,5,2.6,{fem:0,skin:1,hair:2,out:0,col:1}],[3,1.6,-1.2,{fem:0,skin:5,hair:1,out:6,col:6}],[-8.6,-1.8,1.6,{fem:1,skin:0,hair:3,out:5,col:2}]].forEach(([x,z,ry,lk],i)=>{I.npc(lk,x,z,ry,i%2?"talk":"idle");bag(x+.45,z+.15,[0x8e44ad,0x2c3e50,0xc0392b,0x16a085][i])});
 /* helipad + helicopter (back of the apron) */
 const hp=new THREE.Mesh(new THREE.CircleGeometry(2.3,40),M(0x2f3338));hp.rotation.x=-Math.PI/2;hp.position.set(9.6,.03,-4.6);sc.add(hp);
 const ring=new THREE.Mesh(new THREE.RingGeometry(2,2.15,40),M(0xffffff));ring.rotation.x=-Math.PI/2;ring.position.set(9.6,.035,-4.6);sc.add(ring);
 b(.25,.02,1.4,0xffffff,9,.04,-4.6);b(.25,.02,1.4,0xffffff,10.2,.04,-4.6);b(1.2,.02,.25,0xffffff,9.6,.04,-4.6);
 const H=new THREE.Group();H.position.set(9.6,0,-4.6);H.rotation.y=-.5;sc.add(H);
 const body=new THREE.Mesh(new THREE.SphereGeometry(.8,18,12),M(0x1d5fa8,{metalness:.3,roughness:.4}));body.scale.set(1.5,.85,.85);body.position.y=1.05;H.add(body);
 const cab=new THREE.Mesh(new THREE.SphereGeometry(.55,16,10,0,Math.PI*2,0,Math.PI/2),M(0x9fd6ee,{metalness:.4,roughness:.1}));cab.rotation.z=-Math.PI/2;cab.position.set(.75,1.1,0);H.add(cab);
 const tail=new THREE.Mesh(new THREE.CylinderGeometry(.08,.18,2.2,10),M(0x1d5fa8));tail.rotation.z=Math.PI/2;tail.position.set(-1.9,1.25,0);H.add(tail);
 const fin=new THREE.Mesh(new THREE.BoxGeometry(.3,.6,.06),M(0xffffff));fin.position.set(-2.95,1.45,0);H.add(fin);
 [-.45,.45].forEach(z=>{const sk=new THREE.Mesh(new THREE.BoxGeometry(1.8,.06,.06),M(0x333333));sk.position.set(0,.2,z);H.add(sk);[-.5,.5].forEach(x=>{const p=new THREE.Mesh(new THREE.BoxGeometry(.05,.5,.05),M(0x333333));p.position.set(x,.45,z);H.add(p)})});
 const mast=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.35,8),M(0x333333));mast.position.y=1.9;H.add(mast);
 const rot=new THREE.Group();rot.position.y=2.08;H.add(rot);[0,1].forEach(k=>{const bl=new THREE.Mesh(new THREE.BoxGeometry(4.2,.03,.16),M(0x222222));bl.rotation.y=k*Math.PI/2;rot.add(bl)});
 I.sol.push([7.6,11.6,-6.4,-2.8]);
 b(1.8,1,.6,0x1d5fa8,7.2,.5,-1.6,1);const cs=new THREE.Mesh(new THREE.PlaneGeometry(1.7,.34),new THREE.MeshBasicMaterial({map:signTex("SKYLINE CHOPPERS","#1d5fa8")}));cs.position.set(7.2,1.55,-1.92);cs.rotation.y=0;sc.add(cs);
 I.npc({fem:0,skin:2,hair:0,out:3,col:5},7.2,-2.2,0,"idle",0);I.spot("Helicopter charter","🚁",7.2,-.6,chopView,1.2);
 /* private jet (front of the apron) with its hangar desk */
 const J=new THREE.Group();J.position.set(10.3,0,4.4);J.rotation.y=Math.PI/2+.15;sc.add(J);const wm=M(0xf4f4f4,{metalness:.35,roughness:.35});
 const fus=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,4.6,16),wm);fus.rotation.x=Math.PI/2;fus.position.y=1.05;J.add(fus);
 const nose=new THREE.Mesh(new THREE.SphereGeometry(.42,16,10),wm);nose.scale.set(1,1,1.6);nose.position.set(0,1.05,2.3);J.add(nose);
 const tc=new THREE.Mesh(new THREE.ConeGeometry(.42,1,16),wm);tc.rotation.x=-Math.PI/2;tc.position.set(0,1.1,-2.8);J.add(tc);
 const wing=new THREE.Mesh(new THREE.BoxGeometry(4.6,.07,.9),wm);wing.position.set(0,.85,.1);J.add(wing);
 const vt=new THREE.Mesh(new THREE.BoxGeometry(.07,.9,.7),M(0x0f6b3f));vt.position.set(0,1.75,-2.6);J.add(vt);const ht=new THREE.Mesh(new THREE.BoxGeometry(1.6,.06,.45),wm);ht.position.set(0,2.15,-2.7);J.add(ht);
 [-.75,.75].forEach(x=>{const en=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.8,12),M(0x9aa0a6,{metalness:.6}));en.rotation.x=Math.PI/2;en.position.set(x,1.25,-1.7);J.add(en)});
 const stripe=new THREE.Mesh(new THREE.CylinderGeometry(.425,.425,4.4,16,1,true,Math.PI*.35,Math.PI*.3),M(0x0f6b3f));stripe.rotation.x=Math.PI/2;stripe.position.y=1.05;J.add(stripe);
 for(let k=0;k<6;k++){const w=new THREE.Mesh(new THREE.BoxGeometry(.03,.14,.2),M(0x10243f));w.position.set(.41,1.15,1.4-k*.55);J.add(w);const w2=w.clone();w2.position.x=-.41;J.add(w2)}
 [[0,1.9],[-.6,-.3],[.6,-.3]].forEach(([x,z])=>{const g=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.6,6),M(0x333333));g.position.set(x,.35,z);J.add(g);const wh=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.1,10),M(0x111111));wh.rotation.z=Math.PI/2;wh.position.set(x,.13,z);J.add(wh)});
 I.sol.push([8,12.6,2.6,6.2]);I.jet=J;
 b(1.8,1,.6,0x0f6b3f,7.2,.5,5.2,1);const jsg=new THREE.Mesh(new THREE.PlaneGeometry(1.7,.34),new THREE.MeshBasicMaterial({map:signTex("NAIJA JET CENTRE","#0f6b3f")}));jsg.position.set(7.2,1.55,4.88);sc.add(jsg);
 I.npc({fem:1,skin:5,hair:1,out:4,col:6},7.2,5.75,Math.PI,"idle",0);I.spot("Private jets","🛩️",7.2,3.9,jetView,1.2);
 /* plants, bins, a "Welcome" banner over the door */
 [[-12,-7.5],[5.2,-7.5],[-12,7.5]].forEach(([x,z])=>{I.c(.3,.5,0x6b4f3a,x,.25,z,1);const p=new THREE.Mesh(new THREE.SphereGeometry(.5,10,8),M(0x2e7d32));p.position.set(x,.95,z);sc.add(p)});
 const wb=new THREE.Mesh(new THREE.PlaneGeometry(4.4,.5),new THREE.MeshBasicMaterial({map:signTex("WELCOME TO "+RGN(G.rg).toUpperCase(),"#008751")}));wb.position.set(0,1.85,8.9);wb.rotation.y=Math.PI;sc.add(wb);
 const t0=I.tick;I.tick=(t,dt)=>{t0&&t0(t,dt);rot.rotation.y+=dt*(1.2);J.visible=true};
 I.city=G.rg;return I}
return{rides,rideRow,late,openAt,clockM,trip,leave,build,boot,tick,name,deskView,japaView,chopView,jetView,km,fare,roadKm,get busy(){return busy},CFG}})();
