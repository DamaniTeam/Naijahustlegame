/* Naija Hustle · movement foundation: smooth camera-relative controller, capsule collision with sliding,
   stuck detection and recovery, outdoor path-finding for tap-to-move, a destination marker,
   and camera-obstruction fading (indoors and outdoors). Visibility never changes collision. */
const MOVE=(()=>{
const R=.26;/* player capsule radius in metres (indoors) */
let FDT=1/60;
const V={x:0,z:0},VO={x:0,y:0};let stuckT=0,lastRepath=0;
function setDt(dt){FDT=Math.max(.001,dt)}
function angK(rate){return 1-Math.exp(-FDT*rate)}
/* ---------- indoor: circle vs boxes, pushed out along the shortest way so you slide along walls ---------- */
function resolve(I,x,z){const W=I.w/2-R-.06,D=I.d/2-R-.06;for(let it=0;it<3;it++){let moved=false;
  for(const s of I.sol){const cx=Math.max(s[0],Math.min(x,s[1])),cz=Math.max(s[2],Math.min(z,s[3])),dx=x-cx,dz=z-cz,d=Math.hypot(dx,dz);
   if(d<R){if(d>1e-5){x=cx+dx/d*R;z=cz+dz/d*R}else{/* centre inside the box: leave by the nearest face */const l=x-s[0],r=s[1]-x,b=z-s[2],t=s[3]-z,m=Math.min(l,r,b,t);if(m===l)x=s[0]-R;else if(m===r)x=s[1]+R;else if(m===b)z=s[2]-R;else z=s[3]+R}moved=true}}
  x=Math.max(-W,Math.min(W,x));z=Math.max(-D,Math.min(D,z));if(!moved)break}
 return{x,z}}
function freeIn(I,x,z){if(Math.abs(x)>I.w/2-R-.05||Math.abs(z)>I.d/2-R-.05)return false;return!I.sol.some(s=>{const cx=Math.max(s[0],Math.min(x,s[1])),cz=Math.max(s[2],Math.min(z,s[3]));return Math.hypot(x-cx,z-cz)<R-.005})}
/* look a short way ahead: which side (left/right) gets round the obstacle soonest? sticky so you don't wobble */
let sideS=0,sideT=0;
function lookSide(free,x,z,dx,dz,ahead,maxL,st){const px=-dz,pz=dx,now=performance.now(),pref=now-sideT<700?sideS:0;let best=null;
 for(let L=st;L<=maxL+1e-6;L+=st){for(const s of pref?[pref,-pref]:[1,-1]){const ax=x+px*s*L,az=z+pz*s*L;if(free(ax,az)&&free(ax+dx*ahead,az+dz*ahead)){/* the sideways strip must be clear too */let ok=true;for(let l=st;l<L;l+=st)if(!free(x+px*s*l,z+pz*s*l)){ok=false;break}if(ok){best={s,L};break}}}if(best)break}
 if(best){sideS=best.s;sideT=now}return best}
/* soft personal space with people who walk around: they never trap you */
function people(){const L=[],I=INT[MODE];if(!I)return L;if(I.npcs)I.npcs.forEach(n=>{if(n.solid===0&&n.r&&n.r.g.visible)L.push(n.r.g.position)});
 if(MODE==="home"&&typeof FAMILY!=="undefined"&&FAMILY.F&&FAMILY.F.ppl&&FAMILY.F.I===I)FAMILY.F.ppl.forEach(p=>L.push({x:p.x,z:p.z}));if(I.rmates)I.rmates.list.forEach(m=>L.push({x:m.x,z:m.z}));return L}
function stepIn(I,dt,dirx,dirz,speed){const want=dirx||dirz,k=angK(want?12:22);V.x+=((want?dirx*speed:0)-V.x)*k;V.z+=((want?dirz*speed:0)-V.z)*k;if(!want&&Math.hypot(V.x,V.z)<.04){V.x=0;V.z=0}
 const ox=PI.x,oz=PI.z,dist=Math.hypot(V.x,V.z)*dt,steps=Math.max(1,Math.ceil(dist/.08));let x=PI.x,z=PI.z;
 for(let i=0;i<steps;i++){x+=V.x*dt/steps;z+=V.z*dt/steps;const r=resolve(I,x,z);x=r.x;z=r.z}
 people().forEach(p=>{const dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz);if(d<.5&&d>1e-4){const push=(.5-d)*.5;x+=dx/d*push;z+=dz/d*push}});
 {/* blocked head-on by something small (a table, a shelf end, a person)? glide sideways round it instead of pushing into it */
  const sp=speed*dt,prog=want?((x-ox)*dirx+(z-oz)*dirz):1;
  if(want&&prog<sp*.3){const side=lookSide((a,b)=>freeIn(I,a,b),ox,oz,dirx,dirz,.42,1.1,.12);if(side){const px=-dirz*side.s,pz=dirx*side.s;let tx=ox+px*sp*.95+dirx*sp*.15,tz=oz+pz*sp*.95+dirz*sp*.15;const r=resolve(I,tx,tz);x=r.x;z=r.z}}}
 const r2=resolve(I,x,z);PI.x=r2.x;PI.z=r2.z;const moved=Math.hypot(PI.x-ox,PI.z-oz);PI.f+=moved*4.6;PI.mv=moved>dt*.25?1:0;
 /* stuck: pushing but not moving */
 if(want&&moved<speed*dt*.15)stuckT+=dt;else stuckT=Math.max(0,stuckT-dt*2);return moved}
function stuck(){return stuckT}
function clearStuck(){stuckT=0}
/* nearest safe spot (indoors or outdoors) without changing anything else in the save */
function unstuck(){if(MODE==="out"){for(let r=0;r<80;r+=2)for(let a=0;a<16;a++){const x=P.x+Math.cos(a/16*Math.PI*2)*r,y=P.y+Math.sin(a/16*Math.PI*2)*r;if(x>10&&x<350&&y>20&&y<470&&!hit(x,y)){P.x=x;P.y=y;T=null;OP=null;stuckT=0;return true}}return false}
 const I=INT[MODE];if(!I)return false;if(PI.sit){PI.sit=null;PI.sw=0;PI.sd=0}for(let r=0;r<4;r+=.08)for(let a=0;a<24;a++){const x=PI.x+Math.cos(a/24*Math.PI*2)*r,z=PI.z+Math.sin(a/24*Math.PI*2)*r;if(freeIn(I,x,z)&&!blockI(I,x,z)){PI.x=x;PI.z=z;TP=null;TI=null;V.x=V.z=0;stuckT=0;return true}}return false}
/* ---------- outdoor: smooth velocity, sliding along building edges, path-finding for taps ---------- */
let OP=null;
function stepOut(dt,dirx,diry,speed){const want=dirx||diry,k=angK(want?11:20);VO.x+=((want?dirx*speed:0)-VO.x)*k;VO.y+=((want?diry*speed:0)-VO.y)*k;if(!want&&Math.hypot(VO.x,VO.y)<1){VO.x=0;VO.y=0}
 const ox=P.x,oy=P.y,inside=hit(P.x,P.y);let nx=P.x+VO.x*dt,ny=P.y+VO.y*dt;
 const ok=(x,y)=>inside||!hit(x,y);
 const sx=Math.abs(VO.x*dt)>.02,sy=Math.abs(VO.y*dt)>.02;/* an axis only counts as a slide if it actually moves you */
 if(ok(nx,ny)){P.x=nx;P.y=ny}else if(sx&&ok(nx,P.y)&&(!want||Math.abs(dirx)>.25)){P.x=nx}else if(sy&&ok(P.x,ny)&&(!want||Math.abs(diry)>.25)){P.y=ny}
 else if(want&&(()=>{const side=lookSide((a,b)=>!hit(a,b),P.x,P.y,dirx,diry,5,16,2);if(!side)return false;const s2=Math.hypot(VO.x,VO.y)*dt,px=-diry*side.s,py=dirx*side.s,x=P.x+px*s2,y=P.y+py*s2;if(ok(x,y)){P.x=x;P.y=y;return true}return false})()){}
 else{/* corner: try turning a little either way to slide round it */const sp=Math.hypot(VO.x,VO.y)*dt,a0=Math.atan2(VO.y,VO.x);for(const da of [.5,-.5,1,-1,1.4,-1.4]){const x=P.x+Math.cos(a0+da)*sp,y=P.y+Math.sin(a0+da)*sp;if(ok(x,y)){P.x=x;P.y=y;break}}}
 P.x=Math.max(10,Math.min(350,P.x));P.y=Math.max(20,Math.min(470,P.y));const moved=Math.hypot(P.x-ox,P.y-oy);P.f+=moved*.27;P.mv=moved>dt*2.5?1:0;
 if(want&&moved<speed*dt*.15)stuckT+=dt;else stuckT=Math.max(0,stuckT-dt*2);return moved}
/* A* over a 4-unit grid of the street map */
function outPath(sx,sy,tx,ty){const cs=4,x0=10,y0=20,nx=Math.ceil(340/cs),ny=Math.ceil(450/cs),id=(i,j)=>j*nx+i,cx=i=>x0+(i+.5)*cs,cy=j=>y0+(j+.5)*cs,free=(i,j)=>i>=0&&j>=0&&i<nx&&j<ny&&!hit(cx(i),cy(j));
 let si=Math.floor((sx-x0)/cs),sj=Math.floor((sy-y0)/cs),ti=Math.floor((tx-x0)/cs),tj=Math.floor((ty-y0)/cs);if(!free(ti,tj)){let best=null,bd=1e9;for(let r=1;r<10&&!best;r++)for(let i=ti-r;i<=ti+r;i++)for(let j=tj-r;j<=tj+r;j++)if(free(i,j)){const d=(i-ti)**2+(j-tj)**2;if(d<bd){bd=d;best=[i,j]}}if(!best)return null;[ti,tj]=best}
 const g=new Float32Array(nx*ny).fill(1e9),from=new Int32Array(nx*ny).fill(-1),cl=new Uint8Array(nx*ny),open=[id(si,sj)];g[id(si,sj)]=0;const h=(i,j)=>Math.hypot(i-ti,j-tj);let n=0;
 while(open.length&&n++<20000){let bi=0,bf=1e9;for(let k=0;k<open.length;k++){const c=open[k],f=g[c]+h(c%nx,(c/nx)|0);if(f<bf){bf=f;bi=k}}const c=open.splice(bi,1)[0];if(cl[c])continue;cl[c]=1;const ci=c%nx,cj=(c/nx)|0;if(ci===ti&&cj===tj)break;
  for(let di=-1;di<=1;di++)for(let dj=-1;dj<=1;dj++){if(!di&&!dj)continue;const ni=ci+di,nj=cj+dj;if(!free(ni,nj))continue;if(di&&dj&&(!free(ci+di,cj)||!free(ci,cj+dj)))continue;const nid=id(ni,nj),ng=g[c]+(di&&dj?1.414:1);if(ng<g[nid]){g[nid]=ng;from[nid]=c;open.push(nid)}}}
 let c=id(ti,tj);if(from[c]<0&&c!==id(si,sj))return null;const pts=[];while(c>=0&&c!==id(si,sj)){pts.unshift({x:cx(c%nx),y:cy((c/nx)|0)});c=from[c]}
 /* smooth: drop points that are in a straight free line */const out=[];let a={x:sx,y:sy};for(let k=0;k<pts.length;k++){const nxt=pts[k+1];if(nxt&&lineFree(a,nxt))continue;out.push(pts[k]);a=pts[k]}out.push({x:tx,y:ty});return out}
function lineFree(a,b){const d=Math.hypot(b.x-a.x,b.y-a.y),n=Math.ceil(d/2);for(let i=1;i<=n;i++){const x=a.x+(b.x-a.x)*i/n,y=a.y+(b.y-a.y)*i/n;if(hit(x,y))return false}return true}
function goOut(tx,ty,ref){OP=outPath(P.x,P.y,tx,ty)||[{x:tx,y:ty}];OP.ref=ref||{x:tx,y:ty};T=OP.ref;marker(MODE,(tx-180)/10,(ty-240)/10)}
function ref(){return OP&&OP.ref}
function followOut(){if(!OP||!OP.length)return null;const q=OP[0],dx=q.x-P.x,dy=q.y-P.y,m=Math.hypot(dx,dy);if(m<(OP.length>1?3:2.5)){OP.shift();if(!OP.length){OP=null;T=null;hideMarker();return null}return followOut()}return{x:dx/m,y:dy/m}}
function cancelOut(){if(OP){OP=null;hideMarker()}}
/* ---------- destination marker ---------- */
let MK=null,mkScene=null;
function marker(mode,x,z){const sc=mode==="out"?S3:(INT[mode]&&INT[mode].sc);if(!sc)return;if(!MK){MK=new THREE.Mesh(new THREE.RingGeometry(.18,.26,24),new THREE.MeshBasicMaterial({color:0xffd166,transparent:true,opacity:.9,depthWrite:false}));MK.rotation.x=-Math.PI/2;MK.renderOrder=3}
 if(MK.parent!==sc){MK.parent&&MK.parent.remove(MK);sc.add(MK)}MK.position.set(x,.03,z);MK.visible=true;MK.userData.t=performance.now()}
function hideMarker(){if(MK)MK.visible=false}
function markerTick(){if(!MK||!MK.visible)return;const s=1+Math.sin(performance.now()/180)*.12;MK.scale.set(s,s,s);if(MODE!=="out"&&!TP&&!TI)hideMarker()}
/* ---------- camera obstruction: fade whatever stands between the camera and the player ---------- */
const FADE=new Map();let cand=null,candScene=null,lastScan=0;const _rc=new THREE.Raycaster(),_ray=new THREE.Ray(),_v=new THREE.Vector3(),_w=new THREE.Vector3(),_d=new THREE.Vector3(),_b=new THREE.Box3();
function buildCand(sc,outdoor){const L=[];sc.updateMatrixWorld(true);sc.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||o.isSprite||!o.visible)return;let p=o.parent,skip=false;while(p){if(p.isBone||p.isSkinnedMesh||(p.userData&&p.userData.noFade))skip=true;p=p.parent}if(skip||!o.geometry)return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();const bb=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld),sz=new THREE.Vector3();bb.getSize(sz);
  if(outdoor){const overhead=bb.min.y>1.8&&bb.max.y<14;/* awnings, canopies, roofs */if((sz.y<1.3&&!overhead)||Math.max(sz.x,sz.z)>45||bb.max.y<1.6)return}else{const thin=Math.min(sz.x,sz.z)<.4;/* partition walls and wall panels of any length */if(sz.y<1.2||bb.max.y<1.4||(Math.max(sz.x,sz.z)>3.6&&!thin)||Math.max(sz.x,sz.z)>9)return}
  L.push({o,bb,big:Math.max(sz.x,sz.y,sz.z)>6})});return L}
function fadeTick(sc,target,outdoor){const t=performance.now();if(candScene!==sc){restoreAll();cand=buildCand(sc,outdoor);candScene=sc}
 if(t-lastScan>130){lastScan=t;const hitNow=new Set(),cp=cam.position;[.45,.9,1.3,1.7].forEach(hy=>{_v.set(target.x,hy,target.z);_d.subVectors(_v,cp);const len=_d.length();_d.normalize();_ray.set(cp,_d);
   cand.forEach(c=>{const inC=c.bb.containsPoint(cp),inT=c.bb.containsPoint(_v);let p=null;if(!inC)p=_ray.intersectBox(c.bb,_w);if(!inC&&!(p&&p.distanceTo(cp)<len-.35))return;
    if(c.big||inT){/* big merged meshes (a row of trees, a block of buildings): test the real triangles, not the box */_rc.set(cp,_d);_rc.far=len-.35;_rc.camera=cam;if(_rc.intersectObject(c.o,false).length)hitNow.add(c.o);return}hitNow.add(c.o)})});
  hitNow.forEach(o=>{if(!FADE.has(o)){const orig=o.material,mats=(Array.isArray(orig)?orig:[orig]).map(m=>{const c=m.clone();c.userData.o0=m.transparent?m.opacity:1;c.transparent=true;return c});o.material=Array.isArray(orig)?mats:mats[0];FADE.set(o,{orig,mats,a:1,want:.22})}else FADE.get(o).want=.22});
  FADE.forEach((f,o)=>{if(!hitNow.has(o))f.want=1})}
 const k=angK(9);FADE.forEach((f,o)=>{f.a+=(f.want-f.a)*k;f.mats.forEach(m=>{m.opacity=f.a*(m.userData.o0!=null?m.userData.o0:1);m.depthWrite=f.a>.95});if(f.want===1&&f.a>.985){o.material=f.orig;FADE.delete(o)}})}
function restoreAll(){FADE.forEach((f,o)=>{o.material=f.orig});FADE.clear()}
function invalidate(){candScene=null}
return{ref,setDt,angK,stepIn,stepOut,unstuck,stuck,clearStuck,goOut,followOut,cancelOut,marker,hideMarker,markerTick,fadeTick,invalidate,freeIn,resolve,get V(){return V},R}})();
