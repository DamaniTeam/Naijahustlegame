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
const D=window.ANIMDATA;if(!D||typeof THREE==="undefined")return{pre(){},post(){},reset(){},npc(){},moment(){return false},hold(){},pose(){return false},oneShot(){return false},on:()=>false,setOn(){}};
const K=D.keys,NB=K.length,C={};
const SOFTK={clL:1,clR:1,uaL:1,uaR:1,laL:1,laR:1,thL:1,thR:1,shL:1,shR:1,ftL:1,ftR:1};
function dec(k,soft){const c=D.c[k];if(!c)return null;const raw=atob(c.b),a=new Float32Array(raw.length);
 for(let i=0;i<raw.length;i++){let v=raw.charCodeAt(i);if(v>127)v-=256;a[i]=v/127}
 for(let i=0;i<a.length;i+=4){const j=(i/4)%NB;let s=soft&&SOFTK[K[j]]?soft:1;
  /* soften toward the rest pose (identity) for a calmer stance */
  let x=a[i]*s,y=a[i+1]*s,z=a[i+2]*s,w=a[i+3]*s+(1-s);const n=Math.hypot(x,y,z,w)||1;a[i]=x/n;a[i+1]=y/n;a[i+2]=z/n;a[i+3]=w/n}
 return{n:c.n,d:c.d,a}}
C.walk=dec("walk");C.idle=dec("idle",.5);C.sit=dec("sit");C.jog=dec("jog");C.phone=dec("phone");C.talk=dec("talk");C.sitTalk=dec("sitTalk");C.dance=dec("dance");C.sitIn=dec("sitIn");C.sitOut=dec("sitOut");C.pick=dec("pick");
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
/* an activity pose that only moves the arms / chest / head (carrying a basket, a trolley, eating standing, a
   yawn…) no longer freezes the legs in the old walk: the clip drives the body and only the bones that pose
   uses are put back (ARMK maps humanPose keys → bones). Poses that set hips/knees still replace everything. */
const ARMK={aL:["clL","uaL","laL","hL"],eL:["laL","hL"],oL:["uaL"],aR:["clR","uaR","laR","hR"],eR:["laR","hR"],oR:["uaR"],sp:["root","sp5","sp3","sp1"],twist:["sp5","sp3","sp1"],hd:["neck","head"],hy:["neck","head"]};
const LEGK={hL:1,hR:1,kL:1,kR:1,sw:1};const SAVE={};
function keepOf(ov){if(!ov)return null;let n=0;for(const k in ov){if(LEGK[k])return null;n++}if(!n)return null;const s=new Set();for(const k in ov)(ARMK[k]||[]).forEach(b=>s.add(b));return s.size?s:null}
/* clamp a one-shot clip at its last frame (no wrap to frame 0) */
function once(c,p){return Math.max(0,Math.min(1,p))*(c.n-1)/c.n}
function post(o,mw,sws,ph,t,ovw){if(!o.R0)return;let W=ON?1-Math.min(1,ovw||0):0,keep=null;
 if(ON&&ovw>.001){keep=keepOf(o.lastOv);if(keep){W=1;keep.forEach(k=>{const b=o.B[k];if(b)(SAVE[k]||(SAVE[k]=new THREE.Quaternion())).copy(b.quaternion)})}}
 /* sitting down / standing up: Sitting_Enter or Sitting_Exit by how far into the move you are */
 const dir=sws>(o.swP||0)+1e-4?1:sws<(o.swP||0)-1e-4?-1:(o.swD||0);o.swP=sws;o.swD=dir;const tr=sws>.01&&sws<.99&&dir!==0;
 if(W>=.01){const uw=ph/(Math.PI*2),ui=t/C.idle.d+(o.aOff||(o.aOff=Math.random()*7)),us=t/C.sit.d+o.aOff;
 for(let j=0;j<NB;j++){const b=o.B[K[j]],r=o.R0[j];if(!b||!r)continue;
  samp(C.idle,ui,j,Q1);if(mw>.01){samp(C.walk,uw,j,Q2);Q1.slerp(Q2,mw)}
  if(tr&&C.sitIn&&C.sitOut){if(dir>0)samp(C.sitIn,once(C.sitIn,sws),j,Q3);else samp(C.sitOut,once(C.sitOut,1-sws),j,Q3);Q1.slerp(Q3,Math.min(1,Math.min(sws,1-sws)*8+.6))}
  else if(sws>.01){samp(C.sit,us,j,Q3);Q1.slerp(Q3,sws)}
  QP.copy(r).multiply(Q1);if(W>=.99)b.quaternion.copy(QP);else b.quaternion.slerp(QP,W)}o.aD=1}
 if(keep)keep.forEach(k=>{const b=o.B[k];if(b&&SAVE[k])b.quaternion.slerp(SAVE[k],Math.min(1,ovw))});
 if(ON)conv(o,t,sws);if(o.lay)layer(o,t,mw)}
/* one clip over the whole body (or the masked part) at weight w */
function put(o,c,u,w,mask){if(!c||w<.01)return;for(let j=0;j<NB;j++){const m=mask?mask[K[j]]:1;if(!m)continue;const b=o.B[K[j]],r=o.R0[j];if(!b||!r)continue;samp(c,u,j,Q1);QP.copy(r).multiply(Q1);if(w*m>=.99)b.quaternion.copy(QP);else b.quaternion.slerp(QP,w*m)}o.aD=1}
/* conversations (social.js): whoever is speaking gestures (Idle_Talking / Sitting_Talking), the listener stands
   or sits easy; replaces the old talk pose while the Moves setting is New */
function conv(o,t,sws){const CV=typeof SOC!=="undefined"&&SOC.CV;if(!CV||!CV.w)return;
 const me=typeof pl!=="undefined"&&o===pl&&typeof ACTV!=="undefined"&&ACTV&&ACTV.step==="talk",them=CV.w.model===o||(CV.w.model&&CV.w.model.g===o.g);if(!me&&!them)return;
 const speaking=me?CV.state==="say":!!CV.w.talking,sit=me?(typeof PI!=="undefined"&&PI.sit&&MODE!=="out"):(sws>.5);
 const dt=Math.min(.1,Math.max(0,t-(o.cvT||t)));o.cvT=t;o.cvw=(o.cvw||0)+((speaking?1:0)-(o.cvw||0))*Math.min(1,dt*4);
 const u0=t/C.idle.d+(o.aOff||(o.aOff=Math.random()*7));put(o,sit?C.sit:C.idle,u0,1);put(o,sit?C.sitTalk:C.talk,t/C.talk.d+(o.aOff||0),o.cvw)}
/* layers on the player: "phone" = upper body only; "dance" = whole body (stops if you walk off) */
const MASK={sp3:.5,sp1:.8,neck:1,head:.7,clL:1,clR:1,uaL:1,uaR:1,laL:1,laR:1,hL:1,hR:1};
function layer(o,t,mw){const L=o.lay,dt=Math.min(.1,Math.max(0,t-(L.lt||t)));L.lt=t;
 if(L.keep&&performance.now()<L.max&&L.keep())L.until=Math.max(L.until||0,performance.now()+400);if(L.until&&performance.now()>L.until)L.tw=0;if(L.full&&(mw||0)>.3&&!L.hold)L.tw=0;
 L.w+=(L.tw-L.w)*Math.min(1,dt*5);if(L.tw===0&&L.w<.02){o.lay=null;return}
 const c=C[L.c];if(!c)return;let u=(t-(L.t0||(L.t0=t)))/c.d;if(L.one){if(u>=.85)L.tw=0;u=once(c,u)}put(o,c,u,L.w,L.full?null:(L.mask||MASK));if(L.c==="phone"&&typeof PHONE!=="undefined")PHONE.place(o)}
/* indoor people (npcAnim in index.html): dancers dance, talkers gesture, everyone else stands easy */
function npc(r,k,t,ph){if(!ON||!r.B)return;if(!r.R0)pre(r);if(!r.R0)return;const off=(ph||0)*1.7;
 const CV=typeof SOC!=="undefined"&&SOC.CV,isCv=CV&&CV.w&&(CV.w.model===r||(CV.w.model&&CV.w.model.g===r.g));
 if(isCv){conv(r,t,0);return}
 if(k==="dance")put(r,C.dance,t/C.dance.d+off,1);else if(k==="talk")put(r,C.talk,t/C.talk.d+off,1);else if(k==="run"&&C.jog)put(r,C.jog,t/C.jog.d*1.0+off,1);else if(k==="idle"||!k)put(r,C.idle,t/C.idle.d+off,1)}
/* hand-animated walkers (supermarket shoppers, salon staff): whole body from a clip; u = cycles */
function pose(r,c,u){if(!ON||!r||!r.B||!C[c])return false;if(!r.R0)pre(r);if(!r.R0)return false;put(r,C[c],u,1);return true}
/* a one-shot upper-body move on the player (picking up from a shelf) */
const UPM={sp3:.5,sp1:.8,neck:.6,head:.4,clR:1,uaR:1,laR:1,hR:1};
function oneShot(c,mask){if(typeof pl==="undefined"||!C[c]||!ON)return false;if(!pl.R0)pre(pl);pl.lay={c,w:0,tw:1,one:1,mask:mask||UPM};return true}
/* a short visible move on the player (menu dances): only when nothing else is going on */
function moment(c,sec,keep){if(typeof pl==="undefined"||!C[c])return false;if((typeof ACTV!=="undefined"&&ACTV)||(typeof G!=="undefined"&&G.sleeping))return false;if(!pl.R0){const on=ON;ON=true;pre(pl);ON=on}
 pl.lay={c,w:pl.lay&&pl.lay.c===c?pl.lay.w:0,tw:1,full:1,until:performance.now()+sec*1000,keep,max:performance.now()+25000};return true}
/* a long move held by an activity (beach dancing): on(true) at start, on(false) at the end */
function hold(c,on){if(typeof pl==="undefined"||!C[c])return;if(on){if(!pl.R0){const o=ON;ON=true;pre(pl);ON=o}if(!pl.lay||pl.lay.c!==c)pl.lay={c,w:0,tw:1,full:1,hold:1}}else if(pl.lay&&pl.lay.c===c)pl.lay.tw=0}
document.addEventListener("click",e=>{const b=e.target&&e.target.closest&&e.target.closest("#pn button.a");if(!b||b.disabled||b.dataset.i==="x")return;
 const lab=(b.childNodes[0]&&b.childNodes[0].textContent||b.textContent||"").trim();if(!/^(💃|🕺)|^dance\b/i.test(lab))return;setTimeout(()=>moment("dance",8,()=>{const pn=document.getElementById("pn"),h=pn&&pn.style.display!=="none"&&pn.querySelector("h3");return !!(h&&/💃|🕺/.test(h.textContent))}),120)},true);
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
  el.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{setOn(b.dataset.m==="1");draw()})};draw();
 /* Jan 2027: indoor walls — Low (cut to waist height, default) or Full (the old fading walls). localStorage nh_walls, read by the indoor wall loop as window.CUTW */
 const r2=document.createElement("div");r2.className="gfx";r2.innerHTML='Walls indoors: <span id="wlM"></span>';const n2=document.createElement("p");n2.className="gfxn";n2.textContent="Low = waist-high walls so you see every room. Full = tall walls that fade when they block you.";n.after(r2,n2);
 const dw=()=>{const el=document.getElementById("wlM");el.innerHTML='<button class="'+(window.CUTW!==false?"on":"")+'" data-w="1">Low</button><button class="'+(window.CUTW===false?"on":"")+'" data-w="0">Full</button>';
  el.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{window.CUTW=b.dataset.w==="1";try{localStorage.setItem("nh_walls",window.CUTW?"low":"full")}catch(e){}dw()})};dw()})();
try{window.CUTW=localStorage.getItem("nh_walls")!=="full"}catch(e){window.CUTW=true}
return{pre,post,reset,npc,moment,hold,pose,oneShot,on:()=>ON,setOn,C}})();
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

