/* =====================================================================
   Naija Hustle — transport.js  (transport proof of concept: stages 1–3)
   - Districts with distances. Only implemented districts are enabled: your neighbourhood street and Lagos Island (CMS · Balogun Market).
   - A working bus stop on your street and one at CMS. Choose a destination and a vehicle; it drives in, stops,
     you walk to the door, get in and sit, the conductor collects the fare once, it drives off, the journey plays
     (or you skip it), time and travel effects are applied once, and you get out at the other end.
   - Balancing numbers live in CFG. National events (later stage) can change CFG.fuel and CFG.strike.
   Loaded before the main script; uses its globals lazily (G, P, PI, MODE, S3, V, VM, INT, STREET, animW, ...).
   ===================================================================== */
const TRANS=(()=>{
"use strict";
const TT=p=>typeof SOC!=="undefined"&&SOC.t?SOC.t(p):p[1];
const fmt=n=>money(Math.round(n));
/* ---------- balancing parameters ---------- */
const CFG={
 fuel:1,              /* fuel price index (1 = today). National events will move this. */
 strike:0,            /* 1 = transport workers on strike: no danfo */
 rush:[[6.5,10,1.8],[16,20.5,1.7]],  /* [from, to, traffic multiplier] */
 night:{from:21.5,to:5.5,mult:.75},
 hours:{danfo:[5,22.5],taxi:[0,24]},
 rain:.12,
 veh:{
  danfo:{n:"Danfo",i:"🚐",base:150,km:45,fuelShare:.5,minPerKm:2.6,wait:[3,9],en:1/16,st:1/11,cash:1,seat:{x:-1.0,z:.42,h:.95},door:{x:.6}},
  taxi:{n:"Taxi",i:"🚕",base:700,km:200,fuelShare:.35,minPerKm:1.9,wait:[2,5],en:1/30,st:1/40,cash:0,seat:{x:-.85,z:-.38,h:.62},door:{x:-.85}}},
 events:[/* [id, chance, extra minutes [min,max], extra stress, [pidgin, english], only for] */
  ["jam",.22,[15,40],4,["Go-slow don hold for Third Mainland Bridge. Driver don off engine. 😩","Traffic jam on Third Mainland Bridge. The driver switched off the engine. 😩"]],
  ["breakdown",.06,[15,25],6,["Danfo don knock! Conductor: “Everybody come down make una push!” 😂","The danfo broke down! Conductor: “Everybody out and push!” 😂"],"danfo"],
  ["rain",.12,[10,25],3,["Rain start to fall. Water don full road for Ojuelegba.","It started raining. The road at Ojuelegba is flooded."]],
  ["change",.15,[0,0],1,["Conductor: “Who get ₦200 change? Una dey give me ₦1,000 like say na bank I be!”","Conductor: “Who has ₦200 change? Everyone's paying with ₦1,000 like I'm a bank!”"],"danfo"],
  ["music",.12,[0,0],-3,["Driver dey play Afrobeats loud. Everybody dey nod head. 🎶","The driver is playing Afrobeats loudly. Everyone is nodding along. 🎶"]],
  ["preacher",.1,[0,0],1,["One preacher don start sermon for inside bus. “Brethren, this journey…”","A preacher started a sermon on the bus. “Brethren, this journey…”"],"danfo"]]};

/* ---------- districts (Lagos). Distances in km are rough road distances; only enabled ones can be visited. ---------- */
const DIST={
 mushin:{n:"Mushin",nb:["surulere","yaba","ikeja"],toIsland:12,traffic:1.2},
 yaba:{n:"Yaba",nb:["surulere","mushin","island"],toIsland:9,traffic:1.1},
 surulere:{n:"Surulere",nb:["yaba","mushin","island"],toIsland:8,traffic:1.1},
 ikeja:{n:"Ikeja",nb:["maryland","mushin"],toIsland:20,traffic:1.3},
 maryland:{n:"Maryland",nb:["ikeja","yaba"],toIsland:15,traffic:1.3},
 ikorodu:{n:"Ikorodu",nb:["maryland"],toIsland:31,traffic:1.5},
 lekki1:{n:"Lekki Phase 1",nb:["vi","ajah"],toIsland:14,traffic:1.4},
 ikoyi:{n:"Ikoyi",nb:["island","vi"],toIsland:5,traffic:1},
 vi:{n:"Victoria Island",nb:["ikoyi","island","lekki1"],toIsland:6,traffic:1.2},
 ajah:{n:"Ajah",nb:["lekki1"],toIsland:25,traffic:1.5},
 festac:{n:"Festac",nb:["apapa","surulere"],toIsland:18,traffic:1.3},
 apapa:{n:"Apapa",nb:["festac","island"],toIsland:10,traffic:1.6},
 island:{n:"Lagos Island",sub:"CMS · Balogun Market",nb:["yaba","surulere","ikoyi","vi","apapa"],toIsland:0,traffic:1.3,scene:"island",enabled:1}};
const AREA2D={family:"mushin",ikorodu:"ikorodu",yaba:"yaba",surulere:"surulere",ikeja:"ikeja",lekki:"lekki1",ikoyi:"ikoyi"};
function homeD(){return AREA2D[G.area]||"yaba"}
function homeName(){return lagos()?DIST[homeD()].n:(typeof rg==="function"?rg().a:"home")}
const lagos=()=>(G.rg||"lagos")==="lagos";
/* this city's market trip (markets.js): name, district, bus stop, route */
const CT=()=>typeof MKTS!=="undefined"?MKTS.cur():{mk:"Balogun Market",dist:"Lagos Island",stop:"CMS",km:9,via:["Ojuelegba","Costain","Third Mainland Bridge","Obalende"],jam:"Third Mainland Bridge",rain:"Ojuelegba",near:"Ojuelegba",call:[["CMS!","CMS!"]]};
/* ---------- fares and times ---------- */
function trafficMult(h){for(const r of CFG.rush)if(h>=r[0]&&h<r[1])return r[2];const n=CFG.night;if(h>=n.from||h<n.to)return n.mult;return 1}
function quote(vt,km){const v=CFG.veh[vt],h=hr(),tm=trafficMult(h)*DIST[homeD()].traffic,fuelF=1+(CFG.fuel-1)*v.fuelShare,rush=tm>1.4?1.25:1;
 const fare=Math.ceil((v.base+v.km*km)*fuelF*rush/50)*50,ride=Math.round(km*v.minPerKm*tm),wait=Math.round(v.wait[0]+Math.random()*(v.wait[1]-v.wait[0])*(vt==="danfo"&&tm>1.4?1.4:1));
 const open=h>=CFG.hours[vt][0]&&h<CFG.hours[vt][1]&&!(vt==="danfo"&&CFG.strike);
 return{vt,km,fare,ride,wait,open,tm}}
function payable(q){const v=CFG.veh[q.vt];return v.cash?G.cash>=q.fare:G.cash+((G.bank&&G.bank.acct)?G.bank.bal:0)>=q.fare}
function charge(q){const v=CFG.veh[q.vt];if(v.cash){if(G.cash<q.fare)return false;G.cash-=q.fare;return "cash"}
 const fromCash=Math.min(G.cash,q.fare),rest=q.fare-fromCash,b=G.bank;if(rest>0&&!(b&&b.acct&&b.bal>=rest))return false;G.cash-=fromCash;if(rest>0)b.bal-=rest;return rest>0?"transfer":"cash"}
/* ---------- trip state ---------- */
let TRIP=null;
const busy=()=>{if(!TRIP&&G.trip&&!G.trip.done)resume();return !!TRIP};
function km(dest){return lagos()?DIST[homeD()].toIsland:CT().km}
/* bus stop menu */
function stopView(){const here=MODE==="island"?"island":"home",dest=here==="home"?"island":"home",k=km(dest),dn=dest==="island"?CT().dist+" ("+CT().stop+" · "+CT().mk+")":homeName()+" (home)";
 const qs=["danfo","taxi"].map(vt=>quote(vt,k)),l=[];
 qs.forEach(q=>{const v=CFG.veh[q.vt],ok=q.open&&payable(q);
  l.push([v.i+" "+v.n+" to "+(dest==="island"?CT().stop:homeName())+" · "+fmt(q.fare),(q.open?"Wait about "+q.wait+" min · ride about "+q.ride+" min"+(q.tm>1.4?" · rush hour":"")+(v.cash?" · cash only":" · cash or transfer"):(q.vt==="danfo"&&CFG.strike?"Danfo drivers are on strike today":"No "+v.n.toLowerCase()+" at this hour"))+(q.open&&!payable(q)?" · you can't afford it":""),()=>{cur=null;draw();start(dest,q);return null},!ok])});
 l.push(["🛺 Keke","Not allowed on the bridges and highways to the Island",null,true]);
 l.push(["🏍️ Okada","Banned in this part of Lagos since 2022",null,true]);
 if(!qs.some(q=>q.open&&payable(q)))l.push(["💡 Can't afford it?",(G.bank&&G.bank.acct&&G.bank.bal>0?"Withdraw cash at the bank or ATM. ":"")+"Or work and come back later.",null,true]);
 l.push(["🚶 Not now","Postpone the journey",()=>{cur=null;return ""}]);
 const other=Object.keys(DIST).filter(d=>!DIST[d].enabled&&d!==homeD()).slice(0,6).map(d=>DIST[d].n).join(", ");
 return{t:"🚏 "+(here==="home"?homeName()+" bus stop":CT().stop+" bus stop"),d:"Going to <b>"+dn+"</b>, about "+k+" km."+(lagos()?"<br><small>Coming later: "+other+".</small>":""),o:l}}
/* map: picking a far place opens this */
function offer(dest){if(busy())return true;if(typeof INT!=="undefined"&&INT.island&&INT.island.city!==(G.rg||"lagos")&&MODE!=="island")delete INT.island;
 if(MODE==="island"){cur={fn:stopView};draw();return true}
 cur={fn:()=>({t:"🚌 "+CT().dist+" is far",d:CT().mk+" is in "+CT().dist+", about "+km("island")+" km away. You can't walk there.<br>Go to the 🚏 bus stop on your street and take a danfo or a taxi.",
  o:[["🚶 Walk to the bus stop","Then choose your ride",()=>{cur=null;draw();if(MODE!=="out")exitInt();goStop();return null}],["Not now","",()=>{cur=null;return ""}]]})};draw();return true}
const STOP={x:308,y:302},BOARD={x:301,y:294},STOPX=318,STOPY=281;
/* walk to the bus stop: follows the path, waits at the zebra crossing for the green man, and opens the stop menu on arrival */
let GO=null;
function goStop(){if(typeof MOVE==="undefined")return;GO={x:STOP.x,y:STOP.y,wait:0,cd:0,px:P.x,py:P.y};MOVE.goOut(STOP.x,STOP.y);T={x:STOP.x,y:STOP.y};toast("🚏 Walking to the bus stop…")}
const walkSig=()=>typeof lc==="function"&&lc()>=19&&lc()<28;
function goTick(dt){if(!GO)return;if((typeof JS!=="undefined"&&JS.on&&Math.hypot(JS.x,JS.y)>.15)||(typeof K!=="undefined"&&(K.u||K.d||K.l||K.r))){GO=null;return}if(MODE!=="out"||TRIP||cur){if(MODE!=="out"||TRIP)GO=null;return}GO.cd-=dt;
 if(Math.hypot(P.x-STOP.x,P.y-STOP.y)<14){GO=null;T=null;MOVE.cancelOut();cur={fn:stopView};draw();return}
 const onRoadNext=P.y>158&&P.y<176&&Math.abs(P.x-180)<30;
 if(GO.wait){if(Math.hypot(P.x-GO.px,P.y-GO.py)>3){GO=null;return}/* you walked off: cancel */
  if(walkSig()){GO.wait=0;MOVE.goOut(GO.x,GO.y);T={x:GO.x,y:GO.y};toast("🚶 Green man. Cross now!")}return}
 if(T&&onRoadNext&&!walkSig()&&P.y<166){T=null;MOVE.cancelOut();GO.wait=1;GO.px=P.x;GO.py=P.y;toast("🚦 Waiting for the green man before crossing…");return}
 if(!T){if(GO.cd>0)return;GO.cd=1.5;MOVE.goOut(GO.x,GO.y);T={x:GO.x,y:GO.y}}
 GO.px=P.x;GO.py=P.y}
/* ---------- vehicles ---------- */
const CITYC=()=>{const c=(STREET.CITY&&STREET.CITY.lagos)||{};return Object.assign({},c,{noPax:1})};
function mkVeh(vt,scene){const md=STREET.MODELS[vt](CITYC());md.m.visible=true;scene.add(md.m);return{t:vt,mesh:md.m,L:md.L,Wd:md.Wd,nm:md.nm}}
/* world position of a point in the vehicle's frame (metres) */
function vw(v,lx,lz){const r=v.mesh.rotation.y,c=Math.cos(r),s=Math.sin(r),p=v.mesh.position;return{x:p.x+lx*c+lz*s,z:p.z-lx*s+lz*c}}
function seatW(v){const s=CFG.veh[v.t].seat,w=vw(v,s.x,s.z);return{x:w.x,z:w.z,ry:Math.PI/2+v.mesh.rotation.y,h:s.h,bk:0}}
function doorW(v,out){return vw(v,CFG.veh[v.t].door.x,(v.Wd/2)+(out||0))}
/* street vehicle: lives in STREET's traffic list so cars behind it brake, but we drive it */
function streetVeh(vt,x){const m=mkVeh(vt,S3),v={t:vt,ln:3,y:275,y0:275,d:1,L:m.L*10,w:m.L*10,h:m.Wd*10,sp:52,cs:40,nm:m.nm,mesh:m.mesh,act:true,own:1,done:true,mv:1,Wd:m.Wd,door:CFG.veh[vt].door.x};
 v.x=x;const L=STREET.VEH;if(L)L.push(v);V.push(v);VM.push(v.mesh);return v}
function dropStreetVeh(v){[STREET.VEH,V].forEach(a=>{if(!a)return;const i=a.indexOf(v);if(i>=0)a.splice(i,1)});const j=VM.indexOf(v.mesh);if(j>=0)VM.splice(j,1);if(v.mesh.parent)v.mesh.parent.remove(v.mesh)}
function gapAhead(v){let g=1e9;const L=STREET.VEH||[];for(const o of L){if(o===v||o.ln!==v.ln||!o.act)continue;const gp=(o.x-o.L/2)-(v.x+v.L/2);if(gp>-v.L*.5&&gp<g)g=gp}return g}
function spawnX(){let x=-70;(STREET.VEH||[]).forEach(o=>{if(o.ln===3&&o.act&&o.x<60)x=Math.min(x,o.x-o.L/2-30)});return x}
/* ---------- start a trip ---------- */
function start(dest,q){if(TRIP)return;if(!q.open){toast("No ride at this hour.");return}if(!payable(q)){toast("You can't afford this ride.");return}
 if(MODE!=="out"&&MODE!=="island")return;
 TRIP={dest,q,ph:"walk",t:0,side:MODE==="island"?"in":"out",paid:0,ev:[]};G.trip={dest,vt:q.vt,fare:q.fare,ride:q.ride,km:q.km,paid:0,done:0};
 if(typeof closeOpts==="function")closeOpts();cur=null;draw();
 if(TRIP.side==="out"){TRIP.veh=streetVeh(q.vt,spawnX());TRIP.veh.cs=45;TRIP.target={x:BOARD.x,y:BOARD.y}}
 else{const I=INT.island;TRIP.veh=islandVeh(q.vt,ISTOP.x0);TRIP.target={x:ISTOP.bx,z:ISTOP.bz}}
 TRIP.wait=q.wait;toast(CFG.veh[q.vt].i+" "+(q.vt==="danfo"?"Waiting for a danfo going "+(dest==="island"?CT().stop:homeName())+"…":"Taxi on the way…"))}
/* ---------- island scene vehicle (simple, no traffic) ---------- */
const ISTOP={x:9,bx:9.6,bz:-8.7,lane:-11.6,ox:9.4,oz:-7.9,x0:-30,x1:30};
function islandVeh(vt,x){const m=mkVeh(vt,INT.island.sc);m.mesh.position.set(x,0,ISTOP.lane);m.mesh.rotation.y=0;return Object.assign(m,{x,cs:6})}
/* ---------- the per-frame controller (replaces the player's normal movement while a trip runs) ---------- */
let calls=0,sayCD=0;
function tick(dt,vx,vy){if(!TRIP)return false;if((vx||vy)&&!TRIP.paid&&(TRIP.ph==="walk"||TRIP.ph==="wait")){cancel();return false}const T0=TRIP;T0.t+=dt;sayCD-=dt;
 if(T0.side==="out")outTick(T0,dt);else inTick(T0,dt);if(typeof hud==="function"&&Math.random()<.05)hud();return true}
function walkTo(px,pz,tx,tz,sp,dt){const dx=tx-px,dz=tz-pz,d=Math.hypot(dx,dz);if(d<.04)return{x:tx,z:tz,done:1};const s=Math.min(d,sp*dt);return{x:px+dx/d*s,z:pz+dz/d*s,done:d<=s+1e-4}}
function convo(v,lines){if(sayCD>0)return;sayCD=3.2;const who={g:{position:v.mesh.position.clone()}},b=bubble(who,TT(lines));b.until=performance.now()+2800;b.yo=2.3}
const CALL_OUT_L=[["CMS! CMS! Enter with your change o!","CMS! CMS! Get in, have your change ready!"],["Obalende, CMS! Wole wole!","Obalende, CMS! Get in, get in!"],["CMS! One chance remain!","CMS! One seat left!"]];
const callOut=()=>lagos()?CALL_OUT_L:CT().call;
const CALL_IN=()=>[[homeName()+"! "+homeName()+"! Enter with your change!",homeName()+"! "+homeName()+"! Get in, have your change ready!"],[CT().near+", "+homeName()+"! Wole!",CT().near+", "+homeName()+"! Get in!"]];
/* street side: board at your stop, or get off when you come home */
function outTick(A,dt){const v=A.veh;
 if(A.ph==="walk"||A.ph==="wait"){/* walk to the kerb, face the road, wait */
  if(A.ph==="walk"){const w=walkTo(P.x,P.y,A.target.x,A.target.y,24,dt);P.mv=!w.done;P.f+=dt*9;P.x=w.x;P.y=w.z;if(w.done)A.ph="wait"}
  driveStreet(v,dt,STOPX);if(v.x+v.L/2>STOPX-3&&v.cs<2){A.ph="dwell";A.t=0}
  if(A.ph==="wait"&&v.x>-20&&sayCD<=0&&A.q.vt==="danfo")convo(v,callOut()[calls++%callOut().length]);return}
 if(A.ph==="dwell"){/* the danfo waits to fill up a little; people at the stop get in */
  if(!A.boarded&&STREET.board&&A.q.vt==="danfo"){A.boarded=1;try{STREET.board(v)}catch(e){}}
  if(A.t>(A.q.vt==="danfo"?1.6:.6)){A.ph="toDoor";A.t=0}return}
 if(A.ph==="toDoor"){const d=doorW(v,.45),w=walkTo(X(P.x),Z(P.y),d.x,d.z,2.4,dt);P.x=w.x*10+180;P.y=w.z*10+240;P.mv=1;P.f+=dt*9;if(w.done){A.ph="in";A.t=0}return}
 if(A.ph==="in"){/* step through the door and sit */A.sw=Math.min(1,A.t/.7);if(A.t>.75){A.ph="pay";A.t=0}return}
 if(A.ph==="pay"){if(!A.paid){const how=charge(A.q);if(!how){abort("You no get money for the fare.");return}A.paid=1;G.trip.paid=1;
   const lines=A.q.vt==="danfo"?[["Conductor: “Owo da? Your "+fmt(A.q.fare)+" abeg.” You pay.","Conductor: “Fare, please! "+fmt(A.q.fare)+".” You pay."]]:[["Driver: “Good afternoon. Belt on, abeg.”","Driver: “Good afternoon. Seatbelt on, please.”"]];
   convo(v,lines[0]);toast("💸 "+fmt(A.q.fare)+" paid"+(how==="transfer"?" by transfer":"")+" · "+CFG.veh[A.q.vt].n)}
  if(A.t>1.2){A.ph="depart";A.t=0}return}
 if(A.ph==="depart"){v.cs=Math.min(55,v.cs+dt*20);v.x+=v.cs*dt;v.y+=(275-v.y)*Math.min(1,dt);v.mesh.position.set(X(v.x),0,Z(v.y));const s=seatW(v);P.x=s.x*10+180;P.y=s.z*10+240;if(v.x>360+60){dropStreetVeh(v);A.veh=null;journey(A)}return}
 if(A.ph==="arrived"){/* coming home: sitting in the stopped vehicle, then get out */if(A.t>.8){A.ph="out";A.t=0}return}
 if(A.ph==="out"){A.sw=Math.max(0,1-A.t/.6);if(A.t>.65){const d=doorW(v,.45);P.x=d.x*10+180;P.y=d.z*10+240;A.ph="off";A.t=0}return}
 if(A.ph==="off"){const w=walkTo(P.x,P.y,BOARD.x+4,BOARD.y+6,22,dt);P.x=w.x;P.y=w.z;P.mv=!w.done;P.f+=dt*9;if(w.done){A.ph="leave";A.t=0;finish("🏠 Back in "+homeName()+".")}return}}
function driveStreet(v,dt,stopAt){v.mesh.position.set(X(v.x),0,Z(v.y));const front=v.x+v.L/2;let tgt=v.sp;const brake=d=>{tgt=Math.min(tgt,Math.max(0,Math.sqrt(Math.max(0,d)*2*60)))};
 const g=gapAhead(v);if(g<1e8)brake(g-8);if(stopAt!=null)brake(stopAt-front);if(stopAt!=null)v.y+=(STOPY-v.y)*Math.min(1,dt*1.2);
 const acc=tgt>v.cs?26:120;v.cs+=Math.max(-acc*dt,Math.min(acc*dt,tgt-v.cs));if(v.cs<0)v.cs=0;v.x+=v.cs*dt;v.mv=v.cs>3}
/* a vehicle that drives away on its own after you got off (street) */
let LEAVERS=[];
function leaveTick(dt){LEAVERS=LEAVERS.filter(v=>{v.cs=Math.min(55,v.cs+dt*18);v.x+=v.cs*dt;v.y+=(275-v.y)*Math.min(1,dt);if(v.x>360+80){dropStreetVeh(v);return false}return true});
 ILEAVERS=ILEAVERS.filter(v=>{v.cs=Math.min(9,v.cs+dt*3);v.mesh.position.x+=v.cs*dt;if(v.mesh.position.x>ISTOP.x1+2){v.mesh.parent&&v.mesh.parent.remove(v.mesh);return false}return true})}
let ILEAVERS=[];
/* island side */
function inTick(A,dt){const v=A.veh;
 if(A.ph==="walk"||A.ph==="wait"){if(A.ph==="walk"){const w=walkTo(PI.x,PI.z,A.target.x,A.target.z,1.9,dt);PI.mv=!w.done;PI.f+=dt*9;PI.x=w.x;PI.z=w.z;if(w.done)A.ph="wait"}
  const stopAt=ISTOP.x,p=v.mesh.position;let tgt=10;const d=stopAt-p.x;tgt=Math.min(tgt,Math.sqrt(Math.max(0,d)*2*4));v.cs+=Math.max(-12*dt,Math.min(4*dt,tgt-v.cs));p.x+=Math.max(0,v.cs)*dt;
  if(d<.08&&v.cs<.3){A.ph="dwell";A.t=0}
  if(A.ph==="wait"&&p.x>-12&&A.q.vt==="danfo")convo(v,CALL_IN()[calls++%2]);return}
 if(A.ph==="dwell"){if(A.t>(A.q.vt==="danfo"?1.4:.5)){A.ph="toDoor";A.t=0}return}
 if(A.ph==="toDoor"){const d=doorW(v,.45),w=walkTo(PI.x,PI.z,d.x,d.z,1.6,dt);PI.x=w.x;PI.z=w.z;PI.mv=1;PI.f+=dt*9;if(w.done){A.ph="in";A.t=0}return}
 if(A.ph==="in"){A.sw=Math.min(1,A.t/.7);if(A.t>.75){A.ph="pay";A.t=0}return}
 if(A.ph==="pay"){if(!A.paid){const how=charge(A.q);if(!how){abort("You no get money for the fare.");return}A.paid=1;G.trip.paid=1;convo(v,A.q.vt==="danfo"?["Conductor: “Owo da? "+fmt(A.q.fare)+" abeg.”","Conductor: “Fare, please! "+fmt(A.q.fare)+".”"]:["Driver: “Belt on, abeg.”","Driver: “Seatbelt on, please.”"]);toast("💸 "+fmt(A.q.fare)+" paid"+(how==="transfer"?" by transfer":"")+" · "+CFG.veh[A.q.vt].n)}
  if(A.t>1.2){A.ph="depart";A.t=0}return}
 if(A.ph==="depart"){v.cs=Math.min(10,v.cs+dt*3);v.mesh.position.x+=v.cs*dt;const s=seatW(v);PI.x=s.x;PI.z=s.z;if(v.mesh.position.x>ISTOP.x1){v.mesh.parent&&v.mesh.parent.remove(v.mesh);A.veh=null;journey(A)}return}
 if(A.ph==="arrived"){if(A.t>.8){A.ph="out";A.t=0}return}
 if(A.ph==="out"){A.sw=Math.max(0,1-A.t/.6);if(A.t>.65){const d=doorW(v,.45);PI.x=d.x;PI.z=d.z;A.ph="off";A.t=0}return}
 if(A.ph==="off"){const w=walkTo(PI.x,PI.z,ISTOP.ox,ISTOP.oz,1.6,dt);PI.x=w.x;PI.z=w.z;PI.mv=!w.done;PI.f+=dt*9;if(w.done){finish("📍 "+CT().dist+" · "+CT().stop+". "+CT().mk+" is through the arch.")}}}
/* see-through body while you're inside, so you can see yourself sitting */
function seeThrough(v,on){if(!v||!v.mesh)return;const m=v.mesh;if(on&&!m.userData.m0){m.userData.m0=m.material;const c=(Array.isArray(m.material)?m.material:[m.material]).map(x=>{const y=x.clone();y.transparent=true;y.opacity=.38;y.depthWrite=false;return y});m.material=Array.isArray(m.material)?c:c[0]}
 else if(!on&&m.userData.m0){m.material=m.userData.m0;m.userData.m0=null}}
/* ---------- pose: called instead of the normal player animation while a trip runs ---------- */
function pose(){if(!TRIP)return false;const A=TRIP,v=A.veh;const by=MODE==="out"?.1:0;
 if(v&&(A.ph==="in"||A.ph==="pay"||A.ph==="depart"||A.ph==="arrived"||A.ph==="out")){const s=seatW(v),d=doorW(v,.45),sw=A.ph==="in"?A.sw:A.ph==="out"?A.sw:1;
  seeThrough(v,sw>.15);const px=d.x+(s.x-d.x)*Math.min(1,sw*1.4),pz=d.z+(s.z-d.z)*Math.min(1,sw*1.4);animW(pl,px,pz,0,sw<.99?1:0,Math.max(.001,sw),s,0);return true}
 if(A.ph==="journey"){return true}
 if(MODE==="out")animW(pl,X(P.x),Z(P.y),P.f,P.mv,0,null,by);else animW(pl,PI.x,PI.z,PI.f,PI.mv,0,null);return true}
/* ---------- the journey: a short animated route you can watch or skip ---------- */
function journey(A){A.ph="journey";A.jt=0;A.dur=7;const q=A.q,cfgV=CFG.veh[q.vt];let extra=0,st=0;const ev=[];
 CFG.events.forEach(e=>{if(e[5]&&e[5]!==q.vt)return;let ch=e[1];if(e[0]==="jam")ch*=q.tm>1.4?2:1;if(e[0]==="rain")ch=CFG.rain;if(Math.random()<ch&&ev.length<2){const m=Math.round(e[2][0]+Math.random()*(e[2][1]-e[2][0]));extra+=m;st+=e[3];ev.push({id:e[0],m,line:TT(e[4]).replace(/Third Mainland Bridge/g,CT().jam).replace(/Ojuelegba/g,CT().rain)})}});
 A.mins=q.ride+extra;A.evs=ev;A.st=st;
 const from=A.side==="out"?homeName():CT().stop,to=A.dest==="island"?CT().stop:homeName(),via=A.dest==="island"?CT().via.slice():CT().via.slice().reverse();
 A.view={from,to,via};cur={fn:jView};draw()}
function jView(){const A=TRIP;if(!A||A.ph!=="journey")return{t:"",d:"",o:[]};const v=CFG.veh[A.q.vt],k=Math.min(1,A.jt/A.dur);
 const stops=[A.view.from].concat(A.view.via,[A.view.to]);
 const html='<div style="margin:6px 0 4px;font-size:13px">'+v.i+" "+v.n+" · "+A.view.from+" → "+A.view.to+" · about "+A.mins+" min</div>"+
  '<div style="position:relative;height:46px;margin:6px 2px 10px"><div style="position:absolute;left:0;right:0;top:20px;height:6px;border-radius:3px;background:#4b4844"></div>'+
  '<div id="jbar" style="position:absolute;left:0;top:20px;height:6px;border-radius:3px;background:#f6b800;width:'+(k*100)+'%"></div>'+
  stops.map((s,i)=>'<div style="position:absolute;left:'+(i/(stops.length-1)*100)+'%;top:16px;width:12px;height:12px;margin-left:-6px;border-radius:50%;background:#fff4e5;border:2px solid #121212"></div><div style="position:absolute;left:'+(i/(stops.length-1)*100)+'%;top:32px;transform:translateX(-50%);font-size:9px;white-space:nowrap;color:#d8d0c0">'+(i===0||i===stops.length-1?"<b>"+s+"</b>":s.replace("Third Mainland Bridge","3rd Mainland"))+"</div>").join("")+
  '<div id="jveh" style="position:absolute;top:2px;left:'+(k*100)+'%;transform:translateX(-50%);font-size:20px">'+v.i+"</div></div>"+
  '<div id="jev" style="font-size:13px;min-height:36px">'+A.evs.filter((e,i)=>k>(i+1)/(A.evs.length+1)).map(e=>"• "+e.line+(e.m?" <b>+"+e.m+" min</b>":"")).join("<br>")+"</div>";
 return{t:"🛣️ On the way to "+A.view.to,raw:1,noLeave:1,d:"<small>Game time keeps moving. Skipping still costs the fare, the time and the energy.</small>",html,
  o:[["⏩ Skip the ride","Arrive now",()=>{A.jt=A.dur;return null}]]}}
function jTick(dt){const A=TRIP;if(!A||A.ph!=="journey")return;A.jt+=dt;const k=Math.min(1,A.jt/A.dur);const b=document.getElementById("jbar"),ve=document.getElementById("jveh");
 if(b){b.style.width=(k*100)+"%";ve.style.left=(k*100)+"%"}const shown=A.evs.filter((e,i)=>k>(i+1)/(A.evs.length+1)).length;if(shown!==A.shown){A.shown=shown;if(cur&&cur.fn===jView)draw()}
 if(k>=1)arrive(A)}
/* apply the journey once, then arrive */
function applyOnce(A){if(G.trip&&G.trip.applied)return;const v=CFG.veh[A.q.vt],m=A.mins;
 use({t:m/60,e:-Math.round(m*v.en),st:Math.round(m*v.st+A.st),f:-Math.round(m/25)});if(G.trip)G.trip.applied=1;
 if(typeof save==="function")save()}
function arrive(A){applyOnce(A);cur=null;draw();
 if(A.dest==="island"){enterInt("island");const v=islandVeh(A.q.vt,ISTOP.x);v.cs=0;A.veh=v;A.side="in";A.ph="arrived";A.t=0;yaw=Math.PI;
  toast("📍 "+CT().dist+" · "+A.mins+" min ride")}
 else{exitInt();const v=streetVeh(A.q.vt,STOPX-30);v.y=STOPY;v.cs=0;A.veh=v;A.side="out";A.ph="arrived";A.t=0;yaw=Math.PI*.38;toast("📍 "+homeName()+" · "+A.mins+" min ride")}}
function finish(msg){const A=TRIP;if(!A)return;seeThrough(A.veh,false);if(A.veh){if(A.side==="out"){A.veh.cs=0;LEAVERS.push(A.veh)}else{A.veh.cs=0;ILEAVERS.push(A.veh)}}
 TRIP=null;if(G.trip)G.trip.done=1;G.trip=null;P.mv=0;PI.mv=0;if(msg)toast(msg);if(typeof hud==="function")hud();if(typeof save==="function")save()}
function abort(msg){const A=TRIP;if(!A)return;seeThrough(A.veh,false);if(A.veh){if(A.side==="out")LEAVERS.push(A.veh);else ILEAVERS.push(A.veh)}TRIP=null;G.trip=null;toast(msg)}
/* a save made in the middle of a ride: finish it fairly when the game is reopened */
function resume(){const g=G.trip;G.trip=null;if(!g)return;if(!g.paid){toast("🚏 Your ride was cancelled when the game closed. No fare was taken.");return}
 if(!g.applied){const v=CFG.veh[g.vt],m=g.ride;use({t:m/60,e:-Math.round(m*v.en),st:Math.round(m*v.st),f:-Math.round(m/25)})}
 if(g.dest==="island"){setTimeout(()=>{if(MODE!=="island")enterInt("island")},50)}toast("📍 You finished your ride while the game was closed.")}
/* cancel before paying: walk away from the stop */
function cancel(){const A=TRIP;if(!A||A.paid)return false;abort("🚶 You left the bus stop.");return true}

/* =========================== Balogun Market stalls ===========================
   Each stall has a trader. Walk up to the stall, see what they sell, ask the price, bargain, buy.
   Clothes go to your wardrobe; food goes to your kitchen; gifts go to your gift bag (used when you visit people). */
const MK=(()=>{
const r50=n=>Math.max(50,Math.round(n/50)*50),rn=(a,b)=>a+Math.random()*(b-a);
const F=id=>(typeof PROD!=="undefined"?PROD.find(p=>p.id===id):null);
/* [kind, id, fair price] — kind o = outfit, f = food/gift item */
const TYPES=[
 {k:"ankara",i:"🧵",n:"Ankara & fabrics",trader:["Mama",1],names:["Mama Chioma","Iya Basira","Aunty Ngozi"],col:[0xfb5607,0x3a86ff,0xffbe0b,0x8338ec,0x06d6a0],
  items:[["o",1,7000],["o",5,16000],["o",10,15000],["o",3,13000]],hi:["Customer! Original Ankara, Dutch wax! Come see colour!","Customer! Real Dutch wax Ankara! Come and see the colours!"]},
 {k:"grain",i:"🍚",n:"Rice, beans & garri",trader:["Alhaji",0],names:["Alhaji Musa","Baba Sule","Mallam Idris"],col:[0xf1e3c2,0xc9a46a,0x8a5a2b,0xe8d5a0,0xfff3d6],
  items:[["f","rice",2700],["f","ofada",3000],["f","beans",1500],["f","garri",1000],["f","elubo",1500],["f","semo",2200],["f","poundo",2600],["f","gnut",600]],hi:["Customer! Rice, beans, garri! Na here price cheap pass!","Customer! Rice, beans, garri! Cheapest prices here!"]},
 {k:"ready",i:"👔",n:"Ready-made wear",trader:["Bros",0],names:["Bros Emeka","Chinedu","Uncle Tunde"],col:[0x1d3557,0xe63946,0xf1faee,0x457b9d,0x2a9d8f],
  items:[["o",11,16000],["o",8,8000],["o",9,6500],["o",12,5500],["o",4,25000],["o",13,22000],["o",2,30000],["o",6,4500]],hi:["Fine boy, fine girl! New stock just land! Senator, gown, everything!","New stock just arrived! Senator wear, gowns, everything!"]},
 {k:"pepper",i:"🌶️",n:"Pepper & tomatoes",trader:["Iya",1],names:["Iya Kemi","Mama Bisi","Iya Rasaki"],col:[0xd62828,0xe85d04,0x2d6a4f,0xffd166,0x9d0208],
  items:[["f","tomato",850],["f","rodo",350],["f","tatashe",700],["f","onion",400],["f","ugu",250],["f","efo",250],["f","ewedu",200],["f","okra",400],["f","ginger",250],["f","garlic",250]],hi:["Fresh pepper! Tomato! Customer, buy from me!","Fresh pepper! Tomatoes! Customer, buy from me!"]},
 {k:"okrika",i:"👕",n:"Okrika (second-hand)",trader:["Brother",0],names:["Ifeanyi","Sunday","Kelechi"],col:[0x6c757d,0xadb5bd,0x495057,0x8d99ae,0xced4da],
  items:[["o",7,2200],["o",0,2600],["o",9,3500],["o",6,3000],["o",8,5000],["o",12,3000]],hi:["Bend down select! First grade okrika! ₦2,000 upwards!","Bend down and pick! First-grade second-hand! From ₦2,000!"]},
 {k:"dried",i:"🐟",n:"Crayfish, stockfish & oil",trader:["Mama",1],names:["Mama Uche","Aunty Ebere","Iya Femi"],col:[0xbc6c25,0xdda15e,0x606c38,0xfefae0,0xb5651d],
  items:[["f","crayfish",1300],["f","stockfish",3500],["f","smoked",1700],["f","iru",400],["f","cube",250],["f","palm",1300],["f","oil",1800],["f","paste",350],["f","egusi",1300]],hi:["Crayfish! Stockfish! Palm oil! Everything for your soup!","Crayfish! Stockfish! Palm oil! Everything for your soup!"]},
 {k:"fruit",i:"🍍",n:"Fruits",trader:["Aunty",1],names:["Aunty Funmi","Mama Joy","Iya Tope"],col:[0xffbe0b,0xfb8500,0x2b9348,0xe63946,0x80b918],
  items:[["f","orange",500],["f","pine",1000],["f","wmelon",1700],["f","pawpaw",850],["f","mango",600],["f","agbalumo",650],["f","banana",400],["f","avocado",650]],hi:["Sweet pineapple! Agbalumo! Oranges! Customer, taste!","Sweet pineapples! Agbalumo! Oranges! Customer, have a taste!"]},
 {k:"gift",i:"🎁",n:"Perfumes & gifts",trader:["Oga",0],names:["Oga Femi","Brother Sam","Mr Obinna"],col:[0xff006e,0x8338ec,0xffd166,0x3a86ff,0xfb5607],
  items:[["f","perf",10000],["f","choc",3500],["f","hamp",13000]],hi:["Original perfume! Gift for your babe, gift for your mama!","Original perfume! A gift for your partner or your mum!"]}];
let S=null;/* the open stall */
const TT2=p=>TT(p);
const nameOf=it=>it[0]==="x"?it[1].n:it[0]==="o"?OUT[it[1]].n:(F(it[1])?F(it[1]).e+" "+F(it[1]).n:it[1]);
const fem=()=>!!(G.look&&G.look.fem);
const okIt=it=>it[0]!=="o"||OUTF[fem()?"f":"m"].includes(it[1]);
function say(txt,sec){if(!S||!S.r)return;if(window.bubFor)bubFor(S.r,txt,sec||3);else bubble(S.r,txt)}
function me(txt){if(window.bubFor)bubFor(pl,txt,2);else bubble(pl,txt)}
function face(){if(!S||!S.r)return;const r=S.r;r.g.rotation.y=Math.atan2(PI.x-r.g.position.x,PI.z-r.g.position.z);pl.tang=Math.atan2(r.g.position.x-PI.x,r.g.position.z-PI.z)}
function open(st){S=st;if(!G.siy){G.siy=1;setTimeout(()=>toast(TT2(["👀 Shine your eye: never pay the first price, and hold your phone well.","👀 Shine your eye: never pay the first price, and keep your phone safe."])),1500)}if(!st.asks)st.asks=st.type.items.map(it=>r50(it[2]*rn(1.15,1.4)));face();bubClear();say(TT2(st.type.hi),3.2);return view()}
function view(){const st=S,t=st.type;if(!st)return null;const list=t.items.map((it,j)=>[it,j]).filter(([it])=>okIt(it));
 const have=it=>it[0]==="x"?"":it[0]==="o"?(MAP.owned().includes(it[1])?" · ✔ you own it":""):((G.inv&&G.inv[it[1]])?" · you have "+G.inv[it[1]]:"");
 return{t:t.i+" "+st.name+" · "+t.n,d:(G.pm?"":"Prices are what the trader is asking. You can bargain.")+"<br><small>Cash: "+money(G.cash)+"</small>",
  o:(st.extra||[]).concat(list.map(([it,j])=>[nameOf(it)+" · "+money(st.asks[j]),(it[0]==="o"?"Clothes":it[0]==="x"?(it[1].sub||""):(typeof SB!=="undefined"&&SB.isSnack&&SB.isSnack(it[1])?"Goes in your bag":"Take it home to your kitchen"))+have(it),()=>ask(it,j)])).concat([
   ["👋 Greet "+st.name,"Small talk",()=>{me(TT2(["Good afternoon ma/sir! How market?","Good afternoon! How's business?"]));setTimeout(()=>say(TT2([["Market dey move small small. God dey!","Business is slow but God is good!"],["Customer no too plenty today o. Buy something make I smile!","Not many customers today. Buy something and make me smile!"],["Na this NEPA wahala. But we dey manage.","This power problem! But we're managing."]][Math.floor(Math.random()*3)])),1000);use({mo:1});return ""}],
   ["🚶 Leave the stall","",()=>{say(TT2(["Okay o! Come back later!","Okay! Come back later!"]),2);S=null;cur=null;return ""}]])}}
/* price talk */
let D=null;
function ask(it,j){const st=S;D={it,j,ask:st.asks[j],min:r50(it[2]*rn(.85,.96)),rounds:0};me(TT2(["How much be this "+nameOf(it).replace(/^\S+\s/,"").replace(/\s*\(.*\)/,"").toLowerCase()+"?","How much is this "+nameOf(it).replace(/^\S+\s/,"").replace(/\s*\(.*\)/,"").toLowerCase()+"?"]));
 setTimeout(()=>say(TT2(["Na "+money(D.ask)+". Quality one!","It's "+money(D.ask)+". Top quality!"])),900);cur={fn:offerV};return null}
function offerV(){const it=D.it;return{t:nameOf(it)+" · asking "+money(D.ask),d:(D.rounds>=3?"That's the trader's last price.":"Buy at this price, or bargain.")+"<br><small>Cash: "+money(G.cash)+"</small>",
 o:[["✅ Buy for "+money(D.ask),G.cash<D.ask?"Not enough cash":"",()=>deal(D.ask),G.cash<D.ask],
  ["🤝 Bargain",D.rounds>=3?"No more bargaining":"Make an offer",()=>{cur={fn:bargV};return null},D.rounds>=3],
  ["🤝 \"I be your regular customer\"",(G.mkReg||{})[S.name]?"You've bought from "+S.name+" before":"Bluff: you've never bought here",()=>regular(),D.reg||D.rounds>=3],
  ...(G.crs&&!G.deg?[["🎓 \"Abeg, I be student\"","Plead for a student price",()=>student(),D.stu||D.rounds>=3]]:[]),
  ["🚶 Walk away","Sometimes the trader calls you back with a better price",()=>walk(),D.rounds<1||D.walked],
  ["↩ Something else","",()=>{say(TT2(["Okay, wetin else you wan see?","Okay, what else would you like?"]));cur={fn:view};return null}]]}}
function walk(){D.walked=1;me(TT2(["E too cost. I dey go.","That's too much. I'm going."]));cur=null;draw();
 setTimeout(()=>{if(!S||!D)return;if(Math.random()<.6&&D.ask>D.min){D.ask=D.min;say(TT2(["Customer! Come back! Oya bring "+money(D.ask)+", final!","Customer, come back! "+money(D.ask)+", final price!"]),3);cur={fn:offerV}}
  else{say(TT2(["Okay o, go well. Na the price be that.","Okay, go well. That's the price."]),2.5);D=null;cur={fn:view}}draw()},1300);return null}
function bargV(){const a=D.ask,sug=[r50(a*.35),r50(a*.55),r50(a*.7),r50(a*.85)].filter((v,i,l)=>v<a&&l.indexOf(v)===i);
 return{t:"🤝 Your offer (asking "+money(a)+")",d:"Pick an offer. Too low and the trader may get vexed.",o:sug.map((v,i)=>[(i===0&&sug.length>3?"😏 Cheeky offer ":"Offer ")+money(v),i===0&&sug.length>3?"Locals open low. Risky: the trader may get vexed":"",()=>propose(v)]).concat([["↩ Back","",()=>{cur={fn:offerV};return null}]])}}
function propose(v){const a=D.ask,it=D.it;D.rounds++;me(v<a*.6?TT2(["Abeg, "+money(v)+".","Please, "+money(v)+"."]):TT2(["I go pay "+money(v)+".","I'll pay "+money(v)+"."]));cur=null;draw();
 setTimeout(()=>{if(!S||!D)return;
  if(v>=D.min){say(TT2([["Oya bring "+money(v)+". You sabi price!","Fine, "+money(v)+". You know your prices!"],["Hmm… because of your fine face, "+money(v)+".","Hmm… for you, "+money(v)+"."]][Math.floor(Math.random()*2)]));G.pm=deal(v)||"";draw();return}
  if(v<a*.45){say(TT2([["Ah! "+money(v)+"? Customer, you wan kill me? Add money!","What, "+money(v)+"? Are you trying to ruin me? Add more!"],["You wan cut my neck? "+money(v)+"?!","Do you want to cut my neck? "+money(v)+"?!"],["Ah! You wan send me back to my village?","Ah! Do you want to send me back to my village?"]][Math.floor(Math.random()*3)]),3)}
  const c=Math.max(D.min,r50(v<a*.6?a*.9:(a+v)/2));D.ask=c>=a?Math.max(D.min,r50(a-100)):c;
  if(v>=a*.45)say(D.rounds>=3?TT2(["Na "+money(D.ask)+" be last price o.","My last price is "+money(D.ask)+"."]):TT2(["Add small. Make am "+money(D.ask)+".","Add a little. Make it "+money(D.ask)+"."]));
  cur={fn:offerV};draw()},1200);return null}
/* Lagos city pass, stage 2 (Dec 26): moves real buyers use (pulse.ng bargaining guide) */
function regular(){D.reg=1;const n=(G.mkReg||{})[S.name]||0;me(TT2(["Aunty, I be your regular customer! You know me nah!","Aunty, I always buy from you! You know me!"]));cur=null;draw();
 setTimeout(()=>{if(!S||!D)return;if(n>0||Math.random()<.3){D.min=r50(D.min*.95);D.ask=Math.max(D.min,r50(D.ask*.9));say(TT2(["Ah, my customer! For you, "+money(D.ask)+".","Ah, my customer! For you, "+money(D.ask)+"."]),2.5)}
  else say(TT2(["Me? I no know you o! Price still be "+money(D.ask)+".","Me? I don't know you! The price is still "+money(D.ask)+"."]),2.5);cur={fn:offerV};draw()},1100);return null}
function student(){D.stu=1;me(TT2(["Abeg, I be student. Help me small!","Please, I'm just a student. Help me a little!"]));cur=null;draw();
 setTimeout(()=>{if(!S||!D)return;if(Math.random()<.5){D.min=r50(D.min*.95);D.ask=Math.max(D.min,r50(D.ask*.92));say(TT2(["Ehen, student. Oya "+money(D.ask)+", read your book well!","Ah, a student. Okay, "+money(D.ask)+". Study hard!"]),2.5)}
  else say(TT2(["Everybody na student today! "+money(D.ask)+".","Everyone's a student today! "+money(D.ask)+"."]),2.5);cur={fn:offerV};draw()},1100);return null}
function deal(p){const it=D.it,st=S;if(G.cash<p){toast("Not enough cash.");return null}G.cash-=p;let msg;
 if(it[0]==="o"){const own=MAP.owned();if(!own.includes(it[1]))own.push(it[1]);MAP.wear(it[1]);G.mo=cl(G.mo+5);msg="🛍️ Bought "+OUT[it[1]].n+" for "+money(p)+" and put it on. Mood +5."}
 else if(it[0]==="x"){msg=it[1].cb(p)||("Bought "+it[1].n+" for "+money(p)+".")}
 else{const wh=typeof SB!=="undefined"?SB.add(it[1],1):(G.inv[it[1]]=(G.inv[it[1]]||0)+1,"home");msg="🧺 Bought "+nameOf(it)+" for "+money(p)+"."+(wh==="home"?" It's in your kitchen at home.":" It's with you: put it in the fridge when you get home.");
  if(Math.random()<.3){if(typeof SB!=="undefined")SB.add(it[1],1);else G.inv[it[1]]=(G.inv[it[1]]||0)+1;msg+=" 🎁 The trader added jara: one more for free!";setTimeout(()=>say(TT2(["Take jara! Come back o.","Here's a little extra! Come back."]),2),700)}}
 const saved=st.asks[D.j]-p;if(saved>0)msg+=" You saved "+money(saved)+" by bargaining.";
 G.mkReg=G.mkReg||{};G.mkReg[st.name]=(G.mkReg[st.name]||0)+1;st.asks[D.j]=r50(it[2]*rn(1.15,1.35));D=null;use({t:.1});if(typeof hud==="function")hud();if(typeof save==="function")save();
 setTimeout(()=>say(TT2([["Thank you o! Come back again!","Thank you! Please come again!"],["God bless you, customer!","God bless you, customer!"]][Math.floor(Math.random()*2)])),300);
 cur={fn:view};return msg}
/* trader names per city (made-up, written from general knowledge) */
const NAMES={kano:["Alhaji Musa","Hajiya Amina","Mallam Sani","Baba Ladi","Hajiya Binta","Mallam Garba","Alhaji Bello","Hajiya Zainab"],
 enugu:["Mama Chioma","Nnamdi","Aunty Ngozi","Obinna","Mama Uche","Chukwudi","Aunty Ebere","Ikenna"],
 ibadan:["Iya Basira","Baba Kunle","Iya Kemi","Alhaji Lateef","Mama Bisi","Iya Rasaki","Baba Ayo","Iya Tope"],
 ph:["Mama Ibim","Tamuno","Aunty Boma","Soye","Mama Data","Ibinabo","Aunty Tonye","Dagogo"],
 abuja:["Hajiya Asabe","Mama Grace","Mallam Yakubu","Aunty Ladi","Oga Emeka","Baba Danjuma","Aunty Rose","Mallam Audu"]};
const KIND={0:["ankara"],1:["grain","pepper","fruit"],2:["dried","gift"],3:["ready","okrika"]};
function local(){try{const R=MKF.REG[G.rg]||{};return (R.sp||[]).filter(id=>{const n=MKF.NEW.find(x=>x.id===id);return !(n&&n.k==="meal")&&PROD.find(p=>p.id===id)})}catch(e){return[]}}
function cityStall(kind,ci,r){const ks=KIND[kind]||KIND[0],k=ks[Math.floor(ci/4)%ks.length],T0=TYPES.find(t=>t.k===k)||TYPES[0];
 const T=Object.assign({},T0);if(k==="grain"||k==="dried"){const L=local().filter((id,i)=>k==="grain"?i%2===0:i%2===1);
  T.items=T0.items.concat(L.filter(id=>!T0.items.some(it=>it[1]===id)).map(id=>["f",id,MKF.price(id,1)]))}
 const nl=NAMES[G.rg];const name=nl?nl[ci%nl.length]:T.names[Math.floor(ci/TYPES.length)%T.names.length];
 return{i:ci,type:T,name,r,asks:null}}
/* the foodstuff stall: every local special and common item, with bargaining; cooked food still from MKF.view */
function foodStall(r){const R=MKF.REG[G.rg]||MKF.REG.lagos,ids=[];(R.sp||[]).concat(["tomato","rodo","onion","yam","plantain","garri","beans","rice","palm","egusi","crayfish","ugu","okra","goat"]).forEach(id=>{if(ids.includes(id))return;const n=MKF.NEW.find(x=>x.id===id);if(n&&n.k==="meal")return;if(PROD.find(p=>p.id===id))ids.push(id)});
 const nl=NAMES[G.rg];return{i:99,r,asks:null,name:nl?nl[3]:"Mama Joy",type:{k:"food",i:"🧺",n:R.t,hi:["Customer! Fresh foodstuff! Local one, come and see!","Customer! Fresh local foodstuff, come and see!"],
  items:ids.map(id=>["f",id,MKF.price(id,(R.sp||[]).includes(id))])},extra:[["🍲 Local food to eat here","Fixed prices",()=>{cur={fn:MKF.view};return null}]]}}
return{TYPES,open,view,cityStall,foodStall}})();
window.MK=MK;/* the main-market scenes (balogun.js, foodstuff.js) use the traders too */
/* ---------- the Lagos Island district: an open street block with CMS bus stop and Balogun Market ---------- */
function buildIsland(){if(typeof BALOGUN!=="undefined")return BALOGUN.build({ISTOP,mkVeh,stopView});return buildIslandOld()}
function buildIslandOld(){const sc=new THREE.Scene();sc.background=new THREE.Color(0xbcd7ea);sc.fog=new THREE.Fog(0xbcd7ea,30,70);
 const hl=new THREE.HemisphereLight(0xfff4e0,0x6a5a48,.85),dl=new THREE.DirectionalLight(0xfff0d8,.7);dl.position.set(-6,14,8);dl.castShadow=true;dl.shadow.mapSize.set(1024,1024);Object.assign(dl.shadow.camera,{left:-16,right:16,top:12,bottom:-12,near:1,far:50});sc.add(hl,dl);
 const I={k:"island",sc,w:26,d:16,sol:[],spots:[],npcs:[],exit:{x:999,z:999},spawn:{x:ISTOP.bx+.3,z:-1.6},picks:[],tags:[]};
 const b=I.b=(W2,H2,D2,c,x,y,z,solid)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(W2,H2,D2),c&&c.isMaterial?c:mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;sc.add(m);if(solid)I.sol.push([x-W2/2,x+W2/2,z-D2/2,z+D2/2]);return m};
 I.npc=(look,x,z,ry,kind,solid)=>{const r=mkP(look,sc);r.g.position.set(x,0,z);r.g.rotation.y=ry||0;I.npcs.push({r,kind,ph:Math.random()*6,look,solid});if(solid!==0)I.sol.push([x-.3,x+.3,z-.3,z+.3]);return r};
 I.spot=(n,i,x,z,f,r)=>{I.spots.push({n,i,x,z,f,r:r||1.1});I.tags.push(slab(i+" "+n,x,2.6,z,sc))};
 /* ground: road, kerb, pavement, market floor */
 b(60,.1,5,0x4b4844,0,-.05,-5.8);for(let x=-28;x<28;x+=3)b(1.4,.02,.14,0xe8c547,x,.01,-5.8);b(60,.16,.25,0xd8d0c0,0,.03,-3.35);
 b(60,.12,1.9,0xc4baa6,0,0,-2.3);b(40,.08,10.6,0x9b8f7a,0,-.02,3.0);
 /* tall buildings across the road (the Marina skyline feel) */
 [[-20,9,0xd8cfc0],[-11,14,0xb9c4cc],[-3,11,0xe6dccb],[6,16,0xaab8c2],[15,10,0xd2c3a8],[23,13,0xc9c9c0]].forEach(([x,h,c])=>{b(7.5,h,4,c,x,h/2,-11);for(let y=1.5;y<h-1;y+=1.6)for(let k=-2.6;k<=2.6;k+=1.3)b(.7,.8,.05,0x2e3b47,x+k,y,-8.98)});
 /* back: the market building with its sign */
 b(28,4.2,.6,0xcdb38f,0,2.1,8.3,1);b(28,.3,.9,0x8e2c48,0,4.3,8.1);I.tags.push(slab("🛍️ BALOGUN MARKET",0,4.9,7.9,sc,2.6));
 [-13.2,13.2].forEach(x=>b(.6,3.6,10.6,0xcdb38f,x,1.8,3,1));
 /* market stalls: tables with goods, canopies on poles, traders behind */
 const CAN=[0xd62828,0x1e6b3a,0x1f5fae,0xf6b800,0x8e2c48,0xe07a1f];
 let ci=0;const STALLS=[];[[0.6,1],[4.6,-1]].forEach(([z,dir])=>{for(let x=-10.5;x<=10.5;x+=3.5){if(z<1&&Math.abs(x-1)<1.2)continue;const st=MK.TYPES[ci%MK.TYPES.length];
   const tbl=b(2.2,.8,1.1,0x7a5232,x,.4,z,1);const goods=st.col;
   for(let g=0;g<5;g++)b(.36,.14+Math.random()*.2,.5,goods[g%goods.length],x-.85+g*.42,.88,z+(Math.random()-.5)*.3);
   [-1.1,1.1].forEach(dx=>[-.65,.65].forEach(dz=>b(.06,2.3,.06,0x5a4a3a,x+dx,1.15,z+dz)));const can=b(2.6,.08,1.6,CAN[ci%CAN.length],x,2.32,z);
   const tz=z-dir*.95,cz=z+dir*1.0;/* trader behind the table, customers come from the aisle */
   const look={fem:st.trader[1],skin:(ci*5+1)%6,hair:st.trader[1]?(ci%3)+3:ci%3,out:st.trader[1]?[1,10,12][ci%3]:[1,3,11][ci%3],col:ci%9};
   const r=I.npc(look,x,tz,dir>0?0:Math.PI,"serve",0);const stall={i:ci,x,z,cz,type:st,name:st.names[Math.floor(ci/MK.TYPES.length)%st.names.length],r,asks:null};STALLS.push(stall);
   I.spot(st.n,st.i,x,cz,()=>MK.open(stall),1.25);ci++}});I.stalls=STALLS;
 /* bus stop: shelter, bench, sign, destination board */
 const sx=ISTOP.bx+2.4;[-1.2,1.2].forEach(dx=>b(.08,2.3,.08,0x5a6470,sx+dx,1.15,-1.7));b(2.8,.08,1.1,0x2c6e49,sx,2.32,-2.0);b(2.0,.08,.4,0x7a5232,sx,.45,-1.6);b(.06,.4,.06,0x444,sx-.8,.22,-1.6);b(.06,.4,.06,0x444,sx+.8,.22,-1.6);
 b(.08,2.6,.08,0x5a6470,ISTOP.bx-1.0,1.3,-3.05);b(.9,.5,.06,0xf6b800,ISTOP.bx-1.0,2.5,-3.05);I.tags.push(slab("🚏 CMS BUS STOP",ISTOP.bx-1.0,3.1,-3.05,sc,1.4));
 /* a parked danfo and waiting people */
 const pd=mkVeh("danfo",sc);pd.mesh.position.set(-9.5,0,ISTOP.lane);pd.mesh.rotation.y=0;
 [[sx-.5,-1.55,Math.PI],[sx+.4,-1.6,Math.PI],[sx+1.6,-2.6,-Math.PI/2]].forEach(([x,z,r],i)=>I.npc({fem:i%2,skin:(i*2)%6,hair:i%2?4:2,out:(i*3)%6,col:(i*2)%9},x,z,r,"idle",0));
 /* people walking along the pavement and the market aisle */
 const W=[];for(let i=0;i<7;i++){const path=i<4?{z:-2.5+(i%2)*.5,x0:-12,x1:12}:{z:2.6+(i%2)*.6,x0:-11,x1:11};const look={fem:i%2,skin:(i*5)%6,hair:i%2?1:0,out:(i*2+1)%6,col:(i*3)%9};
  const r=mkP(look,sc);const w={r,p:path,x:path.x0+Math.random()*(path.x1-path.x0),dir:i%2?1:-1,sp:.9+Math.random()*.4,ph:Math.random()*6,pause:0};r.g.position.set(w.x,0,path.z);W.push(w);I.npcs.push({r,kind:"walk",ph:0,look,solid:0,walker:w,ov:()=>{}})}
 I.tick=(t,dt)=>{W.forEach(w=>{if(w.pause>0){w.pause-=dt;animW(w.r,w.x,w.p.z,w.ph,0);return}w.x+=w.dir*w.sp*dt;w.ph+=dt*w.sp*4.6;if(w.x>w.p.x1||w.x<w.p.x0){w.dir*=-1;w.pause=1+Math.random()*2}
   const near=Math.hypot(PI.x-w.x,PI.z-w.p.z)<.7;if(near){w.pause=.6}animW(w.r,w.x,w.p.z,w.ph,1)});};
 I.spot("CMS bus stop","🚏",sx,-2.3,()=>stopView(),1.5);
 return I}
/* ---------- what the map shows while you're on the Island ---------- */
function awayView(){return{t:"🗺️ "+CT().dist,d:"You are at "+CT().stop+", near "+CT().mk+". Your street in "+homeName()+" is about "+km("home")+" km away.<br>Take a danfo or a taxi from the 🚏 "+CT().stop+" bus stop to go back.",
 o:[["🚏 Go to the bus stop","",()=>{cur={fn:stopView};return ""}],["Close","",()=>{cur=null;return ""}]]}}
function frame(dt){leaveTick(dt);goTick(dt);if(TRIP&&TRIP.ph==="journey")jTick(dt)}
return{CFG,DIST,stopView,offer,start,tick,pose,busy,frame,cancel,buildIsland,awayView,homeName,homeD,quote,get trip(){return TRIP},STOP}})();
