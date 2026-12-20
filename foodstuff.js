/* Naija Hustle — market foodstuff.
   Nigerians buy foodstuff at the market, so the traditional items (garri, beans, egusi, crayfish, iru, stockfish,
   leaves, peppers, yam, plantain, local fruits, goat meat, ponmo…) are no longer on supermarket shelves (PROD .mk).
   They are sold in the street market and, cheaper and with local specialties, at each city's main market
   (the bus-trip market): Balogun (Lagos), Dugbe (Ibadan), Wuse (Abuja), Sabon Gari (Kano), Ogbete (Enugu),
   Mile 1 (Port Harcourt). Regional items were chosen from general knowledge (no web search in this session):
   to be checked. Ready-to-eat specialties go into your bag (snacks, drinks) or can be eaten on the spot (meals);
   new ingredients come with new home recipes so they are useful. */
const MKF=(function(){
const MK_IDS=["garri","beans","ofada","elubo","pap","gnut","palm","egusi","crayfish","iru","stockfish","smoked","goat","ponmo","tomato","onion","tatashe","rodo","ugu","efo","bitter","ewedu","okra","gegg","plantain","yam","sweetpot","cocoyam","ginger","garlic","orange","pawpaw","mango","agbalumo","avocado"];
/* new market products: kind ing = ingredient (kitchen), snack/drink = bag, meal = eat now */
const NEW=[
 {id:"gcorn",n:"Guinea corn flour (for tuwo)",e:"🥣",p:1500,k:"ing"},{id:"kuka",n:"Kuka (baobab leaf powder)",e:"🌿",p:600,k:"ing"},{id:"yaji",n:"Yaji (suya spice)",e:"🌶️",p:500,k:"ing"},
 {id:"abacha",n:"Abacha (dried cassava shreds)",e:"🥢",p:800,k:"ing"},{id:"ugba",n:"Ugba (oil bean slices)",e:"🫘",p:700,k:"ing"},{id:"oha",n:"Oha leaves",e:"🍃",p:400,k:"ing"},
 {id:"banga",n:"Banga (palm fruit concentrate)",e:"🟠",p:1500,k:"ing"},{id:"starch",n:"Starch (for banga soup)",e:"⚪",p:600,k:"ing"},{id:"periwinkle",n:"Periwinkle",e:"🐚",p:1500,k:"ing"},
 {id:"kilishi",n:"Kilishi (spiced dried meat)",e:"🥓",p:3000,k:"snack",f:20,mo:4},{id:"dabino",n:"Dates (dabino)",e:"🟤",p:1200,k:"snack",f:12,mo:2,hp:1},{id:"aya",n:"Tiger nuts (aya)",e:"🥜",p:600,k:"snack",f:8,mo:2},
 {id:"kunu",n:"Kunun zaki",e:"🥛",p:400,k:"drink",f:6,mo:3},{id:"fura",n:"Fura da nono",e:"🥛",p:700,k:"drink",f:15,mo:3},
 {id:"okpa",n:"Okpa (bambara nut pudding)",e:"🟨",p:500,k:"snack",f:25,mo:3},{id:"kpekere",n:"Kpekere (plantain chips)",e:"🍌",p:500,k:"snack",f:10,mo:2},
 {id:"agege",n:"Agege bread",e:"🍞",p:700,k:"snack",f:18,mo:2},{id:"kokoro",n:"Kokoro (corn snack)",e:"🌽",p:300,k:"snack",f:8,mo:2},
 {id:"dodoik",n:"Dodo Ikire",e:"🍌",p:600,k:"snack",f:12,mo:3},{id:"aadun",n:"Aadun (corn cake)",e:"🌽",p:400,k:"snack",f:10,mo:3},
 {id:"bole",n:"Bole and fish",e:"🐟",p:2500,k:"meal",f:45,mo:8},{id:"agoyin",n:"Ewa agoyin and bread",e:"🫘",p:1500,k:"meal",f:45,mo:7},{id:"masa",n:"Masa (rice cakes) and suya",e:"🍢",p:1500,k:"meal",f:40,mo:7}];
const RECIPES2=[
 {n:"Tuwo and miyan kuka",e:"🥣",need:{gcorn:1,kuka:1,iru:1,beef:1},t:1.5,f:85,mo:9,fam:2},
 {n:"Homemade suya",e:"🍢",need:{beef:1,yaji:1,onion:1},t:1,f:55,mo:10},
 {n:"Abacha (African salad)",e:"🥗",need:{abacha:1,ugba:1,palm:1,crayfish:1},t:1,f:60,mo:10,fam:1},
 {n:"Oha soup and eba",e:"🍲",need:{oha:1,cocoyam:1,palm:1,stockfish:1,garri:1},t:1.5,f:85,mo:9,fam:2},
 {n:"Banga soup and starch",e:"🍲",need:{banga:1,starch:1,fish:1,periwinkle:1},t:1.5,f:85,mo:10,fam:2},
 {n:"Amala, gbegiri and ewedu",e:"🥣",need:{elubo:1,beans:1,ewedu:1,iru:1},t:1.5,f:85,mo:10,fam:2}];
const COMMON=["tomato","rodo","tatashe","onion","yam","plantain","garri","beans","rice","palm","egusi","crayfish","ugu","efo","okra","stockfish","smoked","goat","ponmo","orange","mango","pawpaw"];
const REG={
 lagos:{t:"Balogun foodstuff line",d:"Lagos favourites: ofada, iru, ponmo, agbalumo, Agege bread and ewa agoyin.",sp:["ofada","iru","ewedu","agbalumo","agege","agoyin","kokoro","gnut"]},
 ibadan:{t:"Dugbe food line",d:"Ibadan is the home of amala: elubo, ewedu, gbegiri beans and iru, plus Dodo Ikire and aadun.",sp:["elubo","ewedu","iru","pap","dodoik","aadun","kokoro","agbalumo"]},
 abuja:{t:"Wuse market food section",d:"Abuja mixes north and south: tuwo flour, kuka, yaji, kilishi and dates next to abacha and ugba.",sp:["gcorn","kuka","yaji","kilishi","dabino","masa","abacha","ugba","fura"]},
 kano:{t:"Sabon Gari food line",d:"Northern staples: guinea corn for tuwo, kuka, yaji for suya, kilishi, dates, tiger nuts, kunu and fura.",sp:["gcorn","kuka","yaji","kilishi","dabino","aya","kunu","fura","gnut","masa"]},
 enugu:{t:"Ogbete foodstuff line",d:"Igbo kitchen: abacha, ugba, oha leaves, bitter leaf, cocoyam, stockfish and okpa.",sp:["abacha","ugba","oha","bitter","cocoyam","okpa","pawpaw","avocado"]},
 ph:{t:"Mile 1 food section",d:"Rivers flavours: banga, starch, periwinkle, fresh and smoked fish, bole and kpekere.",sp:["banga","starch","periwinkle","bole","kpekere","fish","bitter","cocoyam"]}};
let ready=0;
function init(){if(ready||typeof PROD==="undefined")return;ready=1;
 PROD.forEach(p=>{if(MK_IDS.includes(p.id))p.mk=1});
 NEW.forEach(i=>{if(!PROD.find(x=>x.id===i.id))PROD.push({id:i.id,n:i.n,e:i.e,p:i.p,a:"market",mk:1});PN[i.id]=i.n;PE[i.id]=i.e;
  if((i.k==="snack"||i.k==="drink")&&typeof FOODS!=="undefined"&&!FOODS[i.id])FOODS[i.id]={n:i.n,e:i.e,f:i.f||0,mo:i.mo||0,hp:i.hp||0,min:10,kind:i.k==="drink"?"bottle":"bread",col:0xc89b5a,verb:i.n+". "+(i.k==="drink"?"Cold and filling.":"Sweet!")}});
 if(typeof RECIPES!=="undefined")RECIPES2.forEach(r=>{if(!RECIPES.find(x=>x.n===r.n))RECIPES.push(r)});
 /* the street market sells every market item that isn't a regional specialty */
 if(typeof MKT!=="undefined")["pap","sweetpot","cocoyam","ginger","garlic","pawpaw","avocado"].forEach(id=>{if(!MKT.includes(id))MKT.push(id)})}
const byId=id=>(typeof PROD!=="undefined"&&PROD.find(p=>p.id===id))||null;
const N=id=>NEW.find(x=>x.id===id);
function price(id,spec){const p=byId(id);if(!p)return 0;const base=typeof pz==="function"?pz(p).p:p.p;return Math.max(50,Math.round(base*(spec?.75:.85)/50)*50)}
function buy(id,spec){const p=byId(id),pr=price(id,spec),nn=N(id);if(G.cash<pr)return "Not enough money.";G.cash-=pr;
 if(nn&&nn.k==="meal"){return go({t:.4,f:nn.f,mo:nn.mo},"You sat on a bench and ate your "+nn.n.toLowerCase()+". 😋")}
 if(nn&&(nn.k==="snack"||nn.k==="drink")&&typeof NEEDS!=="undefined"){const b=NEEDS.bag();b[id]=(b[id]||0)+1;if(typeof hud==="function")hud();return "🎒 "+nn.n+" is in your bag. Eat it any time from your Inventory."}
 const wh=typeof SB!=="undefined"?SB.add(id,1):(G.inv[id]=(G.inv[id]||0)+1,"home");G.t+=3;if(typeof hud==="function")hud();return "🧺 "+rnd(["Trader: “Fine fine "+p.n.toLowerCase()+" for you!”","You bargained small and the trader smiled.","Trader added a little extra. “Na dash!”"])+(wh==="bag"?" It's in your backpack.":wh==="sb"?" It's in your shopping bag. Put it in the fridge when you get home.":" It's in your kitchen at home.")}
function view(){init();const R=REG[G.rg]||REG.lagos,l=[];
 R.sp.forEach(id=>{const p=byId(id);if(!p)return;const nn=N(id);l.push(["⭐ "+p.e+" "+p.n+" · "+money(price(id,1)),nn&&nn.k==="meal"?"Eat it here · Energy +"+nn.f:nn&&(nn.k==="snack"||nn.k==="drink")?"Goes in your bag":"Local special · you have "+(G.inv[id]||0)+" at home",()=>buy(id,1)])});
 COMMON.filter(id=>!R.sp.includes(id)).forEach(id=>{const p=byId(id);if(!p)return;l.push([p.e+" "+p.n+" · "+money(price(id)),"You have "+(G.inv[id]||0)+" at home",()=>buy(id)])});
 const newIds=NEW.map(x=>x.id),rec=RECIPES2.filter(r=>{const ks=Object.keys(r.need);return ks.some(k=>R.sp.includes(k))&&ks.filter(k=>newIds.includes(k)).every(k=>R.sp.includes(k))});
 return{t:"🧺 "+R.t,raw:1,d:R.d+" ⭐ = local special, cheapest here."+(rec.length?"<br>🍳 Cook at home: "+rec.map(r=>r.e+" "+r.n).join(", ")+".":""),o:l}}
/* stalls in the main market scene, next to the clothes shop */
function island(I,sc){try{const b=I.b||((w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color:c}));m.position.set(x,y,z);sc.add(m);return m});
 const X=-1.2,Z=-3.75,cols=[0xd32f2f,0xfbc02d,0x388e3c,0xff7043,0x8d6e63,0x7cb342];
 [0,1,2].forEach(i=>{const x=X+i*1.5;b(1.3,.7,.8,0x8d6e63,x,.35,Z);for(let k=0;k<5;k++){const s=new THREE.Mesh(new THREE.SphereGeometry(.13,8,6),new THREE.MeshStandardMaterial({color:cols[(i*2+k)%6]}));s.position.set(x-.45+k*.22,.82,Z+(k%2?.12:-.12));sc.add(s)}
  const um=new THREE.Mesh(new THREE.ConeGeometry(.9,.35,8),new THREE.MeshStandardMaterial({color:[0x1565c0,0xe53935,0xfdd835][i]}));um.position.set(x,2.1,Z);sc.add(um);
  const pole=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,2,6),new THREE.MeshStandardMaterial({color:0x555555}));pole.position.set(x,1,Z+.3);sc.add(pole)});
 if(I.sol)I.sol.push([X-.7,X+3.7,Z-.45,Z+.45]);
 let fr=null;if(I.npc){fr=I.npc({fem:1,skin:3,hair:4,out:5,col:2},X,Z-.75,0,"talk",0);I.npc({fem:1,skin:5,hair:3,out:5,col:4},X+3,Z-.75,0,"idle",0)}
 if(typeof WC!=="undefined")WC.marketSpot(I,X+4.6,Z+.6);
 const R=REG[G.rg]||REG.lagos;I.spot("Foodstuff · "+R.t.replace(/ (foodstuff|food) (line|section)$/,""),"🧺",X+1.5,Z+.9,()=>{if(typeof MK!=="undefined"&&MK.foodStall){I.fst=I.fst||MK.foodStall(fr);const v=MK.open(I.fst);cur={fn:MK.view};return v}return view()},1.4)}catch(e){console.warn("foodstuff stalls",e)}}
return{init,view,island,REG,NEW,MK_IDS,price}})();
