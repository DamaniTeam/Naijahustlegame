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
C.walk=dec("walk");C.idle=dec("idle",.5);C.sit=dec("sit");C.jog=dec("jog");
let ON=true;try{ON=localStorage.getItem("nh_moves")!=="0"}catch(e){}
const T=[0,0,0,0],Q1=new THREE.Quaternion(),Q2=new THREE.Quaternion(),Q3=new THREE.Quaternion(),QP=new THREE.Quaternion();
function samp(c,u,j,out){const f=(((u%1)+1)%1)*c.n,i0=Math.floor(f)%c.n,i1=(i0+1)%c.n,t=f-Math.floor(f),a=c.a,p=(i0*NB+j)*4,q=(i1*NB+j)*4;
 let d=a[p]*a[q]+a[p+1]*a[q+1]+a[p+2]*a[q+2]+a[p+3]*a[q+3],sg=d<0?-1:1;
 const x=a[p]+(a[q]*sg-a[p])*t,y=a[p+1]+(a[q+1]*sg-a[p+1])*t,z=a[p+2]+(a[q+2]*sg-a[p+2])*t,w=a[p+3]+(a[q+3]*sg-a[p+3])*t,n=Math.hypot(x,y,z,w)||1;
 return out.set(x/n,y/n,z/n,w/n)}
/* before humanPose(o,pp): learn this rig's rest pose once */
function pre(o){if(o.R0||!ON||!o.B)return;humanPose(o,{});o.R0=K.map(k=>o.B[k]?o.B[k].quaternion.clone():null)}
/* after humanPose(o,pp): blend the clips over the hand-made pose.
   mw = walking weight, sws = seated weight, ph = stride phase, ovw = activity pose weight */
function post(o,mw,sws,ph,t,ovw){if(!ON||!o.R0)return;const W=1-Math.min(1,ovw||0);if(W<.01)return;
 const uw=ph/(Math.PI*2),ui=t/C.idle.d+(o.aOff||(o.aOff=Math.random()*7)),us=t/C.sit.d+o.aOff;
 for(let j=0;j<NB;j++){const b=o.B[K[j]],r=o.R0[j];if(!b||!r)continue;
  samp(C.idle,ui,j,Q1);if(mw>.01){samp(C.walk,uw,j,Q2);Q1.slerp(Q2,mw)}
  if(sws>.01){samp(C.sit,us,j,Q3);Q1.slerp(Q3,sws)}
  QP.copy(r).multiply(Q1);if(W>=.99)b.quaternion.copy(QP);else b.quaternion.slerp(QP,W)}o.aD=1}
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
