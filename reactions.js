/* =====================================================================
   Naija Hustle — reactions.js (RX) · Needs Stage C, part 1: you can SEE low needs
   - Sleep low (<25): yawns (hand to mouth, head back, 🥱); very low (<12): head hangs, shoulders slump.
   - Energy low (<25): holds the stomach, bends forward (😣 stomach rumbling).
   - Thirst low (<25): wipes sweat off the forehead (💦).
   - Bladder low (<20): the "pee dance" (shifting from leg to leg, 😬).
   - Hygiene low (<25): flies circle your head and green smell lines rise; people near you react
     ("Who dey smell like this?"). A short tip the first time each day.
   Only looks and bubbles here: no money, stat or job changes (those are part 2, after the owner sees this).
   ===================================================================== */
const RX=(()=>{
const LOW=25;let G0=null,next=performance.now()/1000+8,last={};
const now=()=>performance.now()/1000;
/* ---------- gestures (one at a time, a few seconds each) ---------- */
const GEST={
 yawn:{dur:2.4,b:"🥱",f:(q,t)=>{const u=q<.25?q/.25:q>.8?(1-q)/.2:1;return{aR:-.15-.42*u,eR:-.3-1.8*u,oR:-.28*u,aL:-.1-.5*u*(q>.3&&q<.75?1:0),eL:-.3,hd:-.32*u,sp:-.05*u}}},
 belly:{dur:2.6,b:"😣",f:(q,t)=>{const u=q<.2?q/.2:q>.8?(1-q)/.2:1,w=Math.sin(t*7)*.04*u;return{aR:-.6*u,eR:(-1.95+w)*u,oR:-.32*u,aL:-.6*u,eL:(-1.95-w)*u,oL:-.32*u,sp:.28*u,hd:.22*u}}},
 sweat:{dur:2.2,b:"💦",f:(q,t)=>{const u=q<.25?q/.25:q>.8?(1-q)/.2:1;return{aR:(-1.25+.1*Math.sin(t*8))*u,eR:-2.3*u,oR:(-.2+.08*Math.sin(t*8))*u,hd:.1*u}}},
 pee:{dur:3.2,b:"😬",f:(q,t)=>{const u=q<.15?q/.15:q>.85?(1-q)/.15:1,s=Math.sin(t*10);return{kL:Math.max(0,s)*.45*u,kR:Math.max(0,-s)*.45*u,hL:-Math.max(0,s)*.3*u,hR:-Math.max(0,-s)*.3*u,aL:-.3*u,eL:-1.9*u,oL:-.3*u,aR:-.3*u,eR:-1.9*u,oR:-.3*u,sp:.18*u}}}};
let cur0=null;/* {k,t0} */
function free(){return typeof G!=="undefined"&&G&&!G.sel&&!G.sleeping&&!(typeof ACTV!=="undefined"&&ACTV)&&!(typeof PI!=="undefined"&&PI.sit)&&!(typeof SOC!=="undefined"&&SOC.CV)&&!(typeof CMAP!=="undefined"&&CMAP.on)&&!(typeof TRANS!=="undefined"&&TRANS.busy&&TRANS.busy())}
function want(){const l=[];if((G.bl??100)<20)l.push("pee");if((G.fd??100)<LOW)l.push("belly");if((G.th??100)<LOW)l.push("sweat");if((G.en??100)<LOW)l.push("yawn");return l}
/* a bubble that removes itself after sec seconds */
function bub(who,txt,sec){try{const b=bubble(who,txt);setTimeout(()=>{try{b.el.remove();const i=BUBS.indexOf(b);if(i>=0)BUBS.splice(i,1)}catch(e){}},sec*1000);return b}catch(e){return null}}
window.bubFor=bub;
function start(k){cur0={k,t0:now()};bub(pl,GEST[k].b,GEST[k].dur);last[k]=now()}
/* the pose layer: wraps the game's overlay chain; anything the game is already showing wins */
let wrapped=false;function wrap(){if(wrapped||typeof studyOverlay!=="function")return;wrapped=true;const base=studyOverlay;
 window.studyOverlay=t=>{const b=base(t);if(b)return b;if(!free())return null;
  if(cur0){const g=GEST[cur0.k],q=(now()-cur0.t0)/g.dur;if(q>=1)cur0=null;else return g.f(q,t)}
  if((G.en??100)<12)return{hd:.3,sp:.14,aL:.05,aR:.05};return null}}
/* ---------- flies and smell lines (low Hygiene) ---------- */
let FX=null;
function mkFX(){const g=new THREE.Group(),fm=new THREE.MeshBasicMaterial({color:0x111111}),geo=new THREE.SphereGeometry(.04,6,4),flies=[];
 for(let i=0;i<5;i++){const m=new THREE.Mesh(geo,fm);g.add(m);flies.push({m,r:.28+Math.random()*.2,s:2.5+Math.random()*2.5,p:Math.random()*6.3,h:1.55+Math.random()*.4})}
 const c=document.createElement("canvas");c.width=64;c.height=128;const x=c.getContext("2d");x.strokeStyle="rgba(120,190,60,.95)";x.lineWidth=7;x.lineCap="round";
 x.beginPath();for(let y=120;y>8;y-=4){const xx=32+Math.sin(y/14)*14;y===120?x.moveTo(xx,y):x.lineTo(xx,y)}x.stroke();
 const tx=new THREE.CanvasTexture(c),lines=[];for(let i=0;i<3;i++){const sm=new THREE.SpriteMaterial({map:tx,transparent:true,depthWrite:false});const s=new THREE.Sprite(sm);s.scale.set(.22,.44,1);g.add(s);lines.push({s,p:i/3,x:(i-1)*.2})}
 return{g,flies,lines}}
function fxTick(t){const on=typeof G!=="undefined"&&G&&!G.sel&&(G.hy??100)<LOW&&typeof pl!=="undefined"&&pl&&pl.g&&!G.sleeping;
 if(!on){if(FX&&FX.g.parent)FX.g.parent.remove(FX.g);return}
 if(!FX)FX=mkFX();const par=pl.g.parent;if(!par)return;if(FX.g.parent!==par){if(FX.g.parent)FX.g.parent.remove(FX.g);par.add(FX.g)}
 const P=pl.g.position,sit=typeof PI!=="undefined"&&PI.sit,top=sit?-.45:0;FX.g.position.set(P.x,P.y+top,P.z);
 FX.flies.forEach(f=>{const a=t*f.s+f.p;f.m.position.set(Math.cos(a)*f.r,f.h+Math.sin(t*7+f.p)*.08,Math.sin(a*1.3)*f.r)});
 FX.lines.forEach(l=>{const q=(t*.45+l.p)%1;l.s.position.set(l.x+Math.sin(t*2+l.p*6)*.05,.9+q*1.1,0);l.s.material.opacity=Math.sin(Math.PI*q)*.85})}
/* people nearby react to the smell */
const SAY=[["Ehn! Who dey smell like this? 🤢","Eww! Who smells like this? 🤢"],["Abeg go baff! 😷","Please go and have a bath! 😷"],["Chai, this smell no be here o 😖","Wow, that smell is serious 😖"],["My guy, soap dey market o 🧼","My friend, they sell soap at the market 🧼"],["Who carry this smell come here? 😷","Who brought this smell in here? 😷"]];
let npcT=0;function people(){if(typeof MODE==="undefined")return[];if(MODE==="out")return typeof NP!=="undefined"?NP:[];const I=typeof INT!=="undefined"&&INT[MODE];return I&&I.npcs?I.npcs.map(n=>n.r).filter(Boolean):[]}
function npcReact(){if((G.hy??100)>=LOW||now()<npcT||G.sleeping)return;const P=pl.g.position;let best=null,bd=2.4;
 people().forEach(r=>{if(!r||!r.g)return;const d=Math.hypot(r.g.position.x-P.x,r.g.position.z-P.z);if(d<bd){bd=d;best=r}});
 if(best){npcT=now()+14+Math.random()*10;const l=SAY[Math.floor(Math.random()*SAY.length)];bub(best,typeof SOC!=="undefined"&&SOC.t?SOC.t(l):l[1],2.8)}}
let tipD=0;function tip(){if((G.hy??100)<LOW&&tipD!==day()&&typeof toast==="function"){tipD=day();toast("🪰 Flies are following you and people can smell you. Time for a bath (home shower, or a hotel/gym).")}}
/* ---------- tick ---------- */
function tick(){try{wrap();if(!free()){return}const t=now();
 if(!cur0&&t>next){const w=want().filter(k=>!(last[k]&&t-last[k]<18));if(w.length){start(w[0]);next=t+9+Math.random()*8}else next=t+3}
 npcReact();tip()}catch(e){}}
setInterval(tick,400);
(function raf(){try{fxTick(now())}catch(e){}requestAnimationFrame(raf)})();
return{GEST,start,LOW,get cur(){return cur0}};
})();
