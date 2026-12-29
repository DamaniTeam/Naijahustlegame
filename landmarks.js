/* Naija Hustle — the landmarks on the city map are now places you can visit, plus a Nollywood film studio in
   every city (made-up name: "Naija Lights Film Studios").
   Tap a landmark pin → Visit → Trek/Keke/Bus/Cab → you walk into a scene built for that kind of place:
   stadium, beach, park/lake/garden, theatre, church, mosque, palace, museum/heritage site, hills and rocks,
   squares/bridges/towers (sightseeing), markets and the mall, and the film studio. One scene (MODE "lmk") is
   rebuilt for each place. Landmark names come from the map list (written without web search — to be checked);
   what happens inside is general, not claims about the real places. Everything uses real game numbers.
   Daily limits are stored in G.lmD (key → day). Rehearsing at the studio (G.act.reh) helps today's audition. */
const LMK=(function(){
const nm=n=>"₦"+Math.round(n).toLocaleString("en-NG");
const KIND={stadium:"stadium",beach:"beach",park:"park",theatre:"theatre",church:"church",mosque:"mosque",palace:"palace",museum:"heritage",dye:"heritage",wall:"heritage",
 square:"sight",hall:"sight",govt:"sight",tower:"sight",bridge:"sight",junction:"sight",industry:"sight",rock:"rock",market:"shop",mall:"mall",studio:"studio"};
const STUDIO="Naija Lights Film Studios";
let at=null; /* {n,k,x,z} the place you're visiting */
/* Lagos city pass stage 3 (Dec 26): gate fees and the Tarkwa Bay boat (sources in the Lagos city sheet;
   Elegushi gate ₦1,000–2,000 in 2024–26 sources; Tarkwa ticket ₦2,000; boat fare from 2020 sources ₦300–750,
   raised for 2026 — to be checked). Old saves: "Bar Beach" becomes Elegushi Beach. */
const EXTRA={"Elegushi Beach":{gate:1500,gn:"gate fee"},"Tarkwa Bay":{gate:2000,gn:"beach ticket",boat:2000,bm:20,jetty:[0,4],jn:"the CMS jetty (Marina)"}};
const OLDB={n:"Elegushi Beach",k:"beach",x:13,z:10.6};
function fixOld(){try{if(G.lmAt&&G.lmAt.n==="Bar Beach")G.lmAt=Object.assign({},OLDB);if(at&&at.n==="Bar Beach")at=Object.assign({},OLDB)}catch(e){}}
const ex=p=>p&&EXTRA[p.n]||null;
function addBoat(r,e){if(!e||!e.boat)return r;return Object.assign({},r,{p:r.p+e.boat,m:r.m+e.bm,n:r.n+" + boat"})}
/* a film studio pin in every city */
(function(){try{Object.keys(MKTS.PLACES).forEach(rg=>{const P=MKTS.PLACES[rg];if(P._studio)return;P._studio=1;const A=P.areas&&P.areas.length?P.areas:[["",0,0]],a=A[2%A.length];P.p.push([STUDIO,"studio",a[1]+4,a[2]-2,"Nollywood sound stages, casting and extras · 7am–10pm","lm"])})}catch(e){console.warn("studio pin",e)}})();
const done=k=>G.lmD&&G.lmD[k]===day(),mark=k=>{G.lmD=G.lmD||{};G.lmD[k]=day()};
const h=()=>hr(),dow=()=>(day()-1)%7; /* 0 = Monday */
function homeXY(){const P=MKTS.PLACES[G.rg],ra=(rg().a||"").toLowerCase(),ha=(P.areas||[]).find(x=>ra.includes(x[0].toLowerCase().split(" ")[0]))||(P.areas||[])[0]||["",0,0];return[ha[1]+2.5,ha[2]+2]}
function km(x,z){const hm=homeXY();return Math.max(1,Math.min(40,Math.round(Math.hypot(x-hm[0],z-hm[1])*.8*10)/10))}
const OPEN={stadium:[8,22],beach:[7,20],park:[6,19],theatre:[11,23],church:[5,22],mosque:[4,22],palace:[9,17],heritage:[9,17],sight:[6,22],rock:[6,18],shop:[7,19],mall:[9,21],studio:[7,22]};
function closed(t){const o=OPEN[t]||[0,24],x=h();return x<o[0]||x>=o[1]?"Open "+o[0]+":00–"+o[1]+":00.":null}
function trip(p){if(typeof ACTV!=="undefined"&&ACTV){toast("Finish what you're doing first.");return}const t=KIND[p.k];if(!t)return;
 if(MODE==="lmk"&&at&&at.n===p.n){toast("📍 You're already here.");return}
 if(MODE==="island"&&typeof TRANS!=="undefined"){cur={fn:TRANS.stopView};G.pm="";draw();toast("🚌 Take the bus back from the market first.");return}
 const e=ex(p),d=e&&e.jetty?km(e.jetty[0],e.jetty[1]):km(p.x,p.z),c=closed(t);
 const info=e?(e.boat?" Ride to "+e.jn+" ("+d+" km), then a boat across the harbour ("+nm(e.boat)+" each way, about "+e.bm+" min). ":" ")+(e.gate?"The "+e.gn+" is "+nm(e.gate)+" at the entrance.":""):"";
 cur={fn:()=>({t:"📍 Visit "+p.n,d:(c?"⏰ "+c+" ":"")+(e&&e.boat?"":"About <b>"+d+" km</b> away.")+info+" How will you go?",o:AIR.rides(d).map(r=>{r=addBoat(r,e);if(e&&e.gate)r=Object.assign({},r,{p:r.p+e.gate});const row=AIR.rideRow(r,rr=>go2(p,rr),1);if(e&&e.gate&&r.ok!==false)row[1]+=" · incl. "+e.gn;return AIR.late(row,r,OPEN[t])}).concat([["⬅ Not now","",()=>{cur=null;draw();return null}]])})};G.pm="";draw()}
function go2(p,r){const after=()=>{cur=null;draw();if(MODE!=="out")exitInt();G.cash-=r.p;use(Object.assign({t:r.m/60},r.o||{}));at={n:p.n,k:p.k,x:p.x,z:p.z};G.lmAt=at;if(INT.lmk)delete INT.lmk;enterInt("lmk");G.pm="";{const e=ex(p);toast(r.i+" Welcome to "+p.n+"!"+(e&&e.gate?" You paid the "+e.gn+" ("+nm(e.gate)+")"+(e.boat?" and the boat":"")+".":""))};hud();save()};
 if(MODE==="home"&&typeof NEEDS!=="undefined"&&NEEDS.door(()=>after()))return null;after();return null}
function leave(){fixOld();const p=at||G.lmAt||{x:0,z:0,n:"here"},e=ex(p),d=e&&e.jetty?km(e.jetty[0],e.jetty[1]):km(p.x,p.z);cur={fn:()=>({t:"🚪 Leave "+p.n,d:e&&e.boat?"Boat back to "+e.jn+" ("+nm(e.boat)+"), then ride to your street ("+d+" km).":"Ride back to your street ("+d+" km).",o:AIR.rides(d).map(r=>AIR.rideRow(addBoat(r,e),rr=>{cur=null;draw();G.cash-=rr.p;use(Object.assign({t:rr.m/60},rr.o||{}));exitInt();toast(rr.i+" Back on your street.");hud();save();return null},1)).concat([["⬅ Stay","",()=>{cur=null;draw();return null}]])})};G.pm="";draw();return true}

/* ================= views ================= */
const once=(key,label,sub,o,msg)=>[label,done(key)?"Once a day · come back tomorrow":sub,()=>{const r=go(o,typeof msg==="function"?"":msg,typeof msg==="function"?msg:undefined);mark(key);return r},done(key)];
const buy=(label,price,sub,o,msg)=>[label+" · "+nm(price),sub,()=>{if(G.cash<price)return "You need "+nm(price)+".";return go(Object.assign({c:-price},o),msg)},G.cash<price];
const snack=()=>[buy("🍢 Suya and a cold drink",2500,"Energy +25, Thirst +20",{f:25,th:20,t:.2},"Hot suya, extra yaji, cold drink. Correct."),buy("🥥 Fresh coconut",700,"Thirst +25",{th:25,t:.1},"The man cut it with one swing. Sweet coconut water.")];
const V={
 stadium(){const night=h()>=16&&h()<21,big=dow()===5||dow()===6;return{t:"🏟️ "+at.n,d:night?(big?"Big match tonight! The stands are full.":"Local league match this evening."):"Matches start at 4pm. Teams are training now.",o:[
  ["⚽ Watch the match (2h) · "+nm(big?5000:2500),night?"Mood +"+(big?18:12):"From 4pm to 9pm",()=>{const p=big?5000:2500;if(G.cash<p)return "You need "+nm(p)+".";return go({c:-p,t:2,mo:big?18:12,st:-6},"",()=>{const a=Math.floor(Math.random()*4),b=Math.floor(Math.random()*3);return "Final score "+a+"–"+b+". "+(a>b?"The home fans danced all the way out! 🥁":a===b?"A draw. Everybody is arguing about the referee.":"The away team won. Silence in the stands. 😶")})},!night||G.cash<(big?5000:2500)],
  once("st5","🏃🏾 Play 5-a-side on the side pitch (1h)","Fitness +4, Mood +6",{t:1,fit:4,mo:6,e:-12,f:-6},()=>rnd(["You scored a banger. They're calling you Osimhen now.","You defended like a wall. Clean sheet!","You missed a penalty. Nobody will forget."]))].concat(snack())}},
 beach(){const eve=h()>=18;return{t:"🏖️ "+at.n,d:at.n==="Tarkwa Bay"?"A sheltered bay by the harbour: calmer water, surfers, cabanas and fishermen's boats.":eve?"Music, bonfires and suya smoke. The beach is alive tonight.":"Waves, horses and hawkers selling everything.",o:[
  ["🌊 Relax on the sand (1h)","Stress −10, Mood +6",()=>go({t:1,st:-10,mo:6},"You listened to the waves and forgot your wahala.")],
  ...(at.n==="Elegushi Beach"?[buy("⛱️ Rent a cabana for the day",5000,"Mood +8, Stress −8 · shade, a table, your own space",{mo:8,st:-8,t:.2},"The cabana boy wiped the table and brought out the menu. Big boy/big girl vibes. ⛱️")]:[]),
  ...(at.n==="Tarkwa Bay"?[(r=>(G.cash<5000&&!r[3]?[r[0],"You need "+nm(5000),r[2],true]:r))(once("surf","🏄🏾 Surf lesson with a local surfer (1h) · "+nm(5000),"Fitness +4, Mood +12",{c:-5000,t:1,fit:4,mo:12,e:-10},()=>rnd(["You stood up on the board for three whole seconds! The boys clapped.","You fell off ten times, then rode one small wave all the way in. 🏄🏾","Salt water everywhere, but you caught a wave. Tarkwa Bay don show you love."]))),
   ["🏝️ Walk to the lighthouse end of the beach (1h)","Fitness +2, Mood +6, Stress −6",()=>go({t:1,fit:2,mo:6,st:-6},"Calm water on one side, ships heading into the harbour on the other.")]]:[]),
  once("bswim",at.n==="Tarkwa Bay"?"🏊🏾 Swim in the calm bay (1h)":"🏊🏾 Swim (careful, the waves are strong) (1h)","Fitness +3, Mood +8",{t:1,fit:3,mo:8,e:-8},at.n==="Tarkwa Bay"?"The bay was calm and warm. You floated and watched the ships go by.":"The water was cold and the waves were rough. You came out laughing."),
  buy("🐎 Horse ride",2000,"Mood +8",{mo:8,t:.4},"The horse man ran beside you, holding the rope. You felt like a chief. 🐎"),
  ...(at.n==="Tarkwa Bay"?[]:[["🎉 Beach party (3h) · "+nm(5000),eve?"Mood +15, Rep +3, meet people":"After 6pm",()=>{if(G.cash<5000)return "You need "+nm(5000)+".";return go({c:-5000,t:3,mo:15,rep:3,e:-12},"",()=>"Afrobeats, bonfire, dancing on the sand. 🔥"+(typeof meet==="function"?meet():""))},!eve||G.cash<5000]])].concat(snack())}},
 park(){return{t:"🌳 "+at.n,d:"Trees, birds and cool breeze. A good place to breathe.",o:[
  once("pjog","🏃🏾 Jog around the park (1h)","Fitness +3, Stress −5",{t:1,fit:3,st:-5,e:-8,f:-5},"Green trees, fresh air, a good sweat."),
  ["🧺 Have a picnic (2h) · "+nm(4000),"Mood +10, Energy +25",()=>{if(G.cash<4000)return "You need "+nm(4000)+".";return go({c:-4000,t:2,mo:10,f:25,st:-6},"Sandwiches, small chops and zobo under a big tree.")},G.cash<4000],
  ["📖 Read on a bench (1h)","Smarts +2, Stress −4",()=>go({t:1,sm:2,st:-4},"Birds above, a good book in your hands.")],
  G.pt?buy("❤️ Walk with "+G.pt,3000,"Love +6, Mood +6",{mo:6,t:1.5},"You held hands and talked about your future. 💕"):["❤️ Walk with your partner","Find love first",null,true]].concat(snack())}},
 theatre(){return{t:"🎭 "+at.n,d:"Posters for a new Nollywood film and a stage play this weekend.",o:[
  buy("🎬 Watch a Nollywood film (2h)",3500,"Mood +12",{t:2,mo:12,st:-5},rnd(["The film had a plot twist nobody saw coming. The whole hall screamed.","A family drama. Somebody behind you cried loud.","Action film, Lagos car chase. Ten out of ten."])),
  buy("🎭 Watch a stage play (2h)",5000,"Mood +12, Smarts +2",{t:2,mo:12,sm:2},"Live drumming, dancing and great acting. Standing ovation."),
  buy("🍿 Popcorn and a drink",2000,"Energy +10, Thirst +15",{f:10,th:15},"Sweet popcorn, cold drink.")].concat(G.act&&G.act.roles>=3?[once("prem","🌟 Attend a film premiere (3h)","Rep +6, Fans +200 · you're an actor now",{t:3,rep:6,mo:10},()=>{G.fans=(G.fans||0)+200;return "Red carpet, cameras flashing, interviews. You're a star! ⭐"})]:[])}},
 church(){const sun=dow()===6&&h()<13;return{t:"⛪ "+at.n,d:sun?"Sunday service is on. The choir is singing.":"The church is quiet. People come in to pray.",o:[
  once("pray","🙏🏾 "+(sun?"Attend the Sunday service (2h)":"Pray quietly (30 min)"),sun?"Mood +12, Stress −12, Family +3":"Mood +5, Stress −6",sun?{t:2,mo:12,st:-12,fam:3}:{t:.5,mo:5,st:-6},sun?"Praise and worship, a strong sermon, and everybody shook hands after.":"Quiet prayer in the cool hall. You feel lighter."),
  buy("💛 Give an offering",2000,"Rep +2, Mood +3",{rep:2,mo:3},"You dropped your offering in the basket."),
  once("choir","🎶 Join choir practice (1h)","Mood +6, meet people",{t:1,mo:6},()=>"You sang along with the choir."+(typeof meet==="function"?meet():""))]}},
 mosque(){const fri=dow()===4&&h()>=12&&h()<15;return{t:"🕌 "+at.n,d:fri?"Jumat prayers are about to start. The courtyard is full.":"People come and go for the daily prayers.",o:[
  once("pray","🙏🏾 "+(fri?"Join Jumat prayers (1h)":"Pray (30 min)"),fri?"Mood +12, Stress −12, Family +3":"Mood +5, Stress −6",fri?{t:1,mo:12,st:-12,fam:3}:{t:.5,mo:5,st:-6},fri?"A powerful sermon, then you greeted your brothers outside.":"Calm prayer. You feel at peace."),
  buy("💛 Give sadaqah",2000,"Rep +2, Mood +3",{rep:2,mo:3},"You gave quietly to those in need."),
  ["📿 Sit and reflect (30 min)","Stress −5",()=>go({t:.5,st:-5},"You sat in the courtyard and reflected.")]]}},
 palace(){return{t:"👑 "+at.n,d:"Guards in bright robes at the gate. Visitors may greet the palace and see the courtyard.",o:[
  once("hom","🙇🏾 Pay homage at the palace (1h)","Rep +5, Mood +5",{t:1,rep:5,mo:5},"A palace official accepted your greetings and blessed you."),
  buy("📸 Guided tour of the courtyard (1h)",2000,"Smarts +3, Mood +5",{t:1,sm:3,mo:5},"The guide told stories of the kings and their wars."),
  ["🐎 Watch the horsemen practise (1h)","Mood +6",()=>go({t:1,mo:6},"Horses in colourful saddles galloping across the courtyard. Amazing.")]]}},
 heritage(){return{t:"🏺 "+at.n,d:"A piece of history. A guide is waiting for visitors.",o:[
  buy("🧭 Guided tour (1h)",1500,"Smarts +4, Mood +4",{t:1,sm:4,mo:4},"You learned how people lived here hundreds of years ago."),
  ["📸 Take photos for your page (30 min)","Mood +3, Fans +10",()=>go({t:.5,mo:3},"",()=>{G.fans=(G.fans||0)+10;return "Nice photos! Your followers loved them."})],
  ["🗣️ Chat with the artisans (30 min)","Smarts +2",()=>go({t:.5,sm:2},"They showed you how the old crafts are done, step by step.")]]}},
 sight(){return{t:"📍 "+at.n,d:"A famous spot. People are taking selfies and hawkers are everywhere.",o:[
  ["📸 Take photos (30 min)","Mood +4, Fans +10",()=>go({t:.5,mo:4},"",()=>{G.fans=(G.fans||0)+10;return "Correct pictures. Your followers are asking where you are. 📸"})],
  ["🚶🏾 Walk around (1h)","Fitness +2, Mood +4",()=>go({t:1,fit:2,mo:4,e:-5},"You walked around and enjoyed the city.")],
  h()>=17&&h()<20?["🌅 Watch the sunset (30 min)","Mood +8, Stress −6",()=>go({t:.5,mo:8,st:-6},"Orange sky over the city. Beautiful.")]:["🌅 Watch the sunset","5pm–8pm",null,true]].concat(snack())}},
 rock(){return{t:"⛰️ "+at.n,d:"A big rock rising over the land. A path goes up for visitors.",o:[
  once("hike","🥾 Hike up (2h)","Fitness +6, Mood +10",{t:2,fit:6,mo:10,e:-15,f:-10,th:-15},"Steep, hot, but the view from the top was worth it. 😮‍💨"),
  ["📸 Photos at the bottom (30 min)","Mood +4, Fans +10",()=>go({t:.5,mo:4},"",()=>{G.fans=(G.fans||0)+10;return "Epic photo with the big rock behind you."})]].concat(snack())}},
 shop(){const comp=/computer/i.test(at.n),l=[];
  if(comp){l.push(["💻 Buy a fairly used laptop · "+nm(280000),G.lap?"You already have a laptop":"Code anywhere · cheaper than new",()=>{if(G.cash<280000)return "You need "+nm(280000)+".";G.cash-=280000;G.lap=1;return "The seller tested it in front of you. It works! 💻"},!!G.lap||G.cash<280000]);
   l.push(buy("📱 Fix your cracked phone screen",15000,"Mood +5",{mo:5,t:1},"New screen in 40 minutes. Like new."));l.push(once("cvh","🧑🏾‍🔧 Learn phone repairs from a technician (2h)","Smarts +3",{t:2,sm:3},"You watched him open a phone and fix it. Interesting!"))}
  else l.push(["🧺 Buy foodstuff","Local market prices",()=>{if(typeof MKF!=="undefined"){cur={fn:MKF.view};return ""}return "The traders have packed up."}]);
  return{t:"🛍️ "+at.n,d:comp?"Phones, laptops and accessories in every stall. Bargain hard!":"A busy market. Traders call you from every side.",o:l.concat(snack())}},
 mall(){return{t:"🏬 "+at.n,d:"Air conditioning, a food court, shops and a cinema.",o:[
  buy("🍔 Food court meal",4500,"Energy +45",{f:45,t:.5},"Burger and chips. Or was it shawarma? You had both. 😄"),
  buy("🎬 Watch a film at the cinema (2h)",4000,"Mood +12",{t:2,mo:12,st:-5},"Big screen, cold air, sweet popcorn."),
  ["🛍️ Window shopping (1h)","Mood +4",()=>go({t:1,mo:4},"You saw everything you can't afford yet. One day! 💪🏾")]]}},
 studio(){const a=G.act,su=G.su&&G.su.k==="film"?G.su:null,l=[];
  /* actors: the same audition/shoot as the Tech Hub content corner, plus rehearsing here */
  if(typeof SU!=="undefined")l.push(...SU.actOpts());
  l.push(once("reh","📜 Rehearse your lines with a coach (1h)","Better chance at today's audition",{t:1,sm:1,e:-4},()=>{G.act=G.act||{roles:0,role:null,ad:0};G.act.reh=day();return "The coach made you do the crying scene five times. You're ready."}));
  l.push(once("extra","🎬 Work as an extra (6h)","Earn "+nm(7000)+" · Fans +20",{t:6,c:7000,e:-25,f:-10,me:25},()=>{G.fans=(G.fans||0)+20;return "You walked past the camera 40 times as \"man in market\". You're in a film! +"+nm(7000)}));
  if(su){l.push(["🎬 Go to the director's chair","Shoot scenes, episodes and paid contracts on set",()=>{cur={fn:setView};return ""}]);l.push(["🎥 Shoot an episode for "+su.n+" (6h) · "+nm(300000),"From company money · Product +10, viewers +5%",()=>{if(su.bank<300000)return "The company needs "+nm(300000)+".";su.bank-=300000;return go({t:6,e:-25,me:25},"",()=>{su.prod=Math.min(100,su.prod+10);su.users=Math.round(su.users*1.05)+50;return "That's a wrap! Product "+su.prod+"/100 and "+su.users.toLocaleString("en-NG")+" viewers."})},su.bank<300000]);
   l.push(once("cast","📣 Hold a casting call (2h)","Your studio finds new talent · Rep +3",{t:2,rep:3,e:-8},"Two hundred people came. You found two brilliant actors."))}
  l.push(["💄 Makeup and wardrobe tour (30 min)","Mood +4",()=>go({t:.5,mo:4},"Wigs, costumes, fake blood and a lot of powder. Fun!")]);
  l.push(buy("🍛 Catering truck: rice and chicken",2500,"Energy +40",{f:40,t:.4},"Set food. Surprisingly good."));
  return{t:"🎬 "+STUDIO,d:"Sound stages, a village set, green screen and a busy casting office."+(su?" Your studio "+su.n+" can shoot here.":"")+(a&&a.roles?" You've played "+a.roles+" roles.":""),o:l}}};
function view(){fixOld();const t=KIND[at.k];const v=V[t]?V[t]():{t:at.n,d:"",o:[]};if(at.n==="Tarkwa Bay")v.o=v.o.filter(o=>!/Horse/.test(o[0]));return v}

/* ================= scenes ================= */
function tex(txt,bg,fg,sz,w,hh){const c=document.createElement("canvas");c.width=w||512;c.height=hh||96;const q=c.getContext("2d");q.fillStyle=bg;q.fillRect(0,0,c.width,c.height);q.fillStyle=fg;q.font="bold "+(sz||42)+"px system-ui,sans-serif";q.textAlign="center";q.textBaseline="middle";q.fillText(txt,c.width/2,c.height/2+2);const T=new THREE.CanvasTexture(c);T.encoding=THREE.sRGBEncoding;return T}
const M=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c},o||{}));
function plane(sc,map,w,hh,x,y,z,ry){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,hh),new THREE.MeshBasicMaterial({map,transparent:true}));m.position.set(x,y,z);if(ry)m.rotation.y=ry;sc.add(m);return m}
function tree(I,x,z,s){s=s||1;I.c(.15*s,1.4*s,0x6d4c41,x,.7*s,z,1);const t=new THREE.Mesh(new THREE.SphereGeometry(.9*s,10,8),M(0x2e7d32));t.position.set(x,1.9*s,z);I.sc.add(t)}
function palm(I,x,z){I.c(.12,2.6,0x8d6e63,x,1.3,z,1);for(let k=0;k<6;k++){const l=new THREE.Mesh(new THREE.BoxGeometry(1.6,.04,.3),M(0x388e3c));l.position.set(x,2.6,z);l.rotation.y=k*Math.PI/3;l.rotation.z=-.35;l.translateX(.7);I.sc.add(l)}}
function crowd(I,pts){pts.forEach(([x,z,r],i)=>I.npc({fem:i%2,skin:(i*2+1)%6,hair:i%4,out:i%7,col:(i*3)%7},x,z,r||0,i%3?"talk":"idle"))}
function vendor(I,x,z){I.b(1.2,.8,.6,0x8d6e63,x,.4,z,1);const u=new THREE.Mesh(new THREE.ConeGeometry(.9,.35,8),M(0xffb300));u.position.set(x,2,z);I.sc.add(u);I.c(.03,2,0x555,x,1,z+.3);I.npc({fem:1,skin:4,hair:4,out:5,col:2},x,z-.6,0,"idle",0)}
const SC={
 stadium(I,b,sc,W,D){b(W-6,.02,D-6,0x2e7d32,0,.01,-.5);b(.1,.02,D-6.4,0xffffff,0,.02,-.5);const r=new THREE.Mesh(new THREE.RingGeometry(1.1,1.2,24),M(0xffffff));r.rotation.x=-Math.PI/2;r.position.set(0,.03,-.5);sc.add(r);
  [-1,1].forEach(s=>{b(.1,1,2.4,0xffffff,s*(W/2-3.3),.5,-.5);for(let k=0;k<4;k++)b(1.2,.4+k*.4,D-6,[0x1565c0,0x1e88e5,0x42a5f5,0x90caf9][k],s*(W/2-2.6+k*.5),.2+k*.2,-.5,1)});
  for(let k=0;k<3;k++)b(W-6,.4+k*.4,1,[0xc62828,0xe53935,0xef5350][k],0,.2+k*.2,-D/2+1.2+k*.5);plane(sc,tex(at.n.toUpperCase(),"#111","#ffd54f",36),5,.5,0,2.4,-D/2+.3);
  crowd(I,[[-3,-D/2+2.2,0],[-1,-D/2+2.2,0],[1.5,-D/2+2.2,0],[3.4,-D/2+2.2,0]]);I.npc({fem:0,skin:2,hair:0,out:6,col:3},-2,-1,1.2,"run",0);I.npc({fem:0,skin:4,hair:2,out:6,col:1},2,.4,-1.4,"run",0);
  vendor(I,W/2-2.4,D/2-2.4);return[0,D/2-2.4]},
 beach(I,b,sc,W,D){b(W,.03,D*.55,0xf5deb3,0,.015,D*.22);const wv=new THREE.Mesh(new THREE.PlaneGeometry(W,D*.45),M(0x29b6f6,{emissive:0x0277bd,emissiveIntensity:.2}));wv.rotation.x=-Math.PI/2;wv.position.set(0,.02,-D*.28);sc.add(wv);I.sol.push([-W/2,W/2,-D/2,-D*.06]);
  /* Dec 25 (owner): the beach is a place to hang out — deck chairs you sit in, food and drinks stalls, a DJ you dance to */
  [-5,-1,3,6].forEach((x,i)=>{const u=new THREE.Mesh(new THREE.ConeGeometry(1.1,.4,10),M([0xe53935,0x1e88e5,0xfdd835,0x43a047][i]));u.position.set(x,2.2,1.4);sc.add(u);I.c(.03,2.2,0xffffff,x,1.1,1.4);
   const cx=x+.8,cz=2.1;b(.62,.08,.62,[0xffffff,0xfff3e0,0xe3f2fd,0xfce4ec][i],cx,.42,cz);b(.62,.7,.08,[0xffffff,0xfff3e0,0xe3f2fd,0xfce4ec][i],cx,.75,cz+.33);[[-.27,-.27],[.27,-.27],[-.27,.27],[.27,.27]].forEach(([a,c])=>b(.05,.42,.05,0x8d6e63,cx+a,.21,cz+c));
   I.spot("Deck chair","🪑",cx,cz-.8,chairView,.9,{x:cx,z:cz,ry:Math.PI})});
  /* food stall and drinks bar */
  const stall=(x,z,col,label,ic,fn,lk)=>{b(2.2,.95,.9,0x8d6e63,x,.47,z,1);b(2.4,.08,1.3,col,x,2.3,z+.1);[-1.05,1.05].forEach(o=>I.c(.04,2.3,0x9e9e9e,x+o,1.15,z-.3));I.npc(lk,x,z+.75,Math.PI,"talk",0);I.spot(label,ic,x,z-1.05,fn,1.1)};
  stall(-6.2,4.6,0xff7043,"Beach food","🍽️",foodView,{fem:1,skin:4,hair:4,out:5,col:3});
  stall(6.2,4.6,0x26c6da,"Drinks bar","🥥",drinkView,{fem:0,skin:2,hair:0,out:3,col:1});
  /* DJ and speakers: dance on the sand */
  [[-4.3,-.2],[-1.9,-.2]].forEach(([x,z])=>{b(.6,1.3,.5,0x212121,x,.65,z,1);const c1=new THREE.Mesh(new THREE.CircleGeometry(.18,14),M(0x616161));c1.position.set(x,.95,z+.26);sc.add(c1);const c2=c1.clone();c2.position.y=.45;sc.add(c2)});
  b(1.2,.8,.6,0x37474f,-3.1,.4,-.3,1);I.npc({fem:0,skin:1,hair:2,out:6,col:4},-3.1,-.95,0,"dance");I.spot("Dance to the music","🔊",-3.1,.9,danceView,1.2);
  I.spot("Horse ride","🐎",4.4,.9,horseView,1);I.spot("The water","🌊",0,-1.2,swimView,1.2);
  palm(I,-W/2+1.5,3);palm(I,W/2-1.5,3.4);palm(I,-W/2+3,5);const hs=new THREE.Group();hs.position.set(4.4,0,-.4);sc.add(hs);const hb=new THREE.Mesh(new THREE.BoxGeometry(.5,.6,1.4),M(0x795548));hb.position.y=1.1;hs.add(hb);[[.15,.5],[-.15,.5],[.15,-.5],[-.15,-.5]].forEach(([x,z])=>{const l=new THREE.Mesh(new THREE.BoxGeometry(.1,.8,.1),M(0x5d4037));l.position.set(x,.4,z);hs.add(l)});const hh=new THREE.Mesh(new THREE.BoxGeometry(.3,.6,.4),M(0x795548));hh.position.set(0,1.5,.8);hs.add(hh);I.sol.push([3.9,4.9,-1.2,.4]);
  crowd(I,[[-3,.6,2],[0,2.6,3],[1.6,.2,-2.5]]);I.npc({fem:0,skin:3,hair:2,out:0,col:2},-.8,-.6,0,"dance");vendor(I,-W/2+2.2,D/2-2.4);
  I.tick2=(t)=>{wv.position.y=.02+Math.sin(t*1.2)*.02};return[0,D/2-3.2]},
 park(I,b,sc,W,D){b(W,.02,D,0x7cb342,0,.008,0);b(1.6,.015,D-.4,0xd7ccc8,0,.012,0);b(W-.4,.015,1.4,0xd7ccc8,0,.012,-1);
  const lk=new THREE.Mesh(new THREE.CircleGeometry(2.6,28),M(0x4fc3f7,{emissive:0x0288d1,emissiveIntensity:.15}));lk.rotation.x=-Math.PI/2;lk.position.set(-W/4,.02,-D/4);sc.add(lk);I.sol.push([-W/4-2.5,-W/4+2.5,-D/4-2.5,-D/4+2.5]);
  [[W/4,-D/4],[W/4+2.5,1.6],[-W/4-1,2.8],[W/2-1.5,-D/2+1.5],[-W/2+1.5,D/2-2.5],[W/2-1.6,D/2-2.2],[2.6,-D/2+1.4]].forEach(([x,z])=>tree(I,x,z,1.1));
  [[2.4,1],[-2.4,1],[2.4,-3]].forEach(([x,z])=>{b(1.4,.1,.4,0x6d4c41,x,.45,z);b(1.4,.4,.08,0x6d4c41,x,.7,z-.2);b(.08,.45,.4,0x5d4037,x-.6,.22,z,1);b(.08,.45,.4,0x5d4037,x+.6,.22,z)});
  crowd(I,[[2.4,1.3,Math.PI],[-1.6,-1.4,1],[1.2,3.6,3]]);I.npc({fem:1,skin:2,hair:3,out:6,col:4},-1,2,0,"run",0);vendor(I,W/2-2.4,D/2-3.6);return[0,D/2-2.5]},
 theatre(I,b,sc,W,D){b(W-2,.3,3,0x4e342e,0,.15,-D/2+2,1);b(W-2,2.4,.1,0x8b0000,0,1.5,-D/2+.6);plane(sc,tex(at.n.toUpperCase(),"#8b0000","#ffd54f",38),5,.5,0,2.8,-D/2+.66);
  for(let r=0;r<4;r++)for(let c=0;c<7;c++)b(.6,.5,.5,0x8d1c1c,-3.6+c*1.2,.25,-1.2+r*1.3);crowd(I,[[-2.4,-1,0],[1.2,.4,0],[3.6,-1,0]]);
  b(2,1,.7,0x37474f,W/2-2.4,.5,D/2-2.4,1);plane(sc,tex("TICKETS","#37474f","#fff",48),1.8,.34,W/2-2.4,1.6,D/2-2.75);I.npc({fem:1,skin:5,hair:1,out:4,col:6},W/2-2.4,D/2-1.8,Math.PI,"idle",0);return[W/2-2.4,D/2-3.4]},
 church(I,b,sc,W,D){b(3,.4,2,0xffffff,0,.2,-D/2+1.6,1);b(.2,2.6,.2,0xffd54f,0,2.2,-D/2+.6);b(1.2,.2,.2,0xffd54f,0,2.9,-D/2+.6);
  for(let r=0;r<5;r++){b(3,.1,.5,0x6d4c41,-2.4,.45,-1.2+r*1.2,1);b(3,.1,.5,0x6d4c41,2.4,.45,-1.2+r*1.2,1)}crowd(I,[[-2.4,-.6,Math.PI],[2.4,.6,Math.PI],[-2,1.8,Math.PI]]);I.npc({fem:0,skin:3,hair:0,out:4,col:0},0,-D/2+1.6,0,"talk",0);
  for(let k=0;k<4;k++)b(.7,1.4,.06,[0xe53935,0x1e88e5,0xfdd835,0x43a047][k],-W/2+.1,1.4,-3+k*2,null);return[0,D/2-2.4]},
 mosque(I,b,sc,W,D){b(W-2,.02,D-3,0xe0f2f1,0,.01,-.8);const dm=new THREE.Mesh(new THREE.SphereGeometry(2,20,12,0,Math.PI*2,0,Math.PI/2),M(0x26a69a));dm.position.set(0,2.4,-D/2-.6);sc.add(dm);b(4.4,2.4,1,0xffffff,0,1.2,-D/2-.4);
  [-3.4,3.4].forEach(x=>{I.c(.25,4.4,0xffffff,x,2.2,-D/2+.3,1);const tp=new THREE.Mesh(new THREE.ConeGeometry(.3,.6,10),M(0x26a69a));tp.position.set(x,4.7,-D/2+.3);sc.add(tp)});
  for(let r=0;r<3;r++)for(let c=0;c<8;c++)b(.6,.02,1,[0x8d1c1c,0x1b5e20,0x0d47a1][r],-4.2+c*1.2,.03,-2.6+r*1.4);crowd(I,[[-1.2,-1.2,Math.PI],[1.2,-1.2,Math.PI],[3,1.6,2]]);
  b(1.6,.5,.6,0x90a4ae,W/2-2.2,.25,D/2-2.4,1);return[0,D/2-2.4]},
 palace(I,b,sc,W,D){b(W-2,2.6,2,0xd7a86e,0,1.3,-D/2+1.2,1);b(3,2.8,.3,0x8d6e63,0,1.4,-D/2+2.3);for(let k=0;k<6;k++)b(.5,.6,.5,0xd7a86e,-W/2+2+k*((W-4)/5),2.9,-D/2+1.2);
  plane(sc,tex(at.n.toUpperCase(),"#6d4c41","#ffd54f",36),5,.5,0,2.4,-D/2+2.47);[-2.2,2.2].forEach(x=>I.npc({fem:0,skin:4,hair:0,out:3,col:3},x,-D/2+3,0,"idle"));
  const hs=new THREE.Group();hs.position.set(-4,0,0);sc.add(hs);const hb=new THREE.Mesh(new THREE.BoxGeometry(.5,.6,1.4),M(0xffffff));hb.position.y=1.1;hs.add(hb);const sd=new THREE.Mesh(new THREE.BoxGeometry(.6,.2,.8),M(0xe53935));sd.position.y=1.45;hs.add(sd);I.sol.push([-4.5,-3.5,-.8,.8]);
  crowd(I,[[2.6,1.4,2],[3.6,2,-2]]);return[0,D/2-2.4]},
 heritage(I,b,sc,W,D){b(6,2.4,2.4,0xbcaaa4,0,1.2,-D/2+1.6,1);plane(sc,tex(at.n.toUpperCase(),"#4e342e","#ffe0b2",34),5,.5,0,2.6,-D/2+2.82);
  [[-4,0],[-2.6,1.2],[-4,2.4]].forEach(([x,z],i)=>{I.c(.5,.5,[0x1a237e,0x283593,0x3949ab][i],x,.25,z,1)});for(let k=0;k<4;k++)b(.8,1.2,.04,[0x1a237e,0xffffff,0x3949ab,0xffb300][k],3+k*.9,1.2,1.8);
  crowd(I,[[-3.2,.6,1],[1.4,-1,3],[3.4,.4,Math.PI]]);vendor(I,W/2-2.2,D/2-2.4);return[0,D/2-2.4]},
 sight(I,b,sc,W,D){b(W-1,.02,D-1,0xd7ccc8,0,.01,0);const mn=/bridge/i.test(at.k)?0:1;if(mn){b(2,4,2,0xeceff1,0,2,-D/2+2.4,1);b(2.4,.4,2.4,0x90a4ae,0,.2,-D/2+2.4)}else{const wv=new THREE.Mesh(new THREE.PlaneGeometry(W,D*.4),M(0x29b6f6));wv.rotation.x=-Math.PI/2;wv.position.set(0,.02,-D*.3);sc.add(wv);b(W,.3,.3,0x9e9e9e,0,.6,-D*.1,1)}
  plane(sc,tex(at.n.toUpperCase(),"#263238","#fff",36),5,.5,0,2.8,-D/2+1);tree(I,-W/2+1.5,1);tree(I,W/2-1.5,1);crowd(I,[[-2,1,2],[2.2,-.4,-2],[0,2.4,Math.PI]]);vendor(I,W/2-2.4,D/2-2.4);return[0,D/2-2.4]},
 rock(I,b,sc,W,D){b(W,.02,D,0x9ccc65,0,.008,0);const rk=new THREE.Mesh(new THREE.DodecahedronGeometry(3.4,1),M(0x8d8d8d,{flatShading:true}));rk.scale.set(1.4,1.1,1);rk.position.set(0,1.6,-D/2+2.6);sc.add(rk);I.sol.push([-4.8,4.8,-D/2,-D/2+5.6]);
  b(.8,.02,4,0xbcaaa4,3.6,.02,-1);tree(I,-W/2+1.4,1.6);tree(I,W/2-1.4,2.4);crowd(I,[[-2,1.4,Math.PI],[2.4,.8,-2.4]]);vendor(I,-W/2+2.4,D/2-2.4);return[0,D/2-2.4]},
 shop(I,b,sc,W,D){for(let r=0;r<2;r++)for(let c=0;c<4;c++){const x=-5.4+c*3.6,z=-2.4+r*3;b(2.4,.9,.9,[0x8d6e63,0x546e7a][r],x,.45,z,1);const u=new THREE.Mesh(new THREE.BoxGeometry(2.6,.08,1.4),M([0xe53935,0x1e88e5,0xfdd835,0x43a047][c]));u.position.set(x,2.1,z);sc.add(u);I.npc({fem:(r+c)%2,skin:(c+2)%6,hair:c,out:c+r,col:c},x,z-.8,0,"talk",0)}
  crowd(I,[[-3.6,1.4,1],[1.8,1.6,-1]]);return[0,D/2-2.4]},
 mall(I,b,sc,W,D){b(W-1,.02,D-1,0xeceff1,0,.01,0);for(let c=0;c<4;c++){b(3,2.6,.2,0x90a4ae,-6+c*4,1.3,-D/2+.6);b(2.6,1.8,.05,M(0xb3e5fc,{transparent:true,opacity:.6}),-6+c*4,1.1,-D/2+.75);plane(sc,tex(["FASHION","PHONES","SHOES","GROCERY"][c],"#37474f","#fff",44),2.4,.4,-6+c*4,2.3,-D/2+.8)}
  b(4,.9,1,0xff8f00,4,.45,1.6,1);b(3,.9,1,0x37474f,-4,.45,1.6,1);plane(sc,tex("CINEMA","#37474f","#ffd54f",48),2.4,.4,-4,1.5,1.05);crowd(I,[[-1,-1.2,0],[1.6,-.6,2],[4,2.4,Math.PI],[-4,2.4,Math.PI]]);return[0,D/2-2.4]},
 studio(I,b,sc,W,D){b(W,2.6,.1,0x212121,0,1.3,-D/2+.05);plane(sc,tex(STUDIO.toUpperCase(),"#212121","#ffd54f",36),6,.6,0,2.2,-D/2+.12);
  /* set: a living room, green screen, cameras and lights */
  b(5,.05,3,0x8d6e63,-3.2,.03,-3.2);b(2.2,.45,.8,0x6a1b9a,-3.6,.25,-4,1);b(2.2,.6,.15,0x6a1b9a,-3.6,.6,-4.35);b(1,.4,.6,0x4e342e,-2.4,.2,-2.8,1);b(4.6,2.2,.08,0xfff3e0,-3.2,1.1,-4.75);
  b(3.6,2.4,.06,0x00c853,4.2,1.2,-D/2+.4);b(3.6,.02,2,0x00c853,4.2,.02,-D/2+1.4);
  [[-3.2,-.8],[2,-1.2]].forEach(([x,z])=>{I.c(.03,1.3,0x222,x,.65,z,1);b(.4,.3,.5,0x111,x,1.4,z)});[[-5.6,-1.4],[-.6,-1.6],[6,-1.2]].forEach(([x,z])=>{I.c(.03,2,0x444,x,1,z,1);const lt=new THREE.Mesh(new THREE.BoxGeometry(.5,.4,.2),M(0xfff59d,{emissive:0xfff59d,emissiveIntensity:.8}));lt.position.set(x,2.1,z);sc.add(lt)});
  b(.6,.8,.6,0x111111,-1.2,.4,.4);plane(sc,tex("DIRECTOR","#111","#fff",48),.6,.15,-1.2,.85,.71);
  I.cast=[I.npc({fem:1,skin:3,hair:4,out:1,col:2},-3.8,-3.8,0,"idle",0),I.npc({fem:0,skin:1,hair:2,out:0,col:5},-2.6,-3.2,-1,"idle",0)];I.spot("Director's chair","🎬",-1.2,1.45,setView,1.1);I.spot("Contracts board","📃",2.6,1.6,contractView,1);b(1.4,1,.08,0x5d4037,2.6,1.3,1.05);I.npc({fem:0,skin:4,hair:0,out:3,col:0},.3,1.2,-Math.PI/2,"idle",0);I.npc({fem:0,skin:2,hair:1,out:6,col:3},-3.2,-.2,Math.PI,"idle",0);
  b(2.4,1,.6,0xad1457,W/2-2.4,.5,D/2-2.6,1);plane(sc,tex("CASTING","#ad1457","#fff",48),1.8,.34,W/2-2.4,1.6,D/2-2.95);I.npc({fem:1,skin:5,hair:3,out:4,col:6},W/2-2.4,D/2-2,Math.PI,"idle",0);
  b(1.6,1.6,1,0xffffff,-W/2+1.4,.8,D/2-2.6,1);plane(sc,tex("CATERING","#ef6c00","#fff",44),1.4,.3,-W/2+1.4,1.8,D/2-2.08);return[W/2-2.4,D/2-3.4]}};
/* ---------- beach spots (Dec 25) ---------- */
const BFOOD={def:[["Fried fish & plantain",3500,40,0],["Jollof & chicken",3000,38,0],["Shawarma",3500,35,0],["Suya (wrap)",2000,25,0],["Roasted corn",500,14,0],["Puff-puff (5)",400,12,0]],
 ph:[["Boli and fish",2500,38,0],["Fried fish & plantain",3500,40,0],["Suya (wrap)",2000,25,0],["Roasted corn",500,14,0],["Puff-puff (5)",400,12,0]]};
const BDRINK=[["Zobo",500,2,25],["Coconut water (fresh)",800,3,28],["Chapman",1500,4,24],["Malt",700,8,18],["Bottled water",400,0,22],["Pure water",100,0,20]];
const eat=(n0,p,f,th,msg)=>()=>{if(G.cash<p)return "You need "+nm(p)+".";if(G.cust)G.cust.lmk=day();return go(Object.assign({c:-p,t:.25},f?{f}:{},th?{th}:{}),msg||("You enjoyed your "+n0.toLowerCase()+" by the sea. 😋"))};
function foodView(){const L=BFOOD[G.rg]||BFOOD.def;return{t:"🍽️ Beach food",d:"Smoke from the grill, fish fresh from the morning boats. Beach prices!",o:L.map(([n0,p,f])=>[n0+" · "+nm(p),"Energy +"+f,eat(n0,p,f,0),G.cash<p])}}
function drinkView(){return{t:"🥥 Drinks bar",d:"Cold drinks in a cooler full of ice. The coconut man cuts it open for you.",o:BDRINK.map(([n0,p,f,th])=>[n0+" · "+nm(p),"Thirst +"+th+(f?", Energy +"+f:""),eat(n0,p,f,th,"Ahh, cold "+n0.toLowerCase()+" in the sea breeze. 😌"),G.cash<p])}}
function chairView(){return{t:"🪑 Deck chair",d:"Under the umbrella, facing the waves. Chair rent: "+nm(1000)+" for the day.",o:[
 ["😎 Relax in the chair (1h)",(G.chD===day()?"Chair paid today":"Chair "+nm(1000))+" · Stress −12, Mood +8",()=>{const p=G.chD===day()?0:1000;if(G.cash<p)return "You need "+nm(p)+" for the chair.";G.chD=day();return go({c:-p,t:1,st:-12,mo:8,e:2},"You stretched out, watched the waves and forgot your wahala. 🌊")}],
 ["😴 Nap in the shade (30 min)","Sleep +5",()=>{const p=G.chD===day()?0:1000;if(G.cash<p)return "You need "+nm(p)+".";G.chD=day();return go({c:-p,t:.5,e:5,mo:3},"A short nap with the breeze on your face.")}],
 ["🥤 Sip zobo in the chair · "+nm(500),"Thirst +25",eat("Zobo",500,2,25,"Cold zobo, sea breeze, no wahala. 😌"),G.cash<500],
 ["🥥 Fresh coconut · "+nm(800),"Thirst +28",eat("Coconut",800,3,28,"The coconut man cut it open with one swing. Sweet!"),G.cash<800]]}}
function danceView(){return{t:"🔊 DJ on the sand",d:h()>=18?"The DJ is on fire tonight. Everybody is dancing.":"Afrobeats from the speakers. Some people are already dancing.",o:[
 ["💃🏾 Dance (30 min)","Mood +10, Stress −8, Fitness +1",()=>danceNow(30)],
 ["🕺🏾 Dance till you're tired (1h)","Mood +16, Stress −12, Fitness +2",()=>danceNow(60)],
 ["🎵 Request a song · "+nm(1000),"Mood +4",()=>{if(G.cash<1000)return "You need "+nm(1000)+".";G.cash-=1000;use({mo:4});return "The DJ shouted your name and dropped your song. 🔥"},G.cash<1000]]}}
function danceNow(mins){if(typeof startSeq!=="function"||typeof PH==="undefined")return go({t:mins/60,mo:mins>30?16:10,st:mins>30?-12:-8,fit:mins>30?2:1,e:-6},"You danced on the sand. 🔥");
 const big=mins>30;const DOV=t=>{const q=Math.sin(t*5);return{hL:-.2+q*.15,hR:-.2-q*.15,kL:.35+q*.15,kR:.35-q*.15,aL:-2.3+q*.35,aR:-2.3-q*.35,oL:.3,oR:.3,eL:-.4,eR:-.4,sp:.08,twist:q*.25,hd:q*.08}};
 startSeq({icon:"💃🏾",label:"Dancing",seq:[PH.act(mins,"Dancing to the music 🎶",(f,A)=>{A.ov=DOV;if(typeof ANIM!=="undefined")ANIM.hold("dance",true)}),PH.commit(()=>{if(typeof ANIM!=="undefined")ANIM.hold("dance",false);use({mo:big?16:10,st:big?-12:-8,fit:big?2:1,e:big?-8:-4,f:-3,th:-4});toast("🔥 You danced on the sand. Mood "+(big?"+16":"+10")+".")})],onEnd:()=>{if(typeof ANIM!=="undefined")ANIM.hold("dance",false)}});return null}
function horseView(){return{t:"🐎 Horse ride",d:"The horse man holds the rope and runs beside you.",o:[["🐎 Ride along the shore · "+nm(2000),"Mood +8",eat("horse",2000,0,0,"You rode along the waves like a chief. 🐎"),G.cash<2000],["📸 Photo on the horse · "+nm(500),"Fans +5",()=>{if(G.cash<500)return "You need "+nm(500)+".";G.cash-=500;G.fans=(G.fans||0)+5;return "Your photo on the horse is fire. Fans +5. 📸"},G.cash<500]]}}
function swimView(){return{t:"🌊 The water",d:"The waves are strong here. Lifeguards whistle if you go too far.",o:[["🦶🏾 Walk in the shallow water (30 min)","Mood +5, Stress −5",()=>go({t:.5,mo:5,st:-5},"Cool water around your feet, sand between your toes.")],
 once("bswim","🏊🏾 Swim (careful, the waves are strong) (1h)","Fitness +3, Mood +8",{t:1,fit:3,mo:8,e:-8},at.n==="Tarkwa Bay"?"The bay was calm and warm. You floated and watched the ships go by.":"The water was cold and the waves were rough. You came out laughing.")]}}
/* ---------- the film set (Dec 25, owner): your actors act when you call "Action!" ---------- */
const LINES=["Chioma, how could you do this to me?!","So it was you all along!","Mama, please forgive me!","You think money can buy everything?","Ah! Na so you go do me?","Leave my house! Now!","I am the first son of this family!","This marriage is over!","Who sent you?","The village will hear about this!","I trusted you with my life!","Tell me the truth, or I walk out that door!"];
function castEntries(){const I=INT.lmk;if(!I||!I.cast)return[];return I.npcs.filter(n=>I.cast.includes(n.r))}
function startActing(){const E=castEntries();E.forEach((n,i)=>{const o=E[1-i];n.ov=(x,t)=>{if(o){const dx=o.r.g.position.x-x.r.g.position.x,dz=o.r.g.position.z-x.r.g.position.z,ry=Math.atan2(dx,dz);x.r.g.rotation.y+=(ry-x.r.g.rotation.y)*.1}
 const q=Math.sin(t*3.2+x.ph),w=Math.sin(t*1.3+x.ph*2);if(typeof humanPose==="function")humanPose(x.r,{aL:-.7+q*.6,aR:-.3-w*.6,eL:-.7,eR:-.9+q*.4,oL:.25,oR:.2,hd:q*.12,twist:w*.18,sp:.05})}})}
function stopActing(){castEntries().forEach(n=>{n.ov=null})}
const CTYPE=[["Advert for a bank",[400000,900000]],["Music video for an upcoming artist",[250000,600000]],["Wedding film",[150000,300000]],["Short film for a church drama festival",[200000,450000]],["Online skit series for a phone brand",[300000,700000]]];
function offers(){const d=day(),su=G.su;return[0,1,2].map(i=>{const c=CTYPE[(d*3+i*7)%CTYPE.length],r=((d*37+i*13)%100)/100,lvl=1+(su?su.stage:0)*.15;return{n:c[0],pay:Math.round((c[1][0]+(c[1][1]-c[1][0])*r)*lvl/10000)*10000}})}
function contractView(){const su=G.su&&G.su.k==="film"?G.su:null;if(!su)return{t:"📃 Contracts board",d:"Production jobs for film companies. Start a film studio (Tech Hub Founders' desk) to take them.",o:[]};
 const ct=su.ct;if(ct)return{t:"📃 Your contract",d:"<b>"+ct.n+"</b> · pays "+nm(ct.pay)+" to "+su.n+" when you deliver. Shoot it from the director's chair.",o:[["🎬 Go to the director's chair","",()=>{cur={fn:setView};return ""}],["❌ Cancel the contract","Rep −3",()=>{su.ct=null;use({rep:-3});return "You cancelled. The client was not happy."}]]};
 return{t:"📃 Contracts board",d:"Today's jobs for "+su.n+". Take one, then shoot it from the director's chair (4h, about "+nm(60000)+" in crew and equipment).",o:offers().map(o=>["📃 "+o.n,"Pays "+nm(o.pay),()=>{if(su.ctD===day())return "You already took a contract today. Deliver it first.";su.ct={n:o.n,pay:o.pay};su.ctD=day();return "📃 You signed: "+o.n+" for "+nm(o.pay)+". Go to the director's chair and shoot it."}])}}
function setView(){const su=G.su&&G.su.k==="film"?G.su:null;
 if(!su)return{t:"🎬 Director's chair",d:"A film is shooting today. Only the producer and director sit here.",o:[["👀 Watch them shoot (30 min)","Mood +4",()=>go({t:.5,mo:4},"You watched the actors do the same scene seven times. Movie magic!")]]};
 const l=[["🎬 Shoot a scene (2h) · "+nm(50000),"From company money · Product +4, viewers +2%",()=>shoot("scene"),su.bank<50000]];
 if(su.ct)l.unshift(["🎬 Shoot the contract: "+su.ct.n+" (4h)","Pays "+nm(su.ct.pay)+" to "+su.n+" · crew "+nm(60000),()=>shoot("ct"),su.bank<60000]);
 l.push(["🎥 Shoot a full episode (6h) · "+nm(300000),"Product +10, viewers +5%",()=>shoot("ep"),su.bank<300000]);
 l.push(["📃 Contracts board","Paid production jobs",()=>{cur={fn:contractView};return ""}]);
 return{t:"🎬 "+su.n+" on set",d:"Company money "+nm(su.bank)+". Your actors are on their marks.",o:l}}
function shoot(kind){const su=G.su;const C={scene:[50000,120],ct:[60000,240],ep:[300000,360]}[kind];if(su.bank<C[0])return "The company needs "+nm(C[0])+".";
 if(typeof startSeq!=="function"||typeof PH==="undefined")return "Can't shoot right now.";su.bank-=C[0];cur=null;draw();let li=-1;
 startSeq({icon:"🎬",label:"Directing",tick:A=>{if(A.pi>=1)A.focus={x:-4.6,z:-5.6}},cam:{vd:9,vp:.75,vt:.6,yaw:()=>Math.atan2(PI.x+3.2,PI.z+3.5)},seq:[PH.walk({x:-1.2,z:1.3},"Walking to the director's chair"),PH.face(()=>Math.atan2(-3.2-PI.x,-3.5-PI.z),"Looking at the set"),
  PH.anim(1.1,"Places, everyone!",(q,A)=>{if(!A.data.p){A.data.p=1;bubFor(pl,"Places, everyone! 📣",1.4)}}),
  PH.anim(1,"Action!",(q,A)=>{if(!A.data.a){A.data.a=1;bubFor(pl,"ACTION! 🎬",1.4);startActing()}}),
  PH.act(C[1],"Shooting"+(kind==="ct"?": "+su.ct.n:"")+" 🎥",(f,A)=>{const k=Math.floor(f*Math.max(6,Math.round(C[1]/11)));if(k!==li){li=k;const E=castEntries();if(E.length)bubFor(E[k%E.length].r,LINES[(day()*5+k)%LINES.length],2.3)}}),
  PH.anim(1,"Cut!",(q,A)=>{if(!A.data.c){A.data.c=1;stopActing();bubFor(pl,"CUT! That's a wrap! 👏🏾",1.8)}}),
  PH.commit(()=>{use({t:0,e:kind==="ep"?-20:-10,me:kind==="ep"?25:12});let m="";
   if(kind==="ct"){const ct=su.ct;su.bank+=ct.pay;su.ct=null;G.rep=(G.rep||0)+2;m="🎬 Delivered: "+ct.n+". The client paid "+nm(ct.pay)+" into "+su.n+"."}
   else{const pp=kind==="ep"?10:4,uu=kind==="ep"?.05:.02;su.prod=Math.min(100,su.prod+pp);su.users=Math.round(su.users*(1+uu))+(kind==="ep"?50:20);m="🎬 That's a wrap! Product "+su.prod+"/100, "+su.users.toLocaleString("en-NG")+" viewers."}
   su.vd=day();toast(m);if(typeof hud==="function")hud();if(typeof save==="function")save()})],
  onCancel:()=>{stopActing();return[]},onEnd:()=>stopActing()});return null}
function build(){fixOld();const p=at||G.lmAt||{n:"Landmark",k:"square"};at=p;const t=KIND[p.k]||"sight",big=t==="stadium"||t==="beach"||t==="park",W=big?22:18,D=big?15:12,I=room("lmk",W,D,{stadium:0x8bc34a,beach:0xf5deb3,park:0x8bc34a,rock:0x9ccc65}[t]||0xd7ccc8,0xece7df),b=I.b,sc=I.sc;I.follow=1;I.tagR=3.2;I.key=p.n;
 let sp=[0,D/2-2.4];try{sp=SC[t](I,b,sc,W,D)||sp}catch(e){console.warn("landmark scene",e)}
 I.spot(p.n.length>22?p.n.slice(0,21)+"…":p.n,{stadium:"🏟️",beach:"🏖️",park:"🌳",theatre:"🎭",church:"⛪",mosque:"🕌",palace:"👑",heritage:"🏺",sight:"📍",rock:"⛰️",shop:"🛍️",mall:"🏬",studio:"🎬"}[t],sp[0],sp[1],view,1.4);
 if(I.tick2){const t0=I.tick;I.tick=(tt,dt)=>{t0&&t0(tt,dt);I.tick2(tt)}}
 return I}
return{KIND,trip,leave,build,view,STUDIO,get at(){return at}}})();
