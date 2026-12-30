/* Naija Hustle · the town map (tap a place to go there) and shops across town: big market, salon, boutique, okrika seller. */
const MAP=(()=>{
const TT=p=>typeof SOC!=="undefined"?SOC.t(p):p[1];
const nm=v=>"₦"+Math.round(v).toLocaleString("en-NG");
const BIG={lagos:["Balogun Market","Lagos Island"],abuja:["Wuse Market","Wuse"],ph:["Mile 1 Market","Diobu"],kano:["Kurmi Market","Kano old city"],enugu:["Ogbete Main Market","Ogbete"],ibadan:["Dugbe Market","Dugbe"]};
const big=()=>{if(typeof MKTS!=="undefined"){const c=MKTS.cur();return[c.mk,c.dist]}return BIG[G.rg]||BIG.lagos};
/* places across town: fare and minutes to get there */
const AWAY=()=>[["bigmkt","🛍️",big()[0],big()[1]+" · fabrics, clothes, shoes at market prices",G.rg==="lagos"?1000:600,60],
 ["salon","💇🏾","Salon","Hair: braids, cornrows, locs, barbing, gele",300,15],
 ["boutique","👗","Boutique","New outfits: suits, gowns, senator, agbada",800,30],
 ["okrika","👕","Okrika seller","Roadside second-hand clothes, cheap cheap",200,15],
 ["toilet","🚻","Public toilet","Pay and use · nearby",100,5]];
/* ---------- the map panel ---------- */
function bld(k){return B.find(b=>b.k===k)}
function cell(b){return '<button class="mpb" data-go="'+b.k+'" style="left:'+(b.x/360*100)+'%;width:'+(b.w/360*100-1)+'%">'+b.n.replace(/^(\S+) /,'<span>$1</span><br>')+"</button>"}
function view(){const top=B.filter(b=>b.y<200),bot=B.filter(b=>b.y>200),here=MODE==="out"?"the street":(bld(MODE)||{n:"inside"}).n.replace(/^\S+ /,"");
 const html='<style>.mp{position:relative;height:186px;margin:8px 0 6px;border-radius:12px;background:#3d3346;overflow:hidden}.mp .rd{position:absolute;left:0;right:0;top:72px;height:42px;background:#4b4844;border-top:3px solid #d8d0c0;border-bottom:3px solid #d8d0c0}.mp .rd:after{content:"";position:absolute;left:0;right:0;top:19px;border-top:2px dashed #e8c547}'+
  '.mpr{position:absolute;left:0;right:0;height:66px}.mpb{position:absolute;top:0;height:100%;padding:2px!important;font:600 10px/1.15 system-ui!important;border-radius:8px!important;background:#5b4565!important;color:#fff4e5;border:1px solid #8e6d91!important}.mpb span{font-size:18px}.mpb:active{background:#79506d!important}'+
  '.mpme{position:absolute;width:12px;height:12px;border-radius:50%;background:#f6b800;border:2px solid #121212;transform:translate(-50%,-50%)}.aw{display:grid;grid-template-columns:1fr 1fr;gap:6px}</style>'+
  '<div class="mp"><div class="mpr" style="top:3px">'+top.map(cell).join("")+'</div><div class="rd"></div><div class="mpr" style="top:117px">'+bot.map(cell).join("")+'</div>'+
  (MODE==="out"?'<div class="mpme" style="left:'+(P.x/360*100)+'%;top:'+Math.max(10,Math.min(176,(P.y-20)/450*186))+'px" title="You"></div>':"")+"</div>"+
  '<div class="fl" style="margin-top:4px">Around town</div><div class="aw">'+AWAY().map(a=>'<button class="a" data-away="'+a[0]+'"><b>'+a[1]+" "+a[2]+"</b><small>"+a[3]+" · "+nm(a[4])+" · "+a[5]+" min</small></button>").join("")+"</div>";
 return{t:"🗺️ Map · "+rg().a,d:"You are at "+here+". Tap a place to go there.",html,o:[],
  bind:el=>{el.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));el.querySelectorAll("[data-away]").forEach(b=>b.onclick=()=>away(b.dataset.away))}}}
function open(){if(typeof ACTV!=="undefined"&&ACTV){toast("Finish what you're doing first.");return}if(typeof TRANS!=="undefined"){if(TRANS.busy()){toast("You're on a journey.");return}if(MODE==="island"){if(typeof closeOpts==="function")closeOpts();cur={fn:TRANS.awayView};draw();return}}if(typeof closeOpts==="function")closeOpts();cur={fn:view};draw()}
/* go to a building on the street: inside if it has an interior, or to its counter if it's an open-front building */
function go(k){const b=bld(k);if(!b)return;/* leaving home by map: the same water-and-snacks reminder as the front door */if(MODE==="home"&&typeof NEEDS!=="undefined"&&NEEDS.door(()=>{exitInt();go(k)}))return;cur=null;draw();if(MODE!=="out")exitInt();
 G.t+=10;P.x=b.dx;P.y=b.dy+(b.dy<200?10:-10);T=null;G.lock=b.k;
 if(b.in){enterInt(k);if(MODE===k)toast("📍 "+b.n.replace(/^\S+ /,""))}else{cur={k};draw();toast("📍 "+b.n.replace(/^\S+ /,""))}}
function away(k){const a=AWAY().find(x=>x[0]===k);if(!a)return;if(MODE==="home"&&typeof NEEDS!=="undefined"&&NEEDS.door(()=>{exitInt();away(k)}))return;if(k==="bigmkt"&&typeof TRANS!=="undefined"&&TRANS.offer("island"))return;if(G.cash<a[4]){toast("You need "+nm(a[4])+" for transport.");return}
 if(MODE!=="out"){cur=null;exitInt()}G.cash-=a[4];G.t+=a[5];G.at=k;if(k==="salon"){cur=null;draw();enterInt("salon");G.pm="";toast("🚌 You took a keke to the salon ("+nm(a[4])+")");hud();return}cur={fn:()=>place(k)};G.pm="🚌 You took a "+(a[4]>=800?"danfo":"keke")+" to "+a[2]+" ("+nm(a[4])+", "+a[5]+" min).";draw();hud()}
/* ---------- the salon you walk into: sit in the chair and the stylist does your hair ---------- */
let SAL=null;
function buildSalon(){const I=room("salon",12,9,0xe9e1d6,0xd99aa8),b=I.b,sc=I.sc;SAL={I,st:[]};
 /* checkered floor and a pink back wall with posters */
 for(let x=-5.5;x<6;x+=1)for(let z=-4;z<4.5;z+=1)if(((x+z+20)|0)%2===0)b(1,.012,1,0x2d2a30,x,.006,z);
 b(12,2.4,.1,0xe8b9c4,0,1.2,-4.45);[-4.6,4.6].forEach((x,k)=>{b(1,1.3,.03,[0x6b3f8a,0x2e7d6b][k],x,1.7,-4.38);slab(["💇🏾‍♀️ Braids · Weaving","💈 Barbing · Shape-up"][k],x,2.55,-4.3,sc,1.6)});
 /* three styling stations: mirror, counter, products, chair */
 const mm=new THREE.MeshStandardMaterial({color:0xcfe3ee,metalness:.25,roughness:.12,emissive:0x23323a});
 [-2.6,0,2.6].forEach((x,k)=>{b(1.5,1.3,.05,0xc9a24a,x,1.55,-4.36);b(1.36,1.16,.02,mm,x,1.55,-4.32);
  b(1.6,.08,.45,0xf4efe8,x,.86,-4.15,1);b(1.6,.8,.42,0x5a3b5e,x,.42,-4.16,1);
  [[-.5,0xd94f70],[-.35,0x2e86de],[.4,0xf6b800],[.55,0x7bc96f]].forEach(([dx,c])=>I.c(.045,.2,c,x+dx,1,-4.1));I.c(.11,.1,0x222222,x+.1,.95,-4.1);
  /* chair: chrome base, black leather seat and back */
  I.c(.32,.05,0x9a9aa0,x,.03,-2.75);I.c(.06,.36,0x9a9aa0,x,.22,-2.75);b(.62,.14,.58,0x1c1a20,x,.45,-2.75);b(.62,.7,.1,0x1c1a20,x,.82,-2.44);b(.08,.12,.5,0x1c1a20,x-.33,.6,-2.75);b(.08,.12,.5,0x1c1a20,x+.33,.6,-2.75);
  I.sol.push([x-.36,x+.36,-3.05,-2.38]);SAL.st.push({x,seat:{x,z:-2.72,ry:Math.PI},side:{x:x+.75,z:-2.6},behind:{x,z:-2.2}})});
 /* hood dryers along the left wall, waiting bench on the right, counter by the door */
 [-1.3,.3].forEach(z=>{b(.6,.45,.55,0x6b3f8a,-5.55,.25,z,1);b(.6,.6,.1,0x6b3f8a,-5.55,.75,z+.25);I.c(.06,1.2,0x9a9aa0,-5.15,.6,z);const h=new THREE.Mesh(new THREE.SphereGeometry(.32,16,10,0,Math.PI*2,0,Math.PI/2),mat(0xeeeeee));h.rotation.x=Math.PI;h.position.set(-5.4,1.35,z);sc.add(h)});
 b(.6,.45,2.6,0x2e7d6b,5.6,.25,.2,1);b(.12,.6,2.6,0x2e7d6b,5.85,.75,.2);b(.7,.4,.7,0xa0703e,4.85,.2,1.9,1);b(.3,.02,.4,0xf3e2c3,4.85,.41,1.9);
 b(1.8,1,.6,0xa0703e,3.6,.5,3.2,1);b(.35,.25,.3,0x333333,3.2,1.12,3.2);[0,1,2,3].forEach(i=>{const h=new THREE.Mesh(new THREE.SphereGeometry(.11,12,10),mat(0xd8b08c));h.position.set(3.8+i*.0,1.12,3.2);h.position.x=3.7+i*.18;sc.add(h);b(.09,.16,.09,[0x2a1a10,0x6b2e1e,0x111,0xa05a2c][i],3.7+i*.18,1.2,3.2)});
 const lt=new THREE.PointLight(0xfff0e6,.6,12);lt.position.set(0,2.4,-1.5);sc.add(lt);
 /* the stylists */
 const lady={fem:1,skin:2,hair:4,out:5,col:6},barber={fem:0,skin:4,hair:0,out:3,col:0};
 SAL.sty=[mkStylist(I,lady,"Mama Nkechi",1),mkStylist(I,barber,"Emeka the barber",2)];
 I.npc({fem:1,skin:3,hair:9,out:1,col:3},5.6,-.4,-Math.PI/2,"idle",0);I.npc({fem:1,skin:1,hair:3,out:5,col:2},-2.6+.75,-2.4,-Math.PI/2,"talk",0);
 I.spot("Salon chair","💇🏾",0,-1.75,()=>menu(1),.9);I.spot("Barber chair","💈",2.6,-1.75,()=>menu(2),.9);I.spot("Gossip bench","🗣️",4.9,.6,gossip,.9);
 return I}
function mkStylist(I,look,n,st){const S=SAL.st[st],home={x:S.x+.85,z:-3.2};const r=I.npc(look,home.x,home.z,-Math.PI/2,"idle",0);const o=I.npcs[I.npcs.length-1];
 o.preset={n,prof:st===1?"Hairstylist":"Barber",k:{prof:1}};o.sid="salon:"+st;
 const H={o,r,home,x:home.x,z:home.z,tx:home.x,tz:home.z,work:0,ang:-Math.PI/2};
 o.ov=(n0,t)=>{const dt=Math.min(.1,Math.max(0,t-(H.lt||t)));H.lt=t;const dx=H.tx-H.x,dz=H.tz-H.z,d=Math.hypot(dx,dz),mv=d>.04;if(mv){const s2=Math.min(d,1.4*dt);H.x+=dx/d*s2;H.z+=dz/d*s2;H.ang=Math.atan2(dx,dz)}else if(H.face!=null)H.ang=H.face;
  r.g.position.set(H.x,0,H.z);r.g.rotation.y+=((H.ang-r.g.rotation.y+Math.PI*3)%(Math.PI*2)-Math.PI)*.15;
  if(mv&&typeof ANIM!=="undefined"&&ANIM.pose(r,"walk",t*1.05)){}else if(mv){const s=Math.sin(t*7);humanPose(r,{hL:s*.45,hR:-s*.45,kL:.15+Math.max(0,-s)*.5,kR:.15+Math.max(0,s)*.5,aL:-s*.35,aR:s*.35,eL:-.3,eR:-.3})}
  else if(H.work){const s=Math.sin(t*6),c=Math.cos(t*4.3);humanPose(r,{aL:-1.9+s*.25,eL:-1.4+c*.3,aR:-2.1-c*.25,eR:-1.2+s*.35,oL:.25,oR:.25,hd:.45,sp:.32,twist:Math.sin(t*.7)*.15})}
  else npcAnim(r,"idle",t,o.ph)};
 return H}
let SALYAW=Math.PI*.4;
function stylist(st){return SAL&&SAL.sty[st-1]}
function menu(st){const f=fem(),list=HAIRF[f?"f":"m"].filter(i=>i!==6),S=stylist(st),who=st===1?"Mama Nkechi":"Emeka the barber";
 const l=list.map(i=>{const [p,h]=HAIRP[i]||[3000,1],cur0=G.look.hair===i;return[(cur0?"✔ ":"")+HAIR[i][1]+" · "+nm(p),cur0?"Your current style":h+"h in the chair",()=>{if(G.cash<p)return "You need "+nm(p)+".";cur=null;draw();return doHair(st,i,p,h)},cur0]});
 l.push(["🧢 Buy a cap · "+nm(4000),"Instant",()=>{if(G.cash<4000)return "You need ₦4,000.";use({c:-4000,mo:3});G.look.hair=6;applyLook(G.look);if(typeof save==="function")save();return "🧢 New cap on!"},G.look.hair===6]);
 return{t:st===1?"💇🏾 Mama Nkechi's chair":"💈 Emeka's barber chair",d:who+" pats the chair: "+TT(["“Sit down, make I fix you!” Pick a style:","“Sit down, let me fix you up!” Pick a style:"]),o:l}}
function doHair(st,i,p,h){const S=SAL.st[st],H=stylist(st),old=G.look.hair;
 const say=(who,line,sec)=>{const b=bubble(who,TT(line));b.until=performance.now()+(sec||3)*1000};
 const back=()=>{H.work=0;H.face=null;H.tx=H.home.x;H.tz=H.home.z;setTimeout(()=>{H.face=-Math.PI/2},1500)};
 return startSeq({icon:st===1?"💇🏾":"💈",label:"At the salon",cam:{vd:3.3,vp:.3,vt:1.05,yaw:()=>SALYAW},
  seq:[PH.walk(S.side,"Walking to the chair"),PH.face(Math.PI,"Turning around"),PH.sit(S.seat,"Sitting in the chair"),
   PH.anim(1.6,"The stylist comes over",(q,A)=>{if(!A.came){A.came=1;H.tx=S.behind.x;H.tz=S.behind.z;H.face=Math.PI;say(H.r,st===1?["Ehen, my customer! Sit well.","Welcome, my customer! Sit comfortably."]:["Oga, how you want am?","Boss, how do you want it?"])}}),
   PH.act(Math.max(30,h*60),st===1?"Getting your hair done":"Getting a haircut",(f,A,t)=>{A.spd=Math.max(A.spd,h>=2?24:10);H.work=1;A.ov=tt=>({hd:-.05+Math.sin(tt*.8)*.04});
    if(f>.3&&!A.g1){A.g1=1;say(H.r,["You hear wetin happen for Bode's wedding? 🤭","Did you hear what happened at Bode's wedding? 🤭"])}
    if(f>.62&&!A.done){A.done=1;G.look.hair=i;applyLook(G.look);pl.ang=pl.tang=Math.PI}}),
   PH.commit(A=>{A.paid=1;use({c:-p,mo:6});G.rep=cl(G.rep+1);if(typeof save==="function")save();H.work=0}),
   PH.anim(2.2,"Looking in the mirror",(q,A)=>{A.ov=t=>({hy:Math.sin(t*2.2)*.45,hd:-.05,aR:q>.4?-2.2:0,eR:q>.4?-1.5:0});if(!A.rev){A.rev=1;say(H.r,["See as you fine! You don fine pass yourself! 😍","Look at you! You look amazing! 😍"],3.2)}}),
   PH.stand(),PH.commit(()=>{})],
  onCancel:A=>{back();if(!A.paid&&A.done){G.look.hair=old;applyLook(G.look)}return[PH.stand()]},
  onEnd:A=>{back();if(A.paid)toast("💇🏾 New look: "+HAIR[i][1]+" · "+nm(p)+" · Mood +6")},tick:A=>{A.focus={x:S.x,z:S.seat.z-.3}}})}
function gossip(){return{t:"🗣️ Gossip bench",d:"Two women waiting for their turn are gisting loud.",o:[["Sit and gist (30 min)","Mood +5",()=>{use({t:.5,mo:5});return TT(["Dem talk about who dey date who, who japa, and whose husband buy new car. You laugh tire.","They talked about who's dating who, who moved abroad, and whose husband bought a new car. You laughed a lot."])}]]}}
/* ---------- clothes you own ---------- */
function owned(){if(!G.owned){const l=G.look||{};G.owned=[7,0,l.out!=null?l.out:7].filter((v,i,a)=>a.indexOf(v)===i)}return G.owned}
const fem=()=>!!(G.look&&G.look.fem),okOut=i=>OUTF[fem()?"f":"m"].includes(i);
function wear(i){G.look.out=i;G.look.mx=0;applyLook(G.look);if(typeof save==="function")save()}
function clothes(title,d,list,back){const l=list.filter(x=>okOut(x[0])).map(([i,p])=>{const have=owned().includes(i);
  return[(have?"✔ ":"")+OUT[i].n+" · "+nm(p),have?(G.look.out===i?"You're wearing it":"You own it · tap to wear"):"Buy it",()=>{if(have){wear(i);return "You changed into your "+OUT[i].n.toLowerCase()+". You look fresh! 😎"}
   if(G.cash<p)return "You need "+nm(p)+" cash.";G.cash-=p;owned().push(i);G.rep=cl(G.rep+(p>=30000?3:1));G.mo=cl(G.mo+5);wear(i);hud();return "🛍️ Bought "+OUT[i].n+" for "+nm(p)+" and wore it straight away. Mood +5."},have&&G.look.out===i]});
 return{t:title,d,o:l.concat([back])}}
const toStreet=["🚶 Back to the street","",()=>{G.at=null;cur=null;return ""}];
function place(k){
 if(k==="bigmkt")return clothes("🛍️ "+big()[0],"Traders shouting “Customer! Come and buy!” Market prices, plenty choice. (Clothes you buy are added to your wardrobe.)",[[1,8000],[8,9000],[9,7000],[6,5000],[3,15000],[11,18000],[2,35000],[5,20000],[10,18000],[12,6000],[4,28000],[13,25000]],toStreet);
 if(k==="boutique")return clothes("👗 Boutique","Air-conditioned, mirrors everywhere. New and fine, but na premium price.",[[4,45000],[13,40000],[5,35000],[10,30000],[11,30000],[2,60000],[3,25000],[8,18000],[9,15000]],toStreet);
 if(k==="okrika")return clothes("👕 Okrika seller","“Bend down select! First grade okrika!” Second-hand but correct.",[[7,2500],[0,3000],[9,4000],[6,3500],[8,6000],[12,3500]],toStreet);
 if(k==="salon")return salon();
 if(k==="toilet"){if(typeof LIFE!=="undefined")LIFE.toilet();return{t:"🚻 Public toilet",d:"The attendant collected your ₦100 and handed you tissue. Bladder 100. (Fare included.)",o:[toStreet]}}
 return{t:"?",d:"",o:[toStreet]}}
const HAIRP={0:[1500,1],8:[1500,1],7:[1000,.5],13:[3000,1],4:[2500,1],12:[3000,1],5:[3000,.5],1:[2000,1],2:[6000,2],9:[5000,2],11:[5000,2],3:[18000,4],10:[25000,4],6:[4000,.2]};
function salon(){const l=HAIRF[fem()?"f":"m"].map(i=>{const [p,h]=HAIRP[i]||[3000,1],cur0=G.look.hair===i;
  return[(cur0?"✔ ":"")+HAIR[i][1]+" · "+nm(p),cur0?"Your current style":(i===6?"Buy a cap":h+"h in the chair"),()=>{if(G.cash<p)return "You need "+nm(p)+".";if(typeof use==="function")use({c:-p,t:h,mo:6});G.look.hair=i;applyLook(G.look);G.rep=cl(G.rep+1);if(typeof save==="function")save();
   return "💇🏾 "+(i===6?"New cap on! ":"Done! ")+TT(["The stylist turn your head left and right: “You don fine pass yourself!”","The stylist turned your head left and right: “You look amazing!”"])+" Mood +6."},cur0]});
 return{t:"💇🏾 Salon",d:"Mama Nkechi's salon: hair, barbing and gele tying. Gossip comes free.",o:l.concat([toStreet])}}
/* the map button */
const btn=document.createElement("button");btn.id="mapB";btn.textContent="🗺️ Map";btn.onclick=open;
addEventListener("DOMContentLoaded",()=>{const v=document.querySelector(".vw");if(v)v.insertBefore(btn,v.firstChild)});
return{open,view,go,away,place,owned,wear,AWAY,buildSalon}})();
