/* Naija Hustle · furniture kit loader and material library.
   Models: Kenney Furniture Kit (CC0 1.0, https://kenney.nl/assets/furniture-kit), embedded in kenney-data.js.
   The flat Kenney colours are replaced at load time with textured, lit materials made here in code. */
const KIT=(()=>{
const T={},ready=[];let ok=false,MATS={};
const lc=c=>new THREE.Color(c).convertSRGBToLinear();
function cv(w,h,f){const c=document.createElement("canvas");c.width=w;c.height=h;const q=c.getContext("2d");f(q,w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
const rnd=(a,b)=>a+Math.random()*(b-a);
/* ---------- textures ---------- */
function woodTex(base,dark,light){return cv(256,256,(q,w,h)=>{q.fillStyle=base;q.fillRect(0,0,w,h);for(let i=0;i<90;i++){const y=Math.random()*h,a=rnd(.05,.22);q.strokeStyle=(Math.random()<.5?dark:light);q.globalAlpha=a;q.lineWidth=rnd(.6,2.4);q.beginPath();q.moveTo(0,y);for(let x=0;x<=w;x+=16)q.lineTo(x,y+Math.sin(x/37+i)*rnd(1,4));q.stroke()}
 q.globalAlpha=.12;for(let i=0;i<6;i++){q.fillStyle=dark;q.beginPath();q.ellipse(rnd(0,w),rnd(0,h),rnd(6,14),rnd(2,4),0,0,7);q.fill()}q.globalAlpha=1})}
function fabricTex(base,line){return cv(128,128,(q,w,h)=>{q.fillStyle=base;q.fillRect(0,0,w,h);for(let y=0;y<h;y+=2){q.fillStyle=line;q.globalAlpha=.08+(y%4?0:.06);q.fillRect(0,y,w,1)}for(let x=0;x<w;x+=2){q.globalAlpha=.06;q.fillRect(x,0,1,h)}q.globalAlpha=1;for(let i=0;i<400;i++){q.fillStyle="rgba(255,255,255,"+rnd(0,.05)+")";q.fillRect(rnd(0,w),rnd(0,h),1,1)}})}
function ankaraTex(a,b,c,d){return cv(256,256,(q,w,h)=>{q.fillStyle=a;q.fillRect(0,0,w,h);for(let y=0;y<4;y++)for(let x=0;x<4;x++){const cx=x*64+32+(y%2)*32,cy=y*64+32;q.fillStyle=b;q.beginPath();q.arc(cx,cy,24,0,7);q.fill();q.fillStyle=c;q.beginPath();q.arc(cx,cy,14,0,7);q.fill();q.fillStyle=d;for(let k=0;k<8;k++){const an=k*Math.PI/4;q.beginPath();q.arc(cx+Math.cos(an)*19,cy+Math.sin(an)*19,3.5,0,7);q.fill()}}
 q.strokeStyle=d;q.lineWidth=3;for(let y=0;y<h;y+=64){q.beginPath();for(let x=0;x<=w;x+=8)q.lineTo(x,y+Math.sin(x/10)*4);q.stroke()}})}
function rugTex(bg,border,motif,acc){return cv(512,320,(q,w,h)=>{q.fillStyle=border;q.fillRect(0,0,w,h);q.fillStyle=bg;q.fillRect(22,22,w-44,h-44);q.strokeStyle=acc;q.lineWidth=4;q.strokeRect(34,34,w-68,h-68);
 q.fillStyle=motif;q.save();q.translate(w/2,h/2);for(let r=0;r<3;r++){q.rotate(Math.PI/4);q.fillRect(-60+r*8,-60+r*8,120-r*16,120-r*16)}q.restore();q.fillStyle=acc;q.beginPath();q.arc(w/2,h/2,26,0,7);q.fill();
 for(let x=60;x<w-40;x+=40){q.fillStyle=motif;q.beginPath();q.moveTo(x,40);q.lineTo(x+10,52);q.lineTo(x,64);q.lineTo(x-10,52);q.fill();q.beginPath();q.moveTo(x,h-40);q.lineTo(x+10,h-52);q.lineTo(x,h-64);q.lineTo(x-10,h-52);q.fill()}
 for(let i=0;i<5000;i++){q.fillStyle="rgba(0,0,0,"+rnd(0,.08)+")";q.fillRect(rnd(0,w),rnd(0,h),1,1)}})}
function plasterTex(c){return cv(256,256,(q,w,h)=>{q.fillStyle=c;q.fillRect(0,0,w,h);for(let i=0;i<2500;i++){const v=Math.random()<.5?0:255;q.fillStyle="rgba("+v+","+v+","+v+","+rnd(.01,.04)+")";q.fillRect(rnd(0,w),rnd(0,h),rnd(1,4),rnd(1,4))}})}
function terrazzoTex(base){return cv(512,512,(q,w,h)=>{q.fillStyle=base;q.fillRect(0,0,w,h);const cols=["#8f8577","#c9bba3","#5f5a52","#e8dfcf","#a9876a","#6f7b70"];for(let i=0;i<1400;i++){q.fillStyle=cols[i%cols.length];q.globalAlpha=rnd(.5,.95);q.beginPath();const x=rnd(0,w),y=rnd(0,h),r=rnd(1,5);q.moveTo(x,y);for(let k=0;k<5;k++)q.lineTo(x+Math.cos(k*1.3)*r*rnd(.6,1.3),y+Math.sin(k*1.3)*r*rnd(.6,1.3));q.fill()}q.globalAlpha=.35;q.strokeStyle="#7d7468";q.lineWidth=2;for(let x=0;x<=w;x+=256){q.beginPath();q.moveTo(x,0);q.lineTo(x,h);q.stroke();q.beginPath();q.moveTo(0,x);q.lineTo(w,x);q.stroke()}q.globalAlpha=1})}
function leatherTex(c){return cv(128,128,(q,w,h)=>{q.fillStyle=c;q.fillRect(0,0,w,h);for(let i=0;i<900;i++){q.fillStyle="rgba(0,0,0,"+rnd(.02,.09)+")";q.beginPath();q.arc(rnd(0,w),rnd(0,h),rnd(.5,1.6),0,7);q.fill()}for(let i=0;i<200;i++){q.fillStyle="rgba(255,255,255,"+rnd(.02,.06)+")";q.fillRect(rnd(0,w),rnd(0,h),2,1)}})}
/* ---------- materials ---------- */
function M(o){const m=new THREE.MeshStandardMaterial(Object.assign({roughness:.6,metalness:0},o));if(o.color!=null&&!o.color.isColor)m.color=lc(o.color);if(o.emissive!=null&&!o.emissive.isColor)m.emissive=lc(o.emissive);return m}
function mats(){if(MATS.wood)return MATS;
 MATS.wood=M({map:woodTex("#7a4a2a","#3e2313","#a8714a"),color:0xffffff,roughness:.5});MATS.woodLight=M({map:woodTex("#b98652","#6e4a2a","#e0b07a"),color:0xffffff,roughness:.55});MATS.woodDark=M({map:woodTex("#3d2516","#1b0f08","#6a4329"),color:0xffffff,roughness:.45});
 MATS.metal=M({color:0xc9ced3,metalness:.85,roughness:.3});MATS.metalDark=M({color:0x2b2f33,metalness:.6,roughness:.35});MATS.metalLight=M({color:0xe4e7ea,metalness:.7,roughness:.25});MATS.chrome=M({color:0xe8ecef,metalness:1,roughness:.15});
 MATS.glass=M({color:0x9fc7d8,roughness:.05,transparent:true,opacity:.35});MATS.screen=M({color:0x0c0f14,roughness:.15,metalness:.2});
 MATS.plant=M({color:0x3f7d3a,roughness:.7});MATS.pot=M({color:0xb5652f,roughness:.8});MATS.lamp=M({color:0xfff1d0,emissive:0xffd9a0,emissiveIntensity:.55,roughness:.7});
 MATS.ceramic=M({color:0xf4f1ea,roughness:.25});MATS.white=M({color:0xf2efe8,roughness:.55});
 MATS.velvet=M({map:fabricTex("#7a1f2b","#2a050a"),color:0xffffff,roughness:.85});MATS.velvetDark=M({map:fabricTex("#561520","#1a0306"),color:0xffffff,roughness:.9});
 MATS.leather=M({map:leatherTex("#5a2e1a"),color:0xffffff,roughness:.45});MATS.linen=M({map:fabricTex("#e9dcc6","#7a6a55"),color:0xffffff,roughness:.9});
 MATS.ankara=M({map:ankaraTex("#e8a317","#1f5aa6","#c0392b","#2e7d32"),color:0xffffff,roughness:.85});MATS.ankara2=M({map:ankaraTex("#1f5aa6","#f2c14e","#e74c3c","#ffffff"),color:0xffffff,roughness:.85});
 MATS.rug=M({map:rugTex("#7b2d26","#2b1a12","#e0b35c","#f2e4c4"),color:0xffffff,roughness:.95});
 return MATS}
/* map Kenney's material names to ours */
const DEF={wood:"wood",woodDark:"woodDark",metal:"metal",metalDark:"metalDark",metalLight:"metalLight",metalMedium:"metal",glass:"glass",plant:"plant",lamp:"lamp",carpet:"velvet",carpetDarker:"velvetDark",carpetWhite:"linen",carpetBlue:"linen",fur:"leather",_defaultMat:"ceramic"};
/* box-projected UVs in metres, so textures keep their scale on every model */
function boxUV(g,sx,sy,sz,tm){const p=g.attributes.position,n=g.attributes.normal,uv=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){const ax=Math.abs(n.getX(i)),ay=Math.abs(n.getY(i)),az=Math.abs(n.getZ(i)),x=p.getX(i)*sx/tm,y=p.getY(i)*sy/tm,z=p.getZ(i)*sz/tm;
  if(ay>=ax&&ay>=az){uv[i*2]=x;uv[i*2+1]=z}else if(ax>=az){uv[i*2]=z;uv[i*2+1]=y}else{uv[i*2]=x;uv[i*2+1]=y}}g.setAttribute("uv",new THREE.BufferAttribute(uv,2))}
/* ---------- loading ---------- */
function b64(s){const bin=atob(s),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return u.buffer}
function load(){if(typeof KENNEY_DATA==="undefined"||!THREE.GLTFLoader)return;const L=new THREE.GLTFLoader(),names=Object.keys(KENNEY_DATA);let left=names.length;
 names.forEach(n=>{try{L.parse(b64(KENNEY_DATA[n]),"",g=>{const s=g.scene;s.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(s),c=new THREE.Vector3(),z=new THREE.Vector3();bb.getCenter(c);bb.getSize(z);
   const root=new THREE.Group();s.position.set(-c.x,-bb.min.y,-c.z);root.add(s);root.userData.size=z;T[n]=root;if(--left===0)done()},e=>{if(--left===0)done()})}catch(e){if(--left===0)done()}})}
function done(){ok=true;ready.splice(0).forEach(f=>{try{f()}catch(e){}})}
/* place a model: o={x,y,z,ry,s:number|[sx,sy,sz],m:{kenneyName:ourMatName|Material},shadow} */
function place(name,parent,o){const t=T[name];if(!t)return null;o=o||{};mats();const g=t.clone(true),s=Array.isArray(o.s)?o.s:[o.s||2,o.s||2,o.s||2];g.scale.set(s[0],s[1],s[2]);g.position.set(o.x||0,o.y||0,o.z||0);g.rotation.y=o.ry||0;
 g.traverse(m=>{if(!m.isMesh)return;const kn=(m.material&&m.material.name)||"_defaultMat",want=(o.m&&o.m[kn])||DEF[kn]||"white",mat=want.isMaterial?want:MATS[want]||MATS.white;
  if(mat.map&&!m.geometry.userData.kuv){m.geometry=m.geometry.clone();boxUV(m.geometry,s[0],s[1],s[2],.9);m.geometry.userData.kuv=1}m.material=mat;m.castShadow=o.shadow!==false;m.receiveShadow=true});
 if(parent)parent.add(g);return g}
function size(name,s){const t=T[name];if(!t)return null;const z=t.userData.size;return{x:z.x*(s||2),y:z.y*(s||2),z:z.z*(s||2)}}
/* soft contact shadow under furniture (cheap ambient occlusion) */
let BLOB=null;function blob(parent,x,z,w,d,o){if(!BLOB){BLOB=cv(128,128,(q,W,H)=>{const g=q.createRadialGradient(64,64,8,64,64,64);g.addColorStop(0,"rgba(0,0,0,.55)");g.addColorStop(.6,"rgba(0,0,0,.25)");g.addColorStop(1,"rgba(0,0,0,0)");q.fillStyle=g;q.fillRect(0,0,W,H)});BLOB.wrapS=BLOB.wrapT=THREE.ClampToEdgeWrapping}
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map:BLOB,transparent:true,depthWrite:false,opacity:o==null?.8:o}));m.rotation.x=-Math.PI/2;m.position.set(x,.012,z);m.renderOrder=1;parent.add(m);return m}
load();
return{get ok(){return ok},onReady(f){ok?f():ready.push(f)},place,size,mats,M,cv,woodTex,fabricTex,ankaraTex,rugTex,plasterTex,terrazzoTex,blob,lc}})();
