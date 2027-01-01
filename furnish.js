/* Naija Hustle · furnishing your own place (Jan 2027, owner).
   Renting your own place (alone or with roommates) now starts EMPTY: no mattress, fan, cooler/fridge, gas cooker,
   TV or chair (the landlord's table, chair, clothes rail and your old laptop stay). Mummy/Papa send ₦100,000 once
   to furnish it; the change is yours. Buy on Damani Online (free delivery tomorrow morning) or at the new walk-in
   "Damani Home & Electronics" store on the city map (carry small things home free, van delivery ₦3,000 the same day).
   The unspent part of that money (G.furG, for 7 days, G.furGD) does not count toward the "Have ₦100,000" goal.
   Saved fields: G.furN (this save uses empty flats), G.fur[k] (owned level, as before), G.furA (last home area seen),
   G.furGift (money waiting to be sent), G.fmD (money already sent). Old saves stay furnished exactly as before.
   Prices checked Dec 2026 (see CLAUDE.md); sofa, cooker and king-size bed prices still to be checked. */
const FURN=(()=>{
const nm=v=>"₦"+Math.round(v).toLocaleString("en-NG");
const TT=p=>typeof SOC!=="undefined"&&SOC.t?SOC.t(p):p[1];
const GIFT=100000,START=150000,VAN=3000,CORE=["bed","fan","fridge","cooker"];
/* small things you can carry home yourself: item → highest level that fits in your hands or a keke */
const CARRY={fan:1,fridge:0,cooker:0,sofa:0,tv:0};
const it=k=>JUMIA.ITEMS.find(i=>i.k===k);
const has=k=>JUMIA.has(k);
function price(i,l){return l===0&&!has(i.k)&&i.p0?i.p0:i.p[l]}
function shopNote(){return "<br><small>Need it today? The Damani Home & Electronics store (city map) sells the same things and delivers the same day.</small>"}
function orderRow(k){const i=it(k);return["🛒 Buy "+(k==="bed"?"a mattress":"a "+i.n.toLowerCase())+" on Damani Online","From "+nm(i.p0||i.p[1])+" · free delivery tomorrow, or visit the Damani Home store today",()=>{cur={fn:()=>JUMIA.itemView(i,null)};return ""}]}
function noCooker(){return{t:"🍳 Kitchen",d:"There's no gas cooker yet, so you can't cook at home. Eat bread and snacks, order food on Damani Online or buy food outside until you get one.",o:[orderRow("cooker"),["Later","",()=>{cur=null;draw();return null}]]}}
function noTV(){const l=[["Rest small (30min)","Sleep +6, Mood +3",()=>go({t:.5,e:6,mo:3},"You rested and stretched your legs.")],["Scroll your phone (1h)","Mood +4 · no TV yet",()=>go({t:1,mo:4},"No TV yet, so you watched skits on your phone.")],orderRow("tv")];
 return{t:"🛋️ "+(JUMIA.lvl("sofa")?"Sofa":"Chair"),d:"No TV yet. Buy one to watch Nollywood and football at home.",o:l}}
/* every morning in an empty flat */
function morning(){if(G.furG&&day()>=(G.furGD||0))G.furG=0;if(!G.furN)return "";let m="";
 if(!has("bed")){G.st=cl(G.st+6);G.hp=cl(G.hp-2);m+=" 🛏️ You slept on the bare floor. Back pain: Stress +6, Health −2."}
 if(!has("fan")&&!JUMIA.lvl("ac")){G.st=cl(G.st+2);m+=" 🥵 No fan: hot night, Stress +2."}
 /* food with no fridge: fresh food, fruit and meat go bad overnight; a cooler box only loses raw meat and fish */
 const cool=has("fridge"),frig=cool&&JUMIA.lvl("fridge")>0;if(!frig&&typeof PROD!=="undefined"&&G.inv){const gone=[];
  PROD.forEach(p=>{if(!(G.inv[p.id]>0))return;const bad=cool?p.a==="cold":["cold","short","fresh","fruit"].includes(p.a);if(bad){gone.push((p.e||"")+" "+p.n);G.inv[p.id]=0}});
  if(gone.length)m+=" 🤢 "+gone.slice(0,4).join(", ")+(gone.length>4?" and more":"")+" spoiled overnight"+(cool?" (the cooler can't keep raw meat and fish)":" (no fridge or cooler)")+"."}
 return m}
function goal(){if(!G||!G.furN||G.house)return null;try{if(JUMIA.area().k==="family")return null}catch(e){return null}
 const miss=CORE.filter(k=>!has(k));if(!miss.length)return null;
 if(!has("bed"))return "🛏️ Furnish your place: buy a mattress (Damani Online or the Damani Home store)";
 return "🛋️ Furnish your place: still no "+miss.map(k=>({fan:"fan",fridge:"cooler or fridge",cooker:"gas cooker"}[k])).join(", ")}
/* who sends the money (from character creation: both parents / only Mama / only Papa) */
function sender(){let f={papa:1,mama:1};try{f=FAMILY.fam()}catch(e){}return f.mama&&(!f.papa||Math.random()<.6)?"Mummy":"Papa"}
function giftView(){const info=G.furGift===2||(typeof age==="function"&&age()>25),who=G.furW&&G.furW!=="me"?G.furW:sender(),bank=G.bank&&G.bank.acct,left=()=>{cur=null;draw();return null};
 if(info){G.furGift=0;return{t:"🏠 Your place is empty",raw:1,d:(G.furW&&G.furW!=="me"?"<b>"+who+"</b> sent the money, and you paid the move-in fee. ":G.furW==="me"?"You paid the move-in fee from your savings. ":"")+"Now furnish it: no mattress, no fan, no cooler, no gas cooker yet. You have <b>"+nm(G.cash+((G.bank&&G.bank.bal)||0))+"</b>. A basic set costs about "+nm(BASIC())+". Buy on <b>Damani Online</b> (free delivery tomorrow) or at the <b>Damani Home & Electronics</b> store (same day).",
  o:[["🛒 Open Damani Online","Mattress, fan, cooler, cooker, TV, chair",()=>{cur={fn:()=>JUMIA.view()};return ""}],["🏬 Go to the Damani Home store","Pick things in person · 9am–7pm",()=>{cur=null;draw();if(typeof PLC!=="undefined")PLC.trip("furn");return null}],["Later","",left]]}}
 if(bank)G.bank.bal+=GIFT;else G.cash+=GIFT;G.fmD=1;G.furG=GIFT;G.furGD=day()+7;G.furGift=0;if(typeof hud==="function")hud();if(typeof save==="function")save();
 const line=who==="Mummy"?TT(["Take this "+nm(GIFT)+" for your new place. Buy mattress first o, no be phone you go use am buy! The change na your own.","Here's "+nm(GIFT)+" for your new place. Buy a mattress first, not a phone! Keep the change."]):TT(["Na "+nm(GIFT)+" be this. Furnish that place well. Spend am with sense, the change na yours.","Here's "+nm(GIFT)+". Furnish the place well and spend it wisely. The change is yours."]);
 return{t:bank?"📲 Credit alert: "+nm(GIFT):"💵 "+who+" gave you "+nm(GIFT),raw:1,d:"<b>"+who+":</b> “"+line+"”<br><br>Your new place is <b>empty</b>: no mattress, no fan, no cooler, no gas cooker. Buy what you need on <b>Damani Online</b> (free delivery tomorrow) or at the <b>Damani Home & Electronics</b> store (same day). A cheap starter set costs about "+nm(it("bed").p0+it("fan").p0+it("fridge").p0+it("cooker").p0)+", so spend with sense.",
  o:[["🛒 Open Damani Online","Mattress, fan, cooler, cooker, TV, chair",()=>{cur={fn:()=>JUMIA.view()};return ""}],["🏬 Go to the Damani Home store","Pick things in person · 9am–7pm",()=>{cur=null;draw();if(typeof PLC!=="undefined")PLC.trip("furn");return null}],["Later","The money is "+(bank?"in your bank account":"in your pocket"),left]]}}
/* moving out of the family house into a rented place starts an empty flat (once per save: the money) */
let busyT=0;function tick(){if(typeof G==="undefined"||!G||G.sel||G.end)return;let k;try{k=JUMIA.area().k}catch(e){return}
 if(G.furA===undefined){G.furA=k;return}
 if(G.furA!==k){const from=G.furA;G.furA=k;if(from==="family"&&k!=="family"&&!G.house){
   if(!G.furN){G.furN=1;G.fur=G.fur||{};/* keep anything you already paid for */if((G.hl||0)>0)JUMIA.EMPTYK.forEach(x=>{if(G.fur[x]==null)G.fur[x]=Math.min(G.hl,JUMIA.ITEMS.find(i=>i.k===x).t.length-1)})}
   G.furGift=G.fmD?2:1;if(typeof rebuildHome==="function"&&!(typeof ACTV!=="undefined"&&ACTV))try{rebuildHome()}catch(e){}if(typeof save==="function")save()}}
 if(G.furGift&&(G.furGift===2||!G.fmD)){const free=!cur&&!(typeof ACTV!=="undefined"&&ACTV)&&!(typeof SOC!=="undefined"&&SOC.CV)&&G.gd&&!document.querySelector("#gdC");
  if(!free){busyT=0;return}if(!busyT){busyT=performance.now()+1800;return}if(performance.now()<busyT)return;busyT=0;cur={fn:giftView};draw()}}
setInterval(()=>{try{tick()}catch(e){console.warn("furn",e)}},800);
/* ---------- the walk-in store (scene in places.js, kind "furn") ---------- */
function buy(i,l,how,back){const p=price(i,l),carry=CARRY[i.k]!=null&&l<=CARRY[i.k],fee=how==="carry"?0:VAN,amt=p+fee;
 if(JUMIA.pendingOf(i.k))return "You already have one on the way.";
 const pay=how==="card"?"card":"cash";if(pay==="card"){const e=JUMIA.pay("card",amt);if(e)return e}else{if(G.cash<amt)return "You need "+nm(amt)+" cash. Pay with your card or pick a cheaper one.";G.cash-=amt}
 JUMIA.place({kind:"item",item:i.k,lv:l,amt,pay:"paid",due:G.t+(how==="carry"?0:120),lbl:i.t[l]});G.cust=G.cust||{};G.cust.furn=day();
 cur={fn:back};if(typeof hud==="function")hud();
 return how==="carry"?"🛍️ You paid "+nm(p)+" and carried your "+i.t[l].toLowerCase()+" home on a keke. It's set up in your room.":"🚚 Paid "+nm(amt)+" (incl. "+nm(VAN)+" van delivery). Your "+i.t[l].toLowerCase()+" will be at home in about 2 hours."}
function payView(i,l,back){const p=price(i,l),carry=CARRY[i.k]!=null&&l<=CARRY[i.k];
 const o=[];if(carry)o.push(["🛍️ Pay "+nm(p)+" cash and carry it home","Small enough for a keke · free, it's in your room right away",()=>buy(i,l,"carry",back),G.cash<p]);
 o.push(["🚚 Van delivery today · cash "+nm(p+VAN),"Includes "+nm(VAN)+" delivery · at home in about 2 hours",()=>buy(i,l,"cash",back),G.cash<p+VAN]);
 o.push(["💳 Van delivery today · card "+nm(p+VAN),"From your bank account",()=>buy(i,l,"card",back),!(G.bank&&G.bank.acct)]);
 o.push(["← Back","",()=>{cur={fn:back};return ""}]);
 return{t:i.e+" "+i.t[l]+" · "+nm(p),d:i.fx+".",o}}
function itemShop(k){const i=it(k),own=has(k),cl0=own?JUMIA.lvl(k):-1,me=()=>itemShop(k);
 const o=i.t.map((n,l)=>l<=cl0?[(l===cl0?"✔ ":"")+n,l===cl0?"You have this":"You have a better one",null,true]:[n+" · "+nm(price(i,l)),(CARRY[k]!=null&&l<=CARRY[k]?"Carry it home today · ":"Same-day van · ")+(l===0?"the cheapest":l===i.t.length-1?"the best":"better")+(JUMIA.pendingOf(k)?" · 🛵 one is on the way":""),()=>{cur={fn:()=>payView(i,l,me)};return ""},JUMIA.pendingOf(k)]);
 return{t:i.e+" "+i.n,d:i.fx+".<br>You have: <b>"+(own?i.t[cl0]:"nothing yet")+"</b> · Cash "+nm(G.cash),o:o.concat([["← Walk away","",()=>{cur=null;draw();return null}]])}}
function counter(){const miss=JUMIA.missing();return{t:"🧑🏾‍💼 Sales desk",d:"“Welcome to Damani Home! Beds, fans, coolers, cookers, TVs. Just walk round and look, then tell me what you like.”"+(miss.length&&G.furN?"<br>Your place still needs: <b>"+miss.map(k=>it(k).n.toLowerCase()).join(", ")+"</b>.":""),
 o:JUMIA.EMPTYK.map(k=>{const i=it(k);return[i.e+" "+i.n,has(k)?"You have: "+i.t[JUMIA.lvl(k)]:"❌ You don't have one · from "+nm(i.p0),()=>{cur={fn:()=>itemShop(k)};return ""}]}).concat([["How does delivery work?","",()=>"Small things (a fan, cooler, table-top cooker, plastic chair or small TV) you can carry home on a keke for free. Everything else goes in our van today for "+nm(VAN)+". Damani Online is free but comes tomorrow morning."]])}}
const BASIC=()=>["bed","fan","fridge","cooker"].reduce((s,k)=>s+(it(k).p0||0),0);
return{GIFT,START,BASIC,VAN,shopNote,orderRow,noCooker,noTV,morning,goal,giftView,tick,itemShop,counter,price}})();
