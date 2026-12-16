/* Naija Hustle — public toilets and the toilet inspector.
   Every public place you can walk into gets a 🚻 toilet. Who may use it:
   - Airport and Tech Hub: everyone. Hospital and university: visitors too. Your company office: yours.
   - Office: staff. Hotel: guests (a night there today). Campus: students. Anyone who works at the place.
   - Everywhere else (restaurant, café, bank, supermarket, gym, club, showroom, car wash…): customers only —
     you count as a customer if you spent money inside today (G.cust[place] = day).
   Not allowed? The toilet inspector guards the door. Their eyes are a red light on the floor. When they look
   away, sneak to the door; you use the toilet and must walk away before they look back. Caught near the door
   while they're looking: ₦5,000 fine (or whatever cash you have) and you're thrown out.
   The main markets have a pay toilet (₦100). Booths are placed automatically in a free spot along a wall. */
const WC=(function(){
const nm=n=>"₦"+Math.round(n).toLocaleString("en-NG");
const VEN=["tech","office","super","resto","gym","club","campus","bank","airport","hospital","hotel","showroom","carwash","cafe","univ","hq"];
const FREE=["airport","tech","hospital","univ","hq"];
const FINE=5000,R=3.2,HALF=.62; /* cone radius, half-angle (rad) */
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
 const W={k,door:door0,ins,cone,npc,s:1,look:null,timer:2,watching:true,out:false};W.watchAng=Math.atan2(door0.x-ins.x-.3,door0.z-ins.z+1.2);W.awayAng=W.watchAng-2.3;I.wc=W;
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
 I.wc=W;
 I.spot("Toilet","🚻",door0.x+p.s*.2,door0.z,()=>view(k),.9);
 const t0=I.tick;I.tick=(t,dt)=>{t0&&t0(t,dt);step(I,dt)}}
function view(k){const ok=allowed(k);if(ok)return{t:"🚻 Toilet",d:FREE.includes(k)?"Free for everyone here.":"You're one of the "+why(k)+", so the inspector lets you in.",o:[["🚽 Use the toilet (5 min)","Bladder relief, wash your hands",()=>useIt(false)]]};
 return{t:"🚻 Toilet",d:"Toilet inspector: “Na only for "+why(k)+"! You buy anything?” 👀<br>Buy something here first, or wait for the inspector to look away (the red light turns away) and sneak to the door. Caught = "+nm(FINE)+" fine and you're out.",raw:1,o:[["OK","",()=>{cur=null;draw();return null}]]}}
function useIt(sneak){cur=null;draw();go({t:5/60},"");if(typeof LIFE!=="undefined"&&LIFE.toilet)LIFE.toilet();else G.bl=100;G.hy=Math.min(100,(G.hy||0)+2);
 toast(sneak?"🤫 You sneaked in and did your business. Now get out before the inspector looks back!":"🚽 Relief! Hands washed. Bladder 100.");hud();return null}
/* ---------- the sneak game, every frame ---------- */
function step(I,dt){const W=I.wc;if(!W||!W.cone||MODE!==W.k)return;dt=Math.min(.1,dt||.016);
 W.timer-=dt;if(W.timer<=0){W.watching=!W.watching;W.timer=W.watching?2.5+Math.random()*2:1.8+Math.random()*1.6}
 const want=W.watching?W.watchAng:W.awayAng;if(W.look===null)W.look=want;W.look+=(want-W.look)*Math.min(1,dt*5);
 W.cone.rotation.z=W.look-Math.PI/2;W.cone.material.opacity=W.watching?.32:.12;W.cone.visible=!allowed(W.k);if(W.npc&&W.npc.g)W.npc.g.rotation.y=W.look;
 if(allowed(W.k))return;const pn=document.getElementById("pn");if(!W.out&&pn&&pn.style.display!=="none")return; /* reading a menu: no catching */
 const px=PI.x,pz=PI.z,dd=Math.hypot(px-W.door.x,pz-W.door.z);
 /* reach the door unseen → you're in */
 if(!W.out&&dd<.75&&!seen(W,px,pz)){W.out=true;useIt(true);return}
 const near=W.out?dd<2.6:dd<1.6;if(!near){if(W.out&&dd>=2.6){W.out=false;toast("😅 You got away with it!")}return}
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
