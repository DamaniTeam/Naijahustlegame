/* Naija Hustle · FreshMart supermarket (graphics overhaul, stage 1).
   Every model and texture here is original and generated in code: no third-party assets, no licences needed.
   Shopping still uses the game's own shelf(), orderView() and superTill(); this file adds the building,
   the products on the shelves, the basket/trolley you carry, the queue and the cashiers. */
const SUPER=(()=>{
const W=16,D=12;
let SM=null,ENV=null,ACX=null;
const lc=c=>new THREE.Color(c).convertSRGBToLinear();
const Q=()=>(G&&G.gfx)||"med";
/* ---------- shared materials, textures and geometry ---------- */
const MC={},GC={};
function std(c,r,m,ex){const k=c+"|"+r+"|"+m+"|"+(ex||"");if(MC[k])return MC[k];if((r==null||r>=.4)&&!(m>.2)&&!ex)return MC[k]=new THREE.MeshLambertMaterial({color:lc(c)});
 const M=new THREE.MeshStandardMaterial({color:lc(c),roughness:r==null?.6:r,metalness:m||0});if(ENV&&(m||0)>.2){M.envMap=ENV;M.envMapIntensity=.9}
 if(ex==="glass"){M.transparent=true;M.opacity=.22;M.depthWrite=false;if(ENV){M.envMap=ENV;M.envMapIntensity=1.4}}
 if(ex==="emis"){M.emissive=lc(c);M.emissiveIntensity=1}
 if(ex==="ds")M.side=THREE.DoubleSide;return MC[k]=M}
function tmat(tex,r,m,ex){if((r==null||r>=.4)&&!m&&ex!=="emis"){const L=new THREE.MeshLambertMaterial({map:tex});if(ex==="alpha"){L.alphaTest=.5;L.side=THREE.DoubleSide}return L}const M=new THREE.MeshStandardMaterial({map:tex,roughness:r==null?.55:r,metalness:m||0});if(ex==="alpha"){M.alphaTest=.5;M.side=THREE.DoubleSide}if(ex==="emis"){M.emissive=new THREE.Color(1,1,1);M.emissiveMap=tex;M.emissiveIntensity=.9}if(ENV&&(r==null||r<.4)){M.envMap=ENV;M.envMapIntensity=.35}return M}
function cv(w,h,f){const c=document.createElement("canvas");c.width=w;c.height=h;const q=c.getContext("2d");f(q,w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t}
const rnd=(a,b)=>a+Math.random()*(b-a);
let seed=7;const sr=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646};
/* rounded, bevelled box */
function rbox(w,h,d,r){const k="rb"+[w,h,d,r].join();if(GC[k])return GC[k];const b=Math.min(r,d*.4,w*.2,h*.2)*.6,sw=w-2*b,sh=h-2*b,cr=Math.max(.001,Math.min(r,sw/2*.98,sh/2*.98)),X=sw/2,Y=sh/2,s=new THREE.Shape();
 s.moveTo(-X+cr,-Y);s.lineTo(X-cr,-Y);s.quadraticCurveTo(X,-Y,X,-Y+cr);s.lineTo(X,Y-cr);s.quadraticCurveTo(X,Y,X-cr,Y);s.lineTo(-X+cr,Y);s.quadraticCurveTo(-X,Y,-X,Y-cr);s.lineTo(-X,-Y+cr);s.quadraticCurveTo(-X,-Y,-X+cr,-Y);
 const g=new THREE.ExtrudeGeometry(s,{depth:Math.max(.002,d-2*b),bevelEnabled:b>.0015,bevelThickness:b,bevelSize:b,bevelSegments:2,curveSegments:3});g.computeBoundingBox();const z=new THREE.Vector3();g.boundingBox.getSize(z);g.center();g.scale(w/z.x,h/z.y,d/z.z);return GC[k]=g}
/* a box whose front and back carry the packaging art and whose other faces take the edge colour */
function packGeo(k,seg,bulge){const key="pk"+k;if(GC[key])return GC[key];const g=new THREE.BoxGeometry(1,1,1,seg?3:1,seg?4:1,1),p=g.attributes.position,n=g.attributes.normal,uv=g.attributes.uv;
 for(let i=0;i<p.count;i++){if(Math.abs(n.getZ(i))<.5)uv.setXY(i,.5,.985);if(bulge){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),ny=Math.abs(y*2),nx=Math.abs(x*2);p.setZ(i,z*(.3+.7*(1-Math.pow(ny,3)))*(1-.2*nx*nx));p.setX(i,x*(1-.08*Math.pow(ny,4)))}}
 if(bulge)g.computeVertexNormals();return GC[key]=g}
function lathe(key,pts,seg){if(GC[key])return GC[key];return GC[key]=new THREE.LatheGeometry(pts.map(([x,y])=>new THREE.Vector2(x,y)),seg||12)}
const V=(x,y)=>[x,y];
const BOTTLE=()=>lathe("bottle",[V(0,0),V(1,.04),V(1,.58),V(.55,.78),V(.38,.88),V(.42,.97),V(0,1)],8);
const JUG=()=>lathe("jug",[V(0,0),V(1,.05),V(1,.64),V(.45,.84),V(.38,.93),V(.4,1),V(0,1)],8);
const FLASK=()=>lathe("flask",[V(0,0),V(1,.15),V(1,.6),V(.35,.8),V(.45,.93),V(.45,1),V(0,1)],8);
function mergeG(list){const gs=list.map(g=>g.index?g.toNonIndexed():g),out=new THREE.BufferGeometry();["position","normal","uv"].forEach(a=>{const n=gs.reduce((s,g)=>s+g.attributes[a].array.length,0),arr=new Float32Array(n);let o=0;gs.forEach(g=>{arr.set(g.attributes[a].array,o);o+=g.attributes[a].array.length});out.setAttribute(a,new THREE.BufferAttribute(arr,a==="uv"?2:3))});return out}
/* ---------- packaging art (all brands are invented) ---------- */
function pack(o){return cv(o.cw||128,o.ch||176,(q,w,h)=>{const g=q.createLinearGradient(0,0,0,h);g.addColorStop(0,o.bg);g.addColorStop(1,o.bg2||o.bg);q.fillStyle=g;q.fillRect(0,0,w,h);
 if(o.band){q.fillStyle=o.band;q.fillRect(0,h*.6,w,h*.22)}
 if(o.motif==="grain"){q.fillStyle=o.acc||"#fff8e0";for(let i=0;i<60;i++){q.beginPath();q.ellipse(w*.5+rnd(-30,30)*w/128,h*.5+rnd(-14,14)*h/176,3*w/128,1.6*w/128,rnd(0,3),0,7);q.fill()}}
 if(o.motif==="bowl"){q.fillStyle="#fff";q.beginPath();q.ellipse(w/2,h*.52,w*.32,h*.1,0,0,Math.PI);q.fill();q.fillStyle=o.acc||"#f4c542";for(let i=0;i<14;i++){q.beginPath();q.arc(w/2+rnd(-w*.25,w*.25),h*.5+rnd(-4,3),w*.05,0,7);q.fill()}}
 if(o.motif==="leaf"){q.fillStyle=o.acc||"#3f9b3f";for(let i=0;i<3;i++){q.beginPath();q.ellipse(w*(.35+i*.15),h*.5,w*.09,h*.05,i-1,0,7);q.fill()}}
 if(o.motif==="sun"){q.fillStyle=o.acc||"#ffd23f";q.beginPath();q.arc(w/2,h*.5,w*.16,0,7);q.fill()}
 if(o.motif==="drop"){q.fillStyle=o.acc||"#7fd1ff";q.beginPath();q.moveTo(w/2,h*.38);q.quadraticCurveTo(w*.68,h*.55,w/2,h*.6);q.quadraticCurveTo(w*.32,h*.55,w/2,h*.38);q.fill()}
 if(o.motif==="rolls"){q.fillStyle="#fff";for(let i=0;i<3;i++)for(let j=0;j<2;j++){q.beginPath();q.arc(w*(.22+i*.28),h*(.38+j*.3),w*.12,0,7);q.fill();q.fillStyle="#ddd";q.beginPath();q.arc(w*(.22+i*.28),h*(.38+j*.3),w*.04,0,7);q.fill();q.fillStyle="#fff"}}
 q.textAlign="center";q.fillStyle=o.fg||"#fff";const lines=o.brand.split("|");lines.forEach((t,i)=>{q.font="900 "+(o.fs||20)*w/128+"px Arial, sans-serif";q.fillText(t,w/2,h*(o.ty||.22)+i*(o.fs||20)*1.05*w/128)});
 if(o.sub){q.font="bold "+11*w/128+"px Arial, sans-serif";q.fillStyle=o.sc||o.fg||"#fff";q.fillText(o.sub,w/2,h*.75)}
 if(o.foot){q.font="bold "+10*w/128+"px Arial, sans-serif";q.fillStyle=o.fc||"#fff";q.fillText(o.foot,w/2,h*.92)}
 q.fillStyle=o.edge||o.bg2||o.bg;q.fillRect(w*.47,0,w*.06,h*.03)})}
function label(o){/* wrap-around bottle or can label: top and bottom keep the body colour */return cv(256,128,(q,w,h)=>{q.fillStyle=o.body;q.fillRect(0,0,w,h);const y0=h*(o.y0||.3),y1=h*(o.y1||.62);q.fillStyle=o.bg;q.fillRect(0,y0,w,y1-y0);
 if(o.stripe){q.fillStyle=o.stripe;q.fillRect(0,y0,w,(y1-y0)*.18);q.fillRect(0,y1-(y1-y0)*.18,w,(y1-y0)*.18)}q.fillStyle=o.fg||"#fff";q.font="900 "+(o.fs||22)+"px Arial, sans-serif";q.textAlign="center";
 [w*.25,w*.75].forEach(x=>q.fillText(o.brand,x,(y0+y1)/2+(o.fs||22)*.35));if(o.cap){q.fillStyle=o.cap;q.fillRect(0,h*.93,w,h*.07)}})}
/* the product catalogue: what each item looks like and how big it is (metres) */
function catalogue(){const C={};
 const P=(k,kind,tex,w,h,d,ex)=>C[k]=Object.assign({k,kind,tex,w,h,d},ex||{});
 P("rice","bag",pack({bg:"#f7f1e1",bg2:"#e9dcc0",band:"#b8282f",brand:"PEARL|VALLEY",fg:"#b8282f",motif:"grain",acc:"#fffdf5",sub:"PREMIUM RICE 5KG",sc:"#fff",fs:22}),.3,.34,.12);
 P("rice2","bag",pack({bg:"#2d6a3e",bg2:"#1d4a2a",band:"#f2c14e",brand:"KOGI|GOLD",motif:"grain",sub:"LOCAL RICE 5KG",sc:"#1d4a2a"}),.3,.34,.12);
 P("garri","bag",pack({bg:"#fffbe8",bg2:"#f3e7b3",band:"#e8a317",brand:"OKO|FARMS",fg:"#7a4b12",motif:"grain",acc:"#f2e3a7",sub:"IJEBU GARRI",sc:"#fff"}),.2,.3,.08);
 P("beans","bag",pack({bg:"#7a3b1f",bg2:"#5a2a14",band:"#fff",brand:"FARM|STEAD",motif:"grain",acc:"#c98b5a",sub:"HONEY BEANS",sc:"#5a2a14"}),.2,.3,.08);
 P("semo","bag",pack({bg:"#fff",bg2:"#e8eef6",band:"#2c6fb7",brand:"SEMO|LITE",fg:"#2c6fb7",motif:"sun",sub:"SEMOLINA 2KG"}),.2,.3,.08);
 P("cer1","box",pack({bg:"#f4c542",bg2:"#e09b1a",band:"#c0392b",brand:"CORN|CRUNCH",fg:"#7b2d0f",motif:"bowl",sub:"FLAKES 500G"}),.19,.28,.07);
 P("cer2","box",pack({bg:"#5b2a86",bg2:"#3c1860",band:"#f39c12",brand:"CHOCO|PUFFS",motif:"bowl",acc:"#6b3b1f",sub:"COCOA CEREAL"}),.19,.28,.07);
 P("cer3","box",pack({bg:"#e8f3e0",bg2:"#bfd9a8",band:"#3a7d44",brand:"HONEY|OATS",fg:"#3a7d44",motif:"bowl",acc:"#d6b25e",sub:"ROLLED OATS"}),.19,.28,.07);
 P("noodles","box",pack({bg:"#e74c1c",bg2:"#c0390b",band:"#ffd23f",brand:"NOODLIX",motif:"bowl",acc:"#f7d27a",sub:"40 PACKS",sc:"#c0390b",cw:192,ch:128,ty:.3}),.36,.24,.25);
 P("noodle1","bag",pack({bg:"#ffd23f",bg2:"#f2a516",band:"#e74c1c",brand:"NOODLIX",fg:"#c0390b",motif:"bowl",sub:"CHICKEN",cw:128,ch:96,fs:22}),.13,.1,.035);
 P("tissue","box",pack({bg:"#dbeefc",bg2:"#a9d4f5",brand:"CLOUD|SOFT",fg:"#1f5f99",motif:"rolls",ty:.13,fs:18,sub:"12 ROLLS",sc:"#1f5f99",cw:160,ch:128}),.4,.27,.2);
 P("paste","box",pack({bg:"#fff",bg2:"#e6f2ff",band:"#d62d2d",brand:"DENTA+",fg:"#d62d2d",sub:"FRESH MINT",motif:"drop",acc:"#3ba3ff",cw:128,ch:64,fs:24,ty:.42}),.19,.05,.05);
 P("soap","box",pack({bg:"#7fc8a9",bg2:"#4d9c7d",brand:"SHEA|GLOW",motif:"leaf",acc:"#fff",sub:"BEAUTY SOAP",cw:128,ch:96,fs:18}),.1,.065,.04);
 P("deter","bag",pack({bg:"#1f6fd6",bg2:"#124c9c",band:"#ffd23f",brand:"WASH|PRO",motif:"drop",acc:"#e0f2ff",sub:"DETERGENT 900G",sc:"#124c9c"}),.24,.33,.09);
 P("bread","bag",pack({bg:"#f6e7c8",bg2:"#e7c99a",band:"#d35400",brand:"SUNNY LOAF",fg:"#8e3b06",sub:"SOFT BREAD",cw:192,ch:96,fs:22,ty:.34}),.29,.13,.14);
 P("choc","box",pack({bg:"#4a2412",bg2:"#2b130a",band:"#d4a017",brand:"COCOA|BLISS",sub:"MILK CHOCOLATE",sc:"#2b130a",fs:18}),.16,.1,.04);
 P("hamper","box",pack({bg:"#c0392b",bg2:"#8e2318",band:"#f1c40f",brand:"GIFT|HAMPER",sub:"FESTIVE PACK",sc:"#8e2318",fs:18}),.36,.3,.24);
 P("chicken","bag",pack({bg:"#f6d5c8",bg2:"#e8b5a2",band:"#2e86c1",brand:"FARM|FRESH",fg:"#7b241c",sub:"FROZEN CHICKEN",cw:128,ch:128,fs:18}),.26,.18,.1);
 P("fish","bag",pack({bg:"#cfe1ea",bg2:"#9fbccb",band:"#1b4f72",brand:"OCEAN|STAR",fg:"#1b4f72",sub:"FROZEN FISH",cw:160,ch:96,fs:16,ty:.2}),.34,.1,.12);
 /* bottles and cans: lathe/cylinder with wrap-around labels */
 P("oil","jug",label({body:"#e6c229",bg:"#1e8449",brand:"SUNVEG",stripe:"#f4d03f",cap:"#1e8449"}),.09,.3,.09);
 P("palm","jug",label({body:"#b5361b",bg:"#f4d03f",fg:"#7b241c",brand:"RED GOLD",cap:"#7b241c"}),.09,.27,.09);
 P("malt","bottle",label({body:"#3b1d0e",bg:"#c8102e",brand:"MALTY",stripe:"#f1c40f",cap:"#f1c40f",fs:26}),.064,.24,.064);
 P("cola","bottle",label({body:"#2b0f0a",bg:"#e3001b",brand:"COLA KING",cap:"#e3001b",fs:22}),.064,.24,.064);
 P("orange","bottle",label({body:"#f39c12",bg:"#1d8348",brand:"CITRA",cap:"#1d8348",fs:28}),.064,.24,.064);
 P("lemon","bottle",label({body:"#b9e36b",bg:"#1a5276",brand:"ZEST UP",cap:"#2ecc71",fs:24}),.064,.24,.064);
 P("water","bottle",label({body:"#d6eef8",bg:"#2e86c1",brand:"AQUA PURE",cap:"#2e86c1",fs:20,y0:.35,y1:.55}),.07,.28,.07);
 P("zobo","bottle",label({body:"#6d0e2a",bg:"#f5b7b1",fg:"#6d0e2a",brand:"ZOBO FRESH",cap:"#6d0e2a",fs:20}),.064,.24,.064);
 P("bleach","jug",label({body:"#f4f6f7",bg:"#2471a3",brand:"SPARKLE",cap:"#2471a3"}),.11,.28,.11);
 P("shamp","flask",label({body:"#a569bd",bg:"#f5eef8",fg:"#6c3483",brand:"SILKY",cap:"#6c3483",fs:26}),.075,.21,.075);
 P("lotion","flask",label({body:"#f9e79f",bg:"#ca6f1e",brand:"SHEA GLOW",cap:"#ca6f1e",fs:20}),.075,.23,.075);
 P("perfume","flask",label({body:"#d4ac0d",bg:"#1c1c1c",brand:"LAGOS NOIR",cap:"#d4ac0d",fs:18}),.06,.13,.06);
 P("tomato","can",label({body:"#bdc3c7",bg:"#c0392b",brand:"TOMATINO",stripe:"#27ae60",y0:.08,y1:.92,fs:26}),.08,.07,.08);
 P("milk","can",label({body:"#bdc3c7",bg:"#1f4e9c",brand:"CREAMLAND",stripe:"#f4f6f7",y0:.06,y1:.94,fs:22}),.1,.11,.1);
 P("sardine","can",label({body:"#bdc3c7",bg:"#17a589",brand:"OCEAN STAR",stripe:"#f4d03f",y0:.08,y1:.92,fs:20}),.075,.09,.075);
 P("maltcan","can",label({body:"#7b7d7d",bg:"#c8102e",brand:"MALTY",stripe:"#f1c40f",y0:.12,y1:.88,fs:30}),.066,.122,.066);
 P("milo","can",label({body:"#145a32",bg:"#1e8449",brand:"CHOCO-VITA",stripe:"#f4d03f",y0:.06,y1:.94,fs:20}),.11,.15,.11);
 P("carton","carton",pack({bg:"#ffffff",bg2:"#e3f1fb",band:"#2e86c1",brand:"CREAM|LAND",fg:"#1f4e9c",motif:"drop",acc:"#5dade2",sub:"FULL CREAM",sc:"#fff",fs:20}),.075,.2,.075);
 P("yog","carton",pack({bg:"#fdebd0",bg2:"#f8c471",band:"#c0392b",brand:"YO-YO",fg:"#c0392b",motif:"sun",acc:"#e74c3c",sub:"STRAWBERRY",sc:"#fff",fs:22}),.075,.2,.075);
 return C}
/* ---------- environment light for glass and metal ---------- */
function envMap(){if(ENV!==null)return ENV;if(Q()==="low"){ENV=undefined;return ENV}
 try{const s=new THREE.Scene();s.background=new THREE.Color(.55,.56,.58);const box=new THREE.Mesh(new THREE.BoxGeometry(20,6,20),new THREE.MeshBasicMaterial({color:new THREE.Color(.45,.46,.48),side:THREE.BackSide}));s.add(box);
  for(let i=-3;i<=3;i++){const p=new THREE.Mesh(new THREE.PlaneGeometry(1,8),new THREE.MeshBasicMaterial({color:new THREE.Color(5,5,4.6)}));p.rotation.x=Math.PI/2;p.position.set(i*2.6,2.9,0);s.add(p)}
  const pm=new THREE.PMREMGenerator(R);ENV=pm.fromScene(s,.03).texture;pm.dispose()}catch(e){ENV=undefined}return ENV}
/* ---------- instanced products ---------- */
function Inst(){const L={};return{add(k,x,y,z,ry,sx,sy,sz){(L[k]=L[k]||[]).push([x,y,z,ry||0,sx||1,sy||1,sz||1])},L}}
function buildInst(sc,C,IN){const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),pos=new THREE.Vector3(),scl=new THREE.Vector3(),meshes=[];
 Object.keys(IN.L).forEach(k=>{const c=C[k],list=IN.L[k];if(!c||!list.length)return;let geo,mt,yoff=0;
  if(c.kind==="box"){geo=packGeo("box");mt=tmat(c.tex,.55)}
  else if(c.kind==="bag"){geo=packGeo("bag",1,1);mt=tmat(c.tex,.42)}
  else if(c.kind==="bottle"){geo=BOTTLE();mt=tmat(c.tex,Q()==="high"?.2:.5)}
  else if(c.kind==="jug"){geo=JUG();mt=tmat(c.tex,.5)}
  else if(c.kind==="flask"){geo=FLASK();mt=tmat(c.tex,.5)}
  else if(c.kind==="can"){geo=GC.can||(GC.can=new THREE.CylinderGeometry(.5,.5,1,9,1));mt=Q()==="high"?tmat(c.tex,.3,.4):tmat(c.tex,.5);yoff=.5}
  else if(c.kind==="carton"){geo=GC.carton||(GC.carton=(()=>{const b=packGeo("box").clone().translate(0,-.06,0);b.scale(1,.88,1);const rf=new THREE.CylinderGeometry(.71,.71,1,4,1,false,Math.PI/4);rf.rotateZ(Math.PI/2);rf.scale(1,.17,1);rf.translate(0,.44,0);const uv=rf.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,.5,.985);return mergeG([b,rf])})());mt=tmat(c.tex,.5)}
  else if(c.kind==="sphere"){geo=GC.sph||(GC.sph=new THREE.SphereGeometry(.5,7,5));mt=std(0xffffff,.55);yoff=.5}
  else return;
  const im=new THREE.InstancedMesh(geo,mt,list.length);im.frustumCulled=false;im.castShadow=false;im.receiveShadow=Q()==="high";
  list.forEach((p,i)=>{pos.set(p[0],p[1]+(c.kind==="box"||c.kind==="bag"||c.kind==="carton"?c.h*p[5]/2:c.kind==="can"||c.kind==="sphere"?c.h*p[5]/2:0),p[2]);e.set(0,p[3],0);q.setFromEuler(e);scl.set(c.w*p[4],c.h*p[5],c.d*p[6]);
   if(c.kind==="bottle"||c.kind==="jug"||c.kind==="flask"){scl.set(c.w/2*p[4],c.h*p[5],c.d/2*p[6])}m4.compose(pos,q,scl);im.setMatrixAt(i,m4);if(c.cols)im.setColorAt(i,lc(c.cols[i%c.cols.length]))});
  im.instanceMatrix.needsUpdate=true;if(im.instanceColor)im.instanceColor.needsUpdate=true;sc.add(im);meshes.push(im)});return meshes}
/* fill one shelf run with facings of products */
function fillRun(IN,C,run,mix,dens){/* run:{x0,z0,dx,dz,len,y,depth,face} face = rotation so the front art looks into the aisle */
 let s=.03;const ox=run.ox,oz=run.oz;let gi=0;while(s<run.len-.05){const k=mix[gi%mix.length],c=C[k],fac=2+Math.floor(sr()*4);
  for(let f=0;f<fac&&s+c.w<run.len;f++){const px=run.x0+run.dx*(s+c.w/2),pz=run.z0+run.dz*(s+c.w/2);
   const deep=Math.max(1,Math.min(Q()==="high"?2:1,Math.floor(run.depth/(c.d+.01))));for(let r=0;r<deep;r++){if(sr()>dens&&r===0&&f>0)continue;const off=run.depth/2-c.d/2-r*(c.d+.01)-.02;
    const ry=Math.atan2(ox,oz)+(sr()-.5)*.08;IN.add(k,px+ox*off,run.y,pz+oz*off,ry);
    if(run.stack&&c.h*2<run.stack&&sr()<.7)IN.add(k,px+ox*off,run.y+c.h+.002,pz+oz*off,ry)}
   s+=c.w+.012}s+=.03;gi++}}
/* ---------- the room ---------- */
function build(){seed=7;ENV=null;envMap();const C=catalogue(),IN=Inst(),dens=Q()==="low"?.55:Q()==="med"?.85:1;
 const I=room("super",W,D,0xe6e6e0,0xdfe8ef),sc=I.sc;
 sc.children.slice().forEach(o=>{if(o.isMesh||o.isSprite)sc.remove(o)});/* drop the old box room; keep the lights */
 if(typeof compound==="function")sc.add(compound(W+40,D+40,-.05));
 sc.background=lc(0x1a1816);I.spawn={x:0,z:D/2-1.6};I.exit={x:0,z:D/2-.5};I.fwalls=null;I.ads=[];
 sc.children.forEach(o=>{if(o.isHemisphereLight){o.intensity=.5;o.color=lc(0xf4f8ff);o.groundColor=lc(0x8a8478)}if(o.isDirectionalLight){o.intensity=.55;o.position.set(-3,14,4);o.castShadow=Q()!=="low";o.shadow.mapSize.set(Q()==="high"?2048:1024,Q()==="high"?2048:1024);Object.assign(o.shadow.camera,{left:-9,right:9,top:8,bottom:-8});o.shadow.camera.updateProjectionMatrix();o.shadow.bias=-.0008}});
 const add=(g,m,x,y,z,ry,cast)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);if(ry)o.rotation.y=ry;o.castShadow=!!cast&&Q()!=="low";o.receiveShadow=Q()!=="low";sc.add(o);return o};
 const sol=(x0,x1,z0,z1)=>I.sol.push([x0,x1,z0,z1]);
 /* polished floor tiles */
 const ft=cv(512,512,(q,w,h)=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){const v=196+Math.floor(sr()*14);q.fillStyle="rgb("+v+","+(v-8)+","+(v-22)+")";q.fillRect(i*128,j*128,128,128);for(let k=0;k<70;k++){q.fillStyle="rgba(150,140,120,"+sr()*.08+")";q.fillRect(i*128+sr()*128,j*128+sr()*128,2+sr()*6,1+sr()*3)}}
  q.strokeStyle="#8f8574";q.lineWidth=3;for(let i=0;i<=4;i++){q.beginPath();q.moveTo(i*128,0);q.lineTo(i*128,h);q.stroke();q.beginPath();q.moveTo(0,i*128);q.lineTo(w,i*128);q.stroke()}});
 ft.wrapS=ft.wrapT=THREE.RepeatWrapping;ft.repeat.set(W/2.4,D/2.4);const fm=tmat(ft,.32);add(new THREE.PlaneGeometry(W+.4,D+.4),fm,0,0,0).rotation.x=-Math.PI/2;
 /* walls: white ceramic dado, soft green paint, brand stripe. Walls between you and the camera fade out. */
 const wt=cv(256,256,(q,w,h)=>{q.fillStyle="#e3e6d8";q.fillRect(0,0,w,h);q.fillStyle="#efece4";q.fillRect(0,h*.62,w,h*.38);q.strokeStyle="#d5d8d2";q.lineWidth=2;for(let x=0;x<=w;x+=32){q.beginPath();q.moveTo(x,h*.62);q.lineTo(x,h);q.stroke()}for(let y=h*.62;y<=h;y+=24){q.beginPath();q.moveTo(0,y);q.lineTo(w,y);q.stroke()}q.fillStyle="#1e8449";q.fillRect(0,h*.2,w,h*.06);q.fillStyle="#f4d03f";q.fillRect(0,h*.26,w,h*.015)});
 wt.wrapS=THREE.RepeatWrapping;const WH=3.1;I.fwalls=[];
 const wall=(len,x,z,ry,nx,nz,door)=>{const t=wt.clone();t.needsUpdate=true;t.repeat.set(len/3,1);const m=tmat(t,.8);m.transparent=true;const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;g.userData.noFade=1;sc.add(g);
  const seg=(a,b,y0,y1)=>{const pg=new THREE.PlaneGeometry(b-a,y1-y0),uv=pg.attributes.uv;for(let i=0;i<uv.count;i++){uv.setXY(i,(a+uv.getX(i)*(b-a)+len/2)/len,(y0+uv.getY(i)*(y1-y0))/WH)}const o=new THREE.Mesh(pg,m);o.position.set((a+b)/2,(y0+y1)/2,0);o.receiveShadow=true;g.add(o)};
  if(door){seg(-len/2,-door,0,WH);seg(door,len/2,0,WH);seg(-door,door,2.45,WH)}else seg(-len/2,len/2,0,WH);
  I.fwalls.push({mats:[m],px:x,pz:z,nx,nz,o:1});return g};
 wall(W,0,-D/2,0,0,-1);wall(D,-W/2,0,Math.PI/2,-1,0);wall(D,W/2,0,-Math.PI/2,1,0);
 /* glass shopfront with sliding doors */
 const fr=std(0x5d6d7e,.35,.8,"fr"),gl=std(0xbfe6ff,.05,0,"glass");const front=new THREE.Group();front.position.set(0,0,D/2);sc.add(front);I.frontG=front;front.userData.noFade=1;
 [[-W/2,-1.3],[1.3,W/2]].forEach(([a,b])=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(b-a,2.6),gl);m.position.set((a+b)/2,1.3,0);front.add(m);for(let x=a;x<=b+.01;x+=2){const p=new THREE.Mesh(rbox(.08,2.7,.1,.02),fr);p.position.set(x,1.35,0);front.add(p)}});
 const head=new THREE.Mesh(rbox(W,.5,.14,.03),std(0x1e8449,.5));head.position.set(0,2.85,0);front.add(head);const kick=new THREE.Mesh(rbox(W,.14,.14,.02),fr);kick.position.set(0,.07,0);front.add(kick);
 const fm2=[head.material,fr,kick.material];fm2.forEach(m=>m.transparent=true);I.fwalls.push({mats:fm2,px:0,pz:D/2,nx:0,nz:1,o:1,front:1});
 const doors=[-1,1].map(s=>{const d=new THREE.Group();const g2=new THREE.Mesh(new THREE.PlaneGeometry(1.25,2.4),gl);g2.position.y=1.2;d.add(g2);const f2=new THREE.Mesh(new THREE.BoxGeometry(1.25,2.42,.05),std(0x5d6d7e,.35,.8));f2.scale.set(1,1,1);const ed=[[0,2.4],[0,.01]].map(([x,y])=>{const b2=new THREE.Mesh(rbox(1.25,.06,.06,.015),fr);b2.position.set(0,y,0);d.add(b2)});
  [-.6,.6].forEach(x=>{const b2=new THREE.Mesh(rbox(.06,2.42,.06,.015),fr);b2.position.set(x,1.2,0);d.add(b2)});d.position.set(s*.64,0,D/2-.03);sc.add(d);return{d,s}});
 const mat=new THREE.Mesh(rbox(2.4,.02,1.1,.02),tmat(cv(256,128,(q,w,h)=>{q.fillStyle="#2c2c2c";q.fillRect(0,0,w,h);q.strokeStyle="#3c3c3c";for(let x=0;x<w;x+=6){q.beginPath();q.moveTo(x,0);q.lineTo(x,h);q.stroke()}q.fillStyle="#f4d03f";q.font="bold 34px Arial";q.textAlign="center";q.fillText("WELCOME",w/2,h/2+12)}),.9));mat.position.set(0,.011,D/2-.6);sc.add(mat);
 /* brand wall sign and department signs (lit lightboxes) */
 const sign=(txt,sub,w,h,bg,fg,x,y,z,ry)=>{const t=cv(512,Math.round(512*h/w),(q,cw,ch)=>{const g=q.createLinearGradient(0,0,0,ch);g.addColorStop(0,bg[0]);g.addColorStop(1,bg[1]);q.fillStyle=g;q.fillRect(0,0,cw,ch);q.fillStyle=fg;q.textAlign="center";q.font="900 "+Math.round(ch*(sub?.46:.6))+"px Arial";q.fillText(txt,cw/2,ch*(sub?.52:.7));if(sub){q.font="bold "+Math.round(ch*.22)+"px Arial";q.fillText(sub,cw/2,ch*.86)}});
  const m=new THREE.Mesh(rbox(w,h,.08,.03),std(0xeeeeee,.4));const fM=tmat(t,.5,0,"emis");fM.emissiveIntensity=.55;const face=new THREE.Mesh(new THREE.PlaneGeometry(w-.04,h-.04),fM);face.position.z=.045;const g=new THREE.Group();g.add(m,face);g.position.set(x,y,z);g.rotation.y=ry||0;sc.add(g);I.ads.push(face);return g};
 sign("FRESHMART","SUPERMARKET · OPEN 7AM–10PM",4.2,1.0,["#1e8449","#145a32"],"#fff",-2.6,2.55,-D/2+.06);
 sign("CHILLED DRINKS","",2.6,.42,["#1b4f72","#154360"],"#fff",-5.3,2.42,-D/2+.06);sign("FROZEN","",1.8,.42,["#2471a3","#1a5276"],"#fff",3.6,2.42,-D/2+.06);
 sign("FRESH PRODUCE","",2.4,.42,["#27ae60","#1e8449"],"#fff",W/2-.06,2.42,-2.2,-Math.PI/2);sign("BAKERY","",1.4,.42,["#d35400","#a04000"],"#fff",W/2-.06,2.42,1.0,-Math.PI/2);
 sign("TOILETRIES & CLEANING","",3.2,.42,["#8e44ad","#6c3483"],"#fff",-W/2+.06,2.42,-1.3,Math.PI/2);
 /* promo posters on the side walls (advertising surfaces) */
 const poster=(title,price,bg,x,y,z,ry)=>{const t=cv(256,340,(q,w,h)=>{q.fillStyle=bg;q.fillRect(0,0,w,h);q.fillStyle="#fff";q.font="900 46px Arial";q.textAlign="center";title.split("|").forEach((s,i)=>q.fillText(s,w/2,70+i*50));q.fillStyle="#f4d03f";q.beginPath();q.arc(w/2,236,72,0,7);q.fill();q.fillStyle="#c0392b";q.font="900 40px Arial";q.fillText(price,w/2,250);q.fillStyle="#fff";q.font="bold 18px Arial";q.fillText("FRESHMART DEALS",w/2,h-18)});
  const m=new THREE.Mesh(new THREE.PlaneGeometry(.75,1),tmat(t,.6));m.position.set(x,y,z);m.rotation.y=ry;sc.add(m);I.ads.push(m)};
 poster("MEGA|SAVINGS","-20%","#c0392b",-W/2+.03,1.75,2.6,Math.PI/2);poster("BUY 2|GET 1","FREE","#1f618d",-W/2+.03,1.75,3.8,Math.PI/2);poster("RICE|5KG","₦8.5k","#117a65",W/2-.03,1.75,3.8,-Math.PI/2);
 /* ceiling: slim LED lines over the aisles and spotlights on the walls */
 const led=std(0xffffff,.3,0,"emis"),hang=std(0x777777,.5,.6);I.ceil=[];[-6.5,-3.5,-.5,3.6,6].forEach(x=>{I.ceil.push(add(rbox(.12,.04,4.6,.02),led,x,2.95,-1.4),add(new THREE.CylinderGeometry(.005,.005,.35,4),hang,x,3.12,-3.3),add(new THREE.CylinderGeometry(.005,.005,.35,4),hang,x,3.12,.5))});
 const pls=Q()==="low"?[]:Q()==="med"?[[-1.5,-1]]:[[-5,-2.5],[-1,-2.5],[4,-1]];pls.forEach(([x,z])=>{const p=new THREE.PointLight(0xfff6ea,.38,10,1.6);p.position.set(x,2.8,z);sc.add(p)});
 /* ---------- gondola shelving (three double-sided units, aisles run front-to-back) ---------- */
 const steel=std(0xb4b9be,.32,.8),dark=std(0x2e3338,.6,.4),peg=tmat(cv(64,64,(q,w,h)=>{q.fillStyle="#e5e8e8";q.fillRect(0,0,w,h);q.fillStyle="#b3b6b7";for(let x=8;x<w;x+=16)for(let y=8;y<h;y+=16){q.beginPath();q.arc(x,y,2.2,0,7);q.fill()}}),.7);
 peg.map.wrapS=peg.map.wrapT=THREE.RepeatWrapping;peg.map.repeat.set(6,2);
 const strip=tmat((()=>{const t=cv(512,32,(q,w,h)=>{q.fillStyle="#fdfefe";q.fillRect(0,0,w,h);for(let i=0;i<8;i++){q.fillStyle=i%3===0?"#f4d03f":"#fff";q.fillRect(i*64+4,3,56,26);q.fillStyle="#c0392b";q.font="bold 15px Arial";q.fillText("₦"+(500+((i*937)%4500)).toLocaleString(),i*64+8,22)}});t.wrapS=THREE.RepeatWrapping;t.repeat.set(4,1);return t})(),.5);
 const promoTex=t=>cv(256,110,(q,w,h)=>{q.fillStyle="#c0392b";q.fillRect(0,0,w,h);q.fillStyle="#f4d03f";q.fillRect(0,h-22,w,22);q.fillStyle="#fff";q.font="900 40px Arial";q.textAlign="center";q.fillText(t,w/2,58);q.fillStyle="#c0392b";q.font="bold 16px Arial";q.fillText("SAVE MORE AT FRESHMART",w/2,h-6)});
 const LEV=[.13,.5,.87,1.24],GH=1.65,GD=.9,GL=4.6,gz0=-3.7;
 function gondola(x,mixW,mixE,title,endMix,endTitle){const zc=gz0+GL/2;add(rbox(GD,.12,GL,.03),dark,x,.06,zc,0,1);const bp=add(new THREE.BoxGeometry(.05,GH,GL),peg,x,GH/2+.06,zc,0,1);
  [-1,1].forEach(sd=>{LEV.forEach((y,li)=>{if(li>0)add(rbox(.42,.03,GL,.01),steel,x+sd*.235,y,zc,0,0);const st=add(new THREE.BoxGeometry(.012,.045,GL),strip,x+sd*.455,y+.005,zc,0);
   const mix=sd<0?mixW[li]:mixE[li];if(mix)fillRun(IN,C,{x0:x+sd*.235,z0:gz0,dx:0,dz:1,ox:sd,oz:0,len:GL,y:y+.016,depth:.4,stack:li===0?.36:0},mix,dens)})});
  add(rbox(GD+.04,.05,.05,.015),steel,x,GH+.06,gz0,0,1);[-1,1].forEach(sd=>add(rbox(.05,GH,.05,.015),steel,x+sd*(GD/2),GH/2+.06,gz0,0,1));
  /* promo end cap facing the front cross aisle */
  const ez=gz0+GL+.19;add(rbox(GD,.12,.38,.03),dark,x,.06,ez,0,1);add(new THREE.BoxGeometry(GD,1.3,.03),peg,x,.72,gz0+GL+.01);[-1,1].forEach(sd=>add(rbox(.04,1.4,.38,.01),steel,x+sd*(GD/2),.7,ez,0,1));
  [.13,.55,.97].forEach((y,li)=>{if(li)add(rbox(GD,.03,.36,.01),steel,x,y,ez);add(new THREE.BoxGeometry(GD,.045,.012),strip,x,y+.005,ez+.185);fillRun(IN,C,{x0:x-GD/2+.02,z0:ez,dx:1,dz:0,ox:0,oz:1,len:GD-.04,y:y+.016,depth:.34},endMix[li],dens)});
  add(new THREE.PlaneGeometry(.7,.3),tmat(promoTex(endTitle),.5),x,1.55,gz0+GL+.03);
  /* aisle header hanging above the front end */
  const h=sign(title,"",1.5,.32,["#f4d03f","#f1c40f"],"#145a32",x,2.25,gz0+GL+.02);h.rotation.y=0;add(new THREE.CylinderGeometry(.006,.006,.6,4),hang,x-.6,2.7,gz0+GL+.02);add(new THREE.CylinderGeometry(.006,.006,.6,4),hang,x+.6,2.7,gz0+GL+.02);
  sol(x-GD/2-.05,x+GD/2+.05,gz0,gz0+GL+.4)}
 gondola(-5,[["tissue"],["deter","deter","soap"],["shamp","lotion","bleach"],["paste","soap"]],[["rice","rice2"],["garri","beans","semo"],["noodles"],["cer1","cer2","cer3"]],"1 · RICE & GRAINS",[["rice"],["garri","beans"],["noodles"]],"RICE WEEK");
 gondola(-2,[["rice2","rice"],["semo","garri"],["noodle1"],["cer2","cer3","cer1"]],[["oil","palm"],["tomato","sardine","tomato"],["milk","milo"],["oil","palm","oil"]],"2 · PANTRY & OIL",[["rice2"],["oil","palm"],["milo","milk"]],"COOKING DEALS");
 gondola(1,[["bleach","oil"],["milk","milo","tomato"],["noodle1"],["choc"]],[["hamper"],["choc","choc"],["perfume","lotion"],["choc","paste"]],"3 · GIFTS & SNACKS",[["hamper"],["choc"],["perfume","lotion"]],"GIFT IDEAS");
 /* end-cap promo stacks with 50kg rice sacks on a pallet */
 const pal=tmat(cv(128,128,(q,w,h)=>{q.fillStyle="#b9895a";q.fillRect(0,0,w,h);q.fillStyle="#8d6236";for(let y=0;y<h;y+=26)q.fillRect(0,y+20,w,6)}),.85);
 /* wall shelving for toiletries and cleaning */
 const ws=[-W/2+.3,-4.6,1.8];add(new THREE.BoxGeometry(.04,2,ws[2]-ws[1]),peg,-W/2+.03,1.05,(ws[1]+ws[2])/2);
 [.14,.55,.96,1.37,1.78].forEach((y,li)=>{add(rbox(.5,.03,ws[2]-ws[1],.01),steel,ws[0],y,(ws[1]+ws[2])/2);add(new THREE.BoxGeometry(.012,.045,ws[2]-ws[1]),strip,ws[0]+.255,y+.005,(ws[1]+ws[2])/2);
  fillRun(IN,C,{x0:ws[0],z0:ws[1],dx:0,dz:1,ox:1,oz:0,len:ws[2]-ws[1],y:y+.016,depth:.46},[["tissue"],["deter","bleach"],["shamp","lotion","shamp"],["soap","paste"],["tissue"]][li],dens)});sol(-W/2,ws[0]+.3,ws[1],ws[2]);
 /* glass-door drinks fridges along the back wall */
 const fbody=std(0xf2f3f4,.35,.2),fin=std(0xffffff,.6,0,"emis"),handle=std(0xdfe3e6,.2,.9);fin.emissiveIntensity=.35;
 for(let i=0;i<5;i++){const x=-7.1+i*1.22,z=-D/2+.42;add(rbox(1.2,2.1,.8,.03),fbody,x,1.05,z,0,1);add(new THREE.PlaneGeometry(1.08,1.86),fin,x,1.1,z-.39+.42-.02).position.z=-D/2+.06;
  [.25,.62,.99,1.36,1.73].forEach((y,li)=>{add(new THREE.BoxGeometry(1.06,.02,.6),std(0xbdc3c7,.3,.6),x,y,z+.02);fillRun(IN,C,{x0:x-.52,z0:z+.02,dx:1,dz:0,ox:0,oz:1,len:1.04,y:y+.012,depth:.58},[[["malt","cola"],["orange","lemon"],["water"],["zobo","malt"],["maltcan"]][(li+i)%5]][0],dens)});
  const gd=add(new THREE.PlaneGeometry(1.12,1.95),gl,x,1.1,z+.41);const hb=add(rbox(.03,.9,.03,.01),handle,x+(i%2?-.48:.48),1.15,z+.44);
  add(rbox(1.18,.06,.02,.01),std(0xffffff,.3,0,"emis"),x,2.03,z+.415)}
 sol(-W/2,-W/2+6.15,-D/2,-D/2+.85);
 /* chest freezers with frozen chicken and fish */
 for(let i=0;i<2;i++){const x=2.6+i*2.05,z=-D/2+1.0;add(rbox(1.9,.85,.85,.06),fbody,x,.425,z,0,1);add(rbox(1.8,.04,.75,.01),std(0xbfe6ff,.1,0,"glass"),x,.87,z);add(new THREE.BoxGeometry(1.78,.02,.72),std(0xeaf2f8,.5),x,.6,z);
  for(let a=0;a<6;a++)for(let b=0;b<2;b++)IN.add(b?"fish":"chicken",x-.75+a*.3,.62,z-.18+b*.36,Math.PI/2*0+(sr()-.5)*.4,1,1,1);
  add(rbox(1.9,.08,.12,.03),std(0x2471a3,.4),x,.82,z+.42);sol(x-.97,x+.97,z-.45,z+.45)}
 /* fresh produce: tilted crates on stands, a fruit table and a yam heap */
 const crateT=tmat(cv(128,128,(q,w,h)=>{q.fillStyle="#9c6b3c";q.fillRect(0,0,w,h);q.fillStyle="#7a4f27";for(let y=0;y<h;y+=32)q.fillRect(0,y+26,w,6);q.fillStyle="rgba(255,255,255,.08)";for(let i=0;i<40;i++)q.fillRect(Math.random()*w,Math.random()*h,20,1)}),.9);
 const prod=[["tomato_f",.075,["#d62d20","#e0442c","#c62a1d"]],["pepper_f",.06,["#c0392b","#e74c3c","#a93226"]],["onion_f",.075,["#8e44ad","#a569bd","#7d3c98"]],["orange_f",.085,["#f39c12","#f5b041","#e67e22"]],["egg_f",.07,["#f4f6f7","#d5f5e3","#fdfefe"]],["lime_f",.06,["#7dcea0","#58d68d","#52be80"]]];
 prod.forEach(([k,r,cols])=>C[k]={k,kind:"sphere",w:r,h:r,d:r,cols});
 const PR={sp:[]};
 for(let i=0;i<3;i++){const x=3.4+i*1.25,z=-2.75;const g=new THREE.Group();g.position.set(x,0,z);sc.add(g);
  [[-.5,.0],[.5,.0]].forEach(([dx])=>{const l=new THREE.Mesh(rbox(.05,.85,.05,.01),dark);l.position.set(dx,.42,-.25);g.add(l);const l2=new THREE.Mesh(rbox(.05,.55,.05,.01),dark);l2.position.set(dx,.27,.3);g.add(l2)});
  [0].forEach(r=>{const cr=new THREE.Group();cr.position.set(0,.62,0);cr.rotation.x=.38;g.add(cr);
   const base=new THREE.Mesh(rbox(1.1,.05,.8,.01),crateT);cr.add(base);[[0,.06,-.4,1.1,.14,.03],[0,.06,.4,1.1,.14,.03],[-.55,.06,0,.03,.14,.8],[.55,.06,0,.03,.14,.8]].forEach(a=>{const m=new THREE.Mesh(new THREE.BoxGeometry(a[3],a[4],a[5]),crateT);m.position.set(a[0],a[1],a[2]);cr.add(m)});
   cr.updateMatrixWorld(true);g.updateMatrixWorld(true)});
  /* fruit in the tilted crate: compute world positions on the slope */
  const [k1,k2]=[[prod[0],prod[2]],[prod[3],prod[1]],[prod[4],prod[5]]][i];[[k1,-.28],[k2,.28]].forEach(([pp,dx])=>{const [k,r]=pp;for(let a=0;a<5;a++)for(let b=0;b<7;b++)for(let lay=0;lay<2;lay++){const lx=dx+(a-2)*r*1.05+(lay?r*.5:0),lz=(b-3)*r*1.05+(lay?r*.5:0),ly=.03+r/2+lay*r*.8;if(Math.abs(lx-dx)>.26||Math.abs(lz)>.36)continue;
    const v=new THREE.Vector3(lx,ly,lz).applyEuler(new THREE.Euler(.38,0,0));IN.add(k,x+v.x,.62+v.y-r/2,z+v.z,0,1+(sr()-.5)*.25,1+(sr()-.5)*.2,1+(sr()-.5)*.25)}});
  const pt=sign(["TOMATOES","ORANGES","GARDEN EGG"][i],["₦1,200/KG","₦300 EACH","₦900/KG"][i],.7,.28,["#fdfefe","#f2f3f4"],"#145a32",x,1.25,z-.45);sol(x-.6,x+.6,z-.6,z+.45)}
 /* pineapple and watermelon table + yam heap on a pallet */
 add(rbox(1.6,.08,.9,.03),crateT,4.65,.75,-.6,0,1);[-.7,.7].forEach(dx=>[-.35,.35].forEach(dz=>add(rbox(.06,.74,.06,.01),dark,4.65+dx,.37,-.6+dz)));
 const pin=(()=>{const b=new THREE.SphereGeometry(.5,10,8);b.scale(1,1.35,1);const t=new THREE.ConeGeometry(.28,.6,6);t.translate(0,.95,0);const uv=t.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,.02,.02);return mergeG([b,t])})();
 const pinT=tmat(cv(64,64,(q,w,h)=>{q.fillStyle="#c58b1e";q.fillRect(0,0,w,h);q.strokeStyle="#7d5a12";q.lineWidth=2;for(let i=-64;i<128;i+=10){q.beginPath();q.moveTo(i,0);q.lineTo(i+64,64);q.stroke();q.beginPath();q.moveTo(i+64,0);q.lineTo(i,64);q.stroke()}q.fillStyle="#2e7d32";q.fillRect(0,0,6,6)}),.7);
 const pinI=new THREE.InstancedMesh(pin,pinT,6);const m4=new THREE.Matrix4();for(let i=0;i<6;i++){m4.makeScale(.16,.16,.16).setPosition(4.65-.55+(i%3)*.22,.79+.11,-.8+Math.floor(i/3)*.26);pinI.setMatrixAt(i,m4)}pinI.frustumCulled=false;sc.add(pinI);
 const wm=new THREE.InstancedMesh(new THREE.SphereGeometry(.5,12,9),tmat(cv(64,64,(q,w,h)=>{q.fillStyle="#2e7d32";q.fillRect(0,0,w,h);q.fillStyle="#145a32";for(let x=0;x<w;x+=10)q.fillRect(x,0,4,h)}),.5),3);for(let i=0;i<3;i++){m4.makeScale(.3,.26,.36).setPosition(4.65+.3+i*.25-.2,.79+.13,-.4);wm.setMatrixAt(i,m4)}wm.frustumCulled=false;sc.add(wm);
 sol(3.8,5.5,-1.1,-.1);
 const yam=new THREE.SphereGeometry(.5,9,7);yam.scale(1,1,2.6);const yamT=tmat(cv(64,64,(q,w,h)=>{q.fillStyle="#6e4b2a";q.fillRect(0,0,w,h);for(let i=0;i<200;i++){q.fillStyle="rgba("+(60+Math.random()*60|0)+",40,20,.5)";q.fillRect(Math.random()*w,Math.random()*h,3,2)}}),.95);
 add(rbox(1.1,.12,.8,.02),pal,6.9,.06,-.6,0,1);const yi=new THREE.InstancedMesh(yam,yamT,14);for(let i=0;i<14;i++){const lay=i<8?0:i<12?1:2,a=lay===0?i:lay===1?i-8:i-12;const q2=new THREE.Quaternion().setFromEuler(new THREE.Euler(0,(sr()-.5)*.6+(a%2)*.3,0));m4.compose(new THREE.Vector3(6.9-.36+(a%4)*.24+lay*.1,.12+.06+lay*.11,-.6-.15+Math.floor(a/4)*.3),q2,new THREE.Vector3(.13,.12,.16));yi.setMatrixAt(i,m4)}yi.frustumCulled=false;sc.add(yi);sol(6.3,7.5,-1,-.2);
 /* bakery rack with loaves */
 const rk=new THREE.Group();rk.position.set(W/2-.4,0,1.0);sc.add(rk);[-.55,.55].forEach(dz=>{const p=new THREE.Mesh(rbox(.04,1.6,.04,.01),dark);p.position.set(0,.8,dz);rk.add(p);const p2=new THREE.Mesh(rbox(.04,1.6,.04,.01),dark);p2.position.set(-.45,.8,dz);rk.add(p2)});
 [.3,.7,1.1,1.5].forEach(y=>{const s2=new THREE.Mesh(rbox(.5,.03,1.15,.01),crateT);s2.position.set(-.22,y,0);rk.add(s2);for(let i=0;i<4;i++)IN.add("bread",W/2-.62,y+.016,1.0-.42+i*.28,-Math.PI/2+(sr()-.5)*.1)});sol(W/2-.7,W/2,.35,1.65);
 /* ---------- checkouts ---------- */
 const belt=cv(64,256,(q,w,h)=>{q.fillStyle="#1b1b1b";q.fillRect(0,0,w,h);q.fillStyle="#262626";for(let y=0;y<h;y+=16)q.fillRect(0,y,w,6)});belt.wrapT=THREE.RepeatWrapping;belt.repeat.set(1,4);
 const counterM=std(0x34495e,.45,.3),topM=std(0xecf0f1,.3,.1);I.tills=[];
 [3.2,5.9].forEach((x,k)=>{const z=3.0;add(rbox(.8,.88,2.6,.04),counterM,x,.44,z,0,1);add(rbox(.84,.04,2.64,.02),topM,x,.9,z);
  const bm=tmat(belt,.8);add(new THREE.BoxGeometry(.5,.012,1.5),bm,x,.925,z-.5);add(rbox(.08,.04,1.5,.01),steel,x-.29,.94,z-.5);add(rbox(.08,.04,1.5,.01),steel,x+.29,.94,z-.5);
  add(rbox(.32,.03,.28,.01),std(0x1c2833,.1,.2),x-.05,.93,z+.45);add(new THREE.PlaneGeometry(.22,.18),std(0xff3b3b,.2,0,"emis"),x-.05,.947,z+.45).rotation.x=-Math.PI/2;
  /* till: screen, cash drawer, card machine */
  const tg=new THREE.Group();tg.position.set(x+.22,.92,z+.85);sc.add(tg);const dr=new THREE.Mesh(rbox(.38,.12,.36,.02),dark);dr.position.y=.06;tg.add(dr);const st=new THREE.Mesh(rbox(.05,.25,.05,.01),dark);st.position.set(0,.24,0);tg.add(st);
  const sc2=new THREE.Mesh(rbox(.32,.22,.04,.02),dark);sc2.position.set(0,.42,0);sc2.rotation.y=-Math.PI/2;sc2.rotation.x=0;tg.add(sc2);const scr=new THREE.Mesh(new THREE.PlaneGeometry(.28,.18),tmat(cv(128,96,(q,w,h)=>{q.fillStyle="#0b3d91";q.fillRect(0,0,w,h);q.fillStyle="#fff";q.font="bold 14px Arial";q.fillText("FRESHMART",10,22);q.fillStyle="#7fffd4";q.font="bold 20px Arial";q.fillText("₦ 0.00",10,62)}),.3,0,"emis"));scr.position.set(.025,.42,0);scr.rotation.y=Math.PI/2;tg.add(scr);
  const pos2=new THREE.Mesh(rbox(.08,.03,.15,.01),dark);pos2.position.set(-.3,.03,-.25);tg.add(pos2);
  /* bag rack with bags */
  const bagT=tmat(cv(128,128,(q,w,h)=>{q.fillStyle="#f8f9f9";q.fillRect(0,0,w,h);q.fillStyle="#1e8449";q.beginPath();q.arc(w/2,h*.5,22,0,7);q.fill();q.fillStyle="#fff";q.font="900 22px Arial";q.textAlign="center";q.fillText("F",w/2,h*.5+8)}),.6);
  const bag=new THREE.Mesh(packGeo("bag",1,1),bagT);bag.scale.set(.32,.34,.16);bag.position.set(x,.92+.17,z+1.15);sc.add(bag);
  sol(x-.42,x+.42,z-1.32,z+1.32);
  const cashier=I.npc([{fem:1,skin:2,hair:3,out:4,col:1},{fem:0,skin:4,hair:0,out:4,col:2}][k],x+.8,z+.5,-Math.PI/2,"idle");const cn=I.npcs[I.npcs.length-1];cn.sid="super:cash"+k;cn.preset={n:k?"Tunde (cashier)":"Blessing (cashier)",prof:"Cashier",k:{prof:1}};
  const T={k,x,lx:x-.78,z,belt:bm.map,scan:0,cn,q:[],busy:null,tillZ:z+.55};cn.ov=(n0,t)=>{if(T.scan>0){const s=Math.sin(t*5.5);humanPose(cashier,{aR:-1.25+s*.18,eR:-.55,oR:.15+s*.25,aL:-1.05,eL:-.6,twist:s*.12,hd:.25,sp:.05})}else npcAnim(cashier,"idle",t,cn.ph)};I.tills.push(T)});
 sign("PAY HERE","",1.6,.34,["#c0392b","#922b21"],"#fff",4.55,2.4,1.55);
 /* baskets and trolleys by the door */
 const bkt=basketMesh();for(let i=0;i<6;i++){const b2=bkt.clone();b2.position.set(-2.4,.02+i*.075,D/2-1.2);b2.rotation.y=(i%2)*.06;sc.add(b2)}
 for(let i=0;i<3;i++){const tr=trolleyMesh();tr.position.set(-4.3+i*.18,0,D/2-1.1);tr.rotation.y=Math.PI;sc.add(tr)}sol(-4.8,-2.0,D/2-1.6,D/2);
 add(rbox(.5,1.05,.04,.02),tmat(cv(128,256,(q,w,h)=>{q.fillStyle="#1e8449";q.fillRect(0,0,w,h);q.fillStyle="#fff";q.font="bold 22px Arial";q.textAlign="center";q.fillText("BASKETS",w/2,40);q.fillText("& TROLLEYS",w/2,68);q.font="64px Arial";q.fillText("🧺",w/2,170)}),.6),-1.85,.6,D/2-.9,0,1);
 /* the guard and a shelf stocker */
 const gd=I.npc({fem:0,skin:5,hair:6,out:4,col:0},1.7,D/2-.75,Math.PI,"idle");const gn=I.npcs[I.npcs.length-1];gn.preset={n:"Officer Musa",prof:"Security guard",k:{prof:1}};
 const stk=I.npc({fem:1,skin:1,hair:9,out:4,col:2},-.5,-2.6,-Math.PI/2,"idle",0);const sn=I.npcs[I.npcs.length-1];sn.ov=(n0,t)=>{const s=Math.sin(t*1.7);humanPose(stk,{aL:-1.1+s*.25,eL:-.8,aR:-1.3-s*.2,eR:-.6,hd:.1+s*.05,sp:.05})};
 /* soft contact shadows under the big furniture */
 if(typeof KIT!=="undefined"){[-5,-2,1].forEach(x=>KIT.blob(sc,x,gz0+GL/2+.2,1.5,GL+1.1,.55));KIT.blob(sc,-W/2+.6,(ws[1]+ws[2])/2,1.1,ws[2]-ws[1]+.6,.5);KIT.blob(sc,-4.65,-D/2+.6,6.6,1.4,.55);[2.6,4.65].forEach(x=>KIT.blob(sc,x,-D/2+1,2.4,1.3,.5));[3.2,5.9].forEach(x=>KIT.blob(sc,x,3,1.3,3.2,.55));for(let i=0;i<3;i++)KIT.blob(sc,3.4+i*1.25,-2.75,1.5,1.3,.45)}
 /* products → instanced meshes */
 I.prodMeshes=buildInst(sc,C,IN);I.prodCount=Object.values(IN.L).reduce((s,l)=>s+l.length,0);
 /* interaction spots (same shopping as before) */
 const need=f=>()=>{if(!SM.carry&&!bkCount())return noBasket(f);return f()};
 I.spot("Rice & grains","🍚",-3.5,-1.3,need(shelf(["grain"],"🍚 Aisle 1 · Rice & grains","Bagged rice, semo, poundo, spaghetti, custard, oats and noodles. (Garri, beans, ofada and elubo are at the market.)")),.95);
 I.spot("Pantry","🫗",-.5,-1.3,need(shelf(["pantry"],"🫗 Aisle 2 · Pantry","Vegetable oil, tomato paste, seasoning, curry, bread, butter, milk, Damani Choco and sugar. (Egusi, crayfish, iru and stockfish are at the market.)")),.95);
 I.spot("Drinks fridge","🥤",-4.6,-4.65,need(shelf(["drink"],"🥤 Chilled drinks","Malt, zobo, juice and pure water.")),1);
 I.spot("Toiletries & skincare","🧴",-6.95,-1.4,need(shelf(["toilet"],"🧴 Toiletries & skincare","Shower gel, soap, shampoo, toothpaste, deodorant, perfume, sanitary pads, face cleanser, moisturiser and body lotion.")),1);
 I.spot("Gifts","🎁",2.0,-1.3,need(shelf(["gift"],"🎁 Gifts & snacks","Chocolate, perfume and hampers for the people you love.")),.95);
 I.spot("Freezers","🧊",3.6,-3.88,need(shelf(["cold"],"🧊 Frozen & chilled","Frozen chicken, turkey, beef, frozen fish and eggs.")),1);
 I.spot("Fresh produce","🍅",4.6,-1.75,need(shelf(["fresh","fruit"],"🍅 Fresh produce","Carrots, cabbage, cucumber, Irish potatoes, bananas, pineapple and watermelon. (Peppers, leaves, yam and plantain are fresher at the market.)")),1);
 I.spot("Checkout","🧾",I.tills[0].lx,.75,()=>{const n=bkCount();if(!n)return{t:"🧾 Checkout",d:"Cashier: “Your basket empty o. Go pick something first.”",o:[]};const T=I.tills[0],w=T.q.length;return{t:"🧾 Checkout",d:"You have "+n+" item"+(n>1?"s":"")+" in your "+(SM.carry||"basket")+". "+(w?w+" "+(w>1?"people":"person")+" ahead of you.":"No queue right now."),o:[["🚶 Join the queue and pay","Put your things on the belt",()=>{cur=null;draw();return checkout()}]]}},.9);
 I.spot("Baskets","🧺",-2.4,D/2-1.9,basketMenu,.9);
 I.pickPts={"Rice & grains":{x:-4.5,y:.9,z:-1.3},"Pantry":{x:-1.5,y:.9,z:-1.3},"Toiletries & skincare":{x:-7.6,y:1,z:-1.4},"Drinks fridge":{x:-4.6,y:1.1,z:-5.4},"Gifts":{x:1.5,y:.9,z:-1.3},"Freezers":{x:3.6,y:.7,z:-5},"Fresh produce":{x:4.6,y:.8,z:-2.6}};
 bake(sc,[I.frontG,...doors.map(o=>o.d),...I.ceil,...I.npcs.map(n=>n.r.g)]);
 /* shoppers */
 I.cust=[];[{fem:1,skin:3,hair:5,out:5,col:3},{fem:0,skin:2,hair:1,out:3,col:5},{fem:1,skin:4,hair:12,out:1,col:4}].slice(0,Q()==="low"?1:Q()==="med"?2:3).forEach((l,i)=>I.cust.push(shopper(I,l,i)));
 I.tagR=3.4;I.tagHide=()=>vd<9;I.tick=(t,dt)=>tick(I,t,dt);I.doors=doors;I.isSuper=1;return I}
/* merge every static mesh that shares a material into one draw call */
function bake(sc,skip){const keep=new Set();skip.forEach(o=>o&&o.traverse(c=>keep.add(c)));const groups={};sc.updateMatrixWorld(true);
 sc.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||keep.has(o)||Array.isArray(o.material)||o.material.transparent||!o.geometry.attributes.uv||!o.geometry.attributes.normal)return;let p=o.parent,dyn=false;while(p){if(p.isBone||p.isSkinnedMesh||(p.userData&&p.userData.dyn))dyn=true;p=p.parent}if(dyn)return;
  const k=o.material.uuid+"|"+(o.castShadow?1:0);(groups[k]=groups[k]||[]).push(o)});
 Object.values(groups).forEach(list=>{if(list.length<2)return;const gs=list.map(o=>{const g=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone());g.applyMatrix4(o.matrixWorld);return g});
  const m=new THREE.Mesh(mergeG(gs),list[0].material);m.castShadow=list[0].castShadow;m.receiveShadow=list[0].receiveShadow;sc.add(m);list.forEach(o=>o.parent&&o.parent.remove(o));gs.forEach(g=>g.dispose())})}
/* ---------- carried basket and trolley ---------- */
let BKT=null;
function basketMesh(){if(BKT)return BKT;const lat=cv(128,64,(q,w,h)=>{q.fillStyle="#d62d20";q.fillRect(0,0,w,h);q.clearRect(0,0,0,0);for(let x=6;x<w-4;x+=14)for(let y=10;y<h-8;y+=14)q.clearRect(x,y,9,8)});
 const m=new THREE.MeshStandardMaterial({map:lat,alphaTest:.5,side:THREE.DoubleSide,roughness:.5});const solid=std(0xd62d20,.45);const g=new THREE.Group();
 const w=.42,h=.22,d=.3;[[0,h/2,d/2,w,h,0],[0,h/2,-d/2,w,h,0],[w/2,h/2,0,d,h,Math.PI/2],[-w/2,h/2,0,d,h,Math.PI/2]].forEach(a=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(a[3],a[4]),m);p.position.set(a[0],a[1],a[2]);p.rotation.y=a[5];g.add(p)});
 const bt=new THREE.Mesh(new THREE.BoxGeometry(w,.015,d),solid);bt.position.y=.008;g.add(bt);const rim=new THREE.Mesh(rbox(w+.02,.025,d+.02,.01),solid);rim.position.y=h;rim.scale.set(1,1,1);
 const ring=new THREE.Group();[[0,h,d/2,w],[0,h,-d/2,w]].forEach(a=>{const r=new THREE.Mesh(new THREE.BoxGeometry(a[3]+.02,.025,.02),solid);r.position.set(a[0],a[1],a[2]);ring.add(r)});[[w/2,h,0],[-w/2,h,0]].forEach(a=>{const r=new THREE.Mesh(new THREE.BoxGeometry(.02,.025,d+.02),solid);r.position.set(a[0],a[1],a[2]);ring.add(r)});g.add(ring);
 const hd=new THREE.Mesh(new THREE.TorusGeometry(.17,.012,6,14,Math.PI),std(0x1c1c1c,.5));hd.position.set(0,h,0);g.add(hd);BKT=g;return g}
function trolleyMesh(){const g=new THREE.Group(),ch=std(0xd5d8dc,.25,.9),wire=new THREE.MeshBasicMaterial({color:0xb9bec2,wireframe:true});
 const bk=new THREE.Mesh(new THREE.BoxGeometry(.52,.4,.78,5,4,7),wire);bk.position.set(0,.78,0);g.add(bk);
 const tube=(x1,y1,z1,x2,y2,z2)=>{const a=new THREE.Vector3(x1,y1,z1),b=new THREE.Vector3(x2,y2,z2),l=a.distanceTo(b),m=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,l,5),ch);m.position.copy(a).add(b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.clone().sub(a).normalize());g.add(m)};
 [[-.26,.26]].forEach(()=>{});[-.24,.24].forEach(x=>{tube(x,.12,-.4,x,.12,.4);tube(x,.12,-.4,x,.98,-.45);tube(x,.58,.38,x,.12,.4)});tube(-.27,1.0,-.47,.27,1.0,-.47);tube(-.24,.12,.4,.24,.12,.4);
 const hm=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,.56,8),std(0xc0392b,.5));hm.rotation.z=Math.PI/2;hm.position.set(0,1.0,-.47);g.add(hm);
 const wh=new THREE.CylinderGeometry(.05,.05,.03,10),wm=std(0x1c1c1c,.7);[[-.22,-.36],[.22,-.36],[-.22,.36],[.22,.36]].forEach(([x,z])=>{const w=new THREE.Mesh(wh,wm);w.rotation.z=Math.PI/2;w.position.set(x,.05,z);g.add(w)});return g}
/* ---------- shoppers that walk the aisles, queue and pay ---------- */
function walkPose(r,t,mv){if(typeof ANIM!=="undefined"&&ANIM.pose(r,mv?"walk":"idle",mv?t*.72:t/4+(r.aOff||0)))return;const s=Math.sin(t*7);if(mv)humanPose(r,{hL:s*.45,hR:-s*.45,kL:.15+Math.max(0,-s)*.5,kR:.15+Math.max(0,s)*.5,aL:-s*.3,aR:-.15,eR:-.35,eL:-.3});else humanPose(r,{aR:-.15,eR:-.35})}
function shopper(I,look,i){const r=I.npc(look,0,D/2-.5,Math.PI,"idle",0),n=I.npcs[I.npcs.length-1];const b=basketMesh().clone();b.scale.setScalar(.85);I.sc.add(b);
 const S={r,n,b,x:0,z:D/2-.4,ang:Math.PI,path:[],st:"gone",wait:1.5+i*5,lt:0,items:0};n.ov=(n0,t)=>{const dt=Math.min(.1,Math.max(0,t-(S.lt||t)));S.lt=t;stepShopper(I,S,dt,t)};return S}
const AISLES=[-3.5,-.5,-6.5];
function plan(S){const ax=AISLES[Math.floor(Math.random()*AISLES.length)],z1=-1.2-Math.random()*1.6,side=ax<-6?-1:Math.random()<.5?-1:1;
 S.path=[{x:.2,z:D/2-1.4},{x:ax,z:2.05},{x:ax,z:z1,browse:side},{x:ax,z:-3.2,browse:-side},{x:ax,z:2.05},{x:1.95,z:2.05},{x:1.95,z:1.15},{queue:1}]}
function stepShopper(I,S,dt,t){const r=S.r;
 if(S.st==="gone"){r.g.visible=false;S.b.visible=false;S.wait-=dt;if(S.wait<=0){S.st="walk";S.inLane=0;S.x=.2;S.z=D/2-.4;plan(S);r.g.visible=true;S.b.visible=true}return}
 let mv=false;const go=(tx,tz,sp)=>{const dx=tx-S.x,dz=tz-S.z,d=Math.hypot(dx,dz);if(d<.05)return true;const s=Math.min(d,(sp||.95)*dt);S.x+=dx/d*s;S.z+=dz/d*s;S.ang=Math.atan2(dx,dz);mv=true;return false};
 if(S.st==="walk"){const p=S.path[0];if(!p){S.st="gone";S.wait=3+Math.random()*6;return}
  if(p.queue){const T=I.tills.reduce((a,b)=>a.q.length<=b.q.length?a:b);T.q.push(S);S.till=T;S.st="queue";S.path.shift()}
  else if(p.browse!=null&&S.bt==null){if(go(p.x,p.z)){S.bt=1.8+Math.random()*2.2;S.ang=p.browse>0?Math.PI/2:-Math.PI/2}}
  else if(p.browse!=null){S.bt-=dt;S.reach=S.bt>.6&&S.bt<1.3;if(S.bt<=0){S.bt=null;S.items++;S.path.shift()}}
  else if(go(p.x,p.z))S.path.shift()}
 else if(S.st==="queue"){const T=S.till,idx=T.q.indexOf(S),slot={x:T.lx,z:T.tillZ-idx*.85};if(idx<0){S.st="leave";S.path=[{x:T.lx,z:D/2-1.4},{x:.3,z:D/2-1.2},{x:.3,z:D/2-.3}];return}
  if(!S.inLane){if(go(T.lx,1.15))S.inLane=1}
  else if(go(slot.x,slot.z,.8)&&idx===0){S.ang=Math.PI/2;if(!T.busy){T.busy=S;S.pay=3.5+Math.random()*2}}
  if(T.busy===S){S.pay-=dt;T.scan=1;if(S.pay<=0){T.busy=null;T.scan=0;T.q.shift();beep()}}}
 else if(S.st==="leave"){const p=S.path[0];if(!p){S.st="gone";S.wait=4+Math.random()*8;return}if(go(p.x,p.z))S.path.shift()}
 r.g.position.set(S.x,0,S.z);r.g.rotation.y+=((S.ang-r.g.rotation.y+Math.PI*3)%(Math.PI*2)-Math.PI)*.2;
 if(S.reach){const s=Math.sin(t*3);humanPose(r,{aL:-1.3+s*.2,eL:-.3,aR:-.15,eR:-.35,hd:-.1})}else walkPose(r,t,mv);
 /* basket in the right hand */
 const v=new THREE.Vector3();if(r.B&&r.B.hR){r.B.hR.getWorldPosition(v);S.b.position.set(v.x,v.y-.24,v.z);S.b.rotation.y=r.g.rotation.y}else{S.b.position.set(S.x+.25,.5,S.z)}}
/* ---------- the player's basket or trolley, picking things up, queueing and paying ---------- */
function noBasket(f){return{t:"🧺 You need a basket",d:"Grab a basket or a trolley by the entrance first, so you have somewhere to put things.",o:[["🧺 Take a basket","Walk to the stack by the door",()=>{cur=null;draw();return take("basket",f)}],["🛒 Take a trolley","For a big shop",()=>{cur=null;draw();return take("trolley",f)}]]}}
function basketMenu(){const has=SM.carry;return{t:"🧺 Baskets & trolleys",d:has?"You're carrying a "+has+".":"Free to use. Bring it back when you finish.",o:[["🧺 Take a basket","",()=>{cur=null;draw();return take("basket")},has==="basket"],["🛒 Take a trolley","",()=>{cur=null;draw();return take("trolley")},has==="trolley"],["↩️ Put it back","",()=>{if(bkCount())return "Empty it first: pay at the checkout or put things back.";drop();return "You stacked it back by the door."},!has]]}}
function take(kind,then){return startSeq({icon:kind==="basket"?"🧺":"🛒",label:"Taking a "+kind,cam:{vd:5,vp:.55,vt:1},
 seq:[PH.walk({x:kind==="basket"?-2.4:-3.7,z:D/2-1.95},"Walking to the "+kind+"s"),PH.face(0,"Facing the stack"),PH.anim(.8,"Picking up a "+kind,(q,A)=>{A.ov=t=>({aR:-.9+q*.6,eR:-.5,hd:.3,sp:.15});if(q>.5)carry(kind)}),PH.commit(()=>{carry(kind);toast((kind==="basket"?"🧺":"🛒")+" Got a "+kind+". Go and pick what you need.")})],
 onEnd:A=>{if(then&&SM.carry){cur={fn:then};draw()}},tick:A=>{A.focus={x:-2.6,z:D/2-1.5}}})}
function carry(kind){if(SM.carry===kind)return;drop(true);SM.carry=kind;const I=INT.super;if(!I)return;SM.mesh=kind==="basket"?basketMesh().clone():trolleyMesh();I.sc.add(SM.mesh);
 SM.fill=new THREE.InstancedMesh(packGeo("box"),std(0xffffff,.6),12);SM.fill.frustumCulled=false;SM.fill.count=0;SM.mesh.add(SM.fill);SM.lastC=bkCount()}
function drop(q){if(SM.mesh&&SM.mesh.parent)SM.mesh.parent.remove(SM.mesh);SM.mesh=null;SM.carry=null;SM.fill=null}
function bagOn(){drop(true);const I=INT.super;if(!I)return;const bt=tmat(cv(128,128,(q,w,h)=>{q.fillStyle="#f8f9f9";q.fillRect(0,0,w,h);q.fillStyle="#1e8449";q.beginPath();q.arc(w/2,h*.5,22,0,7);q.fill();q.fillStyle="#fff";q.font="900 22px Arial";q.textAlign="center";q.fillText("F",w/2,h*.5+8)}),.6);
 const g=new THREE.Group();const b=new THREE.Mesh(packGeo("bag",1,1),bt);b.scale.set(.3,.34,.17);b.position.y=-.17;g.add(b);const h=new THREE.Mesh(new THREE.TorusGeometry(.07,.008,5,10,Math.PI),std(0xf8f9f9,.6));g.add(h);I.sc.add(g);SM.mesh=g;SM.carry="bag"}
const FILLC=[0xe74c3c,0xf1c40f,0x27ae60,0x2e86c1,0x8e44ad,0xe67e22,0xecf0f1,0x16a085];
function updCarry(I,t){if(!SM.mesh)return;if(SM.mesh.parent!==I.sc)I.sc.add(SM.mesh);const g=pl.g,ry=g.rotation.y,v=new THREE.Vector3();
 if(SM.carry==="trolley"){SM.mesh.position.set(g.position.x+Math.sin(ry)*.72,0,g.position.z+Math.cos(ry)*.72);SM.mesh.rotation.y=ry}
 else{if(pl.B&&pl.B.hR){pl.B.hR.getWorldPosition(v)}else v.set(g.position.x+.25,.75,g.position.z);SM.mesh.position.set(v.x,v.y-(SM.carry==="bag"?.02:.25),v.z);SM.mesh.rotation.y=ry}
 if(SM.fill){const c=Math.min(12,bkCount());if(c!==SM.fill.count){const m4=new THREE.Matrix4();for(let i=0;i<c;i++){const tr=SM.carry==="trolley",x=((i%3)-1)*(tr?.14:.11),z=(Math.floor(i/3)%2-.5)*(tr?.25:.12),y=(tr?.62:.03)+Math.floor(i/6)*.09;m4.compose(new THREE.Vector3(x,y+.05,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,i*.7,0)),new THREE.Vector3(.1,.1+(i%3)*.03,.07));SM.fill.setMatrixAt(i,m4);SM.fill.setColorAt(i,lc(FILLC[i%FILLC.length]))}SM.fill.count=c;SM.fill.instanceMatrix.needsUpdate=true;if(SM.fill.instanceColor)SM.fill.instanceColor.needsUpdate=true}}}
/* the item flies from the shelf into your basket, and your arm reaches for it */
function grab(I,now){const sp=NEAR&&I.pickPts[NEAR.n];const p=sp||{x:PI.x,y:1,z:PI.z-.6};pl.tang=Math.atan2(p.x-PI.x,p.z-PI.z);SM.reach=now;if(SM.carry==="trolley"&&typeof ANIM!=="undefined"&&ANIM.oneShot("pick"))SM.reach=0;
 const m=new THREE.Mesh(packGeo("box"),std(FILLC[Math.floor(Math.random()*FILLC.length)],.5));m.scale.set(.1,.13,.07);I.sc.add(m);SM.fly.push({m,a:new THREE.Vector3(p.x,p.y,p.z),t0:now})}
function flyTick(I,now){SM.fly=SM.fly.filter(f=>{const q=Math.min(1,(now-f.t0)/650),b=SM.mesh?SM.mesh.position.clone().add(new THREE.Vector3(0,SM.carry==="trolley"?.8:.2,0)):pl.g.position.clone().add(new THREE.Vector3(0,.8,0));
  f.m.position.lerpVectors(f.a,b,q);f.m.position.y+=Math.sin(q*Math.PI)*.35;f.m.rotation.y=q*4;if(q>=1){I.sc.remove(f.m);return false}return true})}
function carryPose(t){const now=performance.now();if(SM.reach&&now-SM.reach<700){const q=(now-SM.reach)/700,e=Math.sin(q*Math.PI);return{aL:-1.4*e,eL:-.3*e,oL:.2*e,aR:-.15,eR:-.35,hd:-.1*e}}
 if(SM.carry==="trolley")return{aL:-.95,aR:-.95,eL:-.35,eR:-.35,sp:.08};if(SM.carry==="basket"||SM.carry==="bag")return{aR:-.12,eR:-.3};return null}
/* checkout: join the queue, wait your turn, put things on the belt, the cashier scans, then pay */
function checkout(){if(!bkCount())return{t:"🧾 Checkout",d:"Cashier: “Your basket empty o. Go pick something first.”",o:[]};const I=INT.super,T=I.tills[0];
 const me={player:1};let items=[];
 return startSeq({icon:"🧾",label:"At the checkout",cam:{vd:4.6,vp:.6,vt:1.05},
  seq:[PH.walk({x:T.lx,z:.75},"Joining the queue"),
   {lbl:"Waiting in the queue",start(A){T.q.push(me);A.step="queue"},tick(A,dt){A.step="queue";const idx=T.q.indexOf(me),sz=T.tillZ-idx*.85,dz=sz-PI.z;if(Math.abs(dz)>.05){PI.z+=Math.sign(dz)*Math.min(Math.abs(dz),.9*dt);PI.mv=1;PI.f+=dt*4;pl.tang=0}else PI.mv=0;A.lbl=idx>0?"Waiting in the queue ("+idx+" ahead)":"Your turn";return idx===0&&!T.busy&&Math.abs(dz)<=.05}},
   PH.face(Math.PI/2,"Facing the counter"),
   PH.anim(1.4,"Putting things on the belt",(q,A)=>{T.busy=me;A.ov=t=>({aL:-1.1-Math.sin(t*6)*.2,eL:-.4,aR:-1,eR:-.5,sp:.12});const n=Math.min(8,bkCount()),want=Math.ceil(q*n);while(items.length<want){const m=new THREE.Mesh(packGeo("box"),std(FILLC[items.length%FILLC.length],.5));m.scale.set(.11,.12+Math.random()*.08,.08);m.position.set(T.x,.98,T.z-1.1+items.length*.16);I.sc.add(m);items.push(m)}}),
   PH.anim(3.6,"The cashier is scanning",(f,A)=>{T.scan=1;T.belt.offset.y-=.01;items.forEach((m,i)=>{const z0=T.z-1.1+i*.16,zt=T.z+.45;m.position.z=Math.min(zt,z0+f*1.8);if(m.position.z>=zt-.01&&!m.userData.b){m.userData.b=1;m.visible=false;beep()}});A.ov=t=>({aR:-.12,eR:-.3})}),
   PH.commit(A=>{T.scan=0})],
  onCancel:A=>{leaveQ(T,me,items);return[]},
  onEnd:A=>{leaveQ(T,me,items);if(!A.cancel){cur={fn:tillView};draw()}},tick:A=>{A.focus={x:T.x,z:T.z+.4}}})}
function leaveQ(T,me,items){const i=T.q.indexOf(me);if(i>=0)T.q.splice(i,1);if(T.busy===me)T.busy=null;T.scan=0;items.forEach(m=>m.parent&&m.parent.remove(m));items.length=0}
function tillView(){const v=superTill();v.o=(v.o||[]).map(o=>[o[0],o[1],()=>{const b0=bkCount();const r=o[2]();if(b0>0&&!bkCount()&&/Thank you/.test(r||"")){bagOn();toast("🛍️ The cashier packed everything into a FreshMart bag.")}else if(b0>0&&!bkCount()){}return r},o[3]]);return v}
/* a small till beep */
function beep(){try{if(G.snd===0)return;if(!ACX){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ACX=new C()}const o=ACX.createOscillator(),g=ACX.createGain(),t=ACX.currentTime;o.type="square";o.frequency.value=1750;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+.01);g.gain.linearRampToValueAtTime(0,t+.09);o.connect(g).connect(ACX.destination);o.start(t);o.stop(t+.1)}catch(e){}}
/* ---------- per-frame: walls fade, doors slide, belt, what you carry ---------- */
function tick(I,t,dt){const now=performance.now();if(!SM.wrapped&&typeof studyOverlay==="function"){SM.wrapped=1;const o0=studyOverlay;window.studyOverlay=function(tt){const r=o0(tt);if(r||MODE!=="super")return r;return carryPose(tt)}}
 const cp=cam.position;I.fwalls.forEach(w=>{const dd=(cp.x-w.px)*w.nx+(cp.z-w.pz)*w.nz,tg=dd>0?(w.front?.0:.12):1;w.o+=(tg-w.o)*.2;w.mats.forEach(m=>{m.opacity=w.o;m.depthWrite=w.o>.9});if(w.front)I.frontG.visible=w.o>.05});
 const close=vd<9;I.ceil.forEach(m=>m.visible=close);
 const nearDoor=Math.hypot(PI.x,PI.z-(D/2-.2))<2.2||I.cust.some(s=>s.r.g.visible&&Math.hypot(s.x,s.z-(D/2-.2))<1.8);SM.door+=((nearDoor?1:0)-SM.door)*Math.min(1,dt*5);I.doors.forEach(o=>{o.d.position.x=o.s*(.64+SM.door*1.1)});
 I.tills.forEach(T=>{if(T.scan)T.belt.offset.y-=dt*.4});
 if(MODE==="super"){if(!SM.carry&&bkCount()>0)carry("basket");const c=bkCount();if(SM.carry&&SM.carry!=="bag"&&c>SM.lastC)grab(I,now);if(SM.carry!=="bag")SM.lastC=c;updCarry(I,t);flyTick(I,now)}}
function onMode(){/* called every frame: tidy up when you leave */const pn=document.getElementById("pn");if(pn)pn.classList.toggle("cmp",MODE==="super");if(SM.mode==="super"&&MODE!=="super"){if(SM.carry==="bag")toast("🛍️ You carried your bag home: groceries are in your kitchen.");drop();SM.fly.forEach(f=>f.m.parent&&f.m.parent.remove(f.m));SM.fly=[];const I=INT.super;if(I)I.tills.forEach(T=>{T.q=T.q.filter(x=>!x.player)})}SM.mode=MODE}
SM={carry:null,mesh:null,fill:null,lastC:0,fly:[],door:0,mode:"out",wrapped:0,reach:0};
return{build,onMode,carry,get SM(){return SM}}})();
