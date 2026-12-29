/* =====================================================================
   anims.js — motion-captured-style body moves (Dec 29, owner approved
   the free Quaternius packs). Clips come from Universal Animation
   Library 1 (Quaternius, CC0 1.0), retargeted offline onto our MakeHuman
   rigs (data in animdata.js: per-bone rotation from each rig's rest pose).
   Stage 1: walk, standing idle, seated idle — for everyone drawn through
   animW (player, family, NPCs). Activity poses (studyOverlay / ovf),
   lying in bed, vehicles and room ticks (gym etc.) still win.
   Pause → "Moves: New / Classic" (localStorage nh_moves; Classic = the
   old hand-made poses).
   ===================================================================== */
const ANIM=(()=>{
const D=window.ANIMDATA;if(!D||typeof THREE==="undefined")return{pre(){},post(){},reset(){},on:()=>false,setOn(){}};
const K=D.keys,NB=K.length,C={};
const SOFTK={clL:1,clR:1,uaL:1,uaR:1,laL:1,laR:1,thL:1,thR:1,shL:1,shR:1,ftL:1,ftR:1};
function dec(k,soft){const c=D.c[k];if(!c)return null;const raw=atob(c.b),a=new Float32Array(raw.length);
 for(let i=0;i<raw.length;i++){let v=raw.charCodeAt(i);if(v>127)v-=256;a[i]=v/127}
 for(let i=0;i<a.length;i+=4){const j=(i/4)%NB;let s=soft&&SOFTK[K[j]]?soft:1;
  /* soften toward the rest pose (identity) for a calmer stance */
  let x=a[i]*s,y=a[i+1]*s,z=a[i+2]*s,w=a[i+3]*s+(1-s);const n=Math.hypot(x,y,z,w)||1;a[i]=x/n;a[i+1]=y/n;a[i+2]=z/n;a[i+3]=w/n}
 return{n:c.n,d:c.d,a}}
C.walk=dec("walk");C.idle=dec("idle",.5);C.sit=dec("sit");C.jog=dec("jog");C.phone=dec("phone");
let ON=true;try{ON=localStorage.getItem("nh_moves")!=="0"}catch(e){}
const T=[0,0,0,0],Q1=new THREE.Quaternion(),Q2=new THREE.Quaternion(),Q3=new THREE.Quaternion(),QP=new THREE.Quaternion();
function samp(c,u,j,out){const f=(((u%1)+1)%1)*c.n,i0=Math.floor(f)%c.n,i1=(i0+1)%c.n,t=f-Math.floor(f),a=c.a,p=(i0*NB+j)*4,q=(i1*NB+j)*4;
 let d=a[p]*a[q]+a[p+1]*a[q+1]+a[p+2]*a[q+2]+a[p+3]*a[q+3],sg=d<0?-1:1;
 const x=a[p]+(a[q]*sg-a[p])*t,y=a[p+1]+(a[q+1]*sg-a[p+1])*t,z=a[p+2]+(a[q+2]*sg-a[p+2])*t,w=a[p+3]+(a[q+3]*sg-a[p+3])*t,n=Math.hypot(x,y,z,w)||1;
 return out.set(x/n,y/n,z/n,w/n)}
/* before humanPose(o,pp): learn this rig's rest pose once */
function pre(o){if(o.R0||!(ON||o.lay)||!o.B)return;humanPose(o,{});o.R0=K.map(k=>o.B[k]?o.B[k].quaternion.clone():null)}
/* after humanPose(o,pp): blend the clips over the hand-made pose.
   mw = walking weight, sws = seated weight, ph = stride phase, ovw = activity pose weight */
function post(o,mw,sws,ph,t,ovw){if(!o.R0)return;const W=ON?1-Math.min(1,ovw||0):0;
 if(W>=.01){const uw=ph/(Math.PI*2),ui=t/C.idle.d+(o.aOff||(o.aOff=Math.random()*7)),us=t/C.sit.d+o.aOff;
 for(let j=0;j<NB;j++){const b=o.B[K[j]],r=o.R0[j];if(!b||!r)continue;
  samp(C.idle,ui,j,Q1);if(mw>.01){samp(C.walk,uw,j,Q2);Q1.slerp(Q2,mw)}
  if(sws>.01){samp(C.sit,us,j,Q3);Q1.slerp(Q3,sws)}
  QP.copy(r).multiply(Q1);if(W>=.99)b.quaternion.copy(QP);else b.quaternion.slerp(QP,W)}o.aD=1}
 if(o.lay)layer(o,t)}
/* upper-body layer (phone call): arms, shoulders, chest, neck, head follow the clip over whatever the legs do */
const MASK={sp3:.5,sp1:.8,neck:1,head:.7,clL:1,clR:1,uaL:1,uaR:1,laL:1,laR:1,hL:1,hR:1};
function layer(o,t){const L=o.lay,dt=Math.min(.1,Math.max(0,t-(L.lt||t)));L.lt=t;L.w+=(L.tw-L.w)*Math.min(1,dt*5);if(L.tw===0&&L.w<.02){o.lay=null;return}
 const c=C[L.c];if(!c)return;const u=(t-(L.t0||(L.t0=t)))/c.d;
 for(let j=0;j<NB;j++){const m=MASK[K[j]];if(!m)continue;const b=o.B[K[j]],r=o.R0[j];if(!b||!r)continue;samp(c,u,j,Q1);QP.copy(r).multiply(Q1);b.quaternion.slerp(QP,L.w*m)}o.aD=1;if(L.c==="phone"&&typeof PHONE!=="undefined")PHONE.place(o)}
/* Anything that poses a body after animW (lying in bed, gym, film set...) calls humanPose again.
   humanPose only sets the bones it uses, so humanPose calls reset() first: every bone back to the
   rest pose — otherwise a clip's shoulder or neck turn would stay on. */
function reset(o){o.aD=0;if(!o.R0)return;for(let j=0;j<NB;j++){const b=o.B[K[j]];if(b&&o.R0[j])b.quaternion.copy(o.R0[j])}}
function setOn(v){ON=!!v;try{localStorage.setItem("nh_moves",v?"1":"0")}catch(e){}}
/* Pause screen row */
(function add(){const pb=document.querySelector("#pauseS .pbox"),ref=document.getElementById("relL");if(!pb||!ref)return setTimeout(add,900);if(document.getElementById("anM"))return;
 const row=document.createElement("div");row.className="gfx";row.innerHTML='Moves: <span id="anM"></span>';
 const n=document.createElement("p");n.className="gfxn";n.textContent="New = smoother walking, standing and sitting. Classic = the old poses.";
 const host=ref.closest(".gfx");(host.nextElementSibling&&host.nextElementSibling.classList.contains("gfxn")?host.nextElementSibling:host).after(row,n);
 const draw=()=>{const el=document.getElementById("anM");el.innerHTML='<button class="'+(ON?"on":"")+'" data-m="1">New</button><button class="'+(ON?"":"on")+'" data-m="0">Classic</button>';
  el.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{setOn(b.dataset.m==="1");draw()})};draw()})();
return{pre,post,reset,on:()=>ON,setOn,C}})();
/* =====================================================================
   PHONE — you can see phone calls (Dec 29, body moves stage 2). The player
   lifts a phone to the ear (Quaternius Idle_TalkingPhone_Loop, upper body
   only, so you can stand, sit or walk while talking) and the call's lines
   show as speech bubbles. Calls made in the Phone app close the phone so you
   see the call; menu calls (📞 / "Call …") play above the menu. Looks only:
   time, money and stats are still charged by the call itself, once.
   ===================================================================== */
const PHONE=(()=>{let P=null,end=0,raf=0,seen=0;const V1=new THREE.Vector3(),V2=new THREE.Vector3(),UP=new THREE.Vector3(),NR=new THREE.Vector3(),XX=new THREE.Vector3(),M=new THREE.Matrix4();
 function mk(){const g=new THREE.Group(),b=new THREE.Mesh(new THREE.BoxGeometry(.072,.15,.013),new THREE.MeshLambertMaterial({color:0x1d1d24})),sc=new THREE.Mesh(new THREE.PlaneGeometry(.062,.13),new THREE.MeshBasicMaterial({color:0x2f6fd6}));
  sc.position.z=-.0075;sc.rotation.y=Math.PI;g.add(b,sc);g.name="phoneProp";return g}
 function busy(){return (typeof ACTV!=="undefined"&&ACTV)||(typeof G!=="undefined"&&G.sleeping)||typeof pl==="undefined"}
 /* called from the layer after the player's bones are posed */
 function place(o){if(!P||typeof pl==="undefined"||o!==pl)return;const par=pl.g.parent;if(!par)return;if(P.parent!==par)par.add(P);seen=performance.now();
  pl.g.updateMatrixWorld(true);pl.B.hR.getWorldPosition(V1);pl.B.head.getWorldPosition(V2);
  const ang=pl.ang||0;NR.set(-Math.cos(ang),0,Math.sin(ang));/* the player's right side: the screen faces the cheek */
  UP.copy(V2).sub(V1).normalize().lerp(new THREE.Vector3(0,1,0),.35).normalize();XX.crossVectors(UP,NR).normalize();NR.crossVectors(XX,UP).normalize();
  M.makeBasis(XX,UP,NR);P.quaternion.setFromRotationMatrix(M);P.position.copy(V1).lerp(V2,.3);P.visible=(pl.lay&&pl.lay.w>.5)||false}
 function loop(){raf=0;if(!P)return;const now=performance.now();
  if(now>end||busy()){stop();}else if(now-seen>250)P.visible=false;if(P)raf=requestAnimationFrame(loop)}
 function stop(){if(typeof pl!=="undefined"&&pl.lay&&pl.lay.c==="phone")pl.lay.tw=0;if(P){if(P.parent)P.parent.remove(P);P=null}}
 /* lines: [[text said by you, text said by them], ...]; who = the other person's name */
 function talk(who,lines,sec){if(typeof pl==="undefined"||busy())return false;if(typeof ANIM==="undefined"||!ANIM.C.phone)return false;
  if(!P)P=mk();pl.lay={c:"phone",w:pl.lay&&pl.lay.c==="phone"?pl.lay.w:0,tw:1};if(!pl.R0)ANIM.pre(pl);
  const L=(lines||[]).filter(x=>x&&(x[0]||x[1])),per=3.4,dur=Math.max(sec||6,L.length*(per+.3)*2+1);end=performance.now()+dur*1000;
  const bf=window.bubFor||null;let k=0;
  const sayNext=()=>{if(!P||k>=L.length*2)return;const i=k>>1,me=!(k&1),tx=L[i][me?0:1];k++;if(tx&&bf){try{bf(pl,me?tx:"📞 "+who+": "+tx,per)}catch(e){}}setTimeout(sayNext,tx?per*1000+300:0)};
  if(L.length)setTimeout(sayNext,450);else if(bf){try{bf(pl,"📞 "+(who||"…"),Math.min(dur,4))}catch(e){}}
  if(!raf)raf=requestAnimationFrame(loop);return true}
 /* menu calls: any option starting with 📞 or "Call …", or a 📞 popup answered (not ignored) */
 document.addEventListener("click",e=>{const b=e.target&&e.target.closest&&e.target.closest("#pn button.a");if(!b||b.disabled||b.dataset.i==="x")return;
  const lab=(b.childNodes[0]&&b.childNodes[0].textContent||b.textContent||"").trim(),h=(document.querySelector("#pn h3")||{}).textContent||"";
  const call=/^📞/.test(lab)||/^call\b/i.test(lab)||(/📞/.test(h)&&!/ignore|decline|later|reject|don.?t|no\b|block|hang up|leave/i.test(lab));
  if(!call)return;const m=(lab+" "+h).match(/call (\w+)|📞\s*(\w+)/i),who=m?(m[1]||m[2]):"";setTimeout(()=>talk(/^(the|them|for|a)$/i.test(who)?"":who,null,6),80)},true);
 return{talk,stop,place,get on(){return !!P}}})();

