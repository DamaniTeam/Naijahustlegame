/* =====================================================================
   gym.js — GYM: workouts you can see (Dec 29, owner)
   Owner: "At the gym … actually show the workout. Get on the treadmill and
   run, or get on the bench to do a bench press … Let the gym equipment be
   interactable." Before, every machine opened the same tap-the-button game
   while the character stood still on the floor.
   Now each machine is a timed sequence (startSeq) the player watches:
   • Treadmill — walk behind it, step up onto the belt, run in place facing
     the console while the belt stripes move; jog / run / sprint intervals.
   • Bench press — sit on the bench, lie back, lift the bar off the rack,
     press reps (the bar follows the hands), re-rack, sit up.
   • Punching bag — fighting stance, jab-cross combos, the bag swings.
   • Dumbbells (new spot at the rack) — pick up a pair, curls, put them back.
   The pass rule (day/week pass at reception) and the "too tired" check stay.
   Gains are per workout time (no tapping): about the old tap-game average.
   ===================================================================== */
const GYM=(()=>{
const T=p=>typeof SOC!=="undefined"?SOC.t(p):p[1];
let S=null;            /* current exercise: {k, ...} read by the room tick */
const sm=x=>x*x*(3-2*x);
/* ---- positions (from BUILD.gym in index.html) ---- */
const TR={x:-3.6,y:.26,z:-3.45,ry:Math.PI,stand:{x:-3.6,z:-2.2}};          /* free treadmill (the NPC runs on the other) */
const BE={x:0,top:.53,stand:{x:.75,z:-3.05},seat:{x:0,z:-3.05}};             /* bench along z, rack bar at y1.3 z-4.1 */
const BAG={x:4.4,z:-3.2,stand:{x:3.55,z:-3.2},ry:Math.PI/2};
const DB={stand:{x:5.6,z:1.75},ry:0};
function ready(){if(typeof hasPass==="function"&&!hasPass())return T(["Coach: “Abeg, pay for pass for reception first.”","Coach: “Pay for a pass at the reception first.”"]);
 if(typeof chk==="function"){const e=chk({me:20});if(e)return e}if(ACTV)return "Finish what you're doing first.";return null}
function done(gain,msg){return()=>{use(gain);toast("✅ "+msg+(gain.fit?" Fitness +"+gain.fit+".":"")+(gain.mo?" Mood +"+gain.mo+".":""))}}

/* ================= TREADMILL ================= */
function treadView(){const r=ready();return{t:"🏃🏾 Treadmill",d:r||T(["Climb the treadmill, choose your pace. Sweat go commot!","Step on, pick a pace and run. The belt does the rest."]),o:[
 ["🚶🏾 Easy jog (30 min)","Fitness +3 · Sleep −6 · Thirst −6",()=>tread(30,"jog",{fit:3,e:-6,th:-6,mo:3},T(["Nice easy jog. Body don loose.","A nice easy jog. You feel loose."])),!!r],
 ["🏃🏾 Steady run (1h)","Fitness +6 · Sleep −12 · Energy −8 · Thirst −10",()=>tread(60,"run",{fit:6,e:-12,f:-8,th:-10,mo:4},T(["One full hour! Your legs dey shake but you finish am.","A full hour! Your legs are shaking, but you finished."])),!!r],
 ["⚡ Sprint intervals (30 min)","Fitness +5 · Sleep −14 · Thirst −10",()=>tread(30,"sprint",{fit:5,e:-14,f:-6,th:-10,mo:5},T(["Sprint, walk, sprint again. Coach clap for you!","Sprint, walk, sprint again. The coach clapped for you!"])),!!r]]}}
function tread(mins,pace,gain,msg){const I=INT.gym;let up=0;
 startSeq({icon:"🏃🏾",label:"Treadmill",data:{},
  seq:[PH.walk(TR.stand,"Walking to the treadmill"),PH.face(TR.ry,"Facing the console"),
   PH.anim(.7,"Stepping onto the belt",(q,A)=>{S={k:"tread",step:sm(q),pace:"walk",up:1}}),
   PH.anim(.6,"Pressing start",(q,A)=>{S={k:"tread",step:1,pace:"walk",up:1,press:q}}),
   PH.act(mins,pace==="jog"?"Jogging on the treadmill":pace==="sprint"?"Sprint intervals":"Running on the treadmill",(f,A)=>{S={k:"tread",step:1,pace,up:1,f}}),
   PH.commit(done(gain,msg)),
   PH.anim(.6,"Slowing down",(q,A)=>{S={k:"tread",step:1,pace:"walk",up:1}}),
   PH.anim(.7,"Stepping off",(q,A)=>{S={k:"tread",step:1-sm(q),pace:"walk",up:1}})],
  tick:A=>{A.focus={x:TR.x,z:TR.z}},
  onCancel:A=>[PH.anim(.5,"Stepping off",(q)=>{S=S&&S.k==="tread"?{k:"tread",step:1-sm(q),pace:"walk",up:1}:null})],
  onEnd:A=>{S=null;PI.x=TR.stand.x;PI.z=TR.stand.z}});return null}

/* ================= BENCH PRESS ================= */
function benchView(){const r=ready();return{t:"🏋🏾 Bench press",d:r||T(["Lie down for the bench, carry the bar from the rack and push.","Lie on the bench, lift the bar off the rack and press."]),o:[
 ["🏋🏾 Light sets (30 min)","Fitness +3 · Sleep −8 · Energy −5",()=>bench(30,8,{fit:3,e:-8,f:-5,mo:3},T(["Light sets done. Chest dey warm.","Light sets done. Your chest is warm."])),!!r],
 ["💪🏾 Heavy sets (1h)","Fitness +6 · Sleep −15 · Energy −8",()=>bench(60,4.5,{fit:6,e:-15,f:-8,mo:4},T(["Heavy sets! Coach: “Chest don swell!”","Heavy sets! Coach: “Chest don swell!”"])),!!r]]}}
function bench(mins,tempo,gain,msg){
 startSeq({icon:"🏋🏾",label:"Bench press",data:{},
  seq:[PH.walk(BE.stand,"Walking to the bench"),PH.face(-Math.PI/2,"Turning to the bench"),
   PH.anim(1.1,"Sitting on the bench",(q)=>{S={k:"bench",lie:0,sit:sm(q),bar:0}}),
   PH.anim(1.4,"Lying back",(q)=>{S={k:"bench",lie:sm(q),sit:1,bar:0}}),
   PH.anim(1.0,"Lifting the bar off the rack",(q)=>{S={k:"bench",lie:1,sit:1,bar:sm(q),rep:0}}),
   PH.act(mins,"Bench pressing",(f,A,t)=>{S={k:"bench",lie:1,sit:1,bar:1,rep:(1-Math.cos(t*tempo/2))/2,f}}),
   PH.commit(done(gain,msg)),
   PH.anim(1.0,"Racking the bar",(q)=>{S={k:"bench",lie:1,sit:1,bar:1-sm(q),rep:0}}),
   PH.anim(1.3,"Sitting up",(q)=>{S={k:"bench",lie:1-sm(q),sit:1,bar:0}}),
   PH.anim(.9,"Standing up",(q)=>{S={k:"bench",lie:0,sit:1-sm(q),bar:0}})],
  tick:A=>{A.focus={x:0,z:-3.3}},
  onCancel:A=>{const s=S&&S.k==="bench"?Object.assign({},S):null;if(!s)return[];return[
   PH.anim(.8,"Racking the bar",(q)=>{S={k:"bench",lie:s.lie,sit:s.sit,bar:s.bar*(1-sm(q)),rep:0}}),
   PH.anim(1.0,"Sitting up",(q)=>{S={k:"bench",lie:s.lie*(1-sm(q)),sit:s.sit,bar:0}}),
   PH.anim(.7,"Standing up",(q)=>{S={k:"bench",lie:0,sit:s.sit*(1-sm(q)),bar:0}})]},
  onEnd:A=>{S=null;PI.x=BE.stand.x;PI.z=BE.stand.z}});return null}

/* ================= PUNCHING BAG ================= */
function bagView(){const r=ready();return{t:"🥊 Punching bag",d:r||T(["Wrap your hand, face the bag and punch your wahala commot.","Face the bag and punch the stress out."]),o:[
 ["🥊 3 rounds (30 min)","Fitness +2 · Mood +10 · Stress −10 · Sleep −8",()=>bag(30,{fit:2,mo:10,st:-10,e:-8,th:-5},T(["Jab, jab, cross! All the wahala don comot.","Jab, jab, cross! All the stress is gone."])),!!r],
 ["🔥 6 rounds (1h)","Fitness +4 · Mood +15 · Stress −15 · Sleep −14",()=>bag(60,{fit:4,mo:15,st:-15,e:-14,f:-6,th:-8},T(["Six rounds! Your hands dey pain but your mind clear.","Six rounds! Your hands hurt, but your mind is clear."])),!!r]]}}
function bag(mins,gain,msg){
 startSeq({icon:"🥊",label:"Punching bag",data:{},
  seq:[PH.walk(BAG.stand,"Walking to the bag"),PH.face(BAG.ry,"Squaring up"),
   PH.anim(.6,"Fighting stance",(q)=>{S={k:"bag",guard:sm(q),punch:0}}),
   PH.act(mins,"Hitting the bag",(f,A,t)=>{const c=(t*2.6)%3,side=c<1?"L":c<2?"R":"L",p=Math.max(0,Math.sin((c%1)*Math.PI));S={k:"bag",guard:1,punch:p,side,f}}),
   PH.commit(done(gain,msg)),
   PH.anim(.5,"Dropping the guard",(q)=>{S={k:"bag",guard:1-sm(q),punch:0}})],
  tick:A=>{A.focus={x:3.9,z:-3.2}},
  onCancel:A=>[PH.anim(.4,"Dropping the guard",(q)=>{S={k:"bag",guard:1-sm(q),punch:0}})],
  onEnd:A=>{S=null}});return null}

/* ================= DUMBBELLS ================= */
function dbView(){const r=ready();return{t:"🏋🏾 Dumbbells",d:r||T(["Carry two dumbbells and do curls in front of the mirror.","Pick up a pair of dumbbells and do curls."]),o:[
 ["💪🏾 Curls (30 min)","Fitness +3 · Sleep −7 · Energy −5",()=>curls(30,{fit:3,e:-7,f:-5,mo:4},T(["Your arms don pump! Small selfie for mirror.","Your arms are pumped! A quick selfie in the mirror."])),!!r]]}}
function curls(mins,gain,msg){
 startSeq({icon:"💪🏾",label:"Dumbbell curls",data:{},
  seq:[PH.walk(DB.stand,"Walking to the dumbbell rack"),PH.face(DB.ry,"Facing the rack"),
   PH.anim(.9,"Picking up the dumbbells",(q)=>{S={k:"db",bend:Math.sin(q*Math.PI),hold:q>.5?1:0,curl:0}}),
   PH.anim(.6,"Stepping back",(q)=>{S={k:"db",bend:0,hold:1,curl:0,turn:sm(q)}}),
   PH.act(mins,"Doing curls",(f,A,t)=>{S={k:"db",bend:0,hold:1,curl:(1-Math.cos(t*3))/2,turn:1,f}}),
   PH.commit(done(gain,msg)),
   PH.anim(.6,"Stepping back to the rack",(q)=>{S={k:"db",bend:0,hold:1,curl:0,turn:1-sm(q)}}),
   PH.anim(.9,"Putting them back",(q)=>{S={k:"db",bend:Math.sin(q*Math.PI),hold:q<.5?1:0,curl:0}})],
  tick:A=>{A.focus={x:5.6,z:2}},
  onCancel:A=>[PH.anim(.6,"Putting them back",(q)=>{S={k:"db",bend:Math.sin(q*Math.PI),hold:q<.5?1:0,curl:0}})],
  onEnd:A=>{S=null}});return null}

/* ================= drawing (runs after the normal pose each frame) ================= */
const Q1=new THREE.Quaternion(),Q2=new THREE.Quaternion(),E1=new THREE.Euler(),V1=new THREE.Vector3(),VH=new THREE.Vector3();
let props=null;
function mk(I){if(I._gym)return I._gym;const P={};
 /* find the rack bar and its plates, the bag, and the dumbbells on the rack */
 I.sc.children.forEach(m=>{if(!m.isMesh||!m.geometry||!m.geometry.parameters)return;const g=m.geometry.parameters,p=m.position;
  if(g.width>1.8&&g.width<2&&Math.abs(p.y-1.3)<.01&&Math.abs(p.z+4.1)<.01)P.bar=m;
  if(Math.abs(g.width-.1)<.01&&Math.abs(g.height-.45)<.01&&Math.abs(p.y-1.3)<.01)(P.plates=P.plates||[]).push(m);
  if(g.radiusTop&&Math.abs(p.x-4.4)<.01&&Math.abs(p.z+3.2)<.01&&g.height>1)P.bag=m;
  if(Math.abs(g.width-.35)<.01&&Math.abs(g.height-.15)<.01&&Math.abs(p.y-.58)<.01)(P.dbs=P.dbs||[]).push(m)});
 if(P.bar){P.bar0=P.bar.position.clone();P.pl0=(P.plates||[]).map(m=>m.position.clone())}
 if(P.bag){P.bag0=P.bag.position.clone();P.sw=0;P.sv=0}
 /* belt stripes on the free treadmill */
 P.stripes=[];for(let i=0;i<6;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.66,.005,.06),new THREE.MeshLambertMaterial({color:0x6a6a6a}));m.position.set(TR.x,.272,-4.35+i*.3);I.sc.add(m);P.stripes.push(m)}
 /* two hand-held dumbbells (hidden until picked up) */
 P.hd=[0,1].map(()=>{const g=new THREE.Group(),bar=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.22,8),new THREE.MeshLambertMaterial({color:0x999999}));bar.rotation.z=Math.PI/2;g.add(bar);
  [-.09,.09].forEach(x=>{const w=new THREE.Mesh(new THREE.BoxGeometry(.06,.11,.11),new THREE.MeshLambertMaterial({color:0x111111}));w.position.x=x;g.add(w)});g.visible=false;I.sc.add(g);return g});
 I._gym=P;return P}
function runPose(t,pace){const cad=pace==="sprint"?(Math.floor(t/4)%2?13:6):pace==="run"?10.5:pace==="jog"?8:6,amp=pace==="walk"?.45:pace==="jog"?.6:pace==="sprint"&&Math.floor(t/4)%2?.95:.8;
 const ph=t*cad,s=Math.sin(ph),c=Math.cos(ph),run=pace!=="walk";
 return{bob:Math.abs(c)*(run?.05:.02),p:{sw:0,hL:s*amp,hR:-s*amp,kL:Math.max(0,-s)*(run?1.5:.8)+(run?.25:.08),kR:Math.max(0,s)*(run?1.5:.8)+(run?.25:.08),
  aL:-s*amp*.9,aR:s*amp*.9,oL:.04,oR:.04,eL:run?-1.35:-.3,eR:run?-1.35:-.3,sp:run?.14:.05,twist:-s*.1,hd:run?-.08:0,smile:.1}}}
function tick(I,t,dt){const P=mk(I);
 /* belt moves whenever someone is on it */
 const on=S&&S.k==="tread"&&S.step>.5,bs=on?(S.pace==="sprint"?(Math.floor(t/4)%2?3.4:1.4):S.pace==="run"?2.6:S.pace==="jog"?1.9:1):0;
 P.stripes.forEach(m=>{m.position.z+=bs*(dt||.016);if(m.position.z>-2.6)m.position.z-=1.8});
 /* bag swing (spring) */
 if(P.bag){P.sv+=(-P.sw*18-P.sv*2.5)*(dt||.016);P.sw+=P.sv*(dt||.016);P.bag.rotation.z=P.sw;P.bag.position.x=P.bag0.x+Math.sin(P.sw)*.55;P.bag.position.y=P.bag0.y+(1-Math.cos(P.sw))*.55}
 if(!S){P.hd.forEach(g=>g.visible=false);(P.dbs||[]).forEach(m=>m.visible=true);if(P.bar&&P.bar.position.distanceTo(P.bar0)>.001){P.bar.position.copy(P.bar0);P.plates.forEach((m,i)=>m.position.copy(P.pl0[i]))}return}
 if(S.k==="tread"){const r=runPose(t,S.pace),k=S.step;
  const x=TR.stand.x+(TR.x-TR.stand.x)*k,z=TR.stand.z+(TR.z-TR.stand.z)*k,y=TR.y*Math.min(1,k*1.6)+Math.sin(Math.PI*k)*.08+(k>=1?r.bob:0);
  pl.g.position.set(x,y,z);pl.g.rotation.set(0,TR.ry,0);pl.ang=TR.ry;PI.x=x;PI.z=z;
  if(k>=1){const p=r.p;if(S.press){p.aR=-1.2*Math.sin(Math.PI*S.press);p.eR=-.4}humanPose(pl,p)}
  else{const lift=Math.sin(Math.PI*k);humanPose(pl,{sw:0,hL:-.9*lift,kL:1.2*lift,hR:0,kR:.1,aL:-.2,aR:.2,eL:-.3,eR:-.3,sp:.05})}
  return}
 if(S.k==="bench"){
  /* sit: hips down to the bench top facing -x (side-saddle), then swing legs and lie back with the head under the rack */
  const sit=S.sit,lie=S.lie;
  const seatH=BE.top+.04,hipY=pl.hipY||.9;
  if(lie<=0){const x=BE.stand.x+(BE.seat.x-BE.stand.x)*sit,z=BE.stand.z+(BE.seat.z-BE.stand.z)*sit;
   pl.g.position.set(x,(seatH-hipY)*sit,z);pl.g.rotation.set(0,-Math.PI/2,0);pl.ang=-Math.PI/2;PI.x=x;PI.z=z;
   humanPose(pl,{sw:sit,hL:-1.5*sit,hR:-1.5*sit,kL:1.5*sit,kR:1.5*sit,aL:-.25*sit,aR:-.25*sit,eL:-.2-.6*sit,eR:-.2-.6*sit,sp:.05});return}
  /* lying: body along -z (head to the rack), face up. Rotate about the hips. */
  const e=lie,hip={x:0,y:seatH,z:-3.0};
  E1.set(-Math.PI/2*e,0,0,"YXZ");Q1.setFromEuler(E1);
  /* blend heading: sitting faces -x; lying uses heading 0 with the tilt */
  Q2.setFromEuler(new THREE.Euler(0,-Math.PI/2*(1-e),0));Q2.multiply(Q1);pl.g.quaternion.copy(Q2);
  VH.set(0,hipY,0).applyQuaternion(pl.g.quaternion);pl.g.position.set(hip.x-VH.x,hip.y+.1*e-VH.y,hip.z-VH.z);PI.x=0;PI.z=-3.0;
  const bar=S.bar||0,rep=S.rep||0;
  /* arms: reach up to the bar (lying: "forward" = up). top: straight; bottom of the rep: elbows bent */
  const aTop=-1.55,aBot=-1.05,eTop=-.12,eBot=-1.7,ar=bar>0?(aTop+(aBot-aTop)*rep):-.25-.9*e,el=bar>0?(eTop+(eBot-eTop)*rep):-.5;
  humanPose(pl,{sw:0,hL:-.25*e,hR:-.25*e,kL:1.45*e+1.5*(1-e),kR:1.45*e+1.5*(1-e),aL:ar,aR:ar,oL:.22*bar,oR:.22*bar,eL:el,eR:el,sp:0,hd:.15*e,smile:.05});
  if(P.bar){const hL=handPos("hL").clone(),hR=handPos("hR").clone();VH.addVectors(hL,hR).multiplyScalar(.5);
   const k=bar;const bx=0,by=P.bar0.y+(VH.y+.02-P.bar0.y)*k,bz=P.bar0.z+(VH.z-P.bar0.z)*k;P.bar.position.set(bx,by,bz);P.plates.forEach((m,i)=>m.position.set(P.pl0[i].x,by,bz))}
  return}
 if(S.k==="bag"){pl.g.position.set(BAG.stand.x,0,BAG.stand.z);pl.g.rotation.set(0,BAG.ry,0);pl.ang=BAG.ry;PI.x=BAG.stand.x;PI.z=BAG.stand.z;
  const g=S.guard,p=S.punch||0,L=S.side==="L"?p:0,R=S.side==="R"?p:0;
  /* guard: fists up by the chin; punch: that arm straightens forward */
  humanPose(pl,{sw:0,hL:-.25*g,hR:.15*g,kL:.25*g,kR:.2*g,aL:(-1.25-.25*L)*g,aR:(-1.25-.25*R)*g,oL:.25*g*(1-L),oR:.25*g*(1-R),eL:-2.1*g*(1-L)-.15*L,eR:-2.1*g*(1-R)-.15*R,sp:.1*g,twist:(R-L)*.35,hd:-.05*g});
  if(p>.92&&!S.hit){S.hit=1;if(P.bag)P.sv+=.9}
  return}
 if(S.k==="db"){const tr=S.turn||0;pl.g.position.set(DB.stand.x,0,DB.stand.z-.35*tr);pl.g.rotation.set(0,DB.ry+Math.PI*tr,0);pl.ang=DB.ry+Math.PI*tr;PI.x=DB.stand.x;PI.z=DB.stand.z-.35*tr;
  const b=S.bend||0,c=S.curl||0;
  humanPose(pl,{sw:0,hL:-.6*b,hR:-.6*b,kL:.7*b,kR:.7*b,aL:-.15-.5*b,aR:-.15-.5*b,oL:.04,oR:.04,eL:-.15-2.1*c,eR:-.15-2.1*c,sp:.55*b,hd:-.2*b,smile:.25});
  const hold=!!S.hold;P.hd.forEach((g,i)=>{g.visible=hold;if(hold){const h=handPos(i?"hR":"hL");g.position.copy(h);g.rotation.set(0,pl.ang,0)}});
  if(P.dbs)P.dbs.slice(1,3).forEach(m=>m.visible=!hold);
  return}}

/* ---- hook into the gym room ---- */
function patch(I){if(!I||I._gymP)return;I._gymP=1;
 const map={"Treadmill":treadView,"Bench press":benchView,"Punching bag":bagView};
 I.spots.forEach(s=>{if(map[s.n]){const v=map[s.n];s.f=()=>v()}});
 I.spot("Dumbbells","💪🏾",5.6,1.7,()=>dbView(),1);
 const t0=I.tick;I.tick=function(t,dt){if(t0)t0.apply(this,arguments);try{tick(I,t,dt)}catch(e){console.warn("gym",e)}}}
(function hook(){if(typeof BUILD==="undefined"||!BUILD.gym)return setTimeout(hook,400);if(BUILD.gym._gym)return;
 const f=BUILD.gym;BUILD.gym=function(){const I=f.apply(this,arguments);patch(I);return I};BUILD.gym._gym=1;
 if(typeof INT!=="undefined"&&INT.gym)patch(INT.gym)})();
return{treadView,benchView,bagView,dbView,get S(){return S},patch}})();
