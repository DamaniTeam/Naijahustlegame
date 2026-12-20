/* =====================================================================
   Naija Hustle — balogun.js · Phase 1: the Balogun Market environment (Lagos Island)
   All geometry and textures are original and made in code (no bought or downloaded assets).
   Layout (metres, x east, z south):
     road (vehicles)          z -17.5 … -10        bus stop on the pavement at x≈12
     pavement + drain         z -10 … -6.2
     arch "BALOGUN MARKET"    z -6, x -4.4 … 4.4
     main market lane         x -4.6 … 4.6, z -6.2 … 18 (stalls and umbrellas on both sides)
     cross lane               z 3.6 … 7.4, x -22 … 22
     2–4-storey shop blocks fill the rest; every ground floor facing a lane is an open shopfront you can step into.
   ===================================================================== */
const BALOGUN=(()=>{
"use strict";
const R=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
let C=null;/* textures/materials made once */
function tex(w,h,f,rx,ry){const t=KIT.cv(w,h,f);t.repeat.set(rx||1,ry||1);return t}
function rep(t,rx,ry){const c=t.clone();c.needsUpdate=true;c.repeat.set(rx,ry);return c}
function M(o){return new THREE.MeshStandardMaterial(Object.assign({roughness:.88,metalness:0},o))}
function mats(){if(C)return C;C={};
 C.paver=tex(256,256,(q,w,h)=>{q.fillStyle="#b9ab95";q.fillRect(0,0,w,h);const bw=32,bh=16;for(let y=0;y<h;y+=bh)for(let x=-(y/bh%2)*bw/2;x<w;x+=bw){const v=R(-18,14)|0;q.fillStyle="rgb("+(196+v)+","+(181+v)+","+(156+v)+")";q.fillRect(x+1,y+1,bw-2,bh-2)}q.globalAlpha=.08;for(let i=0;i<600;i++){q.fillStyle=Math.random()<.5?"#000":"#fff";q.fillRect(R(0,w),R(0,h),2,2)}});
 C.asph=tex(256,256,(q,w,h)=>{q.fillStyle="#46443f";q.fillRect(0,0,w,h);for(let i=0;i<5000;i++){const v=R(40,110)|0;q.fillStyle="rgba("+v+","+v+","+v+",.35)";q.fillRect(R(0,w),R(0,h),1.5,1.5)}q.globalAlpha=.15;q.fillStyle="#222";for(let i=0;i<8;i++){q.beginPath();q.ellipse(R(0,w),R(0,h),R(10,30),R(4,10),R(0,3),0,7);q.fill()}});
 C.kerb=tex(128,16,(q,w,h)=>{for(let i=0;i<4;i++){q.fillStyle=i%2?"#1b1b1b":"#efefe8";q.fillRect(i*32,0,32,h)}});
 C.tile=tex(128,128,(q,w,h)=>{q.fillStyle="#d8d2c4";q.fillRect(0,0,w,h);q.strokeStyle="#a89f8e";q.lineWidth=2;for(let i=0;i<=w;i+=32){q.beginPath();q.moveTo(i,0);q.lineTo(i,h);q.stroke();q.beginPath();q.moveTo(0,i);q.lineTo(w,i);q.stroke()}});
 C.roof=tex(128,128,(q,w,h)=>{q.fillStyle="#8d8a83";q.fillRect(0,0,w,h);for(let i=0;i<900;i++){const v=R(90,160)|0;q.fillStyle="rgba("+v+","+v+","+(v-6)+",.5)";q.fillRect(R(0,w),R(0,h),3,3)}q.strokeStyle="rgba(60,50,40,.35)";q.lineWidth=3;for(let i=0;i<4;i++){q.beginPath();q.moveTo(R(0,w),R(0,h));q.lineTo(R(0,w),R(0,h));q.stroke()}});
 C.carton=tex(128,128,(q,w,h)=>{q.fillStyle="#c8995c";q.fillRect(0,0,w,h);q.fillStyle="#b3834a";q.fillRect(0,0,w,6);q.fillRect(0,h-6,w,6);q.fillStyle="#e9dcbf";q.fillRect(0,h/2-7,w,14);q.fillStyle="#5c3d1e";q.font="bold 22px sans-serif";q.fillText("FRAGILE",18,42);q.fillText("↑↑",44,100)});
 C.sack=tex(64,64,(q,w,h)=>{q.fillStyle="#efe9da";q.fillRect(0,0,w,h);q.strokeStyle="rgba(150,140,120,.45)";for(let i=0;i<w;i+=3){q.beginPath();q.moveTo(i,0);q.lineTo(i,h);q.stroke()}for(let j=0;j<h;j+=3){q.beginPath();q.moveTo(0,j);q.lineTo(w,j);q.stroke()}q.fillStyle="#2b6cb0";q.fillRect(0,22,w,5)});
 C.shutter=tex(64,64,(q,w,h)=>{for(let y=0;y<h;y+=4){q.fillStyle=y%8?"#8a8f94":"#6d7276";q.fillRect(0,y,w,4)}});
 C.bars=tex(64,64,(q,w,h)=>{q.clearRect(0,0,w,h);q.fillStyle="#2a2a2a";for(let x=2;x<w;x+=10)q.fillRect(x,0,3,h);q.fillRect(0,0,w,5);q.fillRect(0,h-5,w,5)});
 C.ank=[KIT.ankaraTex("#f2b705","#6a1b9a","#ff6f00","#2e7d32"),KIT.ankaraTex("#1565c0","#ffca28","#d84315","#ffffff"),KIT.ankaraTex("#ad1457","#ffd54f","#00897b","#311b92"),KIT.ankaraTex("#2e7d32","#ff7043","#fdd835","#4a148c"),KIT.ankaraTex("#ff6f00","#1a237e","#ffeb3b","#c62828"),KIT.ankaraTex("#6a1b9a","#ffb300","#e91e63","#00acc1")];
 C.ankM=C.ank.map(t=>M({map:t,side:THREE.DoubleSide,roughness:.95}));
 C.stripe=[["#e63946","#f1faee"],["#1d4ed8","#facc15"],["#16a34a","#fef3c7"],["#f97316","#fde68a"],["#7c3aed","#fbcfe8"],["#0ea5e9","#fef9c3"]].map(([a,b2])=>M({map:tex(128,32,(q,w,h)=>{for(let i=0;i<8;i++){q.fillStyle=i%2?b2:a;q.fillRect(i*16,0,16,h)}}),side:THREE.DoubleSide,roughness:.8}));
 C.dark=M({color:0x23211f});C.pole=M({color:0x3d4246,metalness:.4,roughness:.5});C.wood=M({map:KIT.woodTex("#8a5a33","#5b371a","#a8754a")});C.metal=M({color:0x9aa1a7,metalness:.5,roughness:.45});
 C.concrete=M({color:0xc9c3b6});C.drain=M({color:0x2f3a33,roughness:.6});C.slab=M({color:0xb6b0a3});C.glass=M({color:0x8fb3c9,roughness:.15,metalness:.2});
 C.tank=M({color:0x1f1f1f,roughness:.6});C.gold=M({color:0xf2b705,roughness:.55,metalness:.15});C.red=M({color:0xb3261e});C.green=M({color:0x1f6f43});
 C.mannequin=M({color:0xe7e1d6,roughness:.5});C.lamp=M({color:0xfff6d5,emissive:0xffe9a8,emissiveIntensity:.6});
 return C}
/* facade window bay: plaster colour, a window with burglar-proof bars, sill, sometimes an AC unit */
const WIN={};function winTex(col){if(WIN[col])return WIN[col];const t=KIT.cv(128,160,(q,w,h)=>{q.fillStyle=col;q.fillRect(0,0,w,h);for(let i=0;i<500;i++){q.fillStyle="rgba(0,0,0,"+R(.01,.05)+")";q.fillRect(R(0,w),R(0,h),R(2,6),R(2,6))}
 q.fillStyle="rgba(0,0,0,.18)";q.fillRect(0,h-12,w,3);q.fillStyle="#efe8da";q.fillRect(26,34,76,82);q.fillStyle="#3c5566";q.fillRect(31,39,66,72);q.fillStyle="rgba(255,255,255,.18)";q.fillRect(33,41,20,68);
 q.fillStyle="#262626";for(let x=36;x<97;x+=9)q.fillRect(x,39,2,72);q.fillRect(31,74,66,2);q.fillStyle="#d8cfbd";q.fillRect(22,116,84,6);q.fillStyle="rgba(60,30,10,.25)";q.fillRect(30,122,3,24)});WIN[col]=t;return t}
/* shop and banner signs (fictional businesses) */
function signTex(a,b,bg,fg){return KIT.cv(512,160,(q,w,h)=>{q.fillStyle=bg;q.fillRect(0,0,w,h);q.strokeStyle=fg;q.lineWidth=6;q.strokeRect(8,8,w-16,h-16);q.fillStyle=fg;q.textAlign="center";q.font="bold 58px Georgia, serif";q.fillText(a,w/2,78,w-40);q.font="bold 30px sans-serif";q.fillText(b,w/2,128,w-40)})}
const SIGNS=[["Mama Titi Ankara Palace","Fabrics · Lace · Aso Ebi","#5b2a86","#fde68a"],["Chuks Shoes & Bags","Shoes · Handbags · Belts","#7a1f2b","#fff1d6"],["Blessing Fashion Hub","Men · Women · Kids · Tailoring","#f8d7e3","#7a1f4b"],["Alhaji Bello Trading Co.","General goods · Cartons · Wholesale","#3346a6","#ffffff"],
 ["Oluwaseun Lace House","Swiss lace · George · Gele","#0f5132","#fef3c7"],["Ngozi Wrappers Ltd","Hollandis · Wax prints","#b45309","#fffbeb"],["Kola Electronics","Phones · Chargers · Fans","#111827","#facc15"],["Faith Provisions","Wholesale · Retail","#065f46","#ecfdf5"],
 ["Emeka & Sons Textiles","Since 1987","#1e3a8a","#fde047"],["Sister Joy Boutique","Gowns · Jumpsuits · Bags","#be185d","#fff1f2"],["Iya Ibeji Beads","Coral · Jewellery · Aso Oke","#92400e","#fef3c7"],["Uche Kiddies World","Children's wear","#0369a1","#e0f2fe"],
 ["Danladi Cosmetics","Creams · Perfumes · Hair","#701a75","#fdf4ff"],["Adunni Shoe Palace","Ladies' shoes · Slippers","#9a3412","#ffedd5"],["Kingdom Fabrics","Wholesale & retail","#4c1d95","#ede9fe"],["Bose Plastic & Kitchen","Buckets · Coolers · Pots","#047857","#d1fae5"]];
/* city theme (markets.js): Lagos uses the original Balogun look */
const TH=()=>(typeof MKTS!=="undefined"?MKTS.cur():null)||{};
let si=0;const nextSign=()=>{const L=TH().signs||SIGNS;return L[(si++)%L.length]};
const PLASTER=["#c86b4a","#e3c58f","#9fb7c4","#e8dcc8","#c98f6b","#b4c49a","#d9a35f","#a8a0c9","#e6d2b5","#cf7f62"];

function build(X){const C=mats();si=0;
 const sc=new THREE.Scene();sc.background=new THREE.Color(TH().sky||0xa9d3ee);sc.fog=new THREE.Fog(TH().fog||0xcfe3ee,55,120);
 const hl=new THREE.HemisphereLight(0xfff2dc,0x7a6a55,.75),dl=new THREE.DirectionalLight(0xfff0d2,.95);dl.position.set(-14,26,10);dl.target.position.set(0,0,2);dl.castShadow=true;dl.shadow.mapSize.set(2048,2048);dl.shadow.bias=-.0006;dl.shadow.radius=3;
 Object.assign(dl.shadow.camera,{left:-30,right:30,top:28,bottom:-28,near:1,far:80});sc.add(hl,dl,dl.target);
 /* distant skyline per city: Enugu's green hills, Abuja's granite rocks */
 {const T=TH();if(T.hills)[[-60,80,30,20],[-10,95,38,26],[50,85,32,18],[95,70,26,15]].forEach(([x,z,r,h])=>{const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,10),new THREE.MeshLambertMaterial({color:0x5d8a4c}));m.position.set(x,h/2-1,z);sc.add(m)});
  if(T.mk==="Wuse Market")[[-40,90,22,26],[35,95,16,18]].forEach(([x,z,r,h])=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,14,10),new THREE.MeshLambertMaterial({color:0x8a8178}));m.scale.y=h/r;m.position.set(x,0,z);sc.add(m)})}
 const I={k:"island",city:(typeof G!=="undefined"&&G.rg)||"lagos",sc,w:44,d:36,sol:[],spots:[],npcs:[],exit:{x:999,z:999},spawn:{x:X.ISTOP.ox,z:X.ISTOP.oz},picks:[],tags:[],outdoor:1};
 let CUR=null;const OCC=[];
 const add=(g,m,x,y,z,opt)=>{const o=new THREE.Mesh(g,m);if(CUR)CUR.push(o);o.position.set(x,y,z);if(opt&&opt.ry)o.rotation.y=opt.ry;o.castShadow=!(opt&&opt.noCast);o.receiveShadow=true;sc.add(o);return o};
 const box=(w,h,d,m,x,y,z,solid,opt)=>{const o=add(new THREE.BoxGeometry(w,h,d),m,x,y,z,opt);if(solid)I.sol.push([x-w/2,x+w/2,z-d/2,z+d/2]);return o};
 const plane=(w,h,m,x,y,z,ry,rx)=>{const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);if(CUR)CUR.push(o);o.position.set(x,y,z);o.rotation.set(rx||0,ry||0,0);o.receiveShadow=true;sc.add(o);return o};
 const ground=(x0,x1,z0,z1,t,y)=>{const w=x1-x0,d=z1-z0;const o=plane(w,d,M({map:rep(t,w/3,d/3),color:TH().dust&&t!==C.asph?0xf0c890:0xffffff}),(x0+x1)/2,y||0,(z0+z1)/2,0,-Math.PI/2);o.castShadow=false;return o};
 I.b=(w,h,d,c,x,y,z,solid)=>box(w,h,d,c&&c.isMaterial?c:M({color:c}),x,y,z,solid);
 I.npc=(look,x,z,ry,kind,solid)=>{if(TH().robes&&!look.fem)look=Object.assign({},look,{out:[2,3,3][(look.col||0)%3]});const r=mkP(look,sc);r.g.position.set(x,0,z);r.g.rotation.y=ry||0;I.npcs.push({r,kind,ph:Math.random()*6,look,solid});if(solid!==0)I.sol.push([x-.3,x+.3,z-.3,z+.3]);return r};
 I.spot=(n,i,x,z,f,r)=>{I.spots.push({n,i,x,z,f,r:r||1.1});I.tags.push(slab(i+" "+n,x,2.7,z,sc))};

 /* ---------- ground: road, kerb, drain, pavement, lanes ---------- */
 ground(-40,40,-26,-10,C.asph,0);
 for(let x=-38;x<38;x+=4)box(2.2,.02,.16,M({color:0xf2f2ea}),x,.012,-13.75,0,{noCast:1});
 box(80,.03,.14,M({color:0xe8c547}),0,.013,-16.9,0,{noCast:1});
 {const k=box(80,.2,.32,M({map:rep(C.kerb,80/1.2,1)}),0,.1,-9.85);k.castShadow=false}
 /* open drain with concrete slab covers along the kerb */
 box(80,.05,.5,C.drain,0,.02,-9.45,0,{noCast:1});for(let x=-38;x<38;x+=1.6)if(Math.random()<.72)box(1.4,.08,.56,C.slab,x,.06,-9.45,0,{noCast:1});
 ground(-40,40,-9.2,-6.2,C.paver,.04);ground(-4.6,4.6,-6.2,20,C.paver,.04);ground(-26,26,3.6,7.4,C.paver,.045);
 ground(-40,40,20,40,C.paver,.03);
 /* lane gutters */
 [-4.75,4.75].forEach(x=>{box(.22,.04,24,C.drain,x,.05,7,0,{noCast:1})});
 /* keep people off the carriageway (vehicles use it) */
 I.sol.push([-40,40,-26,-10.05]);

 /* ---------- buildings: 2–4 storeys, open shopfronts on every lane side ---------- */
 const FL=3.0,G0=3.4,REC=1.5;
 function building(o){CUR=[];buildingIn(o);OCC.push({bb:new THREE.Box3(new THREE.Vector3(o.x0-.9,0,o.z0-.9),new THREE.Vector3(o.x1+.9,G0+FL*o.fl+2.2,o.z1+.9)),ms:CUR});CUR.forEach(m=>{m.userData.noFade=1});CUR=null}
 function buildingIn(o){const col=pick(TH().plaster||PLASTER),H=G0+FL*o.fl,wm=M({map:winTex(col)}),pm=M({map:KIT.plasterTex(col)});
  const fr=o.fronts;let mx0=o.x0,mx1=o.x1,mz0=o.z0,mz1=o.z1;if(fr.includes("W"))mx0+=REC;if(fr.includes("E"))mx1-=REC;if(fr.includes("N"))mz0+=REC;if(fr.includes("S"))mz1-=REC;
  /* main mass (solid) */
  box(mx1-mx0,H,mz1-mz0,pm,(mx0+mx1)/2,H/2,(mz0+mz1)/2,1);
  /* roof slab, parapet, black water tanks */
  const rf=plane(o.x1-o.x0,o.z1-o.z0,M({map:rep(C.roof,(o.x1-o.x0)/4,(o.z1-o.z0)/4),color:TH().rust?0xc0703f:0xffffff}),(o.x0+o.x1)/2,H+.02,(o.z0+o.z1)/2,0,-Math.PI/2);rf.castShadow=false;
  [[o.x0,o.x1,o.z0,o.z0+.15],[o.x0,o.x1,o.z1-.15,o.z1],[o.x0,o.x0+.15,o.z0,o.z1],[o.x1-.15,o.x1,o.z0,o.z1]].forEach(([a,b,c,d])=>box(b-a,.6,d-c,pm,(a+b)/2,H+.3,(c+d)/2));
  for(let i=0;i<(o.fl>2?2:1);i++){const tx=R(o.x0+1.5,o.x1-1.5),tz=R(o.z0+1.5,o.z1-1.5);add(new THREE.CylinderGeometry(.55,.55,1.3,14),C.tank,tx,H+.95,tz);add(new THREE.CylinderGeometry(.12,.12,.25,8),C.tank,tx,H+1.7,tz)}
  if(Math.random()<.5){const d=add(new THREE.SphereGeometry(.45,12,8,0,Math.PI*2,0,Math.PI/2.2),C.metal,R(o.x0+1,o.x1-1),H+.7,R(o.z0+1,o.z1-1));d.rotation.x=-.9}
  /* each front: ground-floor shops, overhang + window facade, sign, balconies */
  fr.forEach(side=>front(o,side,H,col,wm,pm))}
 function front(o,side,H,col,wm,pm){
  const alongX=side==="N"||side==="S",L=alongX?o.x1-o.x0:o.z1-o.z0,sgn=(side==="E"||side==="S")?1:-1;
  const line=side==="E"?o.x1:side==="W"?o.x0:side==="S"?o.z1:o.z0;/* facade line */
  const P=(u,n,y)=>alongX?[(alongX?o.x0:0)+u,y,line+sgn*n]:[line+sgn*n,y,o.z0+u];/* u along the facade, n outwards */
  const ry=side==="E"?Math.PI/2:side==="W"?-Math.PI/2:side==="S"?0:Math.PI;
  const at=(w,h,d,m,u,n,y,solid)=>{const p=P(u,n,y);return alongX?box(w,h,d,m,p[0],p[1],p[2],solid):box(d,h,w,m,p[0],p[1],p[2],solid)};
  const pl=(w,h,m,u,n,y)=>{const p=P(u,n,y);return plane(w,h,m,p[0],p[1],p[2],ry)};
  /* upper floors overhang the shops (shade) */
  at(L,H-G0,REC,pm,L/2,-REC/2,G0+(H-G0)/2);
  const wf=pl(L,H-G0,M({map:rep(winTex(col),L/2.6,(H-G0)/FL)}),L/2,.01,G0+(H-G0)/2);
  /* ground floor: shops */
  const k=Math.max(1,Math.round(L/4.2)),w=L/k;
  for(let i=0;i<=k;i++)at(.35,G0,.35,pm,i*w+(i===0?.18:i===k?-.18:0),-.17,G0/2,1);
  for(let i=0;i<k;i++){const u=i*w+w/2,s=nextSign(),kind=i%4;
   /* back wall, tiled floor, rolled-up shutter */
   pl(w-.35,G0,M({color:0xece4d4}),u,-REC+.02,G0/2);
   {const p=P(u,-REC/2,.05);const f=plane(alongX?w-.35:REC,alongX?REC:w-.35,M({map:rep(C.tile,2,1)}),p[0],p[1],p[2],0,-Math.PI/2);f.castShadow=false}
   {const p=P(u,-.12,G0-.2);const sh=add(new THREE.CylinderGeometry(.16,.16,w-.4,10),M({map:C.shutter}),p[0],p[1],p[2]);sh.rotation.z=Math.PI/2;if(!alongX)sh.rotation.set(Math.PI/2,0,0)}
   /* sign board on the fascia */
   {const sg=pl(w-.3,.95,M({map:signTex(s[0],s[1],s[2],s[3])}),u,.06,G0+.55);sg.castShadow=false}
   /* shelves with goods on the back wall */
   for(let sh=0;sh<3;sh++){at(w-.6,.05,.4,C.wood,u,-REC+.25,.7+sh*.75);for(let g=0;g<Math.floor((w-.8)/.35);g++){const gu=u-(w-.8)/2+.18+g*.35;at(.28,R(.18,.4),.3,kind===1?M({color:pick([0x7a3e22,0x1f1f1f,0xb0413e,0xd4a373,0x6b4226])}):C.ankM[(g+sh)%C.ankM.length],gu,-REC+.25,.72+sh*.75+.12)}}
   /* display at the shop mouth */
   if(kind===0||kind===2){/* mannequins in Ankara and lace */for(let m=0;m<2;m++){const mu=u-(w/2)+.8+m*(w-1.6);const p=P(mu,-.55,0);add(new THREE.CylinderGeometry(.05,.05,1.0,6),C.pole,p[0],.5,p[2]);add(new THREE.ConeGeometry(.32,1.1,12,1,true),C.ankM[(i+m)%C.ankM.length],p[0],1.15,p[2]);add(new THREE.SphereGeometry(.13,10,8),C.mannequin,p[0],1.85,p[2]);add(new THREE.CylinderGeometry(.16,.12,.4,10),C.ankM[(i+m+2)%C.ankM.length],p[0],1.6,p[2])}}
   else if(kind===1){/* shoe and bag racks */const p=P(u,-.45,.0);for(let r=0;r<3;r++){at(w-.8,.04,.35,C.metal,u,-.45,.4+r*.42);for(let g=0;g<5;g++)at(.22,.12,.26,M({color:pick([0x6b4226,0x111111,0xc2185b,0xd4a373,0xf5f5f5])}),u-(w-1)/2+.1+g*(w-1)/4.4,-.45,.5+r*.42)}}
   else{/* cartons stacked at the door */for(let c=0;c<5;c++)at(.55,.45,.45,M({map:C.carton}),u-w/2+.6+(c%3)*.6,-.4,.23+Math.floor(c/3)*.46)}
   /* hanging fabrics from the fascia rod */
   at(w-.4,.04,.04,C.pole,u,.15,G0-.35);for(let f=0;f<3;f++){const fu=u-w/2+.6+f*((w-1.2)/2);const p=P(fu,.18,G0-1.25);const cl=plane(.55,1.8,C.ankM[(i*3+f)%C.ankM.length],p[0],p[1],p[2],ry);cl.castShadow=true}}
  /* balconies with railings and cartons */
  for(let f=0;f<o.fl;f++){if(Math.random()<.35)continue;const y=G0+f*FL,bl=Math.min(L-1,R(2.5,5)),bu=R(bl/2+.5,L-bl/2-.5);
   at(bl,.12,.9,C.concrete,bu,.45,y+.06);at(bl,.06,.06,C.metal,bu,.88,y+1.05);
   {const p=P(bu,.9,y+.58);plane(bl,1.0,M({map:rep(C.bars,bl/.6,1),transparent:true,alphaTest:.4,side:THREE.DoubleSide}),p[0],p[1],p[2],ry)}
   if(Math.random()<.7)for(let c=0;c<Math.floor(R(2,6));c++)at(.5,.4,.4,M({map:C.carton}),bu-bl/2+.4+(c%4)*.55,.35,y+.32+Math.floor(c/4)*.4);
   if(Math.random()<.5){/* washing or fabric drying on the rail */const p=P(bu+R(-bl/3,bl/3),.92,y+.75);plane(.7,.9,C.ankM[f%C.ankM.length],p[0],p[1],p[2],ry)}}}
 /* west and east blocks */
 const B=[{x0:-22,x1:-4.6,z0:-6.2,z1:-1.3,fl:3,fronts:["E","N"]},{x0:-22,x1:-4.6,z0:-1.3,z1:3.6,fl:4,fronts:["E","S"]},{x0:-22,x1:-4.6,z0:7.4,z1:12.6,fl:3,fronts:["E","N"]},{x0:-22,x1:-4.6,z0:12.6,z1:18,fl:2,fronts:["E"]},
  {x0:4.6,x1:22,z0:-6.2,z1:-1.3,fl:2,fronts:["W","N"]},{x0:4.6,x1:22,z0:-1.3,z1:3.6,fl:3,fronts:["W","S"]},{x0:4.6,x1:22,z0:7.4,z1:12.6,fl:4,fronts:["W","N"]},{x0:4.6,x1:22,z0:12.6,z1:18,fl:3,fronts:["W"]}];
 B.forEach(building);
 /* the lane ends at a wholesale block; cross lane ends with buildings too (visual) */
 building({x0:-6,x1:6,z0:18,z1:24,fl:3,fronts:["N"]});
 [[-30,-22,-6.2,24],[22,30,-6.2,24]].forEach(([a,b,c,d])=>{const col=pick(TH().plaster||PLASTER);CUR=[];box(b-a,10,d-c,M({map:rep(winTex(col),(d-c)/2.6,3)}),(a+b)/2,5,(c+d)/2,1);OCC.push({bb:new THREE.Box3(new THREE.Vector3(a,0,c),new THREE.Vector3(b,10,d)),ms:CUR});CUR=null});
 /* skyline across the road (Marina / Broad Street feel) */
 [[-30,-40,8,18],[-19,-42,9,26],[-7,-39,7,15],[5,-43,10,30],[17,-40,8,21],[29,-41,9,24]].forEach(([x,z,w,h])=>{const col=pick(["#d8d2c4","#b9c4cc","#c9c2b0","#a6b3bd","#e1d6c0"]);box(w,h,7,M({map:rep(winTex(col),w/2.6,h/3)}),x,h/2,z)});

 /* ---------- arch ---------- */
 const archT=KIT.cv(1024,160,(q,w,h)=>{const A2=TH().arch2,hx=n=>"#"+n.toString(16).padStart(6,"0");q.fillStyle=A2?hx(A2[1]):"#f2b705";q.fillRect(0,0,w,h);q.fillStyle=A2?hx(A2[0]):"#7a1f2b";for(let x=0;x<w;x+=40){q.beginPath();q.moveTo(x,0);q.lineTo(x+20,16);q.lineTo(x+40,0);q.fill();q.beginPath();q.moveTo(x,h);q.lineTo(x+20,h-16);q.lineTo(x+40,h);q.fill()}q.fillStyle="#3b1d0e";q.textAlign="center";q.font="bold 74px Georgia, serif";q.fillText((TH().arch||["BALOGUN MARKET"])[0],w/2,92,w-60);q.font="bold 30px sans-serif";q.fillText((TH().arch||[0,"LAGOS ISLAND"])[1],w/2,134,w-60)});
 [-4.2,4.2].forEach(x=>{box(.8,6.2,.8,C.gold,x,3.1,-6.0,1);box(1.0,.3,1.0,M({color:0x7a1f2b}),x,6.25,-6.0);for(let y=.8;y<5.6;y+=1.2)box(.84,.14,.84,M({color:0x7a1f2b}),x,y,-6.0)});
 {const beam=box(9.2,1.3,.5,M({map:archT}),0,6.0,-6.0);const top=box(9.6,.25,.7,M({color:0x7a1f2b}),0,6.78,-6.0)}
 /* direction sign */
 {const t=KIT.cv(256,256,(q,w,h)=>{q.fillStyle="#14532d";q.fillRect(0,0,w,h);q.strokeStyle="#fff";q.lineWidth=4;q.strokeRect(6,6,w-12,h-12);q.fillStyle="#fff";q.font="bold 26px sans-serif";q.fillText("Balogun Market",18,40);q.font="20px sans-serif";["← Fabrics Lane","↑ Clothing Plaza","→ Shoes & Bags","↑ Foodstuff Section","↑ Wholesale Block"].forEach((s,i)=>q.fillText(s,18,82+i*36))});
  box(.1,3.2,.1,C.pole,6.0,1.6,-7.0,1);box(1.5,1.5,.06,M({map:t}),6.0,3.0,-7.04)}

 /* ---------- street furniture ---------- */
 [-18,-9,2.2,18].forEach(x=>{box(.14,5.2,.14,C.pole,x,2.6,-8.9,1);box(1.4,.08,.1,C.pole,x,5.15,-9.5);box(.5,.16,.3,C.lamp,x,5.05,-10.1)});
 /* bus stop shelter and sign */
 {const S=X.ISTOP,sx=S.ox+1.8;[-1.3,1.3].forEach(dx=>box(.08,2.4,.08,C.pole,sx+dx,1.2,-7.2,1));box(3.0,.1,1.3,M({color:0x2c6e49}),sx,2.42,-7.6);box(2.2,.08,.42,C.wood,sx,.46,-7.0);
  box(.08,2.7,.08,C.pole,S.bx-1.2,1.35,-9.15,1);box(.9,.5,.06,M({color:0xf6b800}),S.bx-1.2,2.55,-9.15);I.tags.push(slab("🚏 "+(TH().stop||"CMS").toUpperCase()+" BUS STOP",S.bx-1.2,3.2,-9.15,sc,1.4));
  [[sx-.6,-7.0,Math.PI],[sx+.5,-7.05,Math.PI],[sx+1.9,-8.0,-Math.PI/2]].forEach(([x,z,r],i)=>I.npc({fem:i%2,skin:(i*2)%6,hair:i%2?4:2,out:(i*3)%6,col:(i*2)%9},x,z,r,"idle",0));
  I.spot((TH().stop||"CMS")+" bus stop","🚏",sx,-7.9,()=>X.stopView(),1.5)}
 /* parked danfo */
 {const pd=X.mkVeh("danfo",sc);pd.mesh.position.set(-12,0,X.ISTOP.lane);pd.mesh.rotation.y=0}
 /* wheelbarrow with cartons, roadside display stands */
 function barrow(x,z,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;sc.add(g);const m=(geo,mt,px,py,pz)=>{const o=new THREE.Mesh(geo,mt);o.position.set(px,py,pz);o.castShadow=true;g.add(o);return o};
  m(new THREE.BoxGeometry(.9,.3,.65),C.metal,0,.55,0);const wh=m(new THREE.CylinderGeometry(.22,.22,.08,14),C.dark,.62,.22,0);wh.rotation.x=Math.PI/2;m(new THREE.BoxGeometry(1.1,.05,.05),C.pole,-.45,.55,.28);m(new THREE.BoxGeometry(1.1,.05,.05),C.pole,-.45,.55,-.28);
  for(let c=0;c<3;c++)m(new THREE.BoxGeometry(.5,.32,.4),M({map:C.carton}),-.05+(c%2)*.1,.86+c*.3,0);I.sol.push([x-.7,x+.7,z-.5,z+.5])}
 barrow(-20,-6.9,0);barrow(-12,7.0,0);
 for(let i=0;i<4;i++){const x=-19+i*4.2;/* pavement display racks in front of road-facing shops */box(1.6,.05,.5,C.metal,x,1.6,-6.75);for(let f=0;f<3;f++)plane(.45,1.2,C.ankM[(i+f)%6],x-.55+f*.55,.95,-6.75,0);box(.05,1.65,.05,C.pole,x-.78,.82,-6.75,1);box(.05,1.65,.05,C.pole,x+.78,.82,-6.75,1)}
 for(let i=0;i<4;i++){const x=7.5+i*3.6;if(Math.abs(x-X.ISTOP.ox-1.8)<2.4)continue;for(let c=0;c<6;c++)box(.55,.42,.45,M({map:C.carton}),x+(c%3)*.58,.21+Math.floor(c/3)*.43,-6.85,c===0)}

 /* ---------- market stalls with umbrellas along the lanes ---------- */
 const stall=(x,z,alongZ,kind,ci)=>{const w=alongZ?1.0:2.0,d=alongZ?2.0:1.0;box(w,.75,d,C.wood,x,.375,z,1);
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b2])=>box(.06,.75,.06,C.wood,x+a*(w/2-.05),.375,z+b2*(d/2-.05)));
  if(kind===0){/* ankara bolts */for(let i=0;i<6;i++){const o=add(new THREE.CylinderGeometry(.11,.11,alongZ?.8:.8,12),C.ankM[(i+ci)%6],x+(alongZ?(i%2-.5)*.4:-.75+i*.3),.87,z+(alongZ?-.75+i*.3:(i%2-.5)*.4));o.rotation.set(alongZ?0:0,0,alongZ?Math.PI/2:0);if(!alongZ)o.rotation.set(Math.PI/2,0,0)}}
  else if(kind===1){/* sacks of grain with open tops */for(let i=0;i<3;i++){const sx=x+(alongZ?0:-.6+i*.6),sz=z+(alongZ?-.6+i*.6:0);add(new THREE.CylinderGeometry(.24,.27,.5,12),M({map:C.sack}),sx,1.0,sz);add(new THREE.CylinderGeometry(.23,.23,.04,12),M({color:pick([0xf1e3c2,0xc9a46a,0x8a3b12,0xe8d5a0,0xd4a017])}),sx,1.26,sz)}}
  else if(kind===2){/* bottles of oil and provisions */for(let i=0;i<8;i++)add(new THREE.CylinderGeometry(.07,.08,.32,8),M({color:pick([0xf2c230,0xe8a317,0x2e7d32,0xc62828,0x1565c0]),roughness:.3}),x+(alongZ?(i%2-.5)*.4:-.8+i*.22),.92,z+(alongZ?-.8+i*.22:(i%2-.5)*.4));for(let i=0;i<3;i++)box(.3,.22,.3,M({map:C.carton}),x+(alongZ?.25:-.6+i*.5),1.15,z+(alongZ?-.6+i*.5:.2))}
  else{/* clothes rail */box(alongZ?.05:1.9,.05,alongZ?1.9:.05,C.pole,x,1.85,z);for(let i=0;i<5;i++){const p=alongZ?[x,1.25,z-.8+i*.4]:[x-.8+i*.4,1.25,z];plane(.36,1.1,C.ankM[(i+ci)%6],p[0],p[1],p[2],alongZ?Math.PI/2:0)}}
  /* umbrella */const ux=x+(alongZ?(x<0?-.25:.25):0),uz=z;box(.05,2.5,.05,C.pole,ux,1.25,uz);const um=add(new THREE.ConeGeometry(1.45,.55,8,1,true),C.stripe[ci%C.stripe.length],ux,2.62,uz);um.castShadow=true};
 /* every stall's trader sells and bargains (transport.js MK; was only in the old Lagos island) */
 const SHOP=(x,z,tr,ci)=>{if(typeof MK==="undefined"||!MK.cityStall)return;let st=null;const get=()=>st||(st=MK.cityStall(ci%4,ci,tr));
  I.spot(MK.cityStall(ci%4,ci,null).type.n,MK.cityStall(ci%4,ci,null).type.i,x,z,()=>{const v=MK.open(get());cur={fn:MK.view};return v},.95)};
 let ci=0;for(let z=-3.8;z<=16.5;z+=3.6){if(z>2.5&&z<8.4)continue;[-3.15,3.15].forEach(x=>{stall(x,z,true,ci%4,ci);/* trader */const tr=I.npc({fem:ci%2,skin:(ci*5+1)%6,hair:ci%2?(ci%3)+3:ci%3,out:ci%2?[1,10,12][ci%3]:[1,3,11][ci%3],col:ci%9},x+(x<0?-.85:.85),z+.6,x<0?Math.PI/2:-Math.PI/2,"serve",0);SHOP(x+(x<0?1:-1),z,tr,ci);ci++})}
 for(let x=-19.5;x<=19.5;x+=4.4){if(Math.abs(x)<6.5)continue;stall(x,4.85,false,ci%4,ci);const tr=I.npc({fem:ci%2,skin:(ci*3)%6,hair:ci%3,out:[1,3,10,11][ci%4],col:ci%9},x+.4,4.05,0,"serve",0);SHOP(x,5.75,tr,ci);ci++}
 /* shopkeepers standing in some shop mouths */
 [[-5.6,-4.2,Math.PI/2],[-5.6,9.2,Math.PI/2],[5.6,1.5,-Math.PI/2],[5.6,14.4,-Math.PI/2],[-14,-5.6,Math.PI],[13,6.6,Math.PI]].forEach(([x,z,r],i)=>I.npc({fem:i%2,skin:(i*4)%6,hair:i%3+1,out:[1,10,11,12][i%4],col:(i*2)%9},x,z,r,"idle",0));

 /* ---------- people walking through the market ---------- */
 const PATHS=[[[-1.4,-5.2],[-1.4,17]],[[1.2,17],[1.2,-5.2]],[[0,-5],[0,17.4]],[[-.6,16],[-.6,-4.8]],
  [[-21,5.9],[21,5.9]],[[21,6.25],[-21,6.25]],[[-20,6.05],[-5,6.05]],
  [[-21,-8.0],[21,-8.0]],[[21,-7.3],[-21,-7.3]],[[-20,-8.6],[20,-8.6]],[[-1.9,-7.6],[-1.9,10]],[[1.9,12],[1.9,-7.6]]];
 const W=[];PATHS.forEach((p,i)=>{for(let k=0;k<(i<4?2:1);k++){const look={fem:(i+k)%2,skin:(i*5+k)%6,hair:(i+k)%5,out:[1,3,7,8,9,10,11,12][(i*3+k)%8],col:(i*2+k)%9};const r=mkP(look,sc);
  const w={r,a:p[0],b:p[1],t:Math.random(),dir:Math.random()<.5?1:-1,sp:R(.95,1.3),ph:R(0,6),pause:0};W.push(w);I.npcs.push({r,kind:"walk",ph:0,look,solid:0,walker:w,ov:()=>{}})}});
 const ray=new THREE.Ray(),tgt=new THREE.Vector3(),dir=new THREE.Vector3(),hit=new THREE.Vector3();let occT=0;
 function setOp(e,k){e.k=k;e.ms.forEach(m=>{if(!m.userData.m0){m.userData.m0=m.material;const c=(Array.isArray(m.material)?m.material:[m.material]).map(x=>{const y=x.clone();y.transparent=true;return y});m.material=Array.isArray(m.material)?c:c[0];m.userData.op0=(Array.isArray(m.userData.m0)?m.userData.m0[0]:m.userData.m0).opacity}
  (Array.isArray(m.material)?m.material:[m.material]).forEach(x=>{x.opacity=m.userData.op0*k;x.depthWrite=k>.95});m.castShadow=k>.5;if(k>=.999){m.material=m.userData.m0;m.userData.m0=null}})}
 function occTick(dt){occT-=dt;if(occT<=0){occT=.12;const c=cam.position;OCC.forEach(e=>{let on=false;for(const hy of [.5,1.2,1.9]){tgt.set(PI.x,hy,PI.z);dir.subVectors(tgt,c);const len=dir.length();ray.set(c,dir.normalize());if(e.bb.containsPoint(c)){on=true;break}const p=ray.intersectBox(e.bb,hit);if(p&&p.distanceTo(c)<len-.2){on=true;break}}e.want=on?.16:1})}
  OCC.forEach(e=>{const k=e.k==null?1:e.k,to=e.want==null?1:e.want;if(Math.abs(k-to)>.01){setOp(e,k+(to-k)*Math.min(1,dt*7))}else if(k!==to&&to===1&&e.k!=null&&e.k<1){setOp(e,1)}})}
 I.tick=(t,dt)=>{occTick(dt);W.forEach(w=>{const L=Math.hypot(w.b[0]-w.a[0],w.b[1]-w.a[1]),x=w.a[0]+(w.b[0]-w.a[0])*w.t,z=w.a[1]+(w.b[1]-w.a[1])*w.t;
  if(w.pause>0){w.pause-=dt;animW(w.r,x,z,w.ph,0);return}
  if(Math.hypot(PI.x-x,PI.z-z)<.75){w.pause=.5;animW(w.r,x,z,w.ph,0);return}/* step aside for you */
  w.t+=w.dir*w.sp*dt/L;w.ph+=dt*w.sp*4.6;if(w.t>1||w.t<0){w.t=Math.max(0,Math.min(1,w.t));w.dir*=-1;w.pause=R(.8,2.5)}
  const nx=w.a[0]+(w.b[0]-w.a[0])*w.t,nz=w.a[1]+(w.b[1]-w.a[1])*w.t;animW(w.r,nx,nz,w.ph,1)})};
 /* the clothes shop that already existed (same items and prices as before) */
 I.spot("Clothes · Mama Titi Ankara Palace","🛍️",-5.3,-3.75,()=>MAP.place("bigmkt"),1.4);
 /* foodstuff stalls with this city's local specialties (foodstuff.js) */
 if(typeof MKF!=="undefined")MKF.island(I,sc);
 /* fewer draw calls: static pieces that look the same are merged into one mesh (each building separately, so the
    see-through fade still works per building). Only plain meshes placed straight in the scene are merged —
    people, vehicles, labels and anything grouped are left alone. */
 if(!window.NO_MERGE){const before=sc.children.length,inOcc=new Set();OCC.forEach(e=>e.ms.forEach(m=>inOcc.add(m)));
  OCC.forEach(e=>{e.ms=mergeStatic(sc,e.ms.filter(m=>m.parent===sc),true)});
  mergeStatic(sc,sc.children.filter(o=>o.isMesh&&!o.isSkinnedMesh&&!inOcc.has(o)),false);I.merged=[before,sc.children.length]}
 return I}
const SIG=m=>{const x=m.material;if(Array.isArray(x)||!x)return null;const mp=x.map;return [x.type,x.color?x.color.getHex():"",mp?mp.uuid:"",x.transparent?1:0,x.opacity,x.side,x.emissive?x.emissive.getHex():"",x.vertexColors?1:0,m.castShadow?1:0,m.receiveShadow?1:0].join("|")};
function mergeStatic(sc,list,fade){const groups=new Map(),out=[];list.forEach(m=>{if(!m.isMesh||m.isSkinnedMesh||m.children.length||!m.geometry||!m.geometry.attributes.position){out.push(m);return}const k=SIG(m);if(!k){out.push(m);return}if(!groups.has(k))groups.set(k,[]);groups.get(k).push(m)});
 groups.forEach(ms=>{if(ms.length<2){out.push(ms[0]);return}const pos=[],nor=[],uv=[];let n=0;
  ms.forEach(m=>{m.updateMatrixWorld(true);let g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();g.applyMatrix4(m.matrixWorld);if(!g.attributes.normal)g.computeVertexNormals();
   const P=g.attributes.position,No=g.attributes.normal,U=g.attributes.uv;for(let i=0;i<P.count;i++){pos.push(P.getX(i),P.getY(i),P.getZ(i));nor.push(No.getX(i),No.getY(i),No.getZ(i));uv.push(U?U.getX(i):0,U?U.getY(i):0)}n+=P.count;g.dispose()});
  const G=new THREE.BufferGeometry();G.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));G.setAttribute("normal",new THREE.Float32BufferAttribute(nor,3));G.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));G.computeBoundingSphere();
  const M=new THREE.Mesh(G,ms[0].material);M.castShadow=ms[0].castShadow;M.receiveShadow=ms[0].receiveShadow;if(fade)M.userData.noFade=1;sc.add(M);ms.forEach(m=>{sc.remove(m);m.geometry.dispose()});out.push(M)});
 return out}
return{build}})();
