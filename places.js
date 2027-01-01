/* Naija Hustle — interactive places, stage 3: hospital, hotel, car showroom, car wash and café.
   One of each in every city, on the bird's-eye map (made-up names). Tap the pin → Go → Trek/Keke/Bus/Cab
   (AIR.rides) → you walk in. The main door asks how to ride back. Everything inside uses the game's real
   numbers: Health (G.hp), Stress, Sleep, Energy, Thirst, Mood, Rep, cash, the car you own (G.car, same tiers
   and trade-in as the home desk), your partner (G.pt / G.rel).
   New saved fields: G.hmo (health insurance until day), G.bld (last blood donation day), G.dirt (car dirt 0–100,
   rises when you drive and every morning; a very dirty car costs Rep), G.hotel (last hotel night). */
const PLC=(function(){
/* blood donation used G.bd, which brand deals also use (and sleep resets): old saves move a day number across */
function mig(){if(G&&G.bld==null&&G.bd>1){G.bld=G.bd;G.bd=0}}
const nm=n=>"₦"+Math.round(n).toLocaleString("en-NG");
const D={
 hospital:{i:"🏥",n:"Damani Hospital",note:"Doctors, pharmacy, lab and wards · open 24 hours",kind:"hospital",open:[0,24],a:1,dx:3,dz:-2},
 hotel:{i:"🏨",n:"Damani Palms Hotel",note:"Rooms, pool, buffet and event hall · open 24 hours",kind:"hotel",open:[0,24],a:2,dx:-3,dz:2},
 showroom:{i:"🚘",n:"AutoKing Motors",note:"Car showroom · 9am–6pm",kind:"showroom",open:[9,18],a:3,dx:3,dz:2},
 carwash:{i:"🧽",n:"Sparkle Car Wash",note:"Wash and detailing · 7am–7pm",kind:"carwash",open:[7,19],a:4,dx:-2,dz:-3},
 cafe:{i:"☕",n:"Damani Cafe",note:"Coffee, cake and wifi · 7am–10pm",kind:"cafe",open:[7,22],a:0,dx:4,dz:-3},
 furn:{i:"🛋️",n:"Damani Home & Electronics",note:"Beds, fans, coolers, cookers, TVs · 9am–7pm",kind:"furn",open:[9,19],a:1,dx:-3,dz:3}};
const KEYS=Object.keys(D);
/* ---------- map pins (added once per city to MKTS.PLACES) ---------- */
function pins(){try{if(typeof MKTS==="undefined")return;Object.keys(MKTS.PLACES).forEach(rg=>{const P=MKTS.PLACES[rg];if(P._plc)return;P._plc=1;const A=P.areas&&P.areas.length?P.areas:[["",0,0]];
 KEYS.forEach(k=>{const d=D[k],a=A[d.a%A.length];P.p.push([d.n,d.kind,a[1]+d.dx,a[2]+d.dz,d.note,"pl:"+k])});
 /* two Trust Bank branches on the map (they take you to the bank on your street) */
 [1,3].forEach(i=>{const a=A[i%A.length];P.p.push(["Trust Bank · "+(a[0]||"branch"),"bank",a[1]-3,a[2]+3,"Banking, loans and investments · 8am–4pm","bank"])})})}catch(e){console.warn("places pins",e)}}
pins();
function pos(k){const P=MKTS.PLACES[G.rg],p=P.p.find(x=>x[5]==="pl:"+k);return p?[p[2],p[3]]:[0,0]}
function home(){const P=MKTS.PLACES[G.rg];if(MODE==="island"){const m=P.p.find(p=>p[5]==="market");if(m)return[m[2],m[3]]}
 if(MODE==="airport"){const a=P.p.find(p=>p[1]==="airport");if(a)return[a[2],a[3]]}
 if(D[MODE])return pos(MODE);const ra=(rg().a||"").toLowerCase(),ha=(P.areas||[]).find(x=>ra.includes(x[0].toLowerCase().split(" ")[0]))||(P.areas||[])[0]||["",0,0];return[ha[1]+2.5,ha[2]+2]}
function km(k){try{const a=pos(k),h=home();return Math.max(1,Math.min(40,Math.round(Math.hypot(a[0]-h[0],a[1]-h[1])*.8*10)/10))}catch(e){return 5}}
function shut(k){const o=D[k].open,h=hr();if(o[0]===0&&o[1]===24)return null;return h<o[0]||h>=o[1]?D[k].n+" is closed now ("+D[k].note.split("·").pop().trim()+").":null}
/* ---------- getting there and back ---------- */
function trip(k){if(typeof ACTV!=="undefined"&&ACTV){toast("Finish what you're doing first.");return}if(MODE===k){toast("📍 You're already here.");return}
 if(MODE==="island"&&typeof TRANS!=="undefined"){cur={fn:TRANS.stopView};G.pm="";draw();toast("🚌 Take the bus back from the market first.");return}
 const d=D[k],dist=km(k),c=shut(k);
 cur={fn:()=>({t:d.i+" Go to "+d.n,d:(c?"⏰ "+c+" ":"")+"About <b>"+dist+" km</b> away. How will you go?",o:AIR.rides(dist).map(r=>{const row=AIR.rideRow(r,rr=>arrive(k,rr),1);return AIR.late(row,r,d.open)}).concat([["⬅ Not now","",()=>{cur=null;draw();return null}]])})};G.pm="";draw()}
function arrive(k,r){const after=()=>{cur=null;draw();if(MODE!=="out")exitInt();G.cash-=r.p;use(Object.assign({t:r.m/60},r.o||{}));enterInt(k);G.pm="";toast(r.i+" "+(r.id==="trek"?"You walked":"You took a "+r.n.toLowerCase())+" to "+D[k].n+(r.p?" ("+nm(r.p)+")":"")+".");hud();save()};
 if(MODE==="home"&&typeof NEEDS!=="undefined"&&NEEDS.door(()=>after()))return null;after();return null}
function backKm(){const h=home(),P=MKTS.PLACES[G.rg],ra=(rg().a||"").toLowerCase(),ha=(P.areas||[]).find(x=>ra.includes(x[0].toLowerCase().split(" ")[0]))||(P.areas||[])[0]||["",0,0];
 return Math.max(1,Math.round(Math.hypot(h[0]-ha[1]-2.5,h[1]-ha[2]-2)*.8*10)/10)}
function leave(){const k=MODE,dist=backKm();
 cur={fn:()=>({t:"🚪 Leave "+D[k].n,d:"Ride back to "+(G.away?"your guest house":"your street")+" ("+dist+" km).",o:AIR.rides(dist).map(r=>AIR.rideRow(r,rr=>{cur=null;draw();G.cash-=rr.p;use(Object.assign({t:rr.m/60},rr.o||{}));exitInt();toast(rr.i+" Back on your street"+(rr.p?" ("+nm(rr.p)+")":"")+".");hud();save();return null},1)).concat([["⬅ Stay inside","",()=>{cur=null;draw();return null}]])})};G.pm="";draw();return true}

/* ---------- daily: car dirt ---------- */
let lastDay=0;
function tick(){if(typeof G==="undefined"||!G||G.sel||G.end)return;const d=day();if(!lastDay)lastDay=d;if(d<=lastDay)return;lastDay=d;
 if((G.car||0)>0){G.dirt=Math.min(100,(G.dirt||0)+10);if(G.dirt>=80){G.rep=cl(G.rep-1);toast("🚗 Your car is very dirty. People notice (Rep −1). Wash it at "+D.carwash.n+".")}}}
const dirtTxt=()=>{const v=G.dirt||0;return v<25?"clean ✨":v<55?"a bit dusty":v<80?"dirty":"very dirty 🟤"};

/* ---------- helpers for building rooms ---------- */
function tex(draw,w,h){const c=document.createElement("canvas");c.width=w;c.height=h;draw(c.getContext("2d"),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}
const sign=(txt,bg,fg,sz)=>tex((q,w,h)=>{q.fillStyle=bg;q.fillRect(0,0,w,h);q.fillStyle=fg||"#fff";q.font="bold "+(sz||42)+"px system-ui,sans-serif";q.textAlign="center";q.textBaseline="middle";q.fillText(txt,w/2,h/2+2)},512,96);
function plane(sc,map,w,h,x,y,z,ry){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map,transparent:true}));m.position.set(x,y,z);if(ry)m.rotation.y=ry;sc.add(m);return m}
const M=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c},o||{}));
function plant(I,x,z){I.c(.25,.45,0xe0e0e0,x,.22,z,1);const p=new THREE.Mesh(new THREE.SphereGeometry(.42,10,8),M(0x2e7d32));p.position.set(x,.85,z);I.sc.add(p)}
function bed(I,x,z,ry,c){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;I.sc.add(g);const add=(w,h,d,col,px,py,pz)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M(col));m.position.set(px,py,pz);m.castShadow=true;g.add(m)};
 add(1,.45,2,0xbfc5cc,0,.25,0);add(.95,.12,1.95,0xffffff,0,.52,0);add(.9,.1,.4,c||0x9fd3e6,0,.62,-.75);add(1,.7,.08,0x8a9aa8,0,.4,-1);const s=Math.abs(Math.sin(ry||0))>.5;I.sol.push(s?[x-1,x+1,z-.55,z+.55]:[x-.55,x+.55,z-1,z+1])}
function car(sc,x,z,ry,col,tier){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;sc.add(g);const pm=M(col,{metalness:.55,roughness:.3}),gl=M(0x1b2a3a,{metalness:.5,roughness:.1});
 const L=tier===3?2.3:tier===2?2.1:1.9,H=tier>=2?.55:.42;
 const b=new THREE.Mesh(new THREE.BoxGeometry(.95,H,L),pm);b.position.y=.25+H/2;g.add(b);
 const t=new THREE.Mesh(new THREE.BoxGeometry(.85,tier>=2?.45:.35,L*.55),pm);t.position.set(0,.25+H+(tier>=2?.22:.17),-.05);g.add(t);
 const w=new THREE.Mesh(new THREE.BoxGeometry(.87,tier>=2?.34:.26,L*.5),gl);w.position.copy(t.position);w.scale.set(1.01,.9,1.01);g.add(w);
 [[-.45,L/2-.35],[.45,L/2-.35],[-.45,-L/2+.35],[.45,-L/2+.35]].forEach(([wx,wz])=>{const wh=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,.12,14),M(0x111111));wh.rotation.z=Math.PI/2;wh.position.set(wx,.18,wz);g.add(wh)});
 [-.3,.3].forEach(lx=>{const h=new THREE.Mesh(new THREE.BoxGeometry(.18,.08,.02),M(0xfff6d5,{emissive:0xfff0b0,emissiveIntensity:.6}));h.position.set(lx,.25+H*.6,L/2+.01);g.add(h)});
 return g}

/* ================= HOSPITAL ================= */
const fee=v=>G.hmo&&G.hmo>=day()?Math.round(v/2):v;
function hmoTag(){return G.hmo&&G.hmo>=day()?" · HMO pays half":""}
function hospFront(){return{t:"🏥 Reception",d:"“Welcome to "+D.hospital.n+". Do you have a card?” Health <b>"+Math.round(G.hp)+"/100</b> · Stress "+Math.round(G.st||0)+"/100"+(G.hmo&&G.hmo>=day()?"<br>🛡️ HMO active until Day "+G.hmo+".":""),raw:1,o:[
 ["🛡️ Health insurance (HMO) · "+nm(30000),"Covers 6 days: doctor, drugs, lab and ward at half price",()=>{if(G.cash<30000)return "You need "+nm(30000)+".";G.cash-=30000;G.hmo=Math.max(G.hmo||0,day())+6;return "You're covered until Day "+G.hmo+". Keep your HMO card safe."},G.cash<30000],
 ["Where do I go?","Doctor · pharmacy · lab · ward · blood bank",()=>"The doctor's room is on the left, the pharmacy on the right, the lab at the back and the ward behind the curtain. Blood donation is by the lab."]]}}
function doctor(){const f=fee(8000);return{t:"👩🏾‍⚕️ Doctor's room",d:"Dr. Okafor looks up from her notes. Health <b>"+Math.round(G.hp)+"/100</b>"+hmoTag(),raw:1,o:[
 ["See the doctor (1h) · "+nm(f),"She checks you and treats what she finds",()=>{if(G.cash<f)return "You need "+nm(f)+".";G.cash-=f;const hp=G.hp;
   if(hp<50)return go({t:1,hp:22,st:-8},"Diagnosis: malaria and stress. She gave you an injection and drugs. Health +22. “Rest and drink water.”");
   if(hp<80)return go({t:1,hp:12,st:-5},"Diagnosis: fatigue and a mild infection. Drugs and rest. Health +12.");
   if((G.st||0)>=60)return go({t:1,st:-12,mo:3},"Your body is fine but your stress is high. “Sleep well and take a break.” Stress −12.");
   return go({t:1,hp:3,mo:2},"You're in good health! “Keep eating well and drinking water.” Health +3.")},G.cash<f]]}}
function pharmacy(){return{t:"💊 Pharmacy",d:"The pharmacist reads every prescription twice."+hmoTag(),o:[
 ["Malaria drugs (ACT) · "+nm(fee(3500)),"Health +12",()=>{const v=fee(3500);if(G.cash<v)return "Not enough money.";G.cash-=v;return go({hp:12,t:.1},"Take them for 3 days, no skipping. Health +12.")},G.cash<fee(3500)],
 ["Painkillers · "+nm(fee(800)),"Health +3, Stress −3",()=>{const v=fee(800);if(G.cash<v)return "Not enough money.";G.cash-=v;return go({hp:3,st:-3},"Headache don go.")},G.cash<fee(800)],
 ["Multivitamins · "+nm(fee(2500)),"Health +6",()=>{const v=fee(2500);if(G.cash<v)return "Not enough money.";G.cash-=v;return go({hp:6},"One tablet a day. Health +6.")},G.cash<fee(2500)],
 ["ORS (rehydration salts) · "+nm(500),"Thirst +25, Health +2",()=>go({c:-500,th:25,hp:2},"Salty, but it works.")]]}}
function lab(){const f=fee(15000);return{t:"🧪 Lab and blood bank",d:"Tests and blood donation."+hmoTag(),o:[
 ["Full check-up (2h) · "+nm(f),"Blood tests and a report on your body",()=>{if(G.cash<f)return "You need "+nm(f)+".";G.cash-=f;return go({t:2,st:-3},"",()=>"📋 Your report: Health "+Math.round(G.hp)+"/100 · Stress "+Math.round(G.st||0)+"/100 · Fitness "+Math.round(G.fit||0)+"/100 · Sleep "+Math.round(G.en)+"/100 · Energy "+Math.round(G.fd)+"/100. "+(G.hp<50?"⚠️ See the doctor today.":G.fit<30?"Advice: exercise more at the gym.":(G.st||0)>60?"Advice: reduce stress, rest more.":"All good. Keep it up!"))},G.cash<f],
 ["🩸 Donate blood (1h)",(mig(),G.bld)&&day()-G.bld<3?"You can donate again on Day "+(G.bld+3):"Saves a life · Rep +5, Health −8, free drink",()=>{if(G.hp<40)return "The nurse says your health is too low to donate today.";G.bld=day();return go({t:1,rep:5,hp:-8,th:10,f:5,mo:4},"You saved a life today. They gave you Malt and biscuits. ❤️")},!!(G.bld&&day()-G.bld<3)]]}}
function ward(){const f=fee(25000);return{t:"🛏️ Ward",d:"Clean beds, a fan and a nurse on duty."+hmoTag(),o:[
 ["Get admitted (24h) · "+nm(f),G.hp<50?"Full rest and treatment: Health to 100, Stress −30":"The doctor says you don't need admission (Health "+Math.round(G.hp)+")",()=>{if(G.cash<f)return "You need "+nm(f)+".";G.cash-=f;const t0=G.t;return go({t:24,st:-30},"",()=>{if(typeof NEEDS!=="undefined"&&NEEDS.sleptTo)NEEDS.sleptTo(t0);G.hp=100;G.en=Math.max(G.en,90);G.fd=Math.max(G.fd,70);G.th=Math.max(G.th||0,70);return "After a day in the ward you feel new. Health 100. The nurses said goodbye with smiles."})},G.hp>=50||G.cash<f],
 ["Visit a patient (30 min)","Mood +2, Rep +1",()=>go({t:.5,mo:2,rep:1},"You sat with an old man whose family hasn't come. He told you stories about 1975.")]]}}
function buildHospital(){const I=room("hospital",18,12,0xe9eef0,0xf7fbfb),b=I.b,sc=I.sc;I.follow=1;I.tagR=3.2;
 b(18,.012,1.4,0x8fd3c7,0,.007,4.6);plane(sc,sign("✚ "+D.hospital.n.toUpperCase(),"#0f766e"),5,.6,0,2.1,-5.88);b(18,2.6,.1,0xd9efec,0,1.3,-5.95);
 /* reception */
 b(3,1,.7,0x0f766e,0,.5,2.2,1);b(3.1,.06,.8,0xffffff,0,1.03,2.2);I.npc({fem:1,skin:3,hair:1,out:4,col:6},0,1.6,0,"idle",0);I.spot("Reception","🛎️",0,3.3,hospFront,1.2);
 /* waiting chairs */
 [[-3.6,3.6],[3.6,3.6]].forEach(([x,z])=>{for(let k=0;k<4;k++){b(.6,.08,.55,0x1f8a7a,x-1.2+k*.75,.45,z);b(.6,.5,.06,0x1f8a7a,x-1.2+k*.75,.72,z+.28)}I.sol.push([x-1.6,x+1.4,z-.3,z+.35])});
 I.npc({fem:0,skin:1,hair:2,out:0,col:1},-3.2,3.3,Math.PI,"idle",0);I.npc({fem:1,skin:5,hair:4,out:5,col:3},3.9,3.3,Math.PI,"talk",0);
 /* doctor's room (left): partition, desk, exam bed */
 b(.1,2,5,0xcfe9e6,-4.6,1,-3.4,1);b(1.6,.8,.8,0x8d6e63,-6.6,.4,-3.8,1);b(.5,.4,.04,0x222,-6.6,1.05,-4.05);I.npc({fem:1,skin:2,hair:3,out:4,col:6},-6.6,-4.5,0,"talk",0);bed(I,-7.6,-1.6,0,0xffffff);
 plane(sc,sign("DOCTOR","#0f766e"),1.4,.3,-6.6,1.9,-5.88);I.spot("Doctor's room","👩🏾‍⚕️",-6.2,-2.6,doctor,1.2);
 /* pharmacy (right): counter and shelves */
 b(3,1,.6,0xffffff,6.6,.5,-3.2,1);for(let r=0;r<3;r++){b(3.4,.06,.4,0xbdbdbd,6.6,.9+r*.5,-5.6);for(let k=0;k<9;k++)b(.18,.3,.18,[0xe53935,0x1e88e5,0xfdd835,0x43a047,0xffffff][(k+r)%5],5.1+k*.38,1.08+r*.5,-5.6)}
 I.npc({fem:0,skin:4,hair:0,out:4,col:6},6.6,-4,0,"idle",0);plane(sc,sign("PHARMACY","#16a34a"),1.6,.32,6.6,2.25,-5.88);I.spot("Pharmacy","💊",6.6,-2.2,pharmacy,1.2);
 /* lab at the back middle */
 b(2.6,.9,.6,0xeceff1,0,.45,-5.2,1);[0,1,2].forEach(k=>I.c(.06,.25,[0xd32f2f,0x1976d2,0x388e3c][k],-.6+k*.6,1.03,-5.2));b(.5,.55,.4,0x90a4ae,.9,1.18,-5.2);I.npc({fem:0,skin:0,hair:1,out:4,col:6},-.8,-5.6,0,"idle",0);
 I.spot("Lab and blood bank","🧪",0,-4.1,lab,1.1);
 /* ward: two beds with patients, curtain */
 b(.06,1.8,3,M(0x9fd6ee,{transparent:true,opacity:.5}),2.5,.9,-.6);bed(I,3.6,-1.2,Math.PI/2);bed(I,3.6,.6,Math.PI/2,0xf8bbd0);
 I.npc({fem:0,skin:3,hair:2,out:0,col:0},5.2,-.3,-Math.PI/2,"idle",0);I.spot("Ward","🛏️",1.6,-.3,ward,1.1);
 plant(I,-8.3,4.8);plant(I,8.3,4.8);return I}

/* ================= HOTEL ================= */
function hotelNight(kind){const h=hr(),till=h<7?7-h:31-h,suite=kind==="suite",price=suite?120000:35000;
 if(G.cash<price)return "You need "+nm(price)+".";G.cash-=price;G.hotel=day();const t0=G.t;
 return go({t:till,mo:suite?12:5,rep:suite?3:1,st:-15},"",()=>{if(typeof NEEDS!=="undefined"&&NEEDS.sleptTo)NEEDS.sleptTo(t0);G.hy=Math.max(G.hy||0,suite?95:85);G.en=100;return (suite?"Suite life! Bathtub, room service, a view of the city. ":"Clean sheets, cold AC, hot shower. ")+"You slept till 7am. Sleep 100."})}
function hotelFront(){const late=hr()>=18||hr()<4;return{t:"🛎️ Hotel reception",d:"“Welcome to "+D.hotel.n+"! Checkout is 12 noon.”"+(G.away?"<br>You're visiting: a night here replaces the guest house.":""),raw:1,o:[
 ["🛏️ Standard room tonight · "+nm(35000),late?"Sleep till 7am · Sleep 100, hot shower":"Check-in is from 6pm",()=>hotelNight("std"),!late||G.cash<35000],
 ["👑 Executive suite tonight · "+nm(120000),late?"Sleep till 7am · Mood +12, Rep +3":"Check-in is from 6pm",()=>hotelNight("suite"),!late||G.cash<120000],
 ["🧾 Work a reception shift (6h)","Earn "+nm(9000)+" · casual staff",()=>go({t:6,c:9000,e:-25,f:-12,me:25},"Guests, keys, complaints about the AC. You got through it. +"+nm(9000))]]}}
function pool(){return{t:"🏊🏾 Pool",d:"Blue water, palm trees and loud Afrobeats.",o:[
 ["Swim (1h) · day pass "+nm(5000),"Mood +8, Fitness +2",()=>go({t:1,c:-5000,mo:8,fit:2,th:-5},"You swam and lay in the sun. Life is sweet. 🌴")],
 ["Relax on a lounger (1h) · "+nm(2000),"Stress −8, Sleep +5",()=>go({t:1,c:-2000,st:-8,e:5},"You closed your eyes and forgot about bills for one hour.")]]}}
function bar(){return{t:"🍸 Bar and buffet",d:"Small chops, grills and a Sunday-style buffet every day.",o:[
 ["Mocktail · "+nm(4500),"Thirst +20, Mood +4",()=>go({c:-4500,th:20,mo:4,t:.2},"Chapman in a fancy glass. Correct.")],
 ["Hotel buffet · "+nm(15000),"Energy +50, Mood +5",()=>go({c:-15000,f:50,mo:5,t:.8},"Jollof, fried rice, asun, salad, dessert. You went back three times.")],
 G.pt?["❤️ Dinner with "+G.pt+" · "+nm(30000),"Love +8, Mood +8",()=>{if(G.cash<30000)return "You need "+nm(30000)+".";G.rel=Math.min(100,(G.rel||0)+8);return go({c:-30000,f:40,mo:8,t:1.5},"Candlelight, live band. "+G.pt+" can't stop smiling. 💕")},G.cash<30000]:["❤️ Dinner for two","Find love first",null,true]]}}
function hall(){return{t:"🎉 Event hall",d:"Weddings, launches and networking nights.",o:[
 ["🤝 Networking night (2h) · "+nm(10000),"Rep +4, you might meet someone",()=>go({t:2,c:-10000,rep:4,me:10,e:-8},"",()=>"You swapped cards with founders, bankers and one man who says he knows the Governor."+(typeof meet==="function"?meet():""))],
 ["🥳 Host a party (5h) · "+nm(500000),"Rep +12, Mood +15, Family +5",()=>go({t:5,c:-500000,rep:12,mo:15,fam:5,e:-20},"DJ, small chops, aso-ebi, the works. Everybody is posting your party. 🎊")]]}}
function buildHotel(){const I=room("hotel",20,13,0xd8c9a8,0xf3ead7),b=I.b,sc=I.sc;I.follow=1;I.tagR=3.2;
 for(let x=-9;x<=9;x+=2)b(1,.012,12.6,0xc9b78e,x,.007,0);b(20,2.6,.1,0x5b3a1e,0,1.3,-6.45);plane(sc,sign(D.hotel.n.toUpperCase(),"#5b3a1e","#f5d77b"),5,.6,0,2.2,-6.38);
 /* reception */
 b(3.4,1.05,.7,0x5b3a1e,0,.52,-3.2,1);b(3.5,.06,.8,0xf5d77b,0,1.07,-3.2);I.npc({fem:1,skin:4,hair:3,out:4,col:5},-.6,-3.9,0,"idle",0);I.npc({fem:0,skin:1,hair:0,out:3,col:0},.7,-3.9,0,"idle",0);
 const bell=new THREE.Mesh(new THREE.SphereGeometry(.08,10,8,0,Math.PI*2,0,Math.PI/2),M(0xd4af37,{metalness:.8}));bell.position.set(.9,1.1,-3.1);sc.add(bell);I.spot("Reception","🛎️",0,-2.1,hotelFront,1.3);
 /* lounge sofas */
 [[-4.4,1.6],[4.4,1.6]].forEach(([x,z])=>{b(2.4,.45,.8,0x7b1e3a,x,.25,z,1);b(2.4,.6,.18,0x7b1e3a,x,.6,z+.4);b(1,.4,.6,0x3e2723,x,.2,z-1)});
 I.npc({fem:1,skin:2,hair:4,out:1,col:4},-4.4,2.4,Math.PI,"talk",0);
 /* pool (left back) */
 const pw=new THREE.Mesh(new THREE.BoxGeometry(5,.05,3.6),M(0x29b6f6,{emissive:0x0d47a1,emissiveIntensity:.25,roughness:.05,metalness:.2}));pw.position.set(-6.4,.03,-3.6);sc.add(pw);b(5.4,.1,.2,0xffffff,-6.4,.05,-1.7);b(.2,.1,4,0xffffff,-3.8,.05,-3.6);
 I.sol.push([-9,-3.9,-5.4,-1.8]);[0,1].forEach(k=>{b(.7,.15,1.6,0xffffff,-8.6+k*1.2,.2,.1);b(.7,.4,.1,0xffffff,-8.6+k*1.2,.4,-.7)});
 const um=new THREE.Mesh(new THREE.ConeGeometry(1,.4,10),M(0xffb300));um.position.set(-6,2,.1);sc.add(um);I.c(.04,2,0x8d6e63,-6,1,.1);
 I.npc({fem:0,skin:5,hair:1,out:6,col:3},-7.6,-.2,Math.PI,"idle",0);I.spot("Pool","🏊🏾",-6.4,-1.1,pool,1.2);
 /* bar (right back) */
 b(3.6,1.1,.7,0x3e2723,6.4,.55,-3.8,1);b(3.7,.06,.8,0xd4af37,6.4,1.1,-3.8);for(let k=0;k<8;k++)b(.12,.35,.12,[0x2e7d32,0x8d6e63,0xc62828,0xffffff][k%4],5,1.6,-6.2+0*k).position.x=4.9+k*.42;b(3.8,.06,.35,0x6d4c41,6.4,1.45,-6.2);
 I.npc({fem:0,skin:3,hair:2,out:3,col:0},6.4,-4.5,0,"talk",0);[5.4,6.4,7.4].forEach(x=>{I.c(.2,.05,0x111,x,.8,-2.9);I.c(.04,.78,0x888,x,.39,-2.9)});I.spot("Bar and buffet","🍸",6.4,-2.3,bar,1.2);
 /* event hall doors (right) */
 b(.12,2.4,3,0x8d6e63,9.85,1.2,2.2);plane(sc,sign("EVENT HALL","#7b1e3a","#f5d77b"),1.8,.34,9.8,2.6,2.2,-Math.PI/2);I.spot("Event hall","🎉",8.6,2.2,hall,1.2);
 /* chandelier */
 const lt=new THREE.PointLight(0xffe9b0,.6,14);lt.position.set(0,2.6,0);sc.add(lt);
 plant(I,-9.3,5.8);plant(I,9.3,5.8);plant(I,-2.2,-5.8);plant(I,2.2,-5.8);return I}

/* ================= CAR SHOWROOM ================= */
function carSpot(t){return()=>{const C=JUMIA.CARS,c=Math.min(3,G.car||0),[price,name]=C[t],trade=Math.round((C[c]||[0])[0]*.5),amt=price-trade,l=[];
 if(c===t)l.push(["✔ You own this one","Your "+name,null,true]);
 else if(t>c)l.push(["🔑 Buy it · "+nm(amt),(c?"Your "+C[c][1]+" is traded in for "+nm(trade)+". ":"")+"Rep +"+(4+(t-1)*3)+", Mood +15",()=>{if(G.cash<amt)return "You need "+nm(amt)+" cash. Save up, or sell something.";G.cash-=amt;G.car=t;G.dirt=0;G.rep=cl(G.rep+4+(t-1)*3);G.mo=cl(G.mo+15);if(typeof ms==="function")ms("car");save();return "🔑 The "+name+" is yours! The salesman gave you a free car freshener. 🚗"},G.cash<amt]);
 else l.push(["Your car is better","You drive a "+C[c][1],null,true]);
 l.push(["🛣️ Test drive (30 min)","Free · Mood +4",()=>go({t:.5,mo:4},"Smooth! The salesman kept saying “Oga, this one na correct car.” 😄")]);
 return{t:"🚗 "+name,d:"Price "+nm(price)+(c&&t>c?" · trade-in "+nm(trade):"")+". "+["","Tokunbo (foreign used), clean and reliable.","Tokunbo SUV, high and strong for bad roads.","Brand new from the factory. The boss car."][t],o:l}}}
function sales(){const C=JUMIA.CARS,c=Math.min(3,G.car||0),l=[];
 if(c)l.push(["💰 Sell your "+C[c][1]+" · "+nm(C[c][0]*.5),"Half of the price",()=>{const v=Math.round(C[c][0]*.5);G.cash+=v;G.car=0;G.dirt=0;save();return "Sold. "+nm(v)+" cash in your hand."}]);
 l.push(["🔧 Service your car · "+nm(25000),c?"Oil, filters, brakes · Mood +3":"You don't have a car",()=>go({c:-25000,t:1.5,mo:3},"Oil change, new brake pads, AC gas. It drives like new."),!c||G.cash<25000]);
 return{t:"🧑🏾‍💼 Sales desk",d:"“Welcome to "+D.showroom.n+". We have tokunbo and brand new. Cash only for now.”",o:l}}
function buildShowroom(){const I=room("showroom",18,12,0xeeeeee,0xf6f6f6),b=I.b,sc=I.sc;I.follow=1;I.tagR=3;
 const tile=M(0xfafafa,{roughness:.15,metalness:.1});b(17.6,.012,11.6,tile,0,.007,0);b(18,2.6,.1,0x1a1a1a,0,1.3,-5.95);plane(sc,sign(D.showroom.n.toUpperCase(),"#1a1a1a","#e53935",48),5,.6,0,2.1,-5.88);
 const C=[[1,0xc62828,-5.2],[2,0x37474f,0],[3,0x0d0d0d,5.2]];
 C.forEach(([t,col,x])=>{const pd=new THREE.Mesh(new THREE.CylinderGeometry(1.6,1.6,.12,32),M(0xcfd8dc,{metalness:.4,roughness:.2}));pd.position.set(x,.06,-2.6);sc.add(pd);I.sol.push([x-1.5,x+1.5,-4,-1.2]);
  const g=car(sc,x,-2.6,.6,col,t);g.position.y=.1;plane(sc,sign(JUMIA.CARS[t][1]+" · "+nm(JUMIA.CARS[t][0]),"#111","#fff",30),2.6,.36,x,.65,-.95);
  I.spot(JUMIA.CARS[t][1],"🚗",x,-.4,carSpot(t),1.1)});
 b(2.6,1,.7,0x1a1a1a,0,.5,3.4,1);b(2.7,.06,.8,0xe53935,0,1.03,3.4);I.npc({fem:0,skin:2,hair:0,out:3,col:0},0,4.1,Math.PI,"talk",0);I.spot("Sales desk","🧑🏾‍💼",0,2.4,sales,1.2);
 I.npc({fem:1,skin:4,hair:3,out:1,col:2},-6.6,-.6,1.2,"idle");I.npc({fem:0,skin:1,hair:2,out:6,col:4},6.4,-.4,-1,"talk");
 plant(I,-8.3,4.8);plant(I,8.3,4.8);return I}

/* ================= CAR WASH ================= */
function wash(){const c=Math.min(3,G.car||0),l=[];
 l.push(["🫧 Exterior wash · "+nm(3000),c?"Your car is "+dirtTxt():"You don't have a car",()=>{const was=G.dirt||0;G.dirt=0;return go({c:-3000,t:.5,mo:3,rep:was>=55?1:0},"Foam, water, towel. Your "+JUMIA.CARS[c][1]+" is shining again. ✨")},!c||G.cash<3000]);
 l.push(["✨ Full detailing (2h) · "+nm(15000),c?"Inside and out, wax and perfume · Rep +3":"You don't have a car",()=>{G.dirt=0;return go({c:-15000,t:2,mo:6,rep:3},"Vacuum, wax, tyre shine, new air freshener. It looks brand new! 🚗💨")},!c||G.cash<15000]);
 return{t:"🧽 Wash bay",d:c?"Your "+JUMIA.CARS[c][1]+" is <b>"+dirtTxt()+"</b>. A very dirty car costs Rep every morning.":"No car yet? You can still work a shift here.",raw:1,o:l}}
function washJob(){return{t:"🧑🏾‍🔧 Work here",d:"“We need hands today!” the manager shouts.",o:[
 ["Wash cars for a shift (4h)","Earn "+nm(5000)+" + tips",()=>{const tip=Math.round(Math.random()*3000/100)*100;return go({t:4,c:5000+tip,e:-20,f:-10,th:-10,me:20},"You washed 11 cars. A big man in a jeep tipped you "+nm(tip)+". +"+nm(5000+tip))}],
 ["Buy a cold drink · "+nm(500),"Thirst +25",()=>go({c:-500,th:25},"Ice-cold soft drink in the shade. Ahh.")]]}}
function buildCarwash(){const I=room("carwash",16,11,0x8a8f96,0xdbe7f3),b=I.b,sc=I.sc;I.follow=1;I.tagR=3;
 b(15.6,.012,5,0x5f6670,0,.007,-2);[-6,-2,2,6].forEach(x=>{I.c(.12,2.6,0x1e88e5,x,1.3,-4.5);I.c(.12,2.6,0x1e88e5,x,1.3,.4)});b(14,.15,5.4,0x1e88e5,0,2.65,-2);
 plane(sc,sign(D.carwash.n.toUpperCase(),"#1e88e5"),4.4,.6,0,2.4,.42);
 const cr=car(sc,-2.2,-2,Math.PI/2,0x546e7a,1);const cr2=car(sc,3.2,-2,Math.PI/2,0xfdd835,2);I.sol.push([-3.4,-1,-2.6,-1.4],[2,4.4,-2.6,-1.4]);
 const foam=[];for(let k=0;k<6;k++){const f=new THREE.Mesh(new THREE.SphereGeometry(.18+Math.random()*.1,8,6),M(0xffffff));f.position.set(-2.8+k*.25,.9+Math.random()*.2,-1.6);sc.add(f);foam.push(f)}
 I.npc({fem:0,skin:4,hair:2,out:0,col:1},-2.2,-.9,Math.PI,"talk",0);I.npc({fem:0,skin:1,hair:0,out:6,col:3},3.2,-3.2,0,"idle",0);
 I.c(.05,.8,0x2e7d32,-1,.4,-.8);I.c(.25,.35,0x1565c0,-.6,.18,-.6);I.spot("Wash bay","🫧",-2.2,.2,wash,1.2);
 /* shed with bench and cooler */
 b(4,.12,2.4,0xff7043,-5.2,2.2,3.4);[-7,-3.4].forEach(x=>I.c(.06,2.2,0x5d4037,x,1.1,4.4));b(2.6,.4,.6,0x795548,-5.2,.25,4.2,1);b(.7,.6,.5,0x1565c0,-3.6,.3,3.6,1);
 I.npc({fem:0,skin:2,hair:1,out:3,col:5},5.6,2.8,Math.PI,"idle",0);I.spot("Manager","🧑🏾‍🔧",5.6,1.8,washJob,1.2);
 const t0=I.tick;I.tick=(t,dt)=>{t0&&t0(t,dt);foam.forEach((f,i)=>{f.position.y=.9+Math.sin(t*2+i)*.05})};
 plant(I,7.3,4.6);return I}

/* ================= CAFÉ ================= */
function counter(){return{t:"☕ Counter",d:"The barista is drawing hearts in the foam.",o:[
 ["Cappuccino · "+nm(3500),"Sleep +8, Thirst +5",()=>go({c:-3500,e:8,th:5,t:.1},"Smooth cappuccino. You're awake now. ☕")],
 ["Iced zobo · "+nm(1500),"Thirst +25",()=>go({c:-1500,th:25,t:.1},"Cold zobo with ginger and pineapple. 🔥")],
 ["Meat pie · "+nm(2000),"Energy +15",()=>go({c:-2000,f:15,t:.1},"Flaky, hot, full of meat. Correct pie.")],
 ["Chocolate cake · "+nm(3000),"Energy +10, Mood +5",()=>go({c:-3000,f:10,mo:5,t:.2},"Sweet like your best day. 🍰")],
 ["🧑🏾‍🍳 Work a barista shift (5h)","Earn "+nm(6500),()=>go({t:5,c:6500,e:-20,f:-8,me:20},"Two hundred coffees and one customer who wanted \"less coffee in the coffee\". +"+nm(6500))]]}}
function table(){const l=[];
 l.push(["💻 Work on your laptop (2h)",G.lap?"Free wifi · Code +3":"You need a laptop (Tech Hub)",()=>go({t:2,e:-8,me:8},"",()=>{G.code=Math.min(100,(G.code||0)+3);return "You coded with a cold drink by your side. Code "+G.code+"/100."}),!G.lap]);
 l.push(["📖 Read a book (2h)","Smarts +3, Stress −4",()=>go({t:2,sm:3,st:-4,e:-5},"You finished three chapters. Quiet music, good vibes.")]);
 l.push(["👋 Chat with the next table (30 min)","Rep +1, you might meet someone",()=>go({t:.5,rep:1,mo:2},"",()=>"You talked about Afrobeats and fuel prices with strangers."+(typeof meet==="function"?meet():""))]);
 if(G.pt)l.push(["❤️ Coffee date with "+G.pt+" · "+nm(8000),"Love +6, Mood +6",()=>{if(G.cash<8000)return "You need "+nm(8000)+".";G.rel=Math.min(100,(G.rel||0)+6);return go({c:-8000,t:1.5,mo:6,f:10},"You talked for hours. "+G.pt+" laughed at all your jokes. ☕💕")},G.cash<8000]);
 return{t:"🪑 Table by the window",d:"Wifi password: DamaniCafe2026.",o:l}}
function buildCafe(){const I=room("cafe",14,10,0x8d6e63,0xf3e5d0),b=I.b,sc=I.sc;I.follow=1;I.tagR=3;
 for(let x=-6;x<=6;x+=1.5)b(.7,.012,9.6,0x7b5e52,x,.007,0);b(14,2.6,.1,0x4e342e,0,1.3,-4.95);plane(sc,sign(D.cafe.n.toUpperCase(),"#4e342e","#ffcc80",50),3.6,.55,0,2.1,-4.88);
 b(4,1.05,.7,0x4e342e,-2.2,.52,-3,1);b(4.1,.06,.8,0xd7ccc8,-2.2,1.07,-3);b(.5,.55,.4,0x9e9e9e,-3.6,1.38,-3.1);b(1.2,.4,.5,M(0xfff8e1,{transparent:true,opacity:.6}),-1.2,1.3,-3);
 [0,1,2,3].forEach(k=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.08,12),M([0x6d4c41,0xf48fb1,0xffcc80,0x8d6e63][k]));c.position.set(-1.6+k*.28,1.2,-3);sc.add(c)});
 I.npc({fem:1,skin:3,hair:4,out:5,col:2},-2.6,-3.8,0,"talk",0);I.spot("Counter","☕",-2.2,-1.9,counter,1.2);
 const tables=[[3,-2.4],[5.2,-2.4],[3,.6],[5.2,.6],[-4.6,1.6],[-1.8,2.2]];
 tables.forEach(([x,z],i)=>{I.c(.45,.05,0xffffff,x,.75,z,1);I.c(.05,.72,0x333,x,.37,z);[[.7,0],[-.7,0]].forEach(([dx])=>{b(.4,.06,.4,0x6d4c41,x+dx,.45,z);b(.4,.45,.05,0x6d4c41,x+dx*1.25,.7,z)});
  if(i===1||i===2){b(.35,.02,.25,0x222,x,.79,z);}});
 I.npc({fem:0,skin:2,hair:0,out:0,col:4},5.9,-2.4,-Math.PI/2,"talk",0);I.npc({fem:1,skin:5,hair:3,out:1,col:6},2.3,.6,Math.PI/2,"talk",0);
 I.spot("Table by the window","🪑",-4.6,2.5,table,1.1,{x:-3.9,z:1.6,ry:-Math.PI/2});
 const lamp=new THREE.PointLight(0xffd9a0,.5,10);lamp.position.set(2,2.4,0);sc.add(lamp);plant(I,6.3,4.2);plant(I,-6.3,4.2);return I}

/* ================= FURNITURE & ELECTRONICS STORE (Jan 2027): displays of every level, priced; tap a display to buy ================= */
function buildFurn(){const I=room("furn",18,12,0xd7ccc8,0xf5f1ea),b=I.b,sc=I.sc;I.follow=1;I.tagR=3;
 for(let x=-8.5;x<=8.5;x+=1)b(.96,.012,11.6,x%2?0xe8e0d2:0xded4c4,x,.007,0);b(18,2.6,.1,0x00704a,0,1.3,-5.95);plane(sc,sign("DAMANI HOME & ELECTRONICS","#00704a","#ffffff",40),6,.6,0,2.1,-5.88);
 const tag=(t,x,z,ry)=>plane(sc,sign(t,"#ffffff","#00704a",34),1.9,.3,x,.95,z,ry||0);const FI=k=>JUMIA.ITEMS.find(i=>i.k===k),P=(k,l)=>FURN.price(FI(k),l);
 /* beds: foam on the floor, wooden bed, king-size (same wood and printed sheets as the beds at home) */
 {const x0=-7,sh=c=>new THREE.MeshLambertMaterial({map:printTex("#f2ead8",c,"#c4683f")});
  b(1,.2,1.9,0xe9e3d3,x0,.1,-3.6,1);b(1.01,.03,1.91,sh("#1f5aa6"),x0,.21,-3.6);b(.7,.1,.35,0xffffff,x0,.26,-4.3);tag("Mattress "+nm(P("bed",0)),x0,-2.4);
  b(1.5,.35,2.1,0x6b4423,x0+2.3,.17,-3.6,1);b(1.42,.2,2,0xefe8dc,x0+2.3,.44,-3.6);b(1.43,.05,1.4,sh("#2f6f73"),x0+2.3,.55,-3.3);b(.95,.13,.4,0xffffff,x0+2.3,.6,-4.3);b(1.5,.8,.1,0x5a3b22,x0+2.3,.4,-4.68);tag("Bed "+nm(P("bed",1)),x0+2.3,-2.3);
  b(1.9,.4,2.2,0x4e342e,x0+4.8,.2,-3.5,1);b(1.8,.22,2.1,0xf4efe6,x0+4.8,.5,-3.5);b(1.82,.05,1.5,sh("#8e2c48"),x0+4.8,.63,-3.2);b(1.9,1.25,.12,0x3e2723,x0+4.8,.62,-4.62);b(1.96,.08,.16,0xc9a227,x0+4.8,1.26,-4.6);b(1.8,.06,.5,0x8e2c48,x0+4.8,.66,-2.6);tag("King "+nm(P("bed",2)),x0+4.8,-2.1);
  I.spot("Beds & mattresses","🛏️",x0+2.3,-1.3,()=>FURN.itemShop("bed"),1.3)}
 /* sofas and chairs */
 {const x0=3;b(.46,.05,.44,0xf4f4f0,x0-1.6,.45,-3.7,1);b(.46,.45,.05,0xf4f4f0,x0-1.6,.7,-3.9);[[-.2,-.18],[.2,-.18],[-.2,.18],[.2,.18]].forEach(([x,z])=>b(.04,.45,.04,0xf4f4f0,x0-1.6+x,.22,-3.7+z));tag("Chair "+nm(P("sofa",0)),x0-1.6,-2.6);
  [[x0+.6,0x5b4a6e,"Sofa "+nm(P("sofa",1))],[x0+3.6,0x5a3b2a,"L-sofa "+nm(P("sofa",2))]].forEach(([x,c,t],j)=>{b(1.8,.42,.8,c,x,.21,-3.7,1);b(1.8,.5,.2,c,x,.62,-4.05);b(.2,.3,.8,c,x-.9,.5,-3.7);b(.2,.3,.8,c,x+.9,.5,-3.7);if(j){b(.8,.42,1.4,c,x+.5,.21,-2.8,1);[[-.45],[.35]].forEach(([dx])=>b(.36,.3,.12,0xc9a227,x+dx,.62,-3.9))}tag(t,x,j?-1.9:-2.6)});
  I.spot("Sofas & chairs","🛋️",x0+.6,-1.5,()=>FURN.itemShop("sofa"),1.3)}
 /* TVs on the right wall */
 {const x=8.9;[[.5,.32,-1.2],[.62,.55,-.1],[1.0,.85,1.3],[1.2,1.05,2.9]].forEach(([w,h,z],l)=>{b(.05,h+.06,w+.06,0x111111,x,1.5,z);b(.01,h,w,M(0x2a5a8a,{emissive:0x12304a,emissiveIntensity:.6}),x-.03,1.5,z);plane(sc,sign(FI("tv").t[l].replace(" TV","")+" "+nm(P("tv",l)),"#ffffff","#00704a",26),1.2,.22,x-.06,.78,z,-Math.PI/2)});
  b(.5,.7,5,0x3e2723,x-.2,.35,.9,1);I.spot("TVs","📺",7.2,.9,()=>FURN.itemShop("tv"),1.3)}
 /* coolers and fridges on the left wall */
 {const x=-8.6;I.c(.28,.5,0x2a6fb5,x+.2,.25,-.6,1);b(.62,.06,.62,0xffffff,x+.2,.53,-.6);[[.62,.62,.5],[.7,1.3,1.3],[.9,1.8,2.4]].forEach(([w,h,z])=>{b(.6,h,w,0xf2f2f2,x+.2,h/2,z,1);b(.02,h*.5,.04,0x999999,x+.51,h*.62,z+w*.35)});b(.012,1.6,.02,0x8a9096,x+.51,.9,2.4);
  plane(sc,sign("Coolers & fridges from "+nm(P("fridge",0)),"#ffffff","#00704a",26),2.2,.3,x+.08,2.3,1,Math.PI/2);I.spot("Coolers & fridges","🧊",x+1.9,1,()=>FURN.itemShop("fridge"),1.3)}
 /* fans and cookers in the middle */
 {[[-2.2,1],[-1.5,1.08],[-.8,1.12],[-.1,1.2]].forEach(([x,sc0])=>{const g=new THREE.Group();g.position.set(x,0,1.2);g.scale.setScalar(sc0);sc.add(g);const c=(r1,r2,h,col,y)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,14),M(col));m.position.y=y;g.add(m);return m};c(.2,.24,.05,0xeeeeee,.03);c(.025,.025,1.15,0xdddddd,.6);const r=new THREE.Mesh(new THREE.TorusGeometry(.2,.012,6,20),M(0xcccccc));r.position.y=1.25;g.add(r)});
  I.sol.push([-2.5,.2,.9,1.5]);tag("Fans from "+nm(P("fan",0)),-1.15,1.9);I.spot("Fans","🌀",-1.15,2.7,()=>FURN.itemShop("fan"),1.1);
  b(2.6,.8,.7,0xbdbdbd,2.4,.4,1.2,1);b(.55,.08,.45,0x222222,1.6,.84,1.2);b(.8,.06,.5,0x111111,2.45,.83,1.2);b(.7,.85,.6,0xdedede,3.6,.42,1.2);b(.6,.05,.5,0x222222,3.6,.87,1.2);tag("Cookers from "+nm(P("cooker",0)),2.4,1.9);I.spot("Gas cookers","🍳",2.4,2.7,()=>FURN.itemShop("cooker"),1.1)}
 /* sales desk */
 b(2.6,1,.7,0x00704a,-4.5,.5,3.8,1);b(2.7,.06,.8,0xffffff,-4.5,1.03,3.8);I.npc({fem:1,skin:3,hair:3,out:5,col:2},-4.5,4.5,Math.PI,"talk",0);I.spot("Sales desk","🧑🏾‍💼",-4.5,2.8,FURN.counter,1.2);
 I.npc({fem:0,skin:2,hair:0,out:0,col:4},5,-1.4,2.6,"idle");I.npc({fem:1,skin:5,hair:4,out:1,col:6},-3.2,-1.2,-.6,"talk");plant(I,8.3,4.8);plant(I,-8.3,-4.8);return I}
const BUILDERS={hospital:buildHospital,hotel:buildHotel,showroom:buildShowroom,carwash:buildCarwash,cafe:buildCafe,furn:buildFurn};
function build(k){const I=BUILDERS[k]();I.city=G.rg;return I}
return{D,KEYS,trip,leave,build,tick,km,backKm,has:k=>!!D[k],views:{hospFront,doctor,pharmacy,lab,ward,hotelFront,pool,bar,hall,sales,wash,washJob,counter,table,carSpot}}})();
