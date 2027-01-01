/* =====================================================================
   Naija Hustle — shopbag.js (SB)
   Food bought outside (supermarket, street market, main markets) no longer
   appears in the kitchen by magic. It goes with you:
   - snacks and drinks you can eat/drink anywhere → your backpack (G.bag)
   - everything else (vegetables, meat, rice…) → your shopping bag (G.sb)
   When you get home a reminder asks you to put it in the fridge. You walk to the
   fridge, open it, put it in and close it. Fresh food left out spoils:
   meat/fish/frozen 4 h, bread/eggs/short-life items 8 h, vegetables and fruit 12 h.
   G.sbT[id] = {t: game minute bought, n: how many of that buy are still outside}.
   ===================================================================== */
const SB=(()=>{
const LIFE={cold:240,short:480,fresh:720,fruit:720};
function sb(){if(!G.sb)G.sb={};return G.sb}
function tr(){if(!G.sbT)G.sbT={};return G.sbT}
function prod(id){return PROD.find(p=>p.id===id)}
function life(id){const p=prod(id);return p&&LIFE[p.a]||0}
const isSnack=id=>typeof FOODS!=="undefined"&&!!FOODS[id];
/* where it goes when bought outside */
function add(id,q){q=q||1;if(isSnack(id)){const b=NEEDS.bag();b[id]=(b[id]||0)+q}else{const s=sb();s[id]=(s[id]||0)+q}
 const T=tr();T[id]={t:(T[id]&&T[id].n>0)?T[id].t:G.t,n:(T[id]?T[id].n:0)+q};return isSnack(id)?"bag":"sb"}
/* everything that is outside the fridge because you bought it */
function carried(){const s=sb(),T=tr(),b=NEEDS.bag(),out=[];
 Object.keys(T).forEach(id=>{const n=Math.min(T[id].n,(s[id]||0)+(isSnack(id)?(b[id]||0):0));if(n>0)out.push({id,n,snack:isSnack(id)});else delete T[id]});
 Object.keys(s).forEach(id=>{if(s[id]>0&&!out.find(o=>o.id===id))out.push({id,n:s[id],snack:false})});return out}
const nm=id=>(typeof PE!=="undefined"&&PE[id]||"")+" "+(typeof PN!=="undefined"&&PN[id]||id);
function text(){const c=carried();return c.length?c.map(o=>nm(o.id)+" ×"+o.n+(o.snack?" <small>(bag)</small>":"")).join(", "):"Nothing"}
function left(o){const L=life(o.id);if(!L)return null;return Math.max(0,L-(G.t-tr()[o.id].t))}
function warnText(){const c=carried().filter(o=>tr()[o.id]&&life(o.id));if(!c.length)return "Nothing here spoils.";
 return c.map(o=>{const m=left(o);return nm(o.id)+": "+(m<=0?"spoiling now":m<60?Math.round(m)+" min left":Math.floor(m/60)+" h left")}).join("<br>")}
/* fresh food left out too long spoils */
let lastT=0;function spoil(){const T=tr(),s=sb(),b=NEEDS.bag(),gone=[];
 Object.keys(T).forEach(id=>{const L=life(id);if(!L||G.t-T[id].t<L)return;let n=T[id].n;
  const fromSb=Math.min(n,s[id]||0);if(fromSb){s[id]-=fromSb;if(s[id]<=0)delete s[id];n-=fromSb}
  if(n>0&&isSnack(id)){const x=Math.min(n,b[id]||0);if(x){b[id]-=x;if(b[id]<=0)delete b[id];n-=x}}
  if(T[id].n-n>0)gone.push(nm(id).trim());delete T[id]});
 if(gone.length&&typeof toast==="function")toast("🤢 "+gone.join(", ")+" spoiled because "+(gone.length>1?"they were":"it was")+" not put in the fridge.")}
/* move it all into the kitchen (fridge / cupboard) */
function store(keepSnacks){const s=sb(),T=tr(),b=NEEDS.bag();G.inv=G.inv||{};let n=0;
 Object.keys(s).forEach(id=>{if(s[id]>0){G.inv[id]=(G.inv[id]||0)+s[id];n+=s[id]}delete s[id];if(T[id]&&!isSnack(id))delete T[id]});
 if(!keepSnacks)Object.keys(T).forEach(id=>{if(!isSnack(id))return;const x=Math.min(T[id].n,b[id]||0);if(x){b[id]-=x;if(b[id]<=0)delete b[id];G.inv[id]=(G.inv[id]||0)+x;n+=x}delete T[id]});
 return n}
const fridgeNm=()=>{const fr=INT.home&&INT.home.fr;return fr&&fr.kind==="cooler"?"cooler":fr&&fr.kind==="shelf"?"food shelf":"fridge"};
/* you see yourself put it away */
function putAway(keepSnacks){const I=INT.home,fr=I&&I.fr;cur=null;draw();
 if(!fr||typeof startSeq!=="function"){const n=store(keepSnacks);toast("🧊 Put away: "+n+" item"+(n===1?"":"s")+".");return null}
 const f=fridgeNm(),carry={aR:-.6,eR:-1.35,oR:-.05,aL:-.6,eL:-1.35};
 startSeq({icon:"🛍️",label:"Putting the shopping away",seq:[PH.walk(fr.stand,"Carrying the shopping to the "+f),PH.face(fr.face!=null?fr.face:Math.PI/2,"Facing the "+f),
   PH.anim(.8,"Opening the "+f,(q,A)=>{fr.set(q);A.ov=t=>carry}),
   PH.anim(2.2,"Putting the food in the "+f,(q,A)=>{fr.set(1);A.ov=t=>{const s=Math.sin(t*5);return{aR:-.9-.3*s,eR:-.9,oR:-.1,aL:-.7+.3*s,eL:-.9,hd:.25}}}),
   PH.commit(()=>{const n=store(keepSnacks);toast("🧊 "+n+" item"+(n===1?"":"s")+" put away in the "+f+". "+(f==="food shelf"?"No fridge: fresh food and meat will spoil by morning.":f==="cooler"?"Raw meat and fish spoil by morning in a cooler.":"Nothing will spoil now."))}),
   PH.anim(.7,"Closing the "+f,(q,A)=>{fr.set(1-q);A.ov=null})],
  onCancel:()=>{fr.set(0);return[]},onEnd:()=>{fr.set(0)}});return null}
function view(){const c=carried(),hasSb=c.some(o=>!o.snack),hasSn=c.some(o=>o.snack);
 const o=[["🧊 Put it all in the "+fridgeNm(),"Walk to the "+fridgeNm()+" and put the food away",()=>putAway(false)]];
 if(hasSb&&hasSn)o.push(["🎒 Keep snacks & drinks in my bag","Put only the shopping bag away",()=>putAway(true)]);
 o.push(["Later","Fresh food spoils if you wait too long",()=>{cur=null;draw();return null}]);
 return{t:"🛍️ Put your shopping away",raw:1,d:"You're carrying: "+text()+"<br><small>"+warnText()+"</small>",o}}
/* the reminder when you walk in at home */
let was="",pend=0;
function tick(){if(typeof G==="undefined"||!G||G.sel)return;if(Math.abs(G.t-lastT)>=1){lastT=G.t;spoil()}
 if(MODE==="home"&&was!=="home")pend=performance.now()+1600;was=MODE;
 if(pend&&performance.now()>pend){if(MODE!=="home"){pend=0;return}if(cur||(typeof ACTV!=="undefined"&&ACTV)||(typeof SOC!=="undefined"&&SOC.CV)){pend=performance.now()+1500;return}
  pend=0;if(carried().length){cur={fn:view};draw()}}}
setInterval(()=>{try{tick()}catch(e){}},500);
return{add,carried,text,view,putAway,store,spoil,LIFE,isSnack};
})();
