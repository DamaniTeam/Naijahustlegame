/* =====================================================================
   Naija Hustle — garments.js · garment shapes and details (wardrobe stage 2, Jan 2027)
   Works on top of the MakeHuman garment meshes, all in code:
   • cuts by position in the fabric shader (fabrics.js): sleeveless / short / ¾ sleeves, cropped tops,
     knee and midi skirts, shorts and capris — legs below a hem are drawn as skin (the body has no leg mesh,
     the trousers mesh stands in for the legs)
   • trims painted by position: senator collar + embroidered placket + cuffs, buba neckline + sleeve hems,
     blazer lapels + buttons, hoodie pocket + strings, football jersey sleeve stripes + back number
   • a new agbada: a wide robe generated from the body (shoulders to wrists to the shins), skinned to the
     nearest body bones so it moves with you — replaces the old blob
   • jewellery: coral beads (one or two strands), gold chain, earrings, wristwatch
   Called from WARD.extras(r,o) at the end of mkP. Saves keep working: new look fields are optional
   (cut, len, trim, bead, ear, watch, jn).
   ===================================================================== */
const GARM=(()=>{
"use strict";
const V=()=>new THREE.Vector3();
const TRIMS=[{k:"auto",n:"Matching"},{k:0xd4a017,n:"Gold"},{k:0xf4f1ea,n:"White"},{k:0x161616,n:"Black"},{k:"none",n:"No trim"}];
const CUTS={shirt:[["short","Short sleeves"],["sleeveless","Sleeveless"]],long:[["full","Long sleeves"],["3q","¾ sleeves"],["short","Short sleeves"]],
 tunic:[["full","Long sleeves"],["3q","¾ sleeves"],["short","Short sleeves"]],buba:[["full","Long sleeves"],["3q","¾ sleeves"],["short","Short sleeves"],["sleeveless","Sleeveless"]],
 jacket:[["full","Long sleeves"]],hoodie:[["full","Long sleeves"],["short","Short sleeves"]],jersey:[["short","Short sleeves"],["sleeveless","Sleeveless"]]};
const LENS={trousers:[["long","Full length"],["capri","Capri"],["shorts","Shorts"]],skirt:[["long","Long"],["midi","Midi"],["knee","Knee length"]],wrap:[["long","Long"],["midi","Midi"],["knee","Knee length"]]};
const DEF_TRIM={tunic:0xd4a017,buba:0xd4a017,jacket:"tone",hoodie:0xf4f1ea,jersey:0xf4f1ea};
function lin(c){return new THREE.Color(c).convertSRGBToLinear()}
function joints(r){const B=r.B,w=b=>{const v=V();if(b)b.getWorldPosition(v);return v};r.g.updateMatrixWorld(true);
 const sh=w(B.uaL),el=w(B.laL),wr=w(B.hL),nk=w(B.neck),hp=w(B.thL),kn=w(B.shL),an=w(B.ftL);
 return{sh:Math.abs(sh.x),el:Math.abs(el.x),wr:Math.abs(wr.x),neck:nk.y,hip:hp.y,knee:kn.y,ankle:an.y,shY:sh.y,wrY:wr.y,nz:nk.z}}
const lerp=(a,b,t)=>a+(b-a)*t;
function topKind(n,o,ot){if(n==="shirt")return o.tp==="jersey"||ot.jersey||/jersey/i.test(ot.n||"")?"jersey":"shirt";return n.slice(4)}
/* ---------- per-mesh shader settings ---------- */
function shade(m,J,o,ot,skinC){const n=typeof partOf==="function"?partOf(m):"",mat=m.material;if(!mat||!mat.userData||!mat.userData.gU)return;const U=mat.userData.gU;
 U.gJ.value.set(J.neck,J.wr,J.sh,J.hip);U.gSkin.value.copy(skinC);
 const isTop=n==="shirt"||n.startsWith("top_");
 if(isTop&&m.visible){const k=topKind(n,o,ot),cut=o.cut||"";m.geometry.computeBoundingBox();const bb=m.geometry.boundingBox,end=Math.max(Math.abs(bb.min.x),Math.abs(bb.max.x));
  let sx=99,cy=-99;
  if(cut==="sleeveless")sx=J.sh+.012;else if(cut==="short"&&k!=="shirt"&&k!=="jersey")sx=lerp(J.sh,J.el,.55);else if(cut==="3q")sx=lerp(J.el,J.wr,.4);
  if(cut==="crop")cy=J.hip+.2;
  U.gCut.value.set(sx,cy,-99,0);U.gE.value.set(Math.min(end,sx),o.jn!=null?o.jn:10,0,0);
  let mode=0;if(k==="tunic")mode=1|2|4;else if(k==="buba")mode=1|4;else if(k==="jacket")mode=8;else if(k==="hoodie")mode=16;else if(k==="jersey")mode=32;
  if(cut==="sleeveless"||cut==="short"||cut==="3q")mode&=~4;
  const tsel=o.trim!=null?TRIMS[o.trim]:null;let tc=tsel&&tsel.k!=="auto"?tsel.k:DEF_TRIM[k];
  if(tc==="none"||!mode)U.gTrim.value.set(0,0,0,0);else{const c=tc==="tone"?new THREE.Color(.04,.04,.05):lin(tc);U.gTrim.value.set(c.r,c.g,c.b,mode)}}
 else if(n==="low_skirt"||n==="low_wrap"){const L=o.len||"long";U.gCut.value.set(99,L==="midi"?lerp(J.knee,J.ankle,.45):L==="knee"?J.knee-.03:-99,-99,0)}
 else if(n==="trousers"){const L=o.len||"long",legs=m.userData.asLegs;
  if(legs)U.gCut.value.set(99,-99,99,2);else if(L==="shorts")U.gCut.value.set(99,-99,J.knee+.07,2);else if(L==="capri")U.gCut.value.set(99,-99,lerp(J.knee,J.ankle,.5),2);else U.gCut.value.set(99,-99,-99,0)}
 else U.gCut.value.set(99,-99,-99,0)}
/* ---------- agbada ---------- */
function agbadaGeo(r,skin,J){const g0=skin.geometry;if(g0.userData.agb)return g0.userData.agb;
 /* a wide robe that falls from the shoulders; it rides on the chest and hip bones so the arms move freely inside it */
 const bones=skin.skeleton.bones,bi=n=>{const i=bones.findIndex(b=>(typeof partOf==="function"?partOf(b):b.name)===n);return i<0?0:i},s1=bi("spine01"),s5=bi("spine05");const tL=bi("upperleg01L"),tR=bi("upperleg01R");
 /* shape: wide over the arms, tapering a little to the hem, sides shorter than the front (the classic drape),
    soft folds that grow toward the hem and diagonal drape lines falling from the shoulders */
 const W0=J.sh+.31,W1=J.sh+.17,NA=72,NV=26,yC=J.shY-.16,
  top=a=>{if(a<.1)return J.neck-.035-(1-a/.1)*.025;if(a<J.sh)return lerp(J.neck-.035,J.shY+.045,(a-.1)/(J.sh-.1));const k=Math.min(1,(a-J.sh)/(W0-J.sh));return lerp(J.shY+.045,yC,k*k*(3-2*k))},
  hem=a=>J.ankle+.17+.42*Math.pow(Math.min(1,a/W0),3.2);
 const pos=[],idx=[],si=[],sw=[],uv=[];
 for(let i=0;i<=NA;i++){const a=i/NA*Math.PI*2,sx=Math.sin(a),cz=Math.cos(a);
  for(let j=0;j<=NV;j++){const v=j/NV;
   /* width at this height: full over the arms, then easing in toward the hem */
   const x0=sx*W0,t0=top(Math.abs(x0)),h0=hem(Math.abs(x0)),y=lerp(t0,h0,v),fall=Math.max(0,Math.min(1,(yC-y)/(yC-J.ankle))),Wy=lerp(W0,W1,fall*fall*.9+fall*.1),x=sx*Wy;
   const drop=Math.min(1,(t0-y)/.45),D=cz>0?lerp(.2,.27,drop):lerp(.16,.23,drop);
   /* folds: vertical ripples (deeper low down) + diagonal drape from the shoulders on the arm panels */
   const amp=(.006+.03*Math.pow(v,1.3))*(.45+.55*Math.abs(cz)),rip=amp*Math.sin(a*13+1.7)+amp*.45*Math.sin(a*29+.4),side=Math.max(0,Math.min(1,(Math.abs(x)-J.sh)/.2))*(1-v),diag=.018*side*Math.sin((Math.abs(x)*1.1+(J.shY-y)*1.6)*26);
   const nx=sx,nz=cz*(Wy/D),nl=Math.hypot(nx,nz)||1,off=rip+diag;
   pos.push(x+off*nx/nl,y,J.nz-.01+D*cz+off*nz/nl);uv.push(i/NA,v);
   const w1=Math.max(0,Math.min(1,(y-J.hip)/.45));
   const f=Math.max(0,Math.min(1,(J.hip-y)/.25))*Math.max(0,cz)*.6,xl=Math.max(0,Math.min(1,(x+.08)/.16));
   si.push(s1,s5,tL,tR);sw.push(w1,(1-w1)*(1-f),f*xl,f*(1-xl))}}
 for(let i=0;i<NA;i++)for(let j=0;j<NV;j++){const a=i*(NV+1)+j,b=(i+1)*(NV+1)+j;idx.push(a,a+1,b,b,a+1,b+1)}
 const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));g.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));
 g.setAttribute("skinIndex",new THREE.Uint16BufferAttribute(si,4));g.setAttribute("skinWeight",new THREE.Float32BufferAttribute(sw,4));g.setIndex(idx);g.computeVertexNormals();
 return g0.userData.agb=g}
function agbada(r,J,robe,o){let skin=null;r.g.traverse(m=>{if(m.isSkinnedMesh&&typeof partOf==="function"&&partOf(m)==="skin")skin=m});if(!skin)return;
 const g=agbadaGeo(r,skin,J),mat=robe.material.clone();mat.side=THREE.DoubleSide;mat.normalMap=null;mat.vertexColors=false;mat.aoMap=null;mat.roughnessMap=null;mat.metalnessMap=null;if(robe.material.userData.gU){mat.userData={};const k=mat.map&&mat.map.__k||"plain";if(typeof FAB!=="undefined")FAB.tri(mat,k)}
 const m=new THREE.SkinnedMesh(g,mat);m.name="agbada";m.frustumCulled=false;m.castShadow=true;m.bind(skin.skeleton,skin.bindMatrix);skin.parent.add(m);robe.visible=false;r.agb=m;
 const U=mat.userData.gU;if(U){U.gJ.value.set(J.neck,J.wr,J.sh,J.hip);const ts=o&&o.trim!=null?TRIMS[o.trim]:null,tc=ts&&ts.k!=="auto"?ts.k:0xd4a017;if(tc==="none")U.gTrim.value.set(0,0,0,0);else{const c=lin(tc);U.gTrim.value.set(c.r,c.g,c.b,1|64)}}}
/* ---------- jewellery ---------- */
function at(bone,wp){const v=wp.clone();bone.worldToLocal(v);return v}
function beads(r,J,kind){const B=r.B,bone=B.sp1||B.neck;if(!bone)return;const gold=kind===2,two=kind===3;
 const mat=new THREE.MeshStandardMaterial({color:gold?0xd8a83a:0xd8462a,roughness:gold?.28:.35,metalness:gold?.8:.05});
 const strands=two?[[0,1],[.06,1.18]]:[[0,1]],per=gold?70:30,geo=new THREE.SphereGeometry(gold?.0055:.0115,gold?6:8,gold?4:6);
 const im=new THREE.InstancedMesh(geo,mat,per*strands.length),M=new THREE.Matrix4(),nk=V();B.neck.getWorldPosition(nk);let c=0;
 const big=r.agb?1.35:1,fz=r.agb?.11:0;strands.forEach(([dy,sc0])=>{const sc=sc0*big;for(let i=0;i<per;i++){const a=i/per*Math.PI*2,w=V().set(nk.x+Math.sin(a)*.092*sc,nk.y-.075-dy-.045*Math.max(0,Math.cos(a))*sc,nk.z+.01+fz*Math.max(0,Math.cos(a))+Math.cos(a)*.088*sc);
  M.makeTranslation(...at(bone,w).toArray());im.setMatrixAt(c++,M)}});im.instanceMatrix.needsUpdate=true;im.castShadow=false;im.frustumCulled=false;im.name="beads";bone.add(im)}
function earrings(r){const B=r.B;if(!B.head||typeof WARD==="undefined"||!WARD.eyes)return;const e=WARD.eyes(r),mat=new THREE.MeshStandardMaterial({color:0xe2b44a,roughness:.25,metalness:.85});
 [-1,1].forEach(s=>{const h=new THREE.Mesh(new THREE.TorusGeometry(.011,.0025,6,14),mat);h.position.set(s*.074,e.y-.045,e.z-.088);h.rotation.y=Math.PI/2;h.name="earring";B.head.add(h)})}
function watch(r){const B=r.B;if(!B.laL||!B.hL)return;const wr=V(),el=V();B.hL.getWorldPosition(wr);B.laL.getWorldPosition(el);const p=wr.clone().lerp(el,.1);
 const g=new THREE.Group();g.name="watch";const band=new THREE.Mesh(new THREE.TorusGeometry(.03,.007,6,16),new THREE.MeshStandardMaterial({color:0x2a2018,roughness:.6}));g.add(band);
 const face=new THREE.Mesh(new THREE.CylinderGeometry(.016,.016,.008,16),new THREE.MeshStandardMaterial({color:0xd9d9d9,roughness:.2,metalness:.85}));face.position.y=.031;g.add(face);
 B.laL.add(g);g.position.copy(at(B.laL,p));const dir=at(B.laL,wr).sub(at(B.laL,el)).normalize();g.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),dir)}
/* ---------- entry ---------- */
function apply(r,o){if(!r||!r.g||!r.B||!o)return;const old=[];r.g.traverse(m=>{if(m.name==='beads'||m.name==='earring'||m.name==='watch')old.push(m)});old.forEach(m=>m.parent&&m.parent.remove(m));const J=joints(r),ot=o.mx&&typeof WARD!=="undefined"?WARD.spec(o):((typeof OUT!=="undefined"&&OUT[o.out])||{});
 const skinHex=typeof SKINS!=="undefined"&&SKINS[o.skin]!==undefined?SKINS[o.skin]:(typeof o.skin==="number"&&o.skin>255?o.skin:0x6e4129),skinC=lin(skinHex).multiplyScalar(.62);
 const shortSkirt=o.mx&&(o.bt==="skirt"||o.bt==="wrap")&&o.len&&o.len!=="long";let robe=null;
 r.g.traverse(m=>{if(!m.isMesh||typeof partOf!=="function")return;const n=partOf(m);
  if(n==="trousers"&&shortSkirt){m.visible=true;m.userData.asLegs=1}
  if(n==="low_robe"&&m.visible)robe=m;shade(m,J,o,ot,skinC)});
 if(robe)agbada(r,J,robe,o);
 if(o.bead)beads(r,J,o.bead);if(o.ear)earrings(r);if(o.watch)watch(r)}
return{apply,TRIMS,CUTS,LENS,joints}})();
