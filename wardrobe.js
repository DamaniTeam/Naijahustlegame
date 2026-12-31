/* =====================================================================
   Naija Hustle — wardrobe.js · the wardrobe studio
   A full-screen dressing room: your character on the left (drag to turn), choices on the right.
   Mix and match tops, bottoms and fabrics, or pick a full traditional outfit; shoes, hats and glasses.
   Used when you create your player and at the wardrobe at home.
   Fabrics are drawn in code (Ankara, Adire, Aso-oke, lace, check, stripes, dots, denim).
   Loads before the main script and uses its globals lazily (OUT, OUTF, COLS, TCOLS, mkP, humanPose, npcAnim, G, L, MAP...).
   ===================================================================== */
const WARD=(()=>{
"use strict";
/* ---------- pieces ---------- */
const TOPS=[{k:"shirt",n:"T-shirt",i:"👕"},{k:"jersey",n:"Football jersey",i:"⚽"},{k:"long",n:"Long-sleeve shirt",i:"👔"},{k:"hoodie",n:"Hoodie",i:"🧥"},{k:"jacket",n:"Blazer & shirt",i:"🤵"},{k:"tunic",n:"Senator / kaftan top",i:"🥻"},{k:"buba",n:"Buba blouse",i:"👚",g:"f"}];
const BOTS=[{k:"trousers",n:"Trousers",i:"👖"},{k:"skirt",n:"Skirt",i:"👗",g:"f"},{k:"wrap",n:"Wrapper / maxi skirt",i:"🩱",g:"f"},{k:"tunic",n:"Long kaftan",i:"🥻"},{k:"robe",n:"Agbada robe",i:"🧣",g:"m"}];
const PATS=[{k:"plain",n:"Plain"},{k:"ankara",n:"Ankara"},{k:"ankara2",n:"Ankara swirl"},{k:"adire",n:"Adire"},{k:"asooke",n:"Aso-oke"},{k:"lace",n:"Lace"},{k:"stripes",n:"Stripes"},{k:"check",n:"Check"},{k:"dots",n:"Polka dots"},{k:"denim",n:"Denim"},{k:"george",n:"George"},{k:"kente",n:"Kente"}];
const SHOES=[[0xf2f2ee,"White trainers"],[0x1d1d1d,"Black"],[0x6b4226,"Brown leather"],[0xc8a27a,"Tan"],[0xb3261e,"Red"],[0x1c2a4a,"Navy"]];
const HATS=[{k:"none",n:"No hat",i:"✖️"},{k:"cap",n:"Cap",i:"🧢"},{k:"fila",n:"Fila",i:"🎩",g:"m"},{k:"gele",n:"Gele",i:"👑",g:"f"},{k:"beanie",n:"Beanie",i:"🧶"}];
const GLS=[{k:0,n:"No glasses",i:"✖️"},{k:1,n:"Glasses",i:"👓"},{k:2,n:"Sunglasses",i:"🕶️"}];
/* premium pieces and fabrics unlock when you own an outfit that uses them (index into OUT). Basics are always yours. */
const UNL={top_jacket:[4,13],top_tunic:[3,11],top_buba:[10],low_wrap:[10,12],low_tunic:[3],low_robe:[2],pat_ankara:[1,5,10],pat_ankara2:[1,5,10],pat_adire:[1,5,10,12],pat_asooke:[2,10,11],pat_george:[2,10,11,12],pat_kente:[2,10,11],pat_lace:[2,13,11],hat_fila:[2,11,3],hat_gele:[10,5]};
/* ---------- fabrics ---------- */
const FX={};const hx=c=>"#"+c.toString(16).padStart(6,"0");
function shade(c,f){const r=(c>>16)&255,g=(c>>8)&255,b=c&255,m=v=>Math.max(0,Math.min(255,Math.round(v*f)));return "rgb("+m(r)+","+m(g)+","+m(b)+")"}
const lum=c=>(((c>>16)&255)*.3+((c>>8)&255)*.59+(c&255)*.11);
function draw(k,c,q,S){const bs=hx(c),hi=lum(c)>150?"#1f2937":"#fdf6e3",ac=["#f6b800","#e4572e","#1b998b","#ffffff","#7b2cbf"];q.fillStyle=bs;q.fillRect(0,0,S,S);
 if(k==="ankara2"){for(let i=0;i<3;i++)for(let j=0;j<3;j++){const x=i*S/3+S/6,y=j*S/3+S/6;for(let r=S/7;r>2;r-=S/28){q.strokeStyle=ac[(i+j+Math.round(r))%5];q.lineWidth=S/48;q.beginPath();q.arc(x,y,r,0,7);q.stroke()}
   q.fillStyle=ac[(i*2+j)%5];for(let a=0;a<6;a++){q.beginPath();q.ellipse(x+Math.cos(a)*S/5.2,y+Math.sin(a)*S/5.2,S/40,S/16,a,0,7);q.fill()}}}
 else if(k==="adire"){q.fillStyle="#1e2f6b";q.fillRect(0,0,S,S);q.globalAlpha=.25;q.fillStyle=bs;q.fillRect(0,0,S,S);q.globalAlpha=1;for(let i=0;i<4;i++)for(let j=0;j<4;j++){const x=i*S/4+S/8,y=j*S/4+S/8;q.strokeStyle="#dfe7ff";q.lineWidth=S/60;q.beginPath();q.arc(x,y,S/12,0,7);q.stroke();q.fillStyle="#dfe7ff";q.beginPath();q.arc(x,y,S/40,0,7);q.fill();
   for(let a=0;a<8;a++){q.beginPath();q.arc(x+Math.cos(a*.785)*S/7.5,y+Math.sin(a*.785)*S/7.5,S/90,0,7);q.fill()}}}
 else if(k==="asooke"){for(let y=0;y<S;y+=S/16){q.fillStyle=(y/(S/16))%4===0?"#d4a017":(y/(S/16))%2?shade(c,.75):bs;q.fillRect(0,y,S,S/16)}q.globalAlpha=.18;for(let x=0;x<S;x+=3){q.fillStyle=x%6?"#000":"#fff";q.fillRect(x,0,1,S)}q.globalAlpha=1;
   for(let i=0;i<8;i++){q.fillStyle="#d4a017";q.fillRect(i*S/8+S/32,S/2-S/40,S/16,S/20)}}
 else if(k==="lace"){q.fillStyle=shade(c,1.08);q.fillRect(0,0,S,S);q.strokeStyle=lum(c)>170?"rgba(120,90,60,.45)":"rgba(255,255,255,.55)";q.lineWidth=S/90;for(let i=0;i<5;i++)for(let j=0;j<5;j++){const x=i*S/5+(j%2)*S/10,y=j*S/5;for(let a=0;a<5;a++){q.beginPath();q.ellipse(x+Math.cos(a*1.257)*S/22,y+Math.sin(a*1.257)*S/22,S/40,S/70,a*1.257,0,7);q.stroke()}q.beginPath();q.arc(x,y,S/60,0,7);q.stroke()}}
 else if(k==="stripes"){for(let y=0;y<S;y+=S/8){q.fillStyle=hi;q.globalAlpha=.85;q.fillRect(0,y,S,S/24)}q.globalAlpha=1}
 else if(k==="check"){q.globalAlpha=.42;q.fillStyle=hi;for(let i=0;i<S;i+=S/8){q.fillRect(i,0,S/16,S);q.fillRect(0,i,S,S/16)}q.globalAlpha=1}
 else if(k==="dots"){q.fillStyle=hi;for(let i=0;i<8;i++)for(let j=0;j<8;j++){q.beginPath();q.arc(i*S/8+(j%2)*S/16+S/32,j*S/8+S/16,S/40,0,7);q.fill()}}
 else if(k==="denim"){q.fillStyle="#3b5b86";q.fillRect(0,0,S,S);for(let i=0;i<S*8;i++){q.fillStyle=Math.random()<.5?"rgba(255,255,255,.12)":"rgba(10,20,40,.2)";q.fillRect(Math.random()*S,Math.random()*S,1+Math.random()*2,1)}}
 else if(k==="ankara"){for(let i=0;i<4;i++)for(let j=0;j<4;j++){const x=i*S/4+S/8,y=j*S/4+S/8;q.fillStyle=ac[(i+j)%4];q.beginPath();q.arc(x,y,S/12,0,7);q.fill();q.fillStyle=bs;q.beginPath();q.arc(x,y,S/26,0,7);q.fill();q.strokeStyle=ac[(i+j+2)%4];q.lineWidth=S/40;q.beginPath();q.moveTo(x-S/8,y-S/8);q.lineTo(x,y-S/16);q.lineTo(x+S/8,y-S/8);q.stroke()}}}
function tex(k,c){if(typeof FAB!=="undefined")return FAB.tex(k,c);const key=k+c;if(FX[key])return FX[key];const v=document.createElement("canvas");v.width=v.height=128;draw(k,c,v.getContext("2d"),128);const t=new THREE.CanvasTexture(v);t.encoding=THREE.sRGBEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;
 t.repeat.set(k==="stripes"||k==="asooke"?.6:k==="denim"?1:.18,k==="stripes"||k==="asooke"?.6:k==="denim"?1:.18);FX[key]=t;return t}
function swatch(k,c){if(typeof FAB!=="undefined")return FAB.swatch(k,c);const v=document.createElement("canvas");v.width=v.height=48;draw(k,c,v.getContext("2d"),48);return v.toDataURL()}
/* garments: lift tops a little over bottoms (no jagged hem where they meet) and give plain cloth a weave */
const INF={top:.009,low:.005,hood:.01};
function fit(m,n){const g=m.geometry,isTop=n==="shirt"||n.startsWith("top_"),isLow=n.startsWith("low_"),amt=isTop?INF.top:isLow?INF.low:n==="hood"?INF.hood:0;
 if(amt&&!g.userData.nhInfl&&g.attributes.normal){const p=g.attributes.position,no=g.attributes.normal;for(let i=0;i<p.count;i++){p.setXYZ(i,p.getX(i)+no.getX(i)*amt,p.getY(i)+no.getY(i)*amt,p.getZ(i)+no.getZ(i)*amt)}p.needsUpdate=true;g.userData.nhInfl=1}
 /* waistbands sit under the tops: pull the top 14 cm of trousers / wrappers / skirts in a little */
 if((n==="trousers"||isLow)&&!g.userData.nhWaist&&g.attributes.normal){g.computeBoundingBox();const top=g.boundingBox.max.y,p=g.attributes.position,no=g.attributes.normal;
  for(let i=0;i<p.count;i++){const y=p.getY(i),k=Math.max(0,Math.min(1,(y-(top-.14))/.06))*.013;if(k)p.setXYZ(i,p.getX(i)-no.getX(i)*k,y-no.getY(i)*k,p.getZ(i)-no.getZ(i)*k)}p.needsUpdate=true;g.userData.nhWaist=1}
 if(typeof FAB!=="undefined"&&(isTop||isLow||n==="trousers"||n==="hood")){const kk=m.material.map?null:(n==="shirt"||n==="top_hoodie"||n==="hood"?"knit":"plain");if(!m.material.map){m.material.map=FAB.tex(kk,0xffffff);m.material.needsUpdate=true}FAB.tri(m.material,(m.material.map&&m.material.map.__k)||kk||"plain")}}
/* paint one garment mesh */
function fab(m,k,c){m.material.map=null;k=k||"plain";if(k==="plain")m.material.color.copy(lin(c));else m.material.color.set(0xffffff);
 if(typeof FAB!=="undefined"){m.material.map=k==="plain"?FAB.tex("plain",0xffffff):tex(k,c);FAB.tri(m.material,k)}else if(k!=="plain")m.material.map=tex(k,c);
 m.material.needsUpdate=true;if(m.material.normalScale)m.material.normalScale.set(.35,.35);m.material.roughness=k==="lace"?.55:.85}
/* mix-and-match look → which meshes show (for mkP) */
function spec(o){const tp=o.tp||"shirt",bt=o.bt||"trousers";return{top:tp==="shirt"||tp==="jersey"?undefined:tp,jersey:tp==="jersey",hood:tp==="hoodie",low:bt==="trousers"?undefined:bt,noTr:bt==="skirt"||bt==="wrap",tie:tp==="jacket"&&o.tie!==0}}
/* hats and glasses on the head bone */
/* where the eyes are, in head-bone space (from the eyes mesh in the rest pose) */
function eyesAt(r){if(r._eyes)return r._eyes;let c=null;r.g.updateMatrixWorld(true);r.g.traverse(m=>{if(c||!m.isMesh)return;if(partOf(m)==="eyes"){const g=m.geometry;g.computeBoundingBox();c=g.boundingBox.getCenter(new THREE.Vector3()).applyMatrix4(m.matrixWorld)}});
 r._eyes=c?r.B.head.worldToLocal(c.clone()):new THREE.Vector3(0,.07,.09);return r._eyes}
/* gele: a stiff head-tie — a snug wrap over the head and a fan of pleats standing up at the back */
function gele(r,map){const e=eyesAt(r),B=r.B,m=new THREE.MeshStandardMaterial({map,roughness:.55,metalness:.05,side:THREE.DoubleSide}),g=new THREE.Group();g.name="gele";
 if(typeof FAB!=="undefined"&&map&&map.__k)FAB.tri(m,map.__k);
 const cx=0,cy=e.y+.03,cz=e.z-.095;
 const cap=new THREE.Mesh(new THREE.SphereGeometry(.12,22,14,0,6.283,0,1.7),m);cap.position.set(cx,cy-.01,cz);cap.scale.set(1.1,1.02,1.15);cap.rotation.x=-.3;g.add(cap);
 /* pleats stand around the back half of the head like a fan, the tallest at the back */
 const N=11;for(let i=0;i<N;i++){const k=i/(N-1)*2-1,th=k*1.75,H=.15-Math.abs(k)*.055,p=new THREE.Mesh(new THREE.SphereGeometry(H,14,8,0,Math.PI,0,Math.PI/2),m);
  p.position.set(cx+Math.sin(th)*.085,cy+.07-Math.abs(k)*.035,cz-Math.cos(th)*.085);p.rotation.order="YXZ";p.rotation.set(-.35-Math.abs(k)*.25,th,0);p.scale.set(.85,1.3,.22);g.add(p)}
 const knot=new THREE.Mesh(new THREE.SphereGeometry(.03,10,8),m);knot.position.set(cx+.1,cy,cz-.06);g.add(knot);
 g.traverse(x=>{if(x.isMesh)x.castShadow=true});B.head.add(g);return g}
function extras(r,o,col){extras0(r,o,col);if(typeof GARM!=="undefined")try{GARM.apply(r,o)}catch(e){console.warn("GARM",e)}}
function extras0(r,o,col){const B=r.B,fem=!!o.fem;
 if(o.hat==="cap"||o.hat==="beanie"){const cm=new THREE.MeshLambertMaterial({color:lin(o.hat==="beanie"?0x2b2b2b:col),side:THREE.DoubleSide});const c=new THREE.Mesh(new THREE.SphereGeometry(o.hat==="beanie"?.118:.112,16,10,0,6.3,0,o.hat==="beanie"?1.5:1.35),cm);const ee=eyesAt(r);c.position.set(0,ee.y+.075,ee.z-.1);c.scale.set(1,o.hat==="beanie"?1.05:.95,1.08);B.head.add(c);
  if(o.hat==="cap"){const br=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.01,16,1,false,0,Math.PI),cm);br.rotation.y=-Math.PI/2;br.position.set(0,ee.y+.1,ee.z-.03);br.rotation.x=.12;B.head.add(br)}}
 if(o.hat==="fila"){const fm=new THREE.MeshLambertMaterial({map:tex(o.hatp||"asooke",col)});const e=eyesAt(r),f=new THREE.Mesh(new THREE.CylinderGeometry(.112,.108,.1,18),fm);f.position.set(-.012,e.y+.115,e.z-.1);f.rotation.z=.22;B.head.add(f);const t2=new THREE.Mesh(new THREE.SphereGeometry(.112,18,8,0,6.3,0,1.2),fm);t2.position.set(-.035,e.y+.16,e.z-.1);t2.rotation.z=.5;t2.scale.set(1,.45,1);B.head.add(t2)}
 if(o.hat==="gele")gele(r,tex(o.hatp||"asooke",col));
 if(o.gl){const fr=new THREE.MeshStandardMaterial({color:o.gl===2?0x111111:0x3a2a1a,roughness:.4,metalness:.3}),ln=new THREE.MeshStandardMaterial({color:o.gl===2?0x0b0b0b:0xcfe6f2,transparent:true,opacity:o.gl===2?.92:.25,roughness:.05,metalness:.2});
  const g=new THREE.Group(),e=eyesAt(r);g.position.set(0,e.y+.004,e.z+.03);[-1,1].forEach(s=>{const rim=new THREE.Mesh(new THREE.TorusGeometry(.024,.0035,6,18),fr);rim.position.set(s*.033,0,0);g.add(rim);const lz=new THREE.Mesh(new THREE.CircleGeometry(.023,18),ln);lz.position.set(s*.033,0,.001);g.add(lz);const arm=new THREE.Mesh(new THREE.BoxGeometry(.004,.004,.1),fr);arm.position.set(s*.058,.003,-.05);g.add(arm)});
  const br=new THREE.Mesh(new THREE.BoxGeometry(.02,.004,.004),fr);g.add(br);B.head.add(g)}}
const fem=l=>l.fem?"f":"m";
const okG=(x,l)=>!x.g||x.g===fem(l);
/* ---------- ownership ---------- */
let MODE="home",W=null,BACK=null,orig=null,onDone=null;
function own(key){if(MODE==="create")return true;if(G.ownP&&G.ownP.includes(key))return true;const req=UNL[key];if(!req)return true;const o=(typeof MAP!=="undefined")?MAP.owned():[];return req.some(i=>o.includes(i))}
/* turn an old full outfit into mix-and-match pieces when you start mixing */
function fromOutfit(l){const ot=OUT[l.out]||{};l.mx=1;l.tp=ot.top||(ot.hood?"hoodie":"shirt");if(ot.top==="hoodie")l.tp="hoodie";l.bt=ot.low||"trousers";l.tpp=ot.tex?"ankara":ot.stripes?"stripes":"plain";l.btp=ot.lowTex?"ankara":ot.denim?"denim":"plain";if(l.bt==="robe"&&!l.tp)l.tp="tunic"}
/* ---------- the studio: its own small renderer on the left ---------- */
let RW=null,SC=null,CAM=null,PR=null,rot=.35,zoom=0,dragX=null,raf=0;
function studio(){if(SC)return;SC=new THREE.Scene();const bg=KIT.cv(16,256,(q,w,h)=>{const g=q.createLinearGradient(0,0,0,h);g.addColorStop(0,"#f6efe3");g.addColorStop(.6,"#ead9c0");g.addColorStop(1,"#c9b293");q.fillStyle=g;q.fillRect(0,0,w,h)});SC.background=bg;
 SC.add(new THREE.HemisphereLight(0xfff6ea,0xb79b7a,.85));const key=new THREE.DirectionalLight(0xfff1dc,.95);key.position.set(1.6,3.2,2.6);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.bias=-.0008;Object.assign(key.shadow.camera,{left:-1.5,right:1.5,top:2.2,bottom:-.5,near:.5,far:8});SC.add(key);
 const rim=new THREE.DirectionalLight(0xd6e6ff,.45);rim.position.set(-2,2.4,-2.4);SC.add(rim);
 const floor=new THREE.Mesh(new THREE.CircleGeometry(1.3,48),new THREE.MeshStandardMaterial({color:0xd8c3a2,roughness:.7}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;SC.add(floor);
 const ring=new THREE.Mesh(new THREE.RingGeometry(1.26,1.32,64),new THREE.MeshBasicMaterial({color:0xb8925a}));ring.rotation.x=-Math.PI/2;ring.position.y=.002;SC.add(ring);
 /* a clothes rail and a mirror frame in the background, softly out of focus */
 const wood=new THREE.MeshStandardMaterial({color:0x8a5a33,roughness:.6});const mr=new THREE.Mesh(new THREE.BoxGeometry(.9,2.0,.05),wood);mr.position.set(-1.25,1.0,-1.6);SC.add(mr);const gl=new THREE.Mesh(new THREE.PlaneGeometry(.78,1.86),new THREE.MeshStandardMaterial({color:0xcfdde4,roughness:.08,metalness:.6}));gl.position.set(-1.25,1.0,-1.57);SC.add(gl);
 const rail=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,1.3,8),new THREE.MeshStandardMaterial({color:0x9aa1a7,metalness:.6,roughness:.3}));rail.rotation.z=Math.PI/2;rail.position.set(1.25,1.75,-1.5);SC.add(rail);
 [0xe07a1f,0x1c2a4a,0x0b6b3a,0x8e2c48,0xf2ead8].forEach((c,i)=>{const h=new THREE.Mesh(new THREE.BoxGeometry(.05,.7,.4),new THREE.MeshStandardMaterial({map:i%2?tex("ankara",c):null,color:i%2?0xffffff:c,roughness:.9}));h.position.set(.8+i*.22,1.36,-1.5);SC.add(h)});
 CAM=new THREE.PerspectiveCamera(30,.5,.1,30)}
function rebuild(){if(PR&&PR.g.parent)PR.g.parent.remove(PR.g);PR=mkP(W,SC);PR.g.rotation.y=rot}
function size(){const c=document.getElementById("wdC");if(!c||!RW)return;const r=c.parentElement.getBoundingClientRect();RW.setPixelRatio(Math.min(2,window.devicePixelRatio||1));RW.setSize(r.width,r.height,false);CAM.aspect=r.width/r.height;CAM.updateProjectionMatrix()}
function frame(){if(!ON)return;raf=requestAnimationFrame(frame);if(!PR)return;const t=performance.now()/1000;npcAnim(PR,"idle",t,0);PR.g.rotation.y+=((rot)-PR.g.rotation.y)*.2;
 const vf=CAM.fov*Math.PI/360,dFit=Math.max(1.05/Math.tan(vf),.46/(Math.tan(vf)*CAM.aspect))+.25,fz=zoom?{p:[0,1.6,1.45],t:[0,1.56,0]}:{p:[0,.95,dFit],t:[0,.9,0]};CAM.position.lerp(new THREE.Vector3(...fz.p),.15);CAM.userData.t=(CAM.userData.t||new THREE.Vector3(0,.9,0)).lerp(new THREE.Vector3(...fz.t),.15);CAM.lookAt(CAM.userData.t);RW.render(SC,CAM)}
/* ---------- UI ---------- */
let ON=false,TAB="tops";
const css=`#wd .trw{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px}#wd .ts{display:flex;flex-direction:column;align-items:center;gap:2px;background:none;border:0;padding:2px;color:inherit;font:inherit}#wd .ts i{width:30px;height:30px;border-radius:50%;border:2px solid #0002;display:block}#wd .ts[aria-pressed=true] i{outline:3px solid #008751;outline-offset:1px}#wd .ts small{font-size:9px}
#wd{position:fixed;top:0;left:0;width:100vw;height:100vh;height:100dvh;max-width:100vw;z-index:60;display:flex;background:#1b1626;font-family:inherit;color:#f4ead6}
#wd .wl{position:relative;flex:0 0 44%;min-width:150px;overflow:hidden;background:#efe4d2;touch-action:none}#wd canvas{width:100%;height:100%;display:block}
#wd .wb{position:absolute;left:8px;right:8px;bottom:12px;display:flex;flex-direction:column;gap:6px}#wd .wb button{border:0;border-radius:14px;padding:11px 8px;font-weight:700;font-size:15px}
#wd .ok{background:#e8c547;color:#2a1d07}#wd .cx{background:rgba(40,30,20,.65);color:#fff;font-size:13px!important;padding:8px!important}
#wd .wz{position:absolute;top:10px;left:8px;display:flex;gap:6px}#wd .wz button{border:0;border-radius:12px;background:rgba(40,30,20,.6);color:#fff;font-size:12px;padding:7px 9px}
#wd .wr{flex:1;display:flex;flex-direction:column;min-width:0;overflow:hidden;background:#241d33}#wd .wt{display:flex;gap:4px;padding:8px 6px 6px;background:#2d2540;overflow-x:auto}
#wd .wt button{flex:1 1 0;min-width:0;border:0;border-radius:12px;padding:6px 2px 5px;background:#3a3150;color:#e9dfc9;font-size:19px;line-height:1.1}#wd .wt button small{display:block;font-size:9.5px;margin-top:2px}
#wd .wt button[aria-pressed=true]{background:#e8c547;color:#2a1d07}
#wd .wp{flex:1;overflow-y:auto;overflow-x:hidden;padding:8px 9px 16px}#wd h4{margin:10px 2px 6px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#d9c48f}
#wd .gr{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:7px}#wd .cd{position:relative;border:2px solid transparent;border-radius:14px;background:#f6efe3;color:#2a1d07;padding:9px 4px 7px;text-align:center;font-size:12px;font-weight:600;line-height:1.15}
#wd .cd b{display:block;font-size:26px;margin-bottom:3px}#wd .cd[aria-pressed=true]{border-color:#e8c547;box-shadow:0 0 0 2px #e8c547 inset;background:#fff8e6}#wd .cd.lk{opacity:.45}#wd .cd .lkb{position:absolute;top:4px;right:6px;font-size:12px}
#wd .pt{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}#wd .pt button{border:2px solid transparent;border-radius:10px;padding:0;overflow:hidden;background:none;position:relative;aspect-ratio:1}#wd .pt img{width:100%;height:100%;display:block}
#wd .pt button[aria-pressed=true]{border-color:#e8c547}#wd .pt span{position:absolute;left:0;right:0;bottom:0;font-size:8.5px;background:rgba(0,0,0,.55);color:#fff;padding:1px 0}#wd .pt button.lk{opacity:.4}
#wd .wsw{display:flex;flex-wrap:wrap;gap:6px}#wd .wsw button{width:30px;height:30px;min-width:0;padding:0;border-radius:50%;border:2px solid rgba(255,255,255,.25)}#wd .wsw button[aria-pressed=true]{border-color:#e8c547;box-shadow:0 0 0 2px #e8c547}
#wd .nt{font-size:11.5px;color:#cbbfa6;margin:8px 2px 0}#wd .sum{font-size:11.5px;color:#cbbfa6;padding:6px 10px;border-top:1px solid #3a3150}`;
function card(lbl,ic,on,lock,data){return '<button class="cd'+(lock?' lk':'')+'" aria-pressed="'+on+'" '+data+'><b>'+ic+'</b>'+lbl+(lock?'<span class="lkb">🔒</span>':'')+'</button>'}
function patRow(attr,cur,col,isTop){const list=PATS.filter(p=>p.k!=="denim"||!isTop||true);return '<div class="pt">'+list.map(p=>{const lk=!own("pat_"+p.k);return '<button '+attr+'="'+p.k+'" aria-pressed="'+(cur===p.k)+'"'+(lk?' class="lk"':'')+'><img alt="" src="'+swatch(p.k,col)+'"><span>'+(lk?"🔒 ":"")+p.n+'</span></button>'}).join("")+'</div>'}
function swRow(attr,list,cur){return '<div class="wsw">'+list.map((c,i)=>'<button '+attr+'="'+i+'" aria-pressed="'+(i===cur)+'" aria-label="colour '+(i+1)+'" style="background:'+hx(c)+'"></button>').join("")+'</div>'}
function body(){const l=W,f=fem(l);let h="";
 if(TAB==="tops"){h+='<h4>Tops</h4><div class="gr">'+TOPS.filter(x=>okG(x,l)).map(x=>card(x.n,x.i,l.mx&&l.tp===x.k,!own("top_"+x.k),'data-top="'+x.k+'"')).join("")+'</div>';
  if(l.mx&&l.tp==="jacket")h+='<h4>Tie</h4><div class="gr">'+card("With tie","👔",l.tie!==0,false,'data-tie="1"')+card("No tie","✖️",l.tie===0,false,'data-tie="0"')+'</div>';
  if(l.mx&&typeof GARM!=="undefined"){const cs=GARM.CUTS[l.tp]||[];if(cs.length>1)h+='<h4>Style</h4><div class="gr">'+cs.map(([k,n])=>card(n,"✂️",(l.cut||cs[0][0])===k,false,'data-cut="'+k+'"')).join("")+'</div>';
   if(["tunic","buba","jacket","hoodie","jersey"].includes(l.tp)||l.bt==="robe")h+='<h4>'+(l.tp==="jacket"?"Lapels":l.tp==="hoodie"?"Strings":"Trim & embroidery")+'</h4><div class="trw">'+GARM.TRIMS.map((t,i)=>'<button class="ts" aria-pressed="'+((l.trim||0)===i)+'" data-trim="'+i+'" title="'+t.n+'"><i style="background:'+(typeof t.k==="number"?hx(t.k):t.k==="none"?"repeating-linear-gradient(45deg,#ddd 0 4px,#fff 4px 8px)":"linear-gradient(135deg,"+hx(COLS[l.col]||0)+" 50%,#0008 50%)")+'"></i><small>'+t.n+'</small></button>').join("")+'</div>';
   if(l.tp==="jersey")h+='<h4>Number</h4><div class="gr">'+[7,9,10,11,23].map(n=>card("No. "+n,"🔢",(l.jn!=null?l.jn:10)===n,false,'data-jn="'+n+'"')).join("")+'</div>'}
  h+='<h4>Fabric</h4>'+patRow("data-tpp",l.mx?l.tpp:"",COLS[l.col]!==undefined?COLS[l.col]:0x8e2c48,true)+'<h4>Colour</h4>'+swRow("data-col",COLS,l.col)}
 else if(TAB==="bots"){h+='<h4>Bottoms</h4><div class="gr">'+BOTS.filter(x=>okG(x,l)).map(x=>card(x.n,x.i,l.mx&&l.bt===x.k,!own("low_"+x.k),'data-bot="'+x.k+'"')).join("")+'</div>';
  if(l.mx&&typeof GARM!=="undefined"){const ls=GARM.LENS[l.bt||"trousers"];if(ls)h+='<h4>Length</h4><div class="gr">'+ls.map(([k,n])=>card(n,k==="shorts"?"🩳":"📏",(l.len||"long")===k,false,'data-len="'+k+'"')).join("")+'</div>'}
  const pc=TCOLS[l.pcol!==undefined?l.pcol:(l.fem?0:1)];h+='<h4>Fabric</h4>'+patRow("data-btp",l.mx?l.btp:"",pc,false)+'<h4>Colour</h4>'+swRow("data-pcol",TCOLS,l.pcol!==undefined?l.pcol:(l.fem?0:1))}
 else if(TAB==="outfits"){h+='<h4>Full outfits</h4><div class="gr">'+OUTF[f].map(i=>{const o=OUT[i],lk=MODE!=="create"&&!MAP.owned().includes(i);return card(o.n,ICO[i]||"👗",!l.mx&&l.out===i,lk,'data-out="'+i+'"')}).join("")+'</div><h4>Colour</h4>'+swRow("data-col",COLS,l.col)+
  '<p class="nt">'+(MODE==="create"?"Pick a full outfit, or mix your own in Tops and Bottoms.":"🔒 Buy more at the Boutique, Balogun Market or the okrika seller.")+'</p>'}
 else if(TAB==="shoes"){h+='<h4>Shoes</h4><div class="gr">'+SHOES.map((s,i)=>'<button class="cd" aria-pressed="'+((l.shc||0)===i)+'" data-shc="'+i+'"><b><span style="display:inline-block;width:34px;height:20px;border-radius:10px 14px 6px 6px;background:'+hx(s[0])+';border:1px solid #0003"></span></b>'+s[1]+'</button>').join("")+'</div>'}
 else if(TAB==="extras"){h+='<h4>Hats</h4><div class="gr">'+HATS.filter(x=>okG(x,l)).map(x=>card(x.n,x.i,(l.hat||"none")===x.k,!own("hat_"+x.k),'data-hat="'+x.k+'"')).join("")+'</div>';
  if(l.hat==="fila"||l.hat==="gele")h+='<h4>Hat fabric</h4>'+patRow("data-hatp",l.hatp||"asooke",COLS[l.col],true);
  h+='<h4>Jewellery</h4><div class="gr">'+[[0,"No beads","✖️"],[1,"Coral beads","📿"],[3,"Two strands","📿"],[2,"Gold chain","⛓️"]].map(([v,n,i])=>card(n,i,(l.bead||0)===v,false,'data-bead="'+v+'"')).join("")+card(l.ear?"Earrings on":"Earrings","💍",!!l.ear,false,'data-ear="'+(l.ear?0:1)+'"')+card(l.watch?"Watch on":"Wristwatch","⌚",!!l.watch,false,'data-watch="'+(l.watch?0:1)+'"')+'</div>';
  h+='<h4>Glasses</h4><div class="gr">'+GLS.map(x=>card(x.n,x.i,(l.gl||0)===x.k,false,'data-gl="'+x.k+'"')).join("")+'</div>';
  if(MODE==="home"&&typeof JUMIA!=="undefined"){const t=JUMIA.ironItem();if(t)h+='<h4>Laundry</h4><button class="cd" style="width:100%" data-iron="1"'+(t[3]?' disabled':'')+'><b>🧺</b>'+t[0]+'<br><small>'+(t[1]||"")+'</small></button>'}}
 return h}
const ICO={0:"👕",1:"🟧",2:"🧣",3:"🥻",4:"🤵",5:"👗",6:"⚽",7:"👟",8:"👖",9:"🧥",10:"👚",11:"🥻",12:"👗",13:"👩‍💼"};
function summary(){const l=W;if(!l.mx)return "Wearing: "+((OUT[l.out]||{}).n||"");const t=TOPS.find(x=>x.k===l.tp),b=BOTS.find(x=>x.k===l.bt),p=k=>k&&k!=="plain"?(PATS.find(x=>x.k===k)||{}).n+" ":"";return "Wearing: "+p(l.tpp)+(t?t.n.toLowerCase():"")+" + "+p(l.btp)+(b?b.n.toLowerCase():"")}
function render(){const el=document.getElementById("wdP");if(!el)return;const y=el.scrollTop;el.innerHTML=body();el.scrollTop=y;document.getElementById("wdS").textContent=summary();
 document.querySelectorAll("#wd .wt button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.tab===TAB))}
function msg(t){if(typeof toast==="function")toast(t)}
function click(e){const b=e.target.closest("button");if(!b)return;const l=W,d=b.dataset;
 if(d.tab){TAB=d.tab;render();document.getElementById("wdP").scrollTop=0;return}
 if(b.classList.contains("lk")){msg("🔒 You don't own this yet. Buy it at the Boutique or Balogun Market.");return}
 if(d.top){if(!l.mx)fromOutfit(l);l.tp=d.top;l.cut=undefined;if(l.tp==="tunic"&&l.tpp==="denim")l.tpp="plain"}
 else if(d.bot){if(!l.mx)fromOutfit(l);l.bt=d.bot;l.len=undefined}
 else if(d.tpp){if(!l.mx)fromOutfit(l);l.tpp=d.tpp}else if(d.btp){if(!l.mx)fromOutfit(l);l.btp=d.btp}
 else if(d.col!=null)l.col=+d.col;else if(d.pcol!=null)l.pcol=+d.pcol;else if(d.out!=null){l.mx=0;l.out=+d.out}
 else if(d.cut){l.cut=d.cut}else if(d.trim!=null)l.trim=+d.trim;else if(d.jn!=null)l.jn=+d.jn;else if(d.len){l.len=d.len}else if(d.bead!=null)l.bead=+d.bead;else if(d.ear!=null)l.ear=+d.ear;else if(d.watch!=null)l.watch=+d.watch;
 else if(d.shc!=null)l.shc=+d.shc;else if(d.hat){l.hat=d.hat==="none"?undefined:d.hat}else if(d.hatp)l.hatp=d.hatp;else if(d.gl!=null)l.gl=+d.gl;else if(d.tie!=null)l.tie=+d.tie;
 else if(d.iron){const t=JUMIA.ironItem();if(t&&t[2]){const r=t[2]();if(typeof r==="string"&&r)msg(r)}render();return}
 else return;rebuild();render()}
function open(mode,look,done){MODE=mode;orig=JSON.parse(JSON.stringify(look));W=look;onDone=done||null;ON=true;studio();
 if(!document.getElementById("wdCss")){const s=document.createElement("style");s.id="wdCss";s.textContent=css;document.head.appendChild(s)}
 const d=document.createElement("div");d.id="wd";d.innerHTML='<div class="wl"><canvas id="wdC"></canvas><div class="wz"><button data-z="1">🔍 Face</button><button data-r="1">↻ Turn</button></div><div class="wb"><button class="ok" id="wdOk">✓ '+(mode==="create"?"Save look":"Done")+'</button><button class="cx" id="wdX">Cancel</button></div></div>'+
  '<div class="wr"><div class="wt">'+[["tops","👕","Tops"],["bots","👖","Bottoms"],["outfits","👗","Outfits"],["shoes","👟","Shoes"],["extras","🧢","Extras"]].map(t=>'<button data-tab="'+t[0]+'" aria-pressed="'+(t[0]===TAB)+'">'+t[1]+'<small>'+t[2]+'</small></button>').join("")+'</div><div class="wp" id="wdP"></div><div class="sum" id="wdS"></div></div>';
 document.body.appendChild(d);d.querySelector(".wr").addEventListener("click",click);
 const cv=document.getElementById("wdC");if(!RW){RW=new THREE.WebGLRenderer({canvas:cv,antialias:true});RW.outputEncoding=THREE.sRGBEncoding;RW.toneMapping=THREE.ACESFilmicToneMapping;RW.toneMappingExposure=1.05;RW.shadowMap.enabled=true;RW.shadowMap.type=THREE.PCFSoftShadowMap}
 else{/* reuse the renderer with the new canvas element */const old=RW.domElement;cv.replaceWith(old);old.id="wdC"}
 const wl=d.querySelector(".wl");wl.addEventListener("pointerdown",e=>{if(e.target.closest("button"))return;dragX=e.clientX;wl.setPointerCapture(e.pointerId)});wl.addEventListener("pointermove",e=>{if(dragX==null)return;rot+=(e.clientX-dragX)*.012;dragX=e.clientX});wl.addEventListener("pointerup",()=>{dragX=null});
 d.querySelector("[data-z]").onclick=e=>{zoom=zoom?0:1;e.target.textContent=zoom?"🧍 Full body":"🔍 Face"};d.querySelector("[data-r]").onclick=()=>{rot+=Math.PI/2};
 document.getElementById("wdOk").onclick=()=>close(true);document.getElementById("wdX").onclick=()=>close(false);
 rot=.35;zoom=0;rebuild();setTimeout(size,0);window.addEventListener("resize",size);render();cancelAnimationFrame(raf);frame()}
function close(save){ON=false;cancelAnimationFrame(raf);window.removeEventListener("resize",size);const d=document.getElementById("wd");if(d){const c=RW&&RW.domElement;if(c&&c.parentElement)c.parentElement.removeChild(c);d.remove()}
 if(PR&&PR.g.parent)PR.g.parent.remove(PR.g);PR=null;
 if(!save){for(const k in W)delete W[k];Object.assign(W,orig)}
 else{/* remember premium pieces you chose while creating, so they stay unlocked */if(MODE==="create"){const s=new Set(W.ownP||[]);if(W.mx){s.add("top_"+W.tp);s.add("low_"+W.bt);s.add("pat_"+W.tpp);s.add("pat_"+W.btp)}if(W.hat)s.add("hat_"+W.hat);if(W.hatp)s.add("pat_"+W.hatp);W.ownP=[...s]}}
 if(onDone)onDone(save)}
return{open,close,fab,fit,gele,spec,extras,tex,eyes:eyesAt,get on(){return ON},TOPS,BOTS,PATS}})();
