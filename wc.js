/* Naija Hustle — public toilets and the toilet inspector.
   Every public place you can walk into gets a 🚻 toilet. Who may use it:
   - Airport and Tech Hub: everyone. Hospital and university: visitors too. Your company office: yours.
   - Office: staff. Hotel: guests (a night there today). Campus: students. Anyone who works at the place.
   - Everywhere else (restaurant, café, bank, supermarket, gym, club, showroom, car wash…): customers only —
     you count as a customer if you spent money inside today (G.cust[place] = day).
   Not allowed? The toilet inspector guards the door. They walk around the room inspecting, with their eyes as a red light
   on the floor in front of them. When their back is turned, sneak to the door; you use the toilet and must walk away before they look back. Caught near the door
   while they're looking: ₦5,000 fine (or whatever cash you have) and you're thrown out.
   The main markets have a pay toilet (₦100). Booths are placed automatically in a free spot along a wall. */
const WC=(function(){
const nm=n=>"₦"+Math.round(n).toLocaleString("en-NG");
const VEN=["lmk","hall","tech","office","super","resto","gym","club","campus","bank","airport","hospital","hotel","showroom","furn","carwash","cafe","univ","hq"];
const FREE=["lmk","hall","airport","tech","hospital","univ","hq"];
const FINE=5000,R=3,HALF=.6; /* cone radius, half-angle (rad) */
function allowed(k){k=k||MODE;if(FREE.includes(k))return true;
 if(G.job&&typeof JOBS!=="undefined"&&JOBS[G.job]){const J=JOBS[G.job];if(J.at===k)return true;if(k==="office"&&!J.at&&G.job!=="remote")return true}
 if(k==="hotel"&&G.hotel===day())return true;if(k==="campus"&&G.crs&&!G.deg)return true;
 return !!(G.cust&&G.cust[k]===day())}
function why(k){return{office:"staff",hotel:"hotel guests",campus:"students",club:"people with a wristband",gym:"members"}[k]||"customers"}
/* ---------- placement ---------- */
function free(I,x,z,r){if(I.sol.some(s=>x+r>s[0]&&x-r<s[1]&&z+r>s[2]&&z-r<s[3]))return false;if(I.spots.some(s=>Math.hypot(s.x-x,s.z-z)<1.7))return false;return true}
function place(I){const w=I.w,d=I.d,c=[];for(let z=-d/2+1.2;z<=d/2-2.2;z+=.5){c.push([-w/2+.8,z,1]);c.push([w/2-.8,z,-1])}
 for(let i=0;i<c.length;i++){const [x,z,s]=c[i],dx=x+s*1.1;if(free(I,x,z,.75)&&free(I,dx,z,.6)&&free(I,x+s*.1,z+1.1,.35)&&free(I,x+s*.1,z-1.1,.35)&&Math.hypot(dx-I.exit.x,z-I.exit.z)>2.5)return{x,z,s}}
 return null}
function tex(txt){const c=document.createElement("canvas");c.width=256;c.height=96;const q=c.getContext("2d");q.fillStyle="#1565c0";q.fillRect(0,0,256,96);q.fillStyle="#fff";q.font="bold 44px system-ui,sans-serif";q.textAlign="center";q.textBaseline="middle";q.fillText(txt,128,50);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}
/* crowded rooms: a toilet door in the back wall instead of a booth on the floor */
const OV={tech:{x:-.4}};
function mkCone(sc,ins){const c=new THREE.Mesh(new THREE.CircleGeometry(R,24,-HALF,HALF*2),new THREE.MeshBasicMaterial({color:0xff1744,transparent:true,opacity:.28,depthWrite:false}));c.rotation.x=-Math.PI/2;c.position.set(ins.x,.04,ins.z);sc.add(c);return c}
function addWall(I,k,o){const sc=I.sc,d=I.d,M=(c,op)=>new THREE.MeshStandardMaterial(Object.assign({color:c},op||{})),zw=-d/2+.1;
 const door=new THREE.Mesh(new THREE.BoxGeometry(.9,1.9,.06),M(0x1565c0));door.position.set(o.x,.95,zw+.04);sc.add(door);
 const sg=new THREE.Mesh(new THREE.PlaneGeometry(.9,.34),new THREE.MeshBasicMaterial({map:tex("🚻 WC")}));sg.position.set(o.x,2.15,zw+.08);sc.add(sg);
 const door0={x:o.x,z:-d/2+.95},ins={x:o.x+1.05,z:-d/2+.75};
 const guard=!FREE.includes(k),npc=guard?I.npc({fem:0,skin:3,hair:2,out:3,col:0},ins.x,ins.z,0,"idle",0):null;
 const cone=guard?mkCone(sc,ins):null;
 const W={k,door:door0,ins,cone,npc,s:1,look:null,timer:2,watching:true,out:false};W.watchAng=Math.atan2(door0.x-ins.x-.3,door0.z-ins.z+1.2);W.awayAng=W.watchAng-2.3;I.wc=W;patrol(I,W);
 I.spot("Toilet","🚻",door0.x,door0.z+.3,()=>view(k),.9);const t0=I.tick;I.tick=(t,dt)=>{t0&&t0(t,dt);step(I,dt)}}
function add(I,k){if(!I||!I.sol||I.wc)return;if(OV[k])return addWall(I,k,OV[k]);const p=place(I);if(!p)return;const sc=I.sc,M=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c},o||{}));
 const g=new THREE.Group();g.position.set(p.x,0,p.z);sc.add(g);const box=(w,h,dd,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,dd),M(c));m.position.set(x,y,z);m.castShadow=true;g.add(m);return m};
 box(1.3,2.1,.08,0xeceff1,0,1.05,-.65);box(1.3,2.1,.08,0xeceff1,0,1.05,.65);box(.08,2.1,1.3,0xeceff1,-p.s*.65,1.05,0);box(1.3,.08,1.3,0xcfd8dc,0,2.1,0);
 const door=box(.06,1.9,.9,0x1565c0,p.s*.62,.95,0);const sg=new THREE.Mesh(new THREE.PlaneGeometry(.9,.34),new THREE.MeshBasicMaterial({map:tex("🚻 WC")}));sg.position.set(p.s*.67,2.25,0);sg.rotation.y=p.s>0?Math.PI/2:-Math.PI/2;g.add(sg);
 I.sol.push([p.x-.7,p.x+.7,p.z-.7,p.z+.7]);
 const door0={x:p.x+p.s*1.1,z:p.z},ins={x:p.x+p.s*.9,z:p.z-1.15};
 const guard=!FREE.includes(k),npc=guard?I.npc({fem:(p.z>0)?1:0,skin:3,hair:2,out:3,col:0},ins.x,ins.z,0,"idle",0):null;
 /* the eyes: a red light on the floor (no inspector where the toilet is free) */
 const cone=guard?mkCone(sc,ins):null;
 const W={k,door:door0,ins,cone,npc,s:p.s,look:null,timer:2,watching:true,out:false,inside:false};
 /* the gaze points toward the door area when watching; to the wall when looking away */
 W.watchAng=Math.atan2(door0.x-ins.x+p.s*.8,door0.z-ins.z+1.3);W.awayAng=W.watchAng+(p.s>0?-2.3:2.3);
 I.wc=W;patrol(I,W);
 I.spot("Toilet","🚻",door0.x+p.s*.2,door0.z,()=>view(k),.9);
 const t0=I.tick;I.tick=(t,dt)=>{t0&&t0(t,dt);step(I,dt)}}
function view(k){const ok=allowed(k);if(ok)return{t:"🚻 Toilet",d:FREE.includes(k)?"Free for everyone here.":"You're one of the "+why(k)+", so the inspector lets you in.",o:[["🚽 Use the toilet (5 min)","Bladder relief, wash your hands",()=>useIt(false)]]};
 return{t:"🚻 Toilet",d:"Toilet inspector: “Na only for "+why(k)+"! You buy anything?” 👀<br>Buy something here first, or wait until the inspector walks away with their back to you (watch the red light) and sneak in and out. Caught = "+nm(FINE)+" fine and you're out.",raw:1,o:[["OK","",()=>{cur=null;draw();return null}]]}}
function relief(sneak){go({t:5/60},"");if(typeof LIFE!=="undefined"&&LIFE.toilet)LIFE.toilet();else G.bl=100;G.hy=Math.min(100,(G.hy||0)+2);
 toast(sneak?"🤫 Done! Now get out before the inspector looks your way.":"🚽 Relief! Hands washed. Bladder 100.");hud()}
/* you walk to the door, go inside (you disappear behind the closed door) and come back out */
function useIt(sneak){cur=null;draw();const I=INT[MODE],W=I&&I.wc;
 if(!W||typeof startSeq!=="function"||typeof PH==="undefined"){relief(sneak);return null}
 const inside=W.door,face=()=>Math.atan2(W.door.x-PI.x,W.door.z-PI.z);W.busy=1;
 startSeq({icon:"🚽",label:"Using the toilet",seq:[sneak?PH.face(face,"Slipping in"):PH.walk({x:inside.x,z:inside.z},"Walking to the toilet"),
   PH.anim(.35,"Opening the door",()=>{}),PH.anim(.2,"Going in",q=>{if(q>=1)pl.g.visible=false}),
   PH.anim(2.6,"In the toilet 🚽",()=>{pl.g.visible=false}),PH.commit(()=>{relief(sneak)}),
   PH.anim(.3,"Coming out",q=>{if(q>0)pl.g.visible=true}),PH.commit(()=>{})],
  onCancel:()=>{pl.g.visible=true;W.busy=0;return[]},onEnd:()=>{pl.g.visible=true;W.busy=0}});return null}
/* ---------- the sneak game, every frame ---------- */
/* ---------- the inspector walks around the room inspecting ---------- */
function clear(I,x,z,r){return !I.sol.some(q=>x+r>q[0]&&x-r<q[1]&&z+r>q[2]&&z-r<q[3])&&Math.abs(x)<I.w/2-.6&&Math.abs(z)<I.d/2-.6}
function seg(I,a,b){const n=Math.ceil(Math.hypot(b.x-a.x,b.z-a.z)/.25);for(let i=1;i<n;i++){const t=i/n;if(!clear(I,a.x+(b.x-a.x)*t,a.z+(b.z-a.z)*t,.3))return false}return true}
function patrol(I,W){if(!W.npc)return;const d0={x:W.door.x+(W.s>0?1:-1)*(W.door.z>-I.d/2+1.2?1.4:0),z:W.door.z+(W.door.z>-I.d/2+1.2?0:1.4)};
 const start=clear(I,d0.x,d0.z,.3)?d0:{x:W.ins.x,z:W.ins.z};let pts=[];for(let k=0;k<260&&pts.length<60;k++){const x=(Math.random()-.5)*(I.w-2.4),z=(Math.random()-.5)*(I.d-2.4);if(clear(I,x,z,.35))pts.push({x,z})}
 const path=[start];let last=start;for(let n=0;n<5;n++){const c=pts.filter(q=>Math.hypot(q.x-last.x,q.z-last.z)>1.8&&seg(I,last,q)).sort((a,b)=>Math.hypot(b.x-W.door.x,b.z-W.door.z)-Math.hypot(a.x-W.door.x,a.z-W.door.z));const q=c[Math.floor(Math.random()*Math.min(3,c.length))];if(!q)break;path.push(q);last=q}
 W.path=path.length>1?path:[start,{x:W.ins.x,z:W.ins.z}];W.wi=0;W.dir=1; /* walks the route out and back */W.pause=1.5;W.pos={x:start.x,z:start.z};W.look=W.watchAng;W.ins=W.pos;
 const e=I.npcs.find(n=>n.r===W.npc);if(e){e.ov=(n,t)=>{const r=n.r;if(W.moving){const q=Math.sin(t*6.5);humanPose(r,{hL:q*.45,hR:-q*.45,kL:.15+Math.max(0,-q)*.5,kR:.15+Math.max(0,q)*.5,aL:-q*.35,aR:q*.35})}else humanPose(r,{aL:-.25,aR:.25,eL:-1.4,eR:-1.4,hd:Math.sin(t*1.3)*.25,hy:Math.sin(t*.9)*.35})}}
 const i=I.sol.findIndex(q=>Math.abs((q[0]+q[1])/2-W.npc.g.position.x)<.01&&Math.abs((q[2]+q[3])/2-W.npc.g.position.z)<.01);if(i>=0)I.sol.splice(i,1)}
function step(I,dt){const W=I.wc;if(!W||!W.cone||MODE!==W.k)return;dt=Math.min(.1,dt||.016);
 /* walk the route; stop and look around at each point (longer at the toilet door) */
 if(W.path){if(W.pause>0){W.pause-=dt;W.moving=false;W.look+=Math.sin(performance.now()/600)*dt*1.2}
  else{const ni=W.wi+W.dir,tg=W.path[ni],dx=tg.x-W.pos.x,dz=tg.z-W.pos.z,dd=Math.hypot(dx,dz),sp=1.15*dt;W.moving=true;
   const want=Math.atan2(dx,dz);let df=Math.atan2(Math.sin(want-W.look),Math.cos(want-W.look));W.look+=df*Math.min(1,dt*6);
   if(dd<=sp){W.pos.x=tg.x;W.pos.z=tg.z;W.wi=ni;if(ni<=0||ni>=W.path.length-1)W.dir=-W.dir;W.pause=W.wi===0?2.2+Math.random()*1.5:.8+Math.random()*1.4}else{W.pos.x+=dx/dd*sp;W.pos.z+=dz/dd*sp}}
  W.npc.g.position.set(W.pos.x,0,W.pos.z);W.npc.g.rotation.y=W.look;W.watching=true}
 else{W.timer-=dt;if(W.timer<=0){W.watching=!W.watching;W.timer=W.watching?2.5+Math.random()*2:1.8+Math.random()*1.6}const want=W.watching?W.watchAng:W.awayAng;if(W.look===null)W.look=want;W.look+=(want-W.look)*Math.min(1,dt*5);if(W.npc&&W.npc.g)W.npc.g.rotation.y=W.look}
 W.cone.position.set(W.ins.x,.04,W.ins.z);W.cone.rotation.z=W.look-Math.PI/2;W.cone.material.opacity=.3;W.cone.visible=!allowed(W.k);
 if(allowed(W.k))return;const pn=document.getElementById("pn");if(!W.out&&pn&&pn.style.display!=="none")return; /* reading a menu: no catching */
 const px=PI.x,pz=PI.z,dd=Math.hypot(px-W.door.x,pz-W.door.z);
 /* reach the door unseen → you're in */
 if(W.busy)return; /* inside the toilet: nobody can see you */
 if(!W.out&&dd<.75&&!seen(W,px,pz)){W.out=true;useIt(true);return}
 const near=W.out?dd<2.6:dd<1.4;if(!near){if(W.out&&dd>=2.6){W.out=false;toast("😅 In and out. Nobody saw you!")}return}
 if(seen(W,px,pz))caught(W)}
function seen(W,x,z){const dx=x-W.ins.x,dz=z-W.ins.z,r=Math.hypot(dx,dz);if(r>R)return false;const a=Math.atan2(dx,dz);let df=a-W.look;df=Math.atan2(Math.sin(df),Math.cos(df));return Math.abs(df)<HALF} /* inside the red light, wherever it points */
function caught(W){W.out=false;const f=Math.min(FINE,Math.max(0,G.cash));G.cash-=f;G.mo=cl(G.mo-6);G.rep=cl(G.rep-1);cur=null;draw();
 toast("🚨 “Oya! Where you dey go?!” The inspector caught you. Fined "+nm(f)+" and thrown out.");exitInt();hud();save()}
/* ---------- customers: money spent inside a place today ---------- */
let lm=null,lc=0;function tick(){if(typeof G==="undefined"||!G||G.sel)return;if(MODE!==lm){lm=MODE;lc=G.cash;return}if(G.cash<lc&&VEN.includes(MODE)){G.cust=G.cust||{};G.cust[MODE]=day()}lc=G.cash}
/* ---------- add a toilet to every public building when it is built ---------- */
let ready=0;function init(){if(ready||typeof BUILD==="undefined")return;ready=1;VEN.forEach(k=>{const f=BUILD[k];if(typeof f!=="function")return;BUILD[k]=function(){const I=f.apply(this,arguments);try{add(I,k)}catch(e){console.warn("wc "+k,e)}return I}})}
/* pay toilet at the main market (called from foodstuff.js island stalls) */
function marketSpot(I,x,z){I.spot("Public toilet","🚻",x,z,()=>({t:"🚻 Public toilet",d:"Pay toilet. The attendant sits with a bucket of water and a small box for the money.",o:[["🚽 Use it · "+nm(100),"Bladder relief",()=>{if(G.cash<100)return "You need "+nm(100)+".";G.cash-=100;return useIt(false)},G.cash<100]]}),1)}
return{init,tick,allowed,marketSpot,VEN}})();
