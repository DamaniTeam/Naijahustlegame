/* Naija Hustle — getting around (stage 1 of "interactive places").
   Go to any place on your street from the city map: Trek, Keke, Bus or Cab (or your own car), each with its fare and
   time, the same ride sheet the airport uses (AIR.rides). Distance comes from where you are on the street.
   Opening hours are checked before you pay. The salon keeps its own keke ride (MAP.away). */
const TRAVEL=(function(){
/* [street building, icon, name, note] */
const SPOTS=[["tech","💻","Tech Hub","walk in: desks, studio, japa desk"],["bank","🏦","Bank","Trust Bank · 8am–4pm"],["super","🛒","Supermarket",""],["resto","🍽️","Balkan Grill","restaurant"],
 ["gym","🏋️","Gym",""],["club","🎶","Club","opens 6pm"],["campus","🖥️","CBT Centre","JAMB lessons and exam"],["market","🧺","Market","street market"],["office","💼","Office",""],["hall","🏛️","Town Hall",""],["salon","💇🏾","Salon","keke ride"]];
const bk=k=>B.find(b=>b.k===k);
const HRS={bank:[8,16],club:[18,26]};
function closed(k){const h=hr();if(k==="bank"&&(h<8||h>=16))return "The bank is closed now (8am–4pm).";if(k==="club"&&age()<18)return "The club is 18 and above.";if(k==="club"&&!(h>=18||h<2))return "The club opens at 6pm.";return null}
function km(k){if(MODE==="airport"&&typeof AIR!=="undefined")return AIR.roadKm();if(typeof PLC!=="undefined"&&PLC.has(MODE))return PLC.backKm();const b=bk(k),s=MODE==="out"?{dx:P.x,dy:P.y}:(bk(MODE)||{dx:P.x,dy:P.y});
 return Math.max(.2,Math.round(Math.hypot(s.dx-b.dx,s.dy-b.dy)*.005*10)/10)}
function rides(k,d){return AIR.rides(d).map(r=>{if(d<3){r.m=Math.max(3,Math.round(r.m*(r.id==="trek"?1:.5)));if(r.id!=="trek")r.p=Math.round(r.p*(r.id==="cab"?.6:.4)/50)*50}return r})}
function go(k){if(typeof ACTV!=="undefined"&&ACTV){toast("Finish what you're doing first.");return}
 if(MODE===k){toast("📍 You're already here.");return}
 if(k==="salon"){if(typeof MAP!=="undefined")MAP.away("salon");return}
 if(MODE==="island"&&typeof TRANS!=="undefined"){cur={fn:TRANS.stopView};G.pm="";draw();toast("🚌 Take the bus back from the market first.");return}
 const b=bk(k);if(!b)return;const d=km(k),c=closed(k),name=b.n.replace(/^\S+ /,"");
 cur={fn:()=>({t:b.n.split(" ")[0]+(k==="home"?" Go home":" Go to the "+name),d:(c?"⏰ "+c+" ":"")+"About <b>"+d+" km</b> from here. How will you go?",
  o:rides(k,d).map(r=>{const row=AIR.rideRow(r,rr=>ride(k,rr),1);if(k==="club"&&age()<18){row[3]=true;return row}return AIR.late(row,r,HRS[k])}).concat([["⬅ Not now","",()=>{cur=null;draw();return null}]])})};G.pm="";draw()}
function ride(k,r){const b=bk(k),name=b.n.replace(/^\S+ /,"");
 const after=()=>{cur=null;draw();if(MODE!=="out")exitInt();G.cash-=r.p;use(Object.assign({t:r.m/60},r.o||{}));
  P.x=b.dx;P.y=b.dy+(b.dy<200?10:-10);T=null;G.lock=b.k;G.pm="";
  if(b.in)enterInt(k);else{cur={k};draw()}
  toast(r.i+" "+(r.id==="trek"?"You walked":"You took a "+r.n.toLowerCase())+(k==="home"?" home":" to the "+name)+(r.p?" ("+money(r.p)+")":"")+".");hud();save()};
 if(MODE==="home"&&typeof NEEDS!=="undefined"&&NEEDS.door(()=>after()))return null;after();return null}
return{SPOTS,go,km}})();
