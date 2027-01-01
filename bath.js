/* Naija Hustle · Stage A: a real bathroom in your home (shower, toilet, sink, mirror, towels) and a Hygiene meter.
   Every action is physical: you walk in, step into the shower, the door slides shut, water runs, you scrub, then step out.
   Hygiene only goes up when the action actually finishes. */
const BATH=(()=>{
const TT=p=>typeof SOC!=="undefined"?SOC.t(p):p[1];
/* settings you can tune */
const CFG={showerMin:20,showerGain:100,brushGain:8,faceGain:5,decay:.06,heat:.04,sleepLoss:10,gymLoss:12,shiftLoss:8};
const X0=-8.6,X1=-5.1,Z0=-2,Z1=2,CX=(X0+X1)/2;
let R=null;
/* ---------- building the bathroom onto the west side of your room ---------- */
function build(I){const b=I.b,cy=I.c,sc=I.sc,m=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:lin(c)},o||{}));R={I};
 I.w=Math.max(I.w,17.2);I.bath=1;
 /* keep the rest of the bigger box solid: only the bathroom and its doorway are open */
 I.sol.push([X0-.1,X1+.1,-4.2,Z0-.02],[X0-.1,X1+.1,Z1+.02,4.2],[-5.22,-4.98,-4.1,-.75],[-5.22,-4.98,.6,4.1]);
 if(!FAMILY.on())I.sol.push([5,8.8,-4.2,4.2]);
 /* floor tiles and walls */
 const tile=document.createElement("canvas");tile.width=tile.height=64;const q=tile.getContext("2d");q.fillStyle="#dfe9ee";q.fillRect(0,0,64,64);q.strokeStyle="#b9c8cf";q.lineWidth=2;q.strokeRect(1,1,31,31);q.strokeRect(33,1,30,31);q.strokeRect(1,33,31,30);q.strokeRect(33,33,30,30);
 const tt=new THREE.CanvasTexture(tile);tt.wrapS=tt.wrapT=THREE.RepeatWrapping;tt.repeat.set(4,4);tt.encoding=THREE.sRGBEncoding;
 b(X1-X0+.2,.2,Z1-Z0+.2,new THREE.MeshLambertMaterial({map:tt}),CX,-.1,0);
 const wm=()=>new THREE.MeshLambertMaterial({color:lin(0xd6e6ea),transparent:true}),wallB=(x,z,len,rot,nx,nz)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;sc.add(g);const um=wm(),dm=new THREE.MeshLambertMaterial({color:lin(0x9fc2cc),transparent:true});
  const lo=new THREE.Mesh(new THREE.BoxGeometry(len,1.2,.14),dm);lo.position.y=.6;g.add(lo);const hi=new THREE.Mesh(new THREE.BoxGeometry(len,1.5,.14),um);hi.position.y=1.95;g.add(hi);I.walls.push({g,mats:[um,dm],nx,nz,px:x,pz:z,o:1,cutY:1.2})};
 wallB(CX,Z0-.07,X1-X0+.14,0,0,-1);wallB(CX,Z1+.07,X1-X0+.14,0,0,1);wallB(X0-.07,0,Z1-Z0,Math.PI/2,-1,0);
 /* light */
 const lt=new THREE.PointLight(lin(0xfff4e0),.9,6,2);lt.position.set(CX,2.4,0);sc.add(lt);R.light=lt;b(.3,.04,.3,0xffffff,CX,2.68,0);
 /* shower: tray, head, mixer, frosted glass enclosure with a sliding door */
 const sx=-8.0,sz=-1.4;b(1.2,.08,1.2,0xf4f4f4,sx,.04,sz);b(.25,.012,.25,0x777777,sx,.085,sz);
 cy(.02,.02,1.9,0xb8bcc0,X0+.12,1.15,sz);b(.25,.03,.03,0xb8bcc0,X0+.24,2.1,sz);cy(.09,.06,.05,0xc8ccd0,X0+.36,2.07,sz);b(.12,.18,.06,0xb8bcc0,X0+.1,1.1,sz);
 const glass=m(0xe6f1f6,{transparent:true,opacity:.62,depthWrite:false});
 const side=new THREE.Mesh(new THREE.BoxGeometry(.03,2,1.2),glass);side.position.set(sx+.6,1.04,sz);sc.add(side);
 const fixed=new THREE.Mesh(new THREE.BoxGeometry(.55,2,.03),glass);fixed.position.set(sx-.3,1.04,sz+.6);sc.add(fixed);
 const door=new THREE.Mesh(new THREE.BoxGeometry(.6,2,.03),glass);door.position.set(sx+.28,1.04,sz+.63);sc.add(door);R.door=door;R.doorX=[sx+.28,sx-.25];
 b(.04,.3,.03,0xb8bcc0,sx+.55,1.1,sz+.66);
 I.sol.push([sx-.6,sx+.62,sz-.6,sz+.6]);
 /* water drops */
 const N=140,pos=new Float32Array(N*3);for(let i=0;i<N;i++){pos[i*3]=sx+(Math.random()-.5)*.5;pos[i*3+1]=Math.random()*2;pos[i*3+2]=sz+(Math.random()-.5)*.5}
 const geo=new THREE.BufferGeometry();geo.setAttribute("position",new THREE.BufferAttribute(pos,3));R.drops=new THREE.Points(geo,new THREE.PointsMaterial({color:0xd8f0ff,size:.05,transparent:true,opacity:.8,depthWrite:false}));R.drops.visible=false;sc.add(R.drops);R.sx=sx;R.sz=sz;
 /* toilet */
 const tx=-8.2,tz=1.35;b(.45,.42,.55,0xf8f8f8,tx,.21,tz,1);b(.2,.5,.5,0xf8f8f8,X0+.12,.62,tz);const lid=b(.46,.04,.56,0xeeeeee,tx+.02,.44,tz);
 /* sink with mirror and products */
 const kx=-6.35,kz=-1.72;b(.55,.8,.4,0xf4f4f4,kx,.4,kz,1);b(.6,.08,.46,0xffffff,kx,.84,kz);cy(.03,.03,.18,0xb8bcc0,kx,.95,kz-.15);b(.12,.03,.03,0xb8bcc0,kx,1.04,kz-.08);
 b(.7,.8,.03,new THREE.MeshBasicMaterial({color:lin(0xbfd9e2)}),kx,1.65,Z0+.02);b(.76,.86,.02,0x8a9096,kx,1.65,Z0+.005);
 cy(.03,.03,.14,0x2e8b57,kx+.22,.95,kz-.1);cy(.025,.025,.11,0xe07a1f,kx-.22,.94,kz-.1);b(.09,.04,.05,0xf6e7b8,kx+.1,.9,kz-.12);
 R.stream=cy(.012,.012,.12,0xbfe6ff,kx,.95,kz-.08);R.stream.material=new THREE.MeshBasicMaterial({color:lin(0xbfe6ff),transparent:true,opacity:.75});R.stream.visible=false;
 /* towels and a mat */
 b(.9,.03,.03,0xb8bcc0,-6.4,1.35,Z1-.05);b(.32,.55,.04,0xe07a1f,-6.65,1.07,Z1-.06);b(.32,.55,.04,0x2f6f73,-6.2,1.07,Z1-.06);b(.7,.02,.45,0x2f6f73,sx+.2,.01,sz+1);
 I.labels.push(slab("🚿 Bathroom",CX+.6,2.35,.9,sc,1.4));
 /* spots: walk up and tap the action button, or tap the shower, sink or toilet */
 const items=k=>()=>menu(k);
 const sp=(n,i,x,z,k)=>{I.spot(n,i,x,z,null,.8);const s=I.spots[I.spots.length-1];s.opt={title:i+" "+n,items:items(k),tg:{x,z,r:.5}}};
 sp("Shower","🚿",sx+.2,sz+1.05,"shower");sp("Sink & mirror","🪥",kx,kz+.65,"sink");sp("Toilet","🚽",tx+.75,tz,"toilet");
 I.picks=I.picks||[];[[door,"shower"],[fixed,"shower"],[side,"shower"],[lid,"toilet"]].forEach(([me,k])=>I.picks.push({mesh:me,title:k==="shower"?"🚿 Shower":"🚽 Toilet",items:items(k)}));
 R.st={shower:{x:sx+.2,z:sz+1.05},inside:{x:sx,z:sz},sink:{x:kx,z:kz+.62},toilet:{x:tx+.72,z:tz},seat:{x:tx+.05,z:tz,ry:Math.PI/2}}}
/* ---------- menus ---------- */
function hy(){if(G.hy==null)G.hy=70;return G.hy}
function menu(k){return menu0(k).map(x=>[x[0]+(x[1]?" · "+x[1]:""),x[2],x[3]])}
function menu0(k){if(k==="shower")return[["🚿 Take a shower ("+CFG.showerMin+" min)","Hygiene → "+Math.min(100,Math.round(hy()+CFG.showerGain))+(hy()>=95?" · you're already fresh":""),()=>{start("shower");return null}]];
 if(k==="sink")return[["🪥 Brush your teeth (5 min)","Hygiene +"+CFG.brushGain+(G.brD===halfDay()?" · already brushed":""),()=>{start("brush");return null},G.brD===halfDay()],["💦 Wash your face (5 min)","Hygiene +"+CFG.faceGain+", Sleep +3",()=>{start("face");return null}],["🪞 Check yourself in the mirror","",()=>{start("mirror");return null}],["💇🏾 Groom your hair (10 min)","Mood +2",()=>{start("groom");return null}]];
 return[["🚽 Use the toilet (5 min)","Then wash your hands",()=>{start("toilet");return null}]]}
const halfDay=()=>day()*2+(hr()<14?0:1);
/* ---------- the physical actions ---------- */
let snd=null;
function water(on,big){try{if(G.snd===0&&on)return;if(!snd&&on){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=new C(),bf=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=bf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const s=c.createBufferSource();s.buffer=bf;s.loop=true;const f=c.createBiquadFilter();f.type="bandpass";f.frequency.value=2400;f.Q.value=.6;const g=c.createGain();g.gain.value=0;s.connect(f).connect(g).connect(c.destination);s.start();snd={c,g,f}}
 if(snd){snd.c.resume&&snd.c.resume();snd.f.frequency.setTargetAtTime(big?2400:3600,snd.c.currentTime,.05);snd.g.gain.setTargetAtTime(on?(big?.16:.07):0,snd.c.currentTime,.15)}}catch(e){}}
function start(k){if(typeof ACTV!=="undefined"&&ACTV)return;if(MODE!=="home"||!R||!R.st)return;const S=R.st,g0=hy();
 const done=(gain,msg,o,ex)=>PH.commit(A=>{G.hy=Math.min(100,hy()+gain);const x=ex?ex():"";if(o)use(o);toast(msg+(gain?" Hygiene "+Math.round(G.hy)+".":"")+(typeof x==="string"?x:""));if(typeof hud==="function")hud()});
 const fin=A=>{undress(false);water(false);if(R.drops)R.drops.visible=false;if(R.stream)R.stream.visible=false};
 if(k==="shower")return startSeq({icon:"🚿",label:"Showering",cam:{vd:4.6,vp:.42,vt:1.2},
  seq:[PH.walk(S.shower,"Walking to the shower"),PH.face(Math.PI,"Facing the shower"),
   PH.anim(.8,"Sliding the door open",q=>{R.door.position.x=R.doorX[0]+(R.doorX[1]-R.doorX[0])*ease(q)}),
   PH.anim(1,"Stepping in",(q,A)=>{const a=S.shower,b=S.inside;PI.x=a.x+(b.x-a.x)*ease(q);PI.z=a.z+(b.z-a.z)*ease(q);PI.f+=.12;pl.tang=Math.PI}),
   PH.anim(.8,"Closing the door",q=>{R.door.position.x=R.doorX[1]+(R.doorX[0]-R.doorX[1])*ease(q);pl.tang=0}),
   PH.anim(.9,"Undressing",(q,A)=>{A.ov=t=>({aL:-1.2+q,eL:-1.5,aR:-1.2+q,eR:-1.5,sp:.15});if(q>.5&&!A.und){A.und=1;undress(true)}}),
   PH.anim(.5,"Turning on the water",(q,A)=>{if(q>.5){R.drops.visible=true;water(true,true)}A.ov=t=>({aL:-1.6,eL:-.4,hy:.6})}),
   PH.act(CFG.showerMin,"Showering",(f,A)=>{A.ov=t=>({aL:-2.3+Math.sin(t*6)*.35,eL:-1.5,aR:-2.1+Math.cos(t*6)*.35,eR:-1.6,oL:.2,oR:.2,hd:-.25+Math.sin(t*1.5)*.08,sp:.05});A.sh=f}),
   done(CFG.showerGain,"🚿 Fresh like new bread!",{mo:6,st:-4},()=>typeof TOIL!=="undefined"?TOIL.shower():""),
   PH.anim(.5,"Turning off the water",(q,A)=>{if(q>.4){R.drops.visible=false;water(false)}A.ov=t=>({aL:-1.6,eL:-.4,hy:.6})}),
   PH.anim(.8,"Opening the door",q=>{R.door.position.x=R.doorX[0]+(R.doorX[1]-R.doorX[0])*ease(q);pl.tang=Math.PI}),
   PH.anim(1,"Stepping out",q=>{const a=S.inside,b=S.shower;PI.x=a.x+(b.x-a.x)*ease(q);PI.z=a.z+(b.z-a.z)*ease(q);PI.f+=.12;pl.tang=0}),
   PH.anim(.8,"Drying off with a towel",(q,A)=>{R.door.position.x=R.doorX[1]+(R.doorX[0]-R.doorX[1])*ease(q);A.ov=t=>({aL:-1.4+Math.sin(t*7)*.3,eL:-1.8,aR:-1.4-Math.sin(t*7)*.3,eR:-1.8,hd:.2})}),
   PH.anim(.9,"Getting dressed",(q,A)=>{A.ov=t=>({aL:-.4-q*.6,eL:-1.2,aR:-.4-q*.6,eR:-1.2,sp:.1});if(q>.6&&A.und){A.und=0;undress(false)}})],
  onCancel:A=>{fin(A);toast("Shower stopped early. You're still wet, but not clean yet.");const inS=Math.hypot(PI.x-S.inside.x,PI.z-S.inside.z)<.5;return inS?[PH.anim(.8,"Stepping out",q=>{R.door.position.x=R.doorX[1];const a=S.inside,b=S.shower;PI.x=a.x+(b.x-a.x)*ease(q);PI.z=a.z+(b.z-a.z)*ease(q)}),PH.anim(.5,"Closing the door",q=>{R.door.position.x=R.doorX[1]+(R.doorX[0]-R.doorX[1])*ease(q)})]:[]},
  onEnd:fin,tick:A=>{A.focus={x:S.inside.x+.4,z:S.inside.z+.6}}});
 const atSink=(lbl,mins,ov,gain,msg,o,extra)=>startSeq({icon:"🪥",label:lbl,cam:{vd:3.6,vp:.3,vt:1.35},
  seq:[PH.walk(S.sink,"Walking to the sink"),PH.face(Math.PI,"Facing the mirror"),PH.anim(.4,"Turning on the tap",(q,A)=>{if(q>.5&&gain){R.stream.visible=true;water(true,false)}A.ov=t=>({aR:-1.1,eR:-.4})}),
   PH.act(mins,lbl,(f,A)=>{A.ov=ov}),done(gain,msg,o,extra),PH.anim(.4,"Turning off the tap",(q,A)=>{if(q>.5){R.stream.visible=false;water(false)}A.ov=t=>({aR:-1.1,eR:-.4})})],
  onCancel:A=>{fin(A);toast("Stopped. Nothing changed.");return[]},onEnd:fin,tick:A=>{A.focus={x:S.sink.x,z:S.sink.z-.5}}});
 if(k==="brush")return atSink("Brushing your teeth",5,t=>({aR:-1.35,eR:-2.25+Math.sin(t*14)*.12,oR:.1,hd:.05,hy:Math.sin(t*3)*.05}),CFG.brushGain,"🪥 Teeth clean, breath fresh!",null,()=>{G.brD=halfDay();return typeof TOIL!=="undefined"?TOIL.brush():""});
 if(k==="face")return atSink("Washing your face",5,t=>({aL:-1.15,aR:-1.15,eL:-2.15+Math.sin(t*8)*.15,eR:-2.15+Math.sin(t*8+1)*.15,sp:.35,hd:.35}),CFG.faceGain,"💦 Cold water, wide awake!",{e:3},()=>typeof TOIL!=="undefined"?TOIL.face():"");
 if(k==="groom")return atSink("Grooming your hair",10,t=>({aR:-2.5,eR:-1.7+Math.sin(t*6)*.25,oR:.3,aL:-.2,hy:Math.sin(t*1.2)*.25}),0,"💇🏾 Hair neat and tidy.",{mo:2});
 if(k==="mirror")return startSeq({icon:"🪞",label:"Checking the mirror",cam:{vd:3.2,vp:.2,vt:1.45},
  seq:[PH.walk(S.sink,"Walking to the mirror"),PH.face(Math.PI,"Facing the mirror"),PH.anim(2.4,"Looking at yourself",(q,A)=>{A.ov=t=>({hy:Math.sin(t*1.6)*.35,hd:-.05,aR:q>.5?-2.3:0,eR:q>.5?-1.6:0})}),
   PH.commit(()=>{const h=hy(),line=h>=75?["Omo, I fresh! Who get this fine face? 😎","Looking fresh! Who's this good-looking person? 😎"]:h>=45?["I dey okay, but small shower no go bad.","I look okay, but a shower wouldn't hurt."]:["Ah! I need baf sharp sharp. This face don tire.","Yikes. I really need a shower."];const b=bubble(pl,TT(line));b.until=performance.now()+4000})],tick:A=>{A.focus={x:S.sink.x,z:S.sink.z-.5}}});
 if(k==="toilet")return startSeq({icon:"🚽",label:"Using the toilet",cam:{vd:4,vp:.45,vt:1},
  seq:[PH.walk(S.toilet,"Walking to the toilet"),PH.face(-Math.PI/2,"Turning around"),PH.sit(S.seat,"Sitting down"),PH.act(5,"Using the toilet",(f,A)=>{A.ov=t=>({hd:.25,aL:-.3,aR:-.3})}),PH.stand(),
   PH.anim(.4,"Flushing",(q,A)=>{A.ov=t=>({aR:-.9,eR:-.3});if(q>.6)water(true,false);if(q>=1)water(false)}),PH.walk(S.sink,"Going to wash your hands"),PH.face(Math.PI,"Facing the sink"),
   PH.act(2,"Washing your hands",(f,A)=>{R.stream.visible=true;water(true,false);A.ov=t=>({aL:-1,aR:-1,eL:-.9+Math.sin(t*9)*.15,eR:-.9-Math.sin(t*9)*.15,hd:.3})}),
   PH.commit(()=>{R.stream.visible=false;water(false);use({mo:2});if(typeof LIFE!=="undefined")LIFE.toilet();toast("🚽 Relief! Hands washed. Bladder 100.")})],onCancel:A=>{fin(A);return[]},onEnd:fin,tick:A=>{A.focus={x:-7.6,z:.4}}});}
/* ---------- privacy: clothes off in the shower, shown only as a pixel blur (no nudity) ---------- */
let cz=null;
function undress(on){const r=pl;if(!r||!r.g)return;r.g.traverse(m=>{if(!m.isMesh)return;const n=partOf(m);if(n==="shirt"||n==="trousers"||n==="shoes"||n==="hood"||n.startsWith("top_")||n.startsWith("low_")){if(on){if(m.userData.wv==null)m.userData.wv=m.visible;m.visible=false}else if(m.userData.wv!=null){m.visible=m.userData.wv;m.userData.wv=null}}});
 if(on){if(!cz){const c=document.createElement("canvas");c.width=12;c.height=26;const q=c.getContext("2d"),sk=SKINS[(G.look||{}).skin]!=null?SKINS[G.look.skin]:0x7f4c30,base=new THREE.Color(sk);
   for(let y=0;y<26;y++)for(let x=0;x<12;x++){const e=Math.min(x,11-x,y,25-y),k=.82+Math.random()*.36;if(e<1&&Math.random()<.55)continue;q.fillStyle="rgb("+Math.min(255,base.r*255*k|0)+","+Math.min(255,base.g*255*k|0)+","+Math.min(255,base.b*255*k|0)+")";q.fillRect(x,y,1,1)}
   const t=new THREE.CanvasTexture(c);t.magFilter=THREE.NearestFilter;t.minFilter=THREE.NearestFilter;t.encoding=THREE.sRGBEncoding;cz=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false}));cz.scale.set(.62,1.34,1);cz.position.y=.82}
  r.g.add(cz);cz.visible=true}else if(cz){cz.visible=false;cz.parent&&cz.parent.remove(cz)}}
/* ---------- the meter over time ---------- */
let lastDay=null;
function tick(dt){if(!G||G.sel)return;hy();const busy=typeof ACTV!=="undefined"&&ACTV&&/Shower|Brush|Wash/.test(ACTV.d&&ACTV.d.label||"");
 /* hygiene over time is charged by needs.js (by game time) */
 react(dt);
 if(R&&R.drops&&R.drops.visible){const p=R.drops.geometry.attributes.position;for(let i=0;i<p.count;i++){let y=p.getY(i)-dt*4;if(y<.1)y=2.05;p.setY(i,y)}p.needsUpdate=true}}
/* ---------- how people react when you smell (Stage B) ---------- */
const TR=p=>typeof SOC!=="undefined"?SOC.t(p):p[1];
const SMELL={mild:35,bad:20};
const LINES={
 mild:[["Hmm… e be like say person never baff today.","Hmm… someone hasn't showered today."],["Wetin dey smell like this?","What's that smell?"],["Abeg shift small.","Please move a bit."]],
 bad:[["Ah! Who dey smell like this?! 🤢","Ugh! Who smells like this?! 🤢"],["Haba! Go baff abeg! 😷","Come on! Go and take a bath! 😷"],["This smell fit wake dead body o!","That smell could wake the dead!"],["E be like goat dey follow you. 🐐","Smells like a goat is following you. 🐐"]],
 mama:[["You dey smell! Go baff before you sit for my chair!","You smell! Go and bathe before you sit on my chair!"],["Na so you wan go outside? Go wash yourself!","You want to go out like that? Go and wash!"]],
 papa:[["My friend, go and baff. You dey disgrace this house.","Go and take a bath. You're embarrassing this house."]],
 sib:[["Ewww! You dey smell! 🤢 I go tell Mama.","Ewww, you stink! 🤢 I'm telling Mama."],["Abeg no come near me, your body dey smell!","Don't come near me, you smell!"]],
 self:[["Hmm… I dey smell small. Make I go baff.","Hmm… I smell a bit. I should take a shower."],["People dey hold nose for me. I need baff sharp sharp!","People are holding their noses. I need a shower now!"]],
 talk:[["Before we talk… abeg, you never baff?","Before we talk… have you not showered?"],["I go talk from here o, the smell strong.","I'll talk from here, the smell is strong."]]};
const pk=a=>TR(a[Math.floor(Math.random()*a.length)]);
let rT=0,selfT=0;const seen=new Map();let wisp=null;
function people(){const L=[];if(typeof MODE==="undefined")return L;
 if(MODE==="out"){if(typeof NP!=="undefined")NP.forEach((r,i)=>{if(r&&r.g&&r.g.visible)L.push({r,key:"w"+i,n:N[i],kind:"out"})})}
 else{const I=typeof INT!=="undefined"&&INT[MODE];if(I&&I.npcs)I.npcs.forEach((n,i)=>{if(n.r&&n.r.g.visible!==false&&n.kind!=="run")L.push({r:n.r,key:MODE+":"+i,kind:"in"})});
  if(MODE==="home"&&typeof FAMILY!=="undefined"&&FAMILY.on()&&FAMILY.F&&FAMILY.F.ppl)FAMILY.F.ppl.forEach(p=>L.push({r:p.r,key:"fam:"+p.id,kind:"fam",fam:p}));
  const V=typeof SOC!=="undefined"&&SOC.VIS&&SOC.VIS[MODE];if(V&&V.model)L.push({r:V.model,key:"vis",kind:"in"})}
 return L}
function holdNose(r,sec){const tok={};r.noseTok=tok;const old=r.ovf;r.ovf=t=>({aR:-2.5,eR:-2.3,hd:.18,hy:-.25,sp:-.08});setTimeout(()=>{if(r.noseTok===tok){r.ovf=old&&old!==r.ovf?old:null;r.noseTok=null}},sec*1000)}
function stinkFx(on){if(typeof pl==="undefined"||!pl.g)return;if(!wisp){const c=document.createElement("canvas");c.width=64;c.height=128;const q=c.getContext("2d");q.strokeStyle="rgba(140,170,70,.85)";q.lineWidth=4;q.lineCap="round";
  [14,32,50].forEach((x,k)=>{q.beginPath();for(let y=120;y>10;y-=4){const xx=x+Math.sin(y/12+k)*6;y===120?q.moveTo(xx,y):q.lineTo(xx,y)}q.stroke()});
  const t=new THREE.CanvasTexture(c);wisp=new THREE.Group();for(let k=0;k<3;k++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,opacity:0}));sp.scale.set(.35,.7,1);sp.userData.k=k;wisp.add(sp)}}
 if(on&&wisp.parent!==pl.g)pl.g.add(wisp);if(!on&&wisp.parent)wisp.parent.remove(wisp);
 if(on){const t=performance.now()/1000,lvl=hy()<SMELL.bad?1:.55;wisp.children.forEach(sp=>{const k=sp.userData.k,ph=(t*.45+k/3)%1;sp.position.set(Math.cos(k*2.1)*.32,.9+ph*.9,Math.sin(k*2.1)*.32);sp.material.opacity=lvl*Math.sin(ph*Math.PI)*.8})}}
function react(dt){const h=hy(),smelly=h<SMELL.mild&&!(G.sleeping);
 const inShower=typeof ACTV!=="undefined"&&ACTV&&/Shower/.test(ACTV.d&&ACTV.d.label||"");stinkFx(smelly&&!inShower);
 if(!smelly||inShower||G.sleeping)return;rT-=dt;if(rT>0)return;rT=1;
 const now=performance.now(),P0=pl.g.position,bad=h<SMELL.bad,range=MODE==="out"?(bad?3.2:2.2):(bad?2.6:1.8);
 let best=null,bd=1e9;people().forEach(o=>{const d=Math.hypot(o.r.g.position.x-P0.x,o.r.g.position.z-P0.z);if(d<range&&d<bd&&(!seen.has(o.key)||now-seen.get(o.key)>(o.kind==="fam"?60000:35000))){bd=d;best=o}});
 if(best&&(!react.last||now-react.last>(bad?5000:9000))){react.last=now;seen.set(best.key,now);const r=best.r;
  let line;if(best.kind==="fam"){const id=best.fam.id;line=pk(id==="mama"?LINES.mama:id==="papa"?LINES.papa:LINES.sib);if(typeof use==="function")use({fam:-1})}else line=pk(bad?LINES.bad:LINES.mild);
  holdNose(r,2.8);r.tang=Math.atan2(P0.x-r.g.position.x,P0.z-r.g.position.z);
  if(best.kind==="out"&&best.n&&best.n.v&&!best.n.tray){const away=Math.sign(r.g.position.x-P0.x)||1;best.n.v=Math.abs(best.n.v)*away*1.3}/* walkers step away from you */
  const b=bubble(r,line);b.until=now+3200;G.smellN=(G.smellN||0)+1;if(typeof use==="function")use({mo:-1});
  if(G.smellN%3===0&&typeof G.rep==="number")G.rep=Math.max(0,G.rep-1)}
 if((!selfT||now-selfT>60000)&&(G.smellN||0)>=1){selfT=now;setTimeout(()=>{const b=bubble(pl,TR(LINES.self[(G.smellN||0)>=3?1:0]));b.until=performance.now()+3500},3400)}}
/* when you start talking to someone while smelling */
function convHook(c){if(!c||c.smellD||hy()>=SMELL.mild)return;c.smellD=1;const r=c.w&&c.w.model;if(!r)return;holdNose(r,2.5);
 const fam=c.w.fam;const line=fam?pk(fam.id==="mama"?LINES.mama:fam.id==="papa"?LINES.papa:LINES.sib):pk(LINES.talk);
 setTimeout(()=>{const b=bubble(r,line);b.until=performance.now()+3200},300);if(c.p&&!fam)c.p.pts=Math.max(0,(c.p.pts||0)-2)}
/* other systems lower it: sleeping, the gym, long shifts */
function afterUse(o){if(!o)return;let l=0;if((o.fit||0)>0)l+=CFG.gymLoss;if((o.t||0)>=4&&(o.e||0)<=-20)l+=CFG.shiftLoss;if(l)G.hy=Math.max(0,hy()-l)}
function afterSleep(){G.hy=Math.max(0,hy()-CFG.sleepLoss)}
return{build,tick,afterUse,afterSleep,menu,start,CFG,hy,convHook,SMELL}})();
