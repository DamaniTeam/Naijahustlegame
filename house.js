/* Naija Hustle · housework and sharing: the House (cleanliness) meter, spills and dirt, washing dishes,
   sweeping, scrubbing the bathroom; cooking for everyone and eating at the table; roommates who lend, borrow and share food. */
const HOUSE=(()=>{
const TT=p=>typeof SOC!=="undefined"?SOC.t(p):p[1];
const nm=v=>"₦"+Math.round(v).toLocaleString("en-NG");
const now=()=>performance.now();
function st(){if(!G.cl)G.cl={dish:90,floor:90,bath:90};return G.cl}
function meter(){const c=st();return Math.round((c.dish+c.floor+c.bath)/3)}
const cl=v=>Math.max(0,Math.min(100,v));
function occupants(){if(typeof FAMILY!=="undefined"&&FAMILY.on()){const F=FAMILY.F;return F&&F.ppl?F.ppl.length:3}return typeof JUMIA!=="undefined"&&JUMIA.rms?JUMIA.rms().length:0}
function isFam(){return typeof FAMILY!=="undefined"&&FAMILY.on()}
function mates(){const I=INT.home;return I&&I.rmates?I.rmates.list:[]}
/* ---------- the scene: dirt, dishes, bathroom grime, a spill, and the cleaning corner ---------- */
let V=null;
function layout(I0){const I=I0||INT.home||(V&&V.I);return isFam()&&I&&I.bedInfo?{sink:{x:3.2,y:.935,z:-3.48},sinkStand:{x:2.9,z:-2.95,f:Math.PI},corner:{x:3.35,z:3.5},floor:[-4.3,4.3,-.4,3.6],extra:[5.6,14.4,.6,3.6]}:
 {sink:{x:4.6,y:.93,z:-1.85},sinkStand:{x:3.85,z:-1.85,f:Math.PI/2},corner:{x:3.35,z:3.55},floor:[-4.3,4.3,-3.4,3.6],extra:null}}
function attach(I){const sc=I.sc,L=layout(I),K=typeof KIT!=="undefined"?KIT:null;V={I,L,dirt:[],dish:[],grime:[],spill:null};
 const dm=new THREE.MeshBasicMaterial({color:0x3b2b1a,transparent:true,opacity:.55,depthWrite:false});
 for(let i=0;i<24;i++){const r=.18+Math.random()*.28,m=new THREE.Mesh(new THREE.CircleGeometry(r,9),dm);m.rotation.x=-Math.PI/2;const A=(i%3===2&&L.extra)?L.extra:L.floor;m.position.set(A[0]+Math.random()*(A[1]-A[0]),.016,A[2]+Math.random()*(A[3]-A[2]));m.scale.set(1+Math.random(),1,.6+Math.random()*.6);m.visible=false;sc.add(m);V.dirt.push(m)}
 const pm=new THREE.MeshStandardMaterial({color:0xf4f1ea,roughness:.4}),fm=new THREE.MeshStandardMaterial({color:0xc0662a,roughness:.7});
 for(let i=0;i<6;i++){const g=new THREE.Group(),p=new THREE.Mesh(new THREE.CylinderGeometry(.12,.09,.02,16),pm);g.add(p);const f=new THREE.Mesh(new THREE.CircleGeometry(.06,8),fm);f.rotation.x=-Math.PI/2;f.position.y=.012;g.add(f);g.position.set(L.sink.x-.18+(i%3)*.18,L.sink.y+.012+Math.floor(i/3)*.025,L.sink.z+.05*(i%2));g.visible=false;sc.add(g);V.dish.push(g)}
 const gm=new THREE.MeshBasicMaterial({color:0x5a6a3a,transparent:true,opacity:.35,depthWrite:false});
 for(let i=0;i<7;i++){const m=new THREE.Mesh(new THREE.CircleGeometry(.1+Math.random()*.15,8),gm);m.rotation.x=-Math.PI/2;m.position.set(-8.3+Math.random()*2.9,.02,-1.7+Math.random()*3.4);m.visible=false;sc.add(m);V.grime.push(m)}
 const wm=new THREE.MeshStandardMaterial({color:0x6fb8f0,transparent:true,opacity:.7,roughness:.05,metalness:.3,depthWrite:false});V.spillM=new THREE.Mesh(new THREE.CircleGeometry(.42,20),wm);V.spillM.rotation.x=-Math.PI/2;V.spillM.scale.set(1.3,1,.8);V.spillM.visible=false;sc.add(V.spillM);
 /* cleaning corner: bucket, mop and broom */
 const c=L.corner,bk=new THREE.Mesh(new THREE.CylinderGeometry(.16,.13,.3,16,1,true),new THREE.MeshStandardMaterial({color:0x1f6fd6,roughness:.4,side:THREE.DoubleSide}));bk.position.set(c.x+.15,.15,c.z+.15);sc.add(bk);
 const st2=new THREE.MeshStandardMaterial({color:0x8b5a2b,roughness:.6});const br=new THREE.Group();const stick=new THREE.Mesh(new THREE.CylinderGeometry(.013,.013,1.2,6),st2);stick.position.y=.6;br.add(stick);const bri=new THREE.Mesh(new THREE.ConeGeometry(.09,.3,8),new THREE.MeshStandardMaterial({color:0xd9b56a,roughness:.9}));bri.position.y=.12;br.add(bri);br.position.set(c.x-.15,0,c.z+.25);br.rotation.z=.18;sc.add(br);V.broom=br;V.broomHome={x:br.position.x,z:br.position.z,rz:.18};
 I.spot("Cleaning","🧹",c.x-.2,c.z-.55,menu,.9);
 I.picks=I.picks||[];I.picks.push({mesh:V.spillM,title:"💧 Water on the floor",items:()=>[["🧽 Mop it up (10 min)",()=>{closeOpts();return mopSpill()}]]});
 if(G.spill)placeSpill(G.spill);refresh()}
function refresh(){if(!V||!INT.home||V.I!==INT.home)return;const c=st(),dirty=Math.round((100-c.floor)/100*V.dirt.length*1.4);V.dirt.forEach((m,i)=>m.visible=i<dirty);
 const d=Math.round((100-c.dish)/100*V.dish.length*1.3);V.dish.forEach((m,i)=>m.visible=i<d);const g=Math.round((100-c.bath)/100*V.grime.length*1.4);V.grime.forEach((m,i)=>m.visible=i<g);
 if(V.spillM){V.spillM.visible=!!G.spill;if(G.spill)V.spillM.position.set(G.spill.x,.018,G.spill.z)}}
function placeSpill(p){G.spill=p;refresh()}
/* ---------- cleaning jobs ---------- */
function menu(){const c=st(),pc=v=>v>=75?"✨ clean":v>=45?"🙂 okay":v>=25?"😬 dirty":"🤢 filthy";
 const o=[["🍽️ Wash the dishes (30 min)","Dishes: "+pc(c.dish),()=>{cur=null;draw();return job("dish")},c.dish>=98],["🧹 Sweep and mop the floor (45 min)","Floor: "+pc(c.floor)+(G.spill?" · water on the floor!":""),()=>{cur=null;draw();return job("floor")},c.floor>=98&&!G.spill],
  ["🚽 Scrub the bathroom (40 min)","Bathroom: "+pc(c.bath),()=>{cur=null;draw();return job("bath")},c.bath>=98]];
 const who=isFam()?"Your parents notice when the house is dirty.":mates().length?"Your roommates expect you to do your share, or they can ask you to leave.":"Friends won't want to visit a dirty house.";
 return{t:"🧹 House cleaning · "+meter()+"%",d:who+" Last time you cleaned: "+(G.clDay==null?"never":G.clDay===day()?"today":(day()-G.clDay)+" day(s) ago")+".",o}}
let PROP=null;
function propOn(on){if(!V||!V.broom)return;if(on){PROP=V.broom}else{if(PROP){PROP.position.set(V.broomHome.x,0,V.broomHome.z);PROP.rotation.set(0,0,V.broomHome.rz)}PROP=null}}
function propTick(){if(!PROP||typeof handPos!=="function")return;const h=handPos("hR"),ry=pl.ang||0;PROP.position.set(h.x,h.y-.95,h.z);PROP.rotation.set(Math.sin(now()/180)*.25,ry,.35)}
function job(kind){if(ACTV)return "Finish what you're doing first.";const L=layout(),c=st();
 const done=()=>{G.clDay=day();G.cstrike=0;use({e:-5,mo:1});mates().forEach(R=>{if(R.who.p)R.who.p.pts=Math.min(100,(R.who.p.pts||0)+3)});if(isFam())use({fam:2});refresh();if(typeof hud==="function")hud()};
 if(kind==="dish")return startSeq({icon:"🍽️",label:"Washing dishes",cam:{vd:3.6,vp:.5,vt:1.1},seq:[PH.walk({x:L.sinkStand.x,z:L.sinkStand.z},"Walking to the sink"),PH.face(L.sinkStand.f,"Facing the sink"),
  PH.act(30,"Washing the dishes",(f,A)=>{A.spd=Math.max(A.spd,6);A.ov=t=>({aL:-1.0+Math.sin(t*7)*.12,eL:-.9,aR:-1.05-Math.sin(t*7)*.12,eR:-.8,sp:.15,hd:.3});if(typeof water==="function"&&!A.w){A.w=1}}),
  PH.commit(()=>{c.dish=100;done();toast("🍽️ Dishes washed and stacked. House "+meter()+"%.")})],tick:A=>{A.focus=L.sinkStand}});
 if(kind==="floor"){const A0=L.floor,pts=[{x:(A0[0]+A0[1])/2-1.5,z:(A0[2]+A0[3])/2},{x:(A0[0]+A0[1])/2+1.5,z:(A0[2]+A0[3])/2+.8}];if(G.spill)pts.unshift({x:G.spill.x+.4,z:G.spill.z+.2});
  const sweep=(lbl,m)=>PH.act(m,lbl,(f,A)=>{A.spd=Math.max(A.spd,6);A.ov=t=>({aR:-.5+Math.sin(t*5)*.35,eR:-.6,aL:-.7+Math.sin(t*5)*.3,eL:-.9,sp:.25,hd:.35,twist:Math.sin(t*5)*.2});propTick();if(G.spill&&lbl.includes("Mop")&&f>.5){G.spill=null;refresh()}});
  const seq=[PH.walk({x:L.corner.x-.2,z:L.corner.z-.55},"Getting the broom and mop"),PH.anim(.6,"Picking up the broom",(q,A)=>{if(q>.4)propOn(true)})];
  pts.forEach((p,i)=>{seq.push(PH.walk(p,i?"Moving on":"Walking with the broom"));seq.push(sweep(G.spill&&i===0?"Mopping up the water":"Sweeping and mopping",G.spill&&i===0?10:Math.round(35/pts.length)))});
  seq.push(PH.commit(()=>{c.floor=100;G.spill=null;propOn(false);done();toast("🧹 Floor swept and mopped. House "+meter()+"%.")}));
  return startSeq({icon:"🧹",label:"Cleaning the floor",cam:{vd:4.5,vp:.6,vt:1},seq,tick:A=>{propTick()},onCancel:()=>{propOn(false);return[]},onEnd:()=>propOn(false)})}
 if(kind==="bath")return startSeq({icon:"🚽",label:"Scrubbing the bathroom",cam:{vd:3.8,vp:.6,vt:.9},seq:[PH.walk({x:-6.9,z:.3},"Walking to the bathroom"),
  PH.act(40,"Scrubbing the floor and toilet",(f,A)=>{A.spd=Math.max(A.spd,6);A.ov=t=>({sp:.55,hd:.4,aR:-1.2+Math.sin(t*6)*.3,eR:-.5,aL:-.9,eL:-.6,kL:.6,kR:.6,hL:-.6,hR:-.6})}),
  PH.commit(()=>{c.bath=100;done();toast("🚽 Bathroom scrubbed. It smells of Izal now. House "+meter()+"%.")})],tick:A=>{A.focus={x:-6.9,z:.3}}})}
function mopSpill(){if(ACTV)return "Finish what you're doing first.";const s=G.spill;if(!s)return null;
 return startSeq({icon:"🧽",label:"Mopping",cam:{vd:3.6,vp:.6,vt:1},seq:[PH.walk({x:s.x+.45,z:s.z+.2},"Walking to the water"),PH.act(10,"Mopping up the water",(f,A)=>{A.spd=Math.max(A.spd,4);A.ov=t=>({aR:-.5+Math.sin(t*5)*.35,eR:-.6,aL:-.7+Math.sin(t*5)*.3,eL:-.9,sp:.3,hd:.35})}),
  PH.commit(()=>{G.spill=null;st().floor=cl(st().floor+8);G.clDay=day();refresh();toast("💧 Water mopped up. Nobody go fall again.")})]})}
/* ---------- over time: dirt builds up, accidents happen, people react ---------- */
let lastT=null,slipT=0,scoldT=0,askT=0,refT=0;
function tick(dt){if(!G||G.sel)return;const c=st();if(lastT==null)lastT=G.t;const dm=Math.max(0,Math.min(600,G.t-lastT));lastT=G.t;
 if(dm>0&&!G.house||dm>0){const n=occupants(),h=dm/60;c.floor=cl(c.floor-h*(1.1+.7*n));c.bath=cl(c.bath-h*(.8+.5*n));c.dish=cl(c.dish-h*(.25+.25*n));
  if(!G.spill&&MODE==="home"&&Math.random()<h*(.02+(c.floor<50?.03:0)+.01*n)){const L=layout(),A=L.floor;for(let k=0;k<20;k++){const x=A[0]+Math.random()*(A[1]-A[0]),z=A[2]+Math.random()*(A[3]-A[2]);if(!blockI(INT.home,x,z)){placeSpill({x,z});const who=mates()[0];if(who){const b=bubble(who.r,TT(["Who pour water for floor?!","Who spilled water on the floor?!"]));b.until=now()+3500}else toast("💧 Somebody spilled water on the floor. Mop it before someone slips.");break}}}}
 if(MODE!=="home")return;const t=now();if(t-refT>1000){refT=t;refresh()}
 /* slipping on the spill */
 if(G.spill&&!ACTV&&PI.mv&&t-slipT>9000&&Math.hypot(PI.x-G.spill.x,PI.z-G.spill.z)<.45&&Math.random()<.5){slipT=t;startSeq({icon:"😖",label:"Slipping",seq:[PH.anim(.9,"Whoa! You slipped on the water",(q,A)=>{A.ov=tt=>({aL:-2.4,aR:-2.2,eL:-.3,eR:-.3,sp:-.35,hd:-.4,kL:.5,hL:-.5})}),PH.commit(()=>{use({hp:-3,mo:-4});toast("😖 You slipped on the water! Health −3. Mop it up.")})]})}
 const m=meter();
 /* family scolds; roommates complain */
 if(m<40&&t-scoldT>70000&&!ACTV){scoldT=t;if(isFam()){const F=FAMILY.F,p=F&&F.ppl&&(F.ppl.find(q=>q.id==="mama")||F.ppl.find(q=>q.id==="papa"));if(p&&Math.hypot(PI.x-p.x,PI.z-p.z)<7){const b=bubble(p.r,TT([["This house don dirty like pig house! Carry broom now now!","This house is as dirty as a pigsty! Get the broom right now!"],["Who leave plates for sink since morning? Wash am!","Who left the plates in the sink since morning? Wash them!"],["You go just siddon while house dey dirty? Clean up!","You'll just sit while the house is dirty? Clean up!"]][Math.floor(Math.random()*3)]));b.until=t+4500;use({fam:-1})}}
  else{const R=mates().find(R=>R.st!=="sleep");if(R){const b=bubble(R.r,TT([["Abeg, this room don dirty. You no dey sweep at all!","This room is filthy. You never sweep!"],["Na only me dey wash plate for this house?","Am I the only one who washes plates here?"]][Math.floor(Math.random()*2)]));b.until=t+4500;if(R.who.p)R.who.p.pts=Math.max(0,(R.who.p.pts||0)-1)}}}
 /* a roommate asks to borrow money */
 if(t-askT>90000&&!ACTV&&!cur&&mates().length&&Math.random()<dt*.004){const R=mates().find(R=>R.st!=="sleep"&&Math.hypot(PI.x-R.x,PI.z-R.z)<5);if(R){askT=t;const amt=[1000,1500,2000,3000][Math.floor(Math.random()*4)],n=R.rm.n;G.lent=G.lent||{};if(!G.lent[n]){
   const b=bubble(R.r,TT(["Abeg "+(G.nm||"").split(" ")[0]+", borrow me "+nm(amt)+". I go pay you back tomorrow.","Please lend me "+nm(amt)+". I'll pay you back tomorrow."]));b.until=t+6000;
   showOpts("💸 "+n+" wants to borrow "+nm(amt),[["Lend "+nm(amt),()=>{if(G.cash<amt)return "You don't have "+nm(amt)+".";G.cash-=amt;G.lent[n]={a:amt,d:day()};if(R.who.p)R.who.p.pts=Math.min(100,(R.who.p.pts||0)+6);const b2=bubble(R.r,TT(["God bless you! I go pay back.","Thank you so much! I'll pay you back."]));b2.until=now()+3500;hud();return null}],
    ["Sorry, I no get",()=>{if(R.who.p)R.who.p.pts=Math.max(0,(R.who.p.pts||0)-3);const b2=bubble(R.r,TT(["Okay o. No wahala.","Okay. No problem."]));b2.until=now()+3000;return null}]],{x:R.x,z:R.z,r:.45})}}}}
/* ---------- every morning ---------- */
function morning(){const c=st(),m=meter();let s="";
 /* roommates pay back what you lent them, and sometimes do some cleaning */
 if(G.lent)Object.keys(G.lent).forEach(n=>{const L=G.lent[n];if(day()-L.d>=1){if(Math.random()<.7){G.cash+=L.a;s+=" 💸 "+n+" paid back the "+nm(L.a)+" you lent.";delete G.lent[n]}else if(day()-L.d>=3){s+=" 😒 "+n+" still owes you "+nm(L.a)+".";}}});
 const R0=typeof JUMIA!=="undefined"&&JUMIA.rms?JUMIA.rms():[];
 if(!isFam()&&R0.length&&Math.random()<.4){const k=["dish","floor","bath"][Math.floor(Math.random()*3)];c[k]=cl(c[k]+25);s+=" 🧹 "+R0[Math.floor(Math.random()*R0.length)].n+" did some cleaning.";}
 /* consequences of a dirty house */
 if(isFam()&&m<45){use({fam:-3,mo:-2});s+=" 😠 Papa and Mama: “This house is dirty and you're just lying around! Wash those plates and sweep this place!” Family −3.";}
 else if(!isFam()&&R0.length&&!G.house){const idle=G.clDay==null||day()-G.clDay>=2;
  if(m<45&&idle){G.cstrike=(G.cstrike||0)+1;if(G.cstrike>=3){const who=R0.map(r=>r.n).join(" and ");G.area="family";G.owe=0;G.late=0;G.rms=[];G.rm=null;G.cstrike=0;s+=" 🚪 "+who+": “We don talk tire. You no dey clean anything. Pack your load!” You were kicked out and moved back to the family house.";if(typeof rebuildHome==="function"){if(MODE==="home")rebuildHome();else delete INT.home}}
   else s+=" ⚠️ "+R0[0].n+": “You never wash plate or sweep for "+(G.clDay==null?"days":(day()-G.clDay)+" days")+". "+(G.cstrike===2?"Na last warning o!":"Do your share!")+"” (Warning "+G.cstrike+" of 3)";}
  else if(!idle)G.cstrike=0}
 return s}
/* ---------- cooking for everyone, then eating at the table ---------- */
let EAT=null;
function people(){const L=[];if(isFam()&&FAMILY.F&&FAMILY.F.ppl)FAMILY.F.ppl.forEach(p=>L.push({n:p.n,r:p.r,fam:p.id,obj:p,pos:()=>({x:p.x,z:p.z})}));mates().forEach(R=>{if(R.st!=="sleep")L.push({n:R.rm.n,r:R.r,rm:R,obj:R,pos:()=>({x:R.x,z:R.z})})});return L}
function cookStart(r){const dish=(r&&r.n||"food").toLowerCase(),me=bubble(pl,TT(["I dey cook "+dish+"! Who go chop?","I'm cooking "+dish+"! Who wants some?"]));me.until=now()+4000;
 const L=people(),yes=[];EAT={dish,eaters:yes,r};
 L.forEach((p,i)=>{const pr=p.fam==="mama"?.95:p.fam?.85:.7,ok=Math.random()<pr;if(ok)yes.push(p);
  setTimeout(()=>{if(!p.r||!p.r.g.parent)return;const line=ok?(p.fam==="mama"?["Ehen! Make I see if you sabi cook.","Let's see if you can actually cook."]:p.fam==="papa"?["Put my own for flask o.","Save mine in the flask."]:[["Me o! Abeg put my own.","Count me in!"],["I go chop small.","I'll have a little."]][i%2]):["I don chop, thank you.","I've eaten already, thanks."];const b=bubble(p.r,TT(line));b.until=now()+3500},1500+i*1100)});
 setTimeout(()=>{if(EAT&&EAT.eaters===yes&&yes.length)toast("🍽️ "+yes.map(p=>p.n).join(", ")+" will eat your "+dish+". Their plates will be on the table.")},2200+L.length*1100)}
function plates(n,TABLE){const I=INT.home;if(!I)return[];const out=[],pm=new THREE.MeshStandardMaterial({color:0xfaf7f0,roughness:.25}),fm=new THREE.MeshStandardMaterial({color:0xc8461e,roughness:.7});
 for(let i=0;i<n;i++){const g=new THREE.Group(),p=new THREE.Mesh(new THREE.CylinderGeometry(.13,.1,.02,18),pm);g.add(p);const f=new THREE.Mesh(new THREE.SphereGeometry(.08,10,6,0,Math.PI*2,0,Math.PI/2),fm);f.scale.y=.5;f.position.y=.01;g.add(f);
  const ang=(i+1)*Math.PI/(n+1);g.position.set(TABLE.x+Math.cos(ang)*.45,TABLE.y+.012,TABLE.z+Math.sin(ang)*.2);I.sc.add(g);out.push(g)}return out}
/* the people who said they'd eat walk to a chair, sit, eat from their own plate, then get up */
function topY(x,z,def){const I=INT.home;if(!I)return def;const rc=new THREE.Raycaster(new THREE.Vector3(x,2.2,z),new THREE.Vector3(0,-1,0),0,2.15);rc.camera=cam;const h=rc.intersectObjects(I.sc.children,true).filter(h=>h.object.isMesh&&!h.object.isSkinnedMesh&&h.object.visible&&h.point.y>.3&&h.point.y<1.1);return h.length?h[0].point.y:def}
function seatsFor(L){const out=[];if(isFam()){const tz=TABLE.z;const S2=[{x:7.95,z:1.68,ry:0,h:.49,bk:.08,ap:{x:7.95,z:1.05},pz:tz-.12},{x:6.85,z:3.12,ry:Math.PI,h:.49,bk:.08,ap:{x:6.85,z:3.62},pz:tz+.5},{x:7.95,z:3.12,ry:Math.PI,h:.49,bk:.08,ap:{x:7.95,z:3.62},pz:tz+.5}];
  const so=INT.home&&INT.home.sofaSeat;if(so)[9.7,10.7].forEach(x=>S2.push({x,z:so.z,ry:so.ry,h:so.h,bk:so.bk,ap:{x,z:2.78},sofa:1}));
  L.forEach((p,i)=>out.push(S2[i]||null))}
 else L.forEach(p=>{const R=p.rm;out.push(R?{x:R.S.cx,z:R.S.cz,ry:R.S.cry,h:.47,bk:.1,ap:{x:R.S.cx,z:R.S.cz+(R.S.cry?.55:-.55)},px:R.S.tx+.12,pz:R.S.tz+(R.S.cry?.1:-.1),own:1}:null)});return out}
function startDiners(L,dish){const seats=seatsFor(L);L.forEach((p,i)=>{const o=p.obj,s=seats[i];if(!o||!s)return;let px=s.px!=null?s.px:s.x,pz=s.pz!=null?s.pz:s.z;
  if(s.sofa){px=s.x;pz=2.2}const y=topY(px,pz,s.sofa?.45:.75);const pg=plates(1,{x:px,y,z:pz})[0];if(pg){pg.position.set(px,y+.012,pz);pg.visible=false}
  const d={seat:s,plate:pg,st:"walk",sw:0,eat:14+Math.random()*5,path:null,wait:.2+i*.3};if(o.st==="study"&&s.own){d.st="sit";d.sw=o.sw||0;d.wait=0}if(o.st==="sleep")return;o.dine=d;o.path=null;o.talk=0;o.r.ovf=null;if(o.st)o.st="idle"})}
function dineStep(o,dt){const d=o.dine,r=o.r,s=d.seat,I=INT.home;r.g.rotation.x=0;r.g.rotation.z=0;
 if(d.wait>0){d.wait-=dt;animW(r,o.x,o.z,o.ph,0);return}
 if(d.st==="walk"){if(!d.path){d.path=(I&&findPath(I,o.x,o.z,s.ap.x,s.ap.z))||[{x:s.ap.x,z:s.ap.z}]}
  const q=d.path[0];if(!q){d.st="sit";animW(r,o.x,o.z,o.ph,0);return}const dx=q.x-o.x,dz=q.z-o.z,m=Math.hypot(dx,dz),sp=1.25;
  if(m<.08){d.path.shift();if(!d.path.length){d.st="sit";if(d.plate)d.plate.visible=true}}else{o.x+=dx/m*Math.min(m,sp*dt);o.z+=dz/m*Math.min(m,sp*dt);o.ph+=dt*sp*4.6}
  animW(r,o.x,o.z,o.ph,d.st==="walk"?1:0);return}
 if(d.plate)d.plate.visible=true;
 if(d.st==="sit"){d.sw=Math.min(1,d.sw+dt*2.2);if(d.sw>=1){d.st="eat";r.ovf=t=>{const k=(Math.sin(t*4+o.ph)+1)/2;return{aR:-1.1-k*.6,eR:-1.4-k*.6,aL:-.5,eL:-.9,hd:.25-k*.15}}}}
 else if(d.st==="eat"){d.eat-=dt;const f=d.plate&&d.plate.children[1];if(f)f.scale.setScalar(Math.max(.05,Math.min(1,d.eat/12)));if(d.eat<=0){d.st="rise";r.ovf=null}}
 else if(d.st==="rise"){d.sw=Math.max(0,d.sw-dt*2.2);if(d.sw<=0){const pg=d.plate;setTimeout(()=>pg&&pg.parent&&pg.parent.remove(pg),20000);o.dine=null;o.wait=3+Math.random()*4;if(o.st!==undefined){o.st="idle";o.sw=0}animW(r,o.x,o.z,o.ph,0);return}}
 animW(r,o.x,o.z,o.ph,0,d.sw,s)}
/* walk to the table, sit, eat. o={f,e,mo,n,fromPot} */
function eatAtTable(o){const T=Object.assign({},TABLE),S=Object.assign({},SEAT);let myPlate=null,others=[];
 if(typeof ACTV!=="undefined"&&ACTV)return null;
 /* everyone who said they'd eat heads to the table now, so you all sit down together */
 if(!o.fromPot&&EAT&&EAT.eaters.length){try{startDiners(EAT.eaters,EAT.dish)}catch(e){console.warn(e)}}
 return startSeq({icon:"🍽️",label:"Eating",cam:{vd:3.8,vp:.5,vt:1.05},
  seq:[PH.walk(S.ap||{x:S.x,z:S.z+(S.ry===Math.PI?.6:-.6)},"Carrying your plate to the table"),PH.face(S.ry,"Lining up with the chair"),PH.sit(S,"Sitting down"),
   PH.anim(.8,"Putting the plate on the table",(q,A)=>{A.ov=t=>({aR:-.9+.1*q,eR:-1.2+.4*q,aL:-.6,eL:-.9,hd:.3});if(q>.5&&!myPlate){myPlate=plates(1,{x:S.x,y:T.y,z:S.z+(T.z-S.z)*.75})[0];if(myPlate)myPlate.position.set(S.x+(T.x-S.x)*.0,T.y+.012,S.z+(T.z-S.z)*.72);}}),
   PH.act(25,"Eating "+(o.n||"your food"),(f,A)=>{A.spd=Math.max(A.spd,5);A.ov=t=>{const k=(Math.sin(t*4)+1)/2;return{aR:-1.1-k*.6,eR:-1.4-k*.6,aL:-.5,eL:-.9,hd:.25-k*.15}};if(myPlate&&myPlate.children[1])myPlate.children[1].scale.setScalar(Math.max(.05,1-f))}),
   PH.commit(()=>{use({f:o.f||0,e:o.e||0,mo:o.mo||0});st().dish=cl(st().dish-6);let msg="✅ You ate "+(o.n||"your food")+" at the table. Energy +"+(o.f||0)+".";
    if(!o.fromPot&&EAT&&EAT.eaters.length){const L=EAT.eaters;msg+=" "+L.map(p=>p.n).join(", ")+" ate theirs too.";st().dish=cl(st().dish-5*L.length);
     L.forEach((p,i)=>{if(p.fam)use({fam:2});if(p.rm&&p.rm.who.p)p.rm.who.p.pts=Math.min(100,(p.rm.who.p.pts||0)+6);setTimeout(()=>{if(!p.r||!p.r.g.parent)return;const line=p.fam==="mama"?[["The stew get too much salt, but e no bad. I go chop am.","Too much salt in the stew, but it's not bad. I'll eat it."],["Next time put more pepper. But I go finish am sha.","Next time add more pepper. But I'll finish it anyway."],["Who teach you to cook rice like this? Hmm… e dey okay.","Who taught you to cook rice like this? Hmm… it's okay."]][Math.floor(Math.random()*3)]:p.fam==="papa"?["My pikin don sabi cook! Well done.","My child can cook now! Well done."]:p.fam?["E sweet! Thank you!","This is so good! Thank you!"]:["Thank you o! E sweet die!","Thank you! This is delicious!"];const b=bubble(p.r,TT(line));b.until=now()+4500},600+i*1400)});
     toast("🍽️ "+L.map(p=>p.n).join(", ")+" ate your "+EAT.dish+"."+(isFam()?" Family +"+2*L.filter(p=>p.fam).length+".":" They like you more."))}
    EAT=null;toast(msg);if(typeof hud==="function")hud()}),
   PH.anim(.7,"Clearing your plate",(q,A)=>{A.ov=t=>({aR:-.9,eR:-.8,aL:-.6,eL:-.9,hd:.25});if(q>.5&&myPlate){myPlate.parent&&myPlate.parent.remove(myPlate);myPlate=null}}),PH.stand()],
  tick:A=>{A.focus=T},onCancel:A=>{if(myPlate){myPlate.parent&&myPlate.parent.remove(myPlate);myPlate=null}return[]},onEnd:A=>{if(myPlate)myPlate.parent&&myPlate.parent.remove(myPlate);const o2=others;setTimeout(()=>o2.forEach(g=>g.parent&&g.parent.remove(g)),45000)}})}
function afterCook(A){if(!A||!A.d||!A.d.recipe)return;const r=A.d.recipe,f=Math.max(0,Math.min(1,A.ff==null?1:A.ff));if(f<=0)return;st().dish=cl(st().dish-12);
 setTimeout(()=>{if(!ACTV&&MODE==="home")eatAtTable({f:Math.round(r.f*f),mo:r.mo||0,n:r.n.toLowerCase()})},300)}
function dishAndEat(o){if(ACTV)return "Finish what you're doing first.";const sp=HOMEKIT_POT();
 return startSeq({icon:"🍲",label:"Dishing food",cam:{vd:3.6,vp:.5,vt:1.05},seq:[PH.walk(sp,"Walking to Mama's pot"),PH.face(Math.PI/2,"Facing the pot"),
  PH.anim(2.2,"Dishing food from the pot",(q,A)=>{A.ov=t=>({aR:-1.2+Math.sin(t*5)*.25,eR:-1.0,aL:-.9,eL:-1.2,sp:.2,hd:.35})}),PH.commit(()=>{})],
  onEnd:A=>{if(!A.cancel)setTimeout(()=>{if(!ACTV)eatAtTable(Object.assign({fromPot:1},o))},200)}})}
function HOMEKIT_POT(){const I=INT.home,s=I&&I.spots.find(s=>s.n==="Mama's pot");return s?{x:s.x,z:s.z}:{x:PI.x,z:PI.z}}
/* ---------- roommates: borrowing, lending, sharing food ---------- */
function rmItems(R){const n=R.rm.n,sid="rm:"+n,p=R.who.p||{pts:30},a=[];G.debts=G.debts||{};G.rmFood=G.rmFood||{};
 if(G.debts[sid])a.push(["🤝 Pay back "+nm(G.debts[sid]),()=>{const d=G.debts[sid];if(G.cash<d)return "You need "+nm(d)+".";G.cash-=d;delete G.debts[sid];p.pts=Math.min(100,p.pts+5);hud();return "You paid "+n+" back. "+TT(["Correct person!","You're a real one!"])}]);
 else if(R.st!=="sleep")a.push(["💸 Ask to borrow money",()=>{const k="rmb_"+n;if(G[k]===day())return n+": “"+TT(["You don ask today o!","You already asked today!"])+"”";G[k]=day();const amt=[1000,2000,3000][Math.min(2,Math.floor((p.pts||0)/35))],ok=Math.random()<.25+(p.pts||0)/120;
   if(ok){G.cash+=amt;G.debts[sid]=amt;hud();const b=bubble(R.r,TT(["Oya take "+nm(amt)+". No forget o!","Here's "+nm(amt)+". Don't forget!"]));b.until=now()+3500;return "💸 "+n+" lent you "+nm(amt)+". Pay it back from here."}
   const b=bubble(R.r,TT(["Omo, I no get o. Sorry.","Sorry, I'm broke too."]));b.until=now()+3000;return null}]);
 if(G.rmFood[n]&&G.rmFood[n].d===day()&&!G.rmFood[n].had)a.push(["🍲 Ask for some of their "+G.rmFood[n].dish,()=>{const ok=Math.random()<.45+(p.pts||0)/150;if(!ok){const b=bubble(R.r,TT(["E no plenty reach o, sorry.","There isn't enough, sorry."]));b.until=now()+3000;p.pts=Math.max(0,p.pts-1);return null}
   G.rmFood[n].had=1;p.pts=Math.min(100,p.pts+2);closeOpts&&closeOpts();const b=bubble(R.r,TT(["Oya dish your own. E dey pot.","Go ahead, dish some. It's in the pot."]));b.until=now()+3000;setTimeout(()=>{if(!ACTV)eatAtTable({f:30,mo:3,n:G.rmFood[n].dish,fromPot:1})},400);return null}]);
 return a}
function rmCooked(R){G.rmFood=G.rmFood||{};if(G.rmFood[R.rm.n]&&G.rmFood[R.rm.n].d===day())return;const dish=["jollof rice","egusi and eba","fried rice","beans and plantain","spaghetti"][Math.floor(Math.random()*5)];G.rmFood[R.rm.n]={d:day(),dish};
 const b=bubble(R.r,TT(["I don cook "+dish+". E dey pot, e plenty!","I cooked "+dish+". It's in the pot, there's plenty!"]));b.until=now()+4200;st().dish=cl(st().dish-8)}
return{dineStep,meter,attach,tick,morning,cookStart,afterCook,dishAndEat,eatAtTable,rmItems,rmCooked,menu,refresh,get V(){return V}}})();
