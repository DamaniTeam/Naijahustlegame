/* Naija Hustle · ordering from the home computer (Damani Online: food, groceries, home & electronics) and life upgrades (cars, housing).
   Loaded before the main script; uses its globals lazily. */
const JUMIA=(()=>{
const FOOD=[
 {id:"jf_jollof",n:"Jollof rice, chicken & dodo",e:"🍛",p:4500,f:60,mo:8},{id:"jf_fried",n:"Fried rice, turkey & coleslaw",e:"🍗",p:5500,f:65,mo:8},
 {id:"jf_amala",n:"Amala, ewedu & assorted meat",e:"🍲",p:4000,f:60,mo:7},{id:"jf_pounded",n:"Pounded yam & egusi",e:"🥣",p:5000,f:70,mo:7},
 {id:"jf_shawarma",n:"Chicken shawarma",e:"🌯",p:3500,f:40,mo:7},{id:"jf_suya",n:"Beef suya with onions",e:"🍢",p:3000,f:35,mo:7},
 {id:"jf_chops",n:"Small chops: puff-puff, samosa, spring rolls",e:"🥟",p:3000,f:30,mo:6},{id:"jf_burger",n:"Burger & chips",e:"🍔",p:5000,f:50,mo:8},
 {id:"jf_pizza",n:"Medium pizza",e:"🍕",p:9000,f:55,mo:10},{id:"jf_parfait",n:"Yoghurt parfait",e:"🍨",p:2500,f:15,mo:6}];
const ITEMS=[
 {k:"fridge",c:"app",n:"Refrigerator",e:"🧊",t:["Cooler box","Small table-top fridge","Single-door fridge","Double-door fridge"],p:[0,90000,230000,400000],p0:15000,fx:"Keeps your food and drinks cold. A cooler box keeps drinks, fruit and vegetables a day, but raw meat and fish only keep in a fridge"},
 {k:"fan",c:"app",n:"Standing fan",e:"🌀",t:["16-inch standing fan","18-inch standing fan","18-inch rechargeable fan","Rechargeable fan with solar panel"],p:[0,30000,75000,118000],p0:15000,fx:"Cooler nights: less Stress every morning. Rechargeable fans keep spinning when NEPA takes light"},
 {k:"ac",c:"app",n:"Air conditioner",e:"❄️",t:["No AC","1.5 HP split air conditioner"],p:[0,250000],fx:"Cool nights: much less Stress every morning"},
 {k:"kettle",c:"app",n:"Water kettle",e:"🫖",t:["No kettle","Stove kettle","Electric kettle"],p:[0,6000,25000],fx:"Make tea in your kitchen: Sleep, Thirst and Mood. The electric one is faster but needs light"},
 {k:"iron",c:"app",n:"Pressing iron",e:"👔",t:["No iron","Pressing iron"],p:[0,7000],fx:"Iron your clothes once a day: look sharp, Rep and Mood go up"},
 {k:"cooker",c:"app",n:"Gas cooker",e:"🍳",t:["Two-burner table-top","Four-burner glass-top","Standing cooker with oven"],p:[0,40000,180000],p0:12000,fx:"You need one to cook at home. Cooking at home lifts your Mood"},
 {k:"inv",c:"app",n:"Inverter & solar battery",e:"🔋",t:["No backup","Inverter with solar battery"],p:[0,380000],fx:"Light, fan and TV keep working when NEPA takes light"},
 {k:"bed",c:"fur",n:"Bed",e:"🛏️",t:["Foam mattress on the floor","Wooden bed + orthopaedic mattress","King-size bed with headboard"],p:[0,170000,350000],p0:45000,fx:"Sleep better: more Energy and less Stress every morning. With no mattress you sleep on a wrapper on the floor"},
 {k:"sofa",c:"fur",n:"Sofa",e:"🛋️",t:["Plastic chair","3-seater fabric sofa","L-shaped leather sofa"],p:[0,90000,280000],p0:8000,fx:"More Mood when you relax at home"},
 {k:"tv",c:"ele",n:"TV",e:"📺",t:["Small 24-inch TV","32-inch LED TV","55-inch smart TV","65-inch 4K QLED TV"],p:[0,65000,400000,860000],p0:45000,fx:"Watching movies and football gives more Mood"},
 {k:"laptop",c:"ele",n:"Laptop",e:"💻",t:["Fairly used laptop","New laptop","Laptop + 24-inch monitor"],p:[0,420000,620000],fx:"Unlocks online courses at home and remote jobs"}];
const CATS2=[["app","🔌 Appliances","Refrigerators, fans, AC, kettles, iron, gas cooker, inverter"],["fur","🛋️ Furniture","Bed and sofa"],["ele","📺 TVs & laptops","TV and laptop"]];
/* phones: t = class (1 basic … 4 flagship); a better phone makes your skits spread further */
const PHONES={"Damani Pro":[["Damani Pro 11 (UK used)",180000,3],["Damani Pro 13",320000,3],["Damani Pro 15 Max",650000,4],["Damani Pro 16 Ultra",900000,4],["Damani Pad 10",350000,3]],
 "Damani Star":[["Damani Star A6",45000,1],["Damani Star A16",70000,2],["Damani Star A56",180000,3],["Damani Star S25 Ultra",780000,4],["Damani Star Tab",90000,2]],
 "Damani Lite":[["Damani Lite 70",25000,1],["Damani Lite 55",38000,1],["Damani Lite S25",52000,2],["Damani Lite Pad",45000,1]],
 "Damani Go":[["Damani Go C75",48000,1],["Damani Go X7",120000,3],["Damani Go F7",240000,3]],
 "Damani Vibe":[["Damani Vibe A3",62000,2],["Damani Vibe 13",210000,3],["Damani Vibe X8",520000,4]],
 "Damani Max":[["Damani Max 14C",45000,1],["Damani Max Note 14",85000,2],["Damani Max 15",480000,4],["Damani Max Pad",80000,2]]};
const BRANDE={"Damani Pro":"📱","Damani Star":"📱","Damani Lite":"📱","Damani Go":"📱","Damani Vibe":"📱","Damani Max":"📱"};
/* phones bought before the Damani rename keep working: old model name → new name (saves and orders) */
const OLDPH={"iPhone 11 (UK used)":"Damani Pro 11 (UK used)","iPhone 13":"Damani Pro 13","iPhone 15 Pro":"Damani Pro 15 Max","iPhone 16 Pro Max":"Damani Pro 16 Ultra","iPad (10th gen)":"Damani Pad 10","Galaxy A06":"Damani Star A6","Galaxy A16":"Damani Star A16","Galaxy A56":"Damani Star A56","Galaxy S25 Ultra":"Damani Star S25 Ultra","Galaxy Tab A9":"Damani Star Tab","itel A70":"Damani Lite 70","itel P55":"Damani Lite 55","itel S25":"Damani Lite S25","itel Pad 1":"Damani Lite Pad","Poco C75":"Damani Go C75","Poco X7":"Damani Go X7","Poco F7 Pro":"Damani Go F7","Oppo A3":"Damani Vibe A3","Oppo Reno 13":"Damani Vibe 13","Oppo Find X8":"Damani Vibe X8","Redmi 14C":"Damani Max 14C","Redmi Note 14":"Damani Max Note 14","Xiaomi 15":"Damani Max 15","Redmi Pad SE":"Damani Max Pad"};
function migPhones(){try{if(G.fon&&OLDPH[G.fon.n])G.fon.n=OLDPH[G.fon.n];(G.jo||[]).forEach(o=>{if(o.ph&&OLDPH[o.ph.n])o.ph.n=OLDPH[o.ph.n]})}catch(e){}}
setInterval(()=>{if(typeof G!=="undefined"&&G&&!G.sel)migPhones()},2000);
const CARS=[[0,"No car"],[2500000,"Tokunbo saloon"],[6500000,"Tokunbo SUV"],[16000000,"Brand-new jeep"]];
/* where you live: rent is due every morning (each game day is 2 months), transport depends on the area */
const LAGOS=[
 {k:"family",n:"Family house",w:"Mushin",rent:0,tr:2000,tier:0,fx:"Free, but no privacy: Mood −2 and Family +2 every morning"},
 {k:"ikorodu",n:"Face-me-I-face-you room",w:"Ikorodu",rent:1200,tr:3500,tier:0,fx:"Cheapest rent, but a long danfo ride every morning"},
 {k:"yaba",n:"Self-contain",w:"Yaba",rent:2500,tr:2000,tier:0,fx:"Close to campus, the Tech Hub and the market"},
 {k:"surulere",n:"Mini flat",w:"Surulere",rent:5000,tr:2000,tier:1,fx:"Your own sitting room and kitchen"},
 {k:"ikeja",n:"2-bedroom flat",w:"Ikeja GRA",rent:16000,tr:2500,tier:1,fx:"Quiet and green. Rep +1 every morning"},
 {k:"lekki",n:"3-bedroom flat",w:"Lekki Phase 1",rent:32000,tr:3000,tier:2,fx:"Big compound, but Lekki traffic"},
 {k:"ikoyi",n:"Serviced apartment",w:"Ikoyi",rent:65000,tr:2500,tier:2,fx:"24-hour light and security. Rep +2 every morning"}];
const OTHER=[{k:"family",n:"Family house",rent:0,tr:0,tier:0,fx:"Free, but no privacy: Mood −2 and Family +2 every morning"},{k:"room",n:"Room in a shared house",rent:2000,tr:0,tier:0,fx:"Cheap and simple"},
 {k:"selfcon",n:"Self-contain",rent:3500,tr:0,tier:0,fx:"Your own room and toilet"},{k:"mini",n:"Mini flat",rent:6000,tr:0,tier:1,fx:"Your own sitting room and kitchen"},
 {k:"twobed",n:"2-bedroom flat",rent:12000,tr:0,tier:1,fx:"Space for family and visitors. Rep +1 every morning"},{k:"duplex",n:"Rented duplex",rent:25000,tr:0,tier:2,fx:"Big compound. Rep +2 every morning"}];
const MATES=["Tunde","Chidinma","Ibrahim","Blessing","Emeka","Funmi","Sadiq","Ngozi"],MATEF={Chidinma:1,Blessing:1,Funmi:1,Ngozi:1},MATEP=["UNILAG student","Bank intern","Tailor","Graphic designer","Nurse in training","Sales rep","Content creator","Mechanic apprentice"];
/* roommates: up to 2, each a real person who lives in your room */
function rms(){if(!Array.isArray(G.rms)){G.rms=G.rm?[{n:G.rm,fem:MATEF[G.rm]?1:0}]:[]}return G.rms}
function syncRm(){const r=rms();G.rm=r.length?r.map(x=>x.n).join(" and "):null}
function newMate(){const fem=G.look&&G.look.fem?1:0,used=rms().map(x=>x.n),pool=MATES.filter(n=>(MATEF[n]?1:0)===fem&&!used.includes(n)&&n!==(G.nm||"").split(" ")[0]);const n=pool[Math.floor(Math.random()*pool.length)]||MATES.find(x=>!used.includes(x));
 const r={n,fem,prof:MATEP[Math.floor(Math.random()*MATEP.length)],skin:Math.floor(Math.random()*6)};rms().push(r);syncRm();return r}
function dropMate(n){G.rms=rms().filter(x=>x.n!==n);syncRm()}
function share(){return G.house?1:1/(1+rms().length)}
function rehome(){if(typeof rebuildHome==="function"&&typeof INT!=="undefined"){if(MODE==="home")rebuildHome();else delete INT.home}}
/* while visiting another city (airport), home is still in the home city */
function AREAS(r){const k=typeof r==="string"?r:(G.away&&G.away.rg)||G.rg;return k==="lagos"?LAGOS:OTHER}
function area(){const A=AREAS();let a=A.find(x=>x.k===G.area);if(!a){a=A[0];if(G.hs){a=A[Math.min(A.length-1,G.hs===1?3:4)]}G.area=a.k}return a}
function rentOf(a){const x=a||area();/* a landlord rent rise (life events) applies to the place it was agreed for */return Math.round(x.rent*share()*(G.rentX&&G.rentArea===x.k?G.rentX:1))}
/* Lagos city pass (Dec 26): rents follow 2026 asking rents; moving in Lagos costs agent, legal and caution fees (20 days' rent) */
function moveFee(a){return a.rent*((G.away?G.away.rg:G.rg)==="lagos"?20:3)}
function areaName(a){return a.n+(a.w?", "+a.w:"")}
const money2=v=>"₦"+Math.round(v).toLocaleString("en-NG");
let reg=0;
function regFoods(){if(reg||typeof FOODS==="undefined")return;reg=1;FOOD.forEach(f=>{FOODS[f.id]={n:f.n,e:f.e,f:f.f,mo:f.mo,min:25,kind:"pack",col:0xc8461e,verb:"You ate your "+f.n.toLowerCase()+" from Damani Online Food at the table."};PN[f.id]=f.n;PE[f.id]=f.e})}
function S(){if(!G.fur)G.fur={};if(!G.jo)G.jo=[];if(!G.jfc)G.jfc={};if(!G.jgc)G.jgc={};return G}
/* item level = whatever you bought on Damani Online, or what the old room upgrades already gave you (old saves keep their furniture) */
function lvl(k){const hl=Math.min(2,G.hl||0),f=(G.fur&&G.fur[k])||0;if(k==="ac"||k==="inv")return Math.max(f,hl>=2?1:0);if(k==="laptop"||k==="fan"||k==="kettle"||k==="iron")return f;return Math.max(f,hl)}
/* Jan 2027: renting your own place starts EMPTY (G.furN). Only these can be missing; the rest always had a "none" level.
   Old saves, the family house and your own house are furnished as before. G.fur[k] (0 or more) = you own that level. */
const EMPTYK=["bed","fan","fridge","cooker","tv","sofa"];
function has(k){if(!EMPTYK.includes(k))return true;if(!G||!G.furN||G.house)return true;try{if(area().k==="family")return true}catch(e){}return G.fur&&G.fur[k]!=null}
function missing(){return EMPTYK.filter(k=>!has(k))}
function power(){return lvl("inv")>0}
function comfort(){return ITEMS.reduce((s,i)=>s+(has(i.k)?lvl(i.k)+(EMPTYK.includes(i.k)&&G.furN?1:0):0),0)}
function comfortMax(){return ITEMS.reduce((s,i)=>s+i.t.length-1+(EMPTYK.includes(i.k)&&G&&G.furN?1:0),0)}
function phone(){return G.fon||{n:"Your old phone",t:0}}
function phoneBoost(){return 1+.15*phone().t}
function eta(o){const m=Math.max(0,o.due-G.t);return m<60?m+" min":m<1440?Math.round(m/60)+" h":"tomorrow"}
function header(){const L=S().jo.filter(o=>!o.done);return'<div class="ds" style="background:#f68b1e;color:#1b1206;border-radius:10px;padding:8px 10px;font-weight:700">Damani Online · delivered to No. 12, '+rg().a+'</div>'+
 (L.length?'<div class="inv">'+L.map(o=>"<span>🛵 "+o.lbl+" · "+(o.pay==="pod"?"pay on delivery":"paid")+" · arrives in "+eta(o)+"</span>").join("")+"</div>":"")}
function pay(how,amt){/* card: from your bank account. pay on delivery: cash when the rider comes */
 if(how==="card"){const b=G.bank;if(!b||!b.acct)return "Open an account at the Bank first to pay with your card.";if(b.bal<amt)return "Card declined: your bank balance is "+money2(b.bal)+".";b.bal-=amt;return null}
 if(G.cash<amt)return "You don't have "+money2(amt)+" cash for the rider. Pay with your card or take something out.";return null}
function place(o){S().jo.push(o);if(typeof save==="function")save()}
function back(){return["← Back to Damani Online","",()=>{cur={fn:view};return ""}]}
/* ---------- main page ---------- */
function view(){regFoods();S();return{t:"🛒 Damani Online",d:"Order from your laptop. A rider brings it to your gate.",html:header(),o:[
 ["🛵 Damani Online Food","Hot meals from restaurants near you · about 45 min",()=>{cur={fn:foodView};return ""}],
 ["🥬 Groceries","Everything from the market list · delivered in about 3 hours",()=>{cur={fn:grocMenu};return ""}],
 ["📱 Phones & tablets","iPhone, Samsung, itel, Poco, Oppo, Xiaomi",()=>{cur={fn:brands};return ""}],
 ["🔌 Appliances, furniture & TVs","Refrigerators, fans, AC, kettles, iron, sofa, bed, TV, laptop",()=>{cur={fn:homeView};return ""}],
 ["⬅ Back to the desk","",()=>{cur={fn:homeDesk};return ""}]]}}
function checkout(kind,L,tot,cart,fee,mins,lbl){const amt=tot+fee;return[["💳 Pay with card · "+money2(amt),(L2,t2)=>done("card")],["💵 Pay on delivery · "+money2(amt),(L2,t2)=>done("pod")]];
 function done(how){const L2=linesOf(kind==="food"?FOOD:PROD,cart),t2=totOf(L2)+fee;const e=pay(how,how==="pod"?0:t2);if(e)return e;if(how==="pod"&&G.cash<t2)return pay("pod",t2);
  const items={};L2.forEach(([i,q])=>items[i.id]=q);Object.keys(cart).forEach(k=>delete cart[k]);
  const jam=G.rg==="lagos"&&Math.random()<.35?Math.round(20+Math.random()*30):0;
  place({kind,items,amt:t2,pay:how,due:G.t+mins+jam,lbl:lbl+" ("+cntOf(L2)+" item"+(cntOf(L2)===1?"":"s")+")",jam});
  return "✅ Order placed! "+(how==="card"?"Paid "+money2(t2)+" from your account.":"Keep "+money2(t2)+" cash ready for the rider.")+(jam?" The rider is stuck in go-slow, so it may take longer.":"")}}
function foodView(){S();const L=linesOf(FOOD,G.jfc),tot=totOf(L);const v=orderView({t:"🛵 Damani Online Food",d:"Pick your meals. Delivery fee ₦1,000. Your food comes to the fridge, then you eat at the table.",items:FOOD,cart:G.jfc,acts:checkout("food",L,tot,G.jfc,1000,45,"Damani Online Food"),o:[back()]});v.html=header()+v.html;return v}
const CATS=[["fresh","🥬 Fresh vegetables & leaves"],["fruit","🍊 Fruits"],["grain","🍚 Grains, swallow & pasta"],["pantry","🧂 Pantry, oils & spices"],["cold","🍗 Meat, fish & cold room"]];
function grocMenu(){S();const L=linesOf(PROD,G.jgc),n=cntOf(L);return{t:"🥬 Damani Online groceries",d:"Pick an aisle. Delivery fee ₦1,500.",html:header()+'<div class="tot">🧺 Cart: '+n+" item"+(n===1?"":"s")+" · <b>"+money2(totOf(L))+"</b></div>",
 o:CATS.filter(c=>PROD.some(p=>p.a===c[0])).map(c=>[c[1],PROD.filter(p=>p.a===c[0]).length+" items",()=>{cur={fn:()=>aisle(c)};return ""}]).concat([["🧾 Check out ("+n+" item"+(n===1?"":"s")+")","",()=>{cur={fn:grocCheckout};return ""},!n],back()])}}
function aisle(c){const items=PROD.filter(p=>p.a===c[0]);const v=orderView({t:c[1],d:"Same prices as the Supermarket. Tap + to add.",items,all:PROD,cart:G.jgc,cn:"🧺 Cart (all aisles)",acts:[],o:[["🧾 Go to checkout","",()=>{cur={fn:grocCheckout};return ""}],["← Aisles","",()=>{cur={fn:grocMenu};return ""}]]});return v}
function grocCheckout(){const L=linesOf(PROD,G.jgc),tot=totOf(L);const v=orderView({t:"🧾 Damani Online checkout",d:"Delivery fee ₦1,500. It arrives in about 3 hours and goes into your kitchen.",items:L.map(l=>l[0]),all:PROD,cart:G.jgc,acts:checkout("groc",L,tot,G.jgc,1500,180,"Groceries"),o:[["← Aisles","",()=>{cur={fn:grocMenu};return ""}]]});v.html=header()+v.html;return v}
function pendingOf(k){return (G.jo||[]).some(o=>!o.done&&o.kind==="item"&&o.item===k)}
function homeView(){S();return{t:"🛍️ Shop on Damani Online",d:"Free delivery. Orders arrive tomorrow morning; furniture and appliances are installed in your room.",html:header(),
 o:[["📱 Phones & tablets","iPhone, Samsung, itel, Poco, Oppo, Xiaomi · You have: "+phone().n,()=>{cur={fn:brands};return ""}]].concat(CATS2.map(c=>[c[1],c[2],()=>{cur={fn:()=>catView(c)};return ""}]),[back()])}}
function catView(c){const l=ITEMS.filter(i=>i.c===c[0]).map(it=>{const cl0=lvl(it.k),max=it.t.length-1;return[it.e+" "+it.n,!has(it.k)?"❌ You don't have one yet · from "+money2(it.p0):(cl0>=max?"✔ ":"You have: ")+it.t[cl0]+(pendingOf(it.k)?" · 🛵 one is on the way":""),()=>{cur={fn:()=>itemView(it,c)};return ""}]});
 return{t:c[1],d:"Tap a product to see the options and prices.",html:header(),o:l.concat([["← All categories","",()=>{cur={fn:homeView};return ""}]])}}
function itemView(it,c){const own=has(it.k),cl0=own?lvl(it.k):-1,pend=pendingOf(it.k);
 const l=it.t.map((nm,i)=>i===0&&own?null:i===0?[nm+" · "+money2(it.p0),pend?"🛵 You already ordered one":"The cheapest one · free delivery tomorrow",()=>{cur={fn:()=>buyItem(it,0,c)};return ""},pend]:[(i<=cl0?"✔ ":"")+nm+" · "+money2(it.p[i]),i===cl0?"You have this":i<cl0?"You already have a better one":pend?"🛵 You already ordered one":"Free delivery tomorrow",()=>{cur={fn:()=>buyItem(it,i,c)};return ""},i<=cl0||pend]).filter(Boolean);
 return{t:it.e+" "+it.n,d:it.fx+".<br>You have: <b>"+(own?it.t[cl0]:"nothing yet")+"</b>",html:header(),o:l.concat([["← "+(c?c[1].replace(/^\S+ /,""):"Back"),"",()=>{cur={fn:c?()=>catView(c):homeView};return ""}]])}}
function buyItem(it,nx,c){const amt=nx===0&&it.p0?it.p0:it.p[nx],go2=how=>()=>{const e=pay(how,how==="pod"?0:amt);if(e)return e;if(how==="pod"&&G.cash<amt)return pay("pod",amt);
  const due=(Math.floor(G.t/1440)+1)*1440+420;place({kind:"item",item:it.k,lv:nx,amt,pay:how,due,lbl:it.t[nx]});cur={fn:()=>itemView(it,c)};
  return "✅ "+it.t[nx]+" ordered. "+(how==="card"?"Paid "+money2(amt)+" from your account.":"Keep "+money2(amt)+" cash ready for the delivery man.")+" It comes tomorrow morning."};
 return{t:it.e+" "+it.t[nx],d:it.fx+".<br><br>Price: <b>"+money2(amt)+"</b>, free delivery"+(it.c==="ele"&&it.k==="laptop"?"":" and installation")+"."+(FURN.shopNote()),html:header(),o:[["💳 Pay with card","From your bank account",go2("card")],["💵 Pay on delivery","Cash when it arrives",go2("pod")],["← Back","",()=>{cur={fn:()=>itemView(it,c)};return ""}]]}}
function brands(){return{t:"📱 Phones & tablets",d:"You have: <b>"+phone().n+"</b>. A better phone makes your skits look better, so they get more fans.",html:header(),
 o:Object.keys(PHONES).map(b=>[BRANDE[b]+" "+b,PHONES[b].length+" options from "+money2(Math.min(...PHONES[b].map(x=>x[1]))),()=>{cur={fn:()=>brandView(b)};return ""}]).concat([["← All categories","",()=>{cur={fn:homeView};return ""}]])}}
const TIERN=["","Basic","Mid-range","Premium","Flagship"];
function brandView(b){const pend=G.jo.some(o=>!o.done&&o.kind==="phone");
 return{t:BRANDE[b]+" "+b,d:"Pick a model. "+(pend?"🛵 Your phone order is on the way.":"Delivered tomorrow morning."),html:header(),
 o:PHONES[b].map(m=>[m[0]+" · "+money2(m[1]),TIERN[m[2]]+(phone().n===m[0]?" · ✔ You have this":"")+(/Pad|Tab/.test(m[0])?" tablet":" phone")+" · Skits get "+Math.round(15*m[2])+"% more fans",()=>{cur={fn:()=>buyPhone(b,m)};return ""},pend||phone().n===m[0]]).concat([["← Brands","",()=>{cur={fn:brands};return ""}]])}}
function buyPhone(b,m){const amt=m[1],go2=how=>()=>{const e=pay(how,how==="pod"?0:amt);if(e)return e;if(how==="pod"&&G.cash<amt)return pay("pod",amt);
  const due=(Math.floor(G.t/1440)+1)*1440+420;place({kind:"phone",ph:{n:m[0],t:m[2]},amt,pay:how,due,lbl:m[0]});cur={fn:()=>brandView(b)};
  return "✅ "+m[0]+" ordered. "+(how==="card"?"Paid "+money2(amt)+" from your account.":"Keep "+money2(amt)+" cash ready for the rider.")+" It comes tomorrow morning."};
 return{t:"📱 "+m[0],d:TIERN[m[2]]+". Your skits get "+Math.round(15*m[2])+"% more fans, and people notice your new phone (Mood up).<br><br>Price: <b>"+money2(amt)+"</b>, free delivery.",html:header(),
  o:[["💳 Pay with card","From your bank account",go2("card")],["💵 Pay on delivery","Cash when it arrives",go2("pod")],["← Back","",()=>{cur={fn:()=>brandView(b)};return ""}]]}}
/* things to do with the new appliances */
function teaItem(){const k=lvl("kettle");if(!k)return null;const elec=k>=2,dark=G.blk&&!power();
 return["☕ Make tea ("+(elec&&!dark?"5":"15")+" min)","Hot tea with milk and sugar · Thirst +20, Sleep +6, Mood +3"+(elec&&dark?" · No light, so you use the gas":""),()=>go({t:elec&&!dark?.1:.25,e:6,mo:3,th:20},elec&&!dark?"The electric kettle boiled in no time. Tea don set! ☕":"The kettle whistled on the gas. Hot tea with bread. ☕")]}
function ironItem(){if(!lvl("iron"))return null;const done=G.irD===day();
 return["👔 Iron your clothes (20 min)",done?"Already ironed today":"Look sharp today · Rep +1, Mood +2",()=>{if(G.blk&&!power())return "NEPA took light. You can't iron without light.";G.irD=day();return go({t:.35,rep:1,mo:2},"Sharp crease on your trousers! You go dey look like money today. 👔")},done]}
/* ---------- deliveries ---------- */
let pend=null;
function tick(){carOut();if(!G||!G.jo||!G.jo.length)return;regFoods();for(const o of G.jo){if(o.done||G.t<o.due)continue;
  if(o.kind==="item"&&MODE==="home"&&(typeof ACTV!=="undefined"&&ACTV))continue;/* don't rebuild the room in the middle of an action */
  o.done=1;if(o.pay==="pod"){if(G.cash<o.amt){toast("🛵 The Damani Online rider came, but you didn't have "+money2(o.amt)+" cash. He took the order back.");continue}G.cash-=o.amt}
  if(o.kind==="food"||o.kind==="groc"){Object.keys(o.items).forEach(k=>G.inv[k]=(G.inv[k]||0)+o.items[k]);toast("🛵 Your Damani Online "+(o.kind==="food"?"Food order":"groceries")+" arrived"+(o.jam?" (late, go-slow!)":"")+". It's in your "+(o.kind==="food"?"fridge":"kitchen")+".")}
  else if(o.kind==="phone"){G.fon=o.ph;G.mo=cl(G.mo+5+o.ph.t*2);toast("📱 Your new "+o.ph.n+" has arrived! Mood up.")}
  else{G.fur[o.item]=Math.max(G.fur[o.item]||0,o.lv);if(G.furG)G.furG=Math.max(0,G.furG-o.amt);if(o.item==="laptop")G.lap=1;toast("📦 Your "+(/^[A-Z][a-z]/.test(o.lbl)?o.lbl[0].toLowerCase()+o.lbl.slice(1):o.lbl)+" has been delivered and installed at home!");if(typeof rebuildHome==="function")rebuildHome()}
  if(typeof hud==="function")hud();if(typeof save==="function")save()}
 G.jo=G.jo.filter(o=>!o.done||G.t-o.due<1440)}
/* ---------- life upgrades ---------- */
function finish(){return G.house?2:area().tier}
function life(){S();const c=Math.min(3,G.car||0),inc=G.job?money2(JOBS[G.job].p)+" per shift as "+JOBS[G.job].n:G.shop?"your shop (Level "+G.shop+")":null;
 const l=[];
 if(c<CARS.length-1){const nx=CARS[c+1],trade=Math.round(CARS[c][0]*.5);l.push(["🚗 Buy a "+nx[1]+" · "+money2(nx[0]-trade),(c?"Trade in your "+CARS[c][1]+" for "+money2(trade)+". ":"")+"Move faster, Rep +"+(4+c*3),()=>{const amt=nx[0]-trade;if(G.cash<amt)return "You need "+money2(amt)+" cash. Save up from your salary or business.";G.cash-=amt;G.car=c+1;G.rep=cl(G.rep+4+c*3);G.mo=cl(G.mo+15);if(typeof ms==="function")ms("car");save();cur={fn:life};return "🔑 Your "+nx[1]+" is parked by your gate! Neighbours dey look you."}])}
 else l.push(["🚗 "+CARS[c][1]+" ✔","You have the best car",null,true]);
 l.push(["🏠 Where you live: "+(G.house?"your own house":areaName(area())),G.house?"No rent to pay":"Rent "+money2(rentOf())+" a day"+(G.rm?" (shared with "+G.rm+")":"")+". Move, pay rent or get a roommate",()=>{cur={fn:homes};return ""}]);
 if((G.house||0)<2){const own=G.house?{n:"Lekki duplex",p:35000000,d:"4-bedroom duplex with a compound in Lekki"}:{n:"Your own house",p:10000000,d:"Duplex with BQ. No more rent, ever"};
  l.push(["🏡 Buy: "+own.n+" · "+money2(own.p),own.d,()=>{if(G.cash<own.p)return "You need "+money2(own.p)+" cash. Save up from your salary or business.";G.cash-=own.p;G.house=(G.house||0)+1;G.owe=0;G.rm=null;G.rms=[];G.mo=cl(G.mo+25);G.rep=cl(G.rep+10);if(typeof ms==="function")ms("house");if(typeof rebuildHome==="function")rebuildHome();save();cur={fn:life};return "🏡 The keys are yours: "+own.n+"! Mama cried for joy at the house-warming."}])}
 else l.push(["🏡 Lekki duplex ✔","You own the best home",null,true]);
 l.push(["🛋️ Upgrade your furniture on Damani Online","Comfort "+comfort()+" of "+comfortMax(),()=>{cur={fn:homeView};return ""}]);
 l.push(["⬅ Back to the desk","",()=>{cur={fn:homeDesk};return ""}]);
 return{t:"🚀 Upgrade my life",d:(inc?"You earn from "+inc+". Save up and spend it on a better life.":"Get a job at the Office or start a business at the Tech Hub, then save up for a better life.")+"<br>🚗 Car: <b>"+CARS[c][1]+"</b> · 🏠 Home: <b>"+(G.house?"Your own house":areaName(area()))+"</b> · 🛋️ Comfort: <b>"+comfort()+"/"+comfortMax()+"</b>",o:l}}
function morning(){S();let m="";const a=area(),rent=G.house?0:rentOf(a);
 if(a.tr){G.cash=Math.max(0,G.cash-a.tr);m+=" Transport from "+(a.w||"home")+": "+money2(a.tr)+"."}
 if(rent){G.owe=(G.owe||0)+rent;if(G.autoRent!==0&&G.cash>=G.owe){G.cash-=G.owe;m+=" Rent paid: "+money2(G.owe)+".";G.owe=0;G.late=0}
  else{G.late=(G.late||0)+1;m+=" ⚠️ Rent owed: "+money2(G.owe)+".";
   if(G.late>=5){G.area="family";G.owe=0;G.late=0;G.rm=null;G.rms=[];G.mo=cl(G.mo-15);if(typeof rebuildHome==="function")rebuildHome();m+=" 😢 The landlord threw your load outside. You moved back to the family house."}
   else if(G.late>=3)m+=" The landlord says: “Pay within "+(5-G.late)+" more day"+(5-G.late===1?"":"s")+" or pack your load!”"+(rms().length>=2?"":" A roommate would cut the rent.")}}
 if(a.k==="family"&&!G.house){G.mo=cl(G.mo-2);G.fam=cl(G.fam+2)}
 if(a.k==="ikeja"||a.k==="twobed")G.rep=cl(G.rep+1);if(a.k==="ikoyi"||a.k==="duplex")G.rep=cl(G.rep+2);
 if(G.rm&&!G.house&&Math.random()<.35){const mates=rms(),M1=mates[Math.floor(Math.random()*mates.length)],RM=M1?M1.n:G.rm,e=Math.floor(Math.random()*4),fk=Object.keys(G.inv||{}).filter(k=>G.inv[k]>0);
  if(e===0&&fk.length){const k=fk[Math.floor(Math.random()*fk.length)];G.inv[k]--;m+=" 🙄 "+RM+" ate your "+(PN[k]||"food").toLowerCase()+" without asking."}
  else if(e===1){G.st=cl(G.st+6);m+=" 🔊 "+RM+" played loud music till 2am. Stress +6."}
  else if(e===2){G.fd=Math.min(100,G.fd+15);m+=" 🍲 "+RM+" cooked and shared with you. Energy +15."}
  else{G.mo=cl(G.mo+4);m+=" 😂 You and "+RM+" gisted late into the night. Mood +4."}}
 m+=FURN.morning();
 const b=has("bed")?lvl("bed"):0,ac=lvl("ac"),fan=has("fan")?lvl("fan"):0,st=b*3+ac*6+[0,1,2,4][fan],mo=Math.min(10,Math.floor(comfort()/2)+(G.house?3:0));
 G.st=cl(G.st-st);G.mo=cl(G.mo+mo);if(st||mo)m+=" Your home: Mood +"+mo+(st?", Stress −"+st:"")+".";
 return m}
function homes(){S();const a=area(),l=[];
 if(G.owe>0)l.push(["💵 Pay rent now · "+money2(G.owe),"You owe "+(G.late||0)+" day"+(G.late===1?"":"s")+" of rent",()=>{if(G.cash<G.owe)return "You only have "+money2(G.cash)+" cash.";G.cash-=G.owe;const p=G.owe;G.owe=0;G.late=0;save();return "✅ Paid "+money2(p)+". The landlord is smiling again."}]);
 l.push([(G.autoRent!==0?"✅":"⬜")+" Pay rent automatically every morning","Turn off to pay by hand here",()=>{G.autoRent=G.autoRent===0?1:0;save();return ""}]);
 if(!G.house&&a.rent&&G.area!=="family"){rms().forEach(r=>l.push(["🚪 Ask "+r.n+" to move out","Your share of the rent goes up to "+money2(Math.round(a.rent/rms().length))+" a day",()=>{dropMate(r.n);save();rehome();return r.n+" packed out."+(rms().length?"":" The room is all yours again.")}]));
  if(rms().length<2)l.push(["🧑🏾‍🤝‍🧑🏾 Get a"+(rms().length?"nother":"")+" roommate ("+(rms().length+1)+" of 2 max)","Your share of the rent drops to "+money2(Math.round(a.rent/(rms().length+2)))+" a day. They get their own mattress and table. Less privacy, more wahala (and gist)",()=>{const r=newMate();save();rehome();return "🤝 "+r.n+" ("+r.prof.toLowerCase()+") moved in with you. Your rent is now "+money2(rentOf())+" a day."}])}
 AREAS().forEach(x=>{if(x.k===a.k){l.push(["📍 "+areaName(x)+" (you live here)",x.rent?"Rent "+money2(x.rent)+" a day":"No rent",null,true]);return}
  const fee=moveFee(x);l.push(["🚚 Move to "+areaName(x),(x.rent?"Rent "+money2(x.rent)+" a day · "+((G.away?G.away.rg:G.rg)==="lagos"?"agent, legal & caution fee ":"move-in fee ")+money2(fee):"No rent")+(x.tr?" · transport "+money2(x.tr):"")+". "+x.fx,()=>{if(G.owe>0)return "Pay the rent you owe first.";if(G.cash<fee)return "You need "+money2(fee)+" for the agent and caution fee.";G.cash-=fee;G.area=x.k;G.rentX=0;if(!x.rent){G.rms=[];G.rm=null}G.late=0;if(G.rm&&!x.rent)G.rm=null;if(typeof rebuildHome==="function")rebuildHome();save();cur={fn:homes};return "🚚 You moved to "+areaName(x)+"!"}])});
 return{t:"🏠 Where you live",d:(G.house?"You own your house, so there is no rent.":"Rent is due every morning (each day is 2 months).")+(G.rm?" You share with "+G.rm+".":""),o:l.concat([["⬅ Back","",()=>{cur={fn:life};return ""}]])}}
function goal(){if(G&&G.owe>0)return "🏠 Pay your rent ("+money2(G.owe)+") at your home desk";return FURN.goal()}
function deskItems(){const l=[...(G.owe>0?[["💵 Pay rent · "+money2(G.owe),"Rent owed",()=>{cur={fn:homes};return ""}]]:[]),["🛒 Order on Damani Online","Food, groceries, furniture and electronics, delivered",()=>{cur={fn:view};return ""}],["🚀 Upgrade my life","Car, house and comfort",()=>{cur={fn:life};return ""}]];
 if(lvl("laptop")>0)l.push(["🎓 Online course (2h)","Your new laptop · Smarts +"+(4+lvl("laptop")*2)+", Code +3",()=>go({t:2,e:-10,mo:-2,me:10},"",()=>{G.sm=cl(G.sm+4+lvl("laptop")*2);G.code=Math.min(100,(G.code||0)+3);return "You finished a module on your laptop. Certificate loading! 🎓"})]);
 return l}
/* your car, parked by the kerb outside your gate */
let carM=null,carL=-1;
function carOut(){const c=Math.min(3,G.car||0);if(c===carL||typeof STREET==="undefined"||typeof S3==="undefined")return;carL=c;if(carM){carM.parent&&carM.parent.remove(carM);carM=null}if(!c)return;
 const md=STREET.MODELS.car({parked:1,col:[0,0xc9ccd0,0x203a5a,0x111214][c]});carM=md.m;const sc=[[1,1,1],[1,1,1],[1.08,1.22,1.1],[1.15,1.32,1.16]][c];carM.scale.set(sc[0],sc[1],sc[2]);carM.position.set(X(-8),0,Z(157));carM.rotation.y=Math.PI;S3.add(carM)}
function hit(x,y){return (G.car>0)&&Math.abs(x+8)<24&&Math.abs(y-157)<10}
return{has,missing,EMPTYK,buyItem,itemView,pay,place,pendingOf,money2,rms,newMate,dropMate,share,teaItem,ironItem,phone,phoneBoost,comfortMax,brands,homes,goal,AREAS,areaName,rentOf,area,moveFee,view,life,tick,carOut,hit,finish,morning,deskItems,lvl,power,comfort,FOOD,ITEMS,CARS,regFoods}})();
