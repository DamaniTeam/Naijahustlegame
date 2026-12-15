/* Naija Hustle — toiletries and skincare.
   The supermarket's toiletries wall now sells them (basket + checkout like everything else). Each item is a
   product you own (G.inv[id]); using one opens it and it lasts a number of uses (G.tu[id] = uses left).
   What they do (all real game numbers):
   - Shower gel or bathing soap: used by every home shower; you stay fresh longer (Hygiene drops 40% slower for
     8 game hours, G.freshT) and Mood +2. Shampoo: Mood +2 more.
   - Toothpaste: brushing gives Hygiene +4 more. Face cleanser: face wash gives Hygiene +4 more.
   - From the Inventory, anywhere: deodorant (fresh for 6 hours), perfume (Mood +3, Rep +1 once a day),
     body lotion, sanitary pad change; at home: skincare routine (cleanser + moisturiser, once a day).
   The cooldowns are stored in G.tc. */
const TOIL=(function(){
const IT=[
 {id:"gel",n:"Shower gel",e:"🧴",p:2500,u:10,d:"Every shower: fresh longer, Mood +2"},
 {id:"bsoap",n:"Bathing soap (bar)",e:"🧼",p:600,u:6,d:"Every shower: fresh longer, Mood +2"},
 {id:"shampoo",n:"Shampoo",e:"🧴",p:3000,u:8,d:"Every shower: Mood +2"},
 {id:"tpaste",n:"Toothpaste",e:"🪥",p:1200,u:12,d:"Brushing: Hygiene +4 more"},
 {id:"deo",n:"Deodorant (roll-on)",e:"🫧",p:2500,u:10,d:"Fresh for 6 hours, Hygiene +3"},
 {id:"perf",n:"Perfume",e:"🌸",p:12000,u:15,d:"Mood +3, Rep +1 once a day · also a gift"},
 {id:"pads",n:"Sanitary pads (pack of 8)",e:"🩹",p:1500,u:8,d:"Change pad: Hygiene +8"},
 {id:"cleanser",n:"Face cleanser",e:"🫧",p:4500,u:14,d:"Face wash: Hygiene +4 more · skincare routine"},
 {id:"moist",n:"Face moisturiser",e:"🧴",p:5000,u:14,d:"Skincare routine: Mood +4"},
 {id:"lotion",n:"Body lotion (cocoa butter)",e:"🧴",p:3500,u:12,d:"After your shower: Mood +2, Hygiene +2"}];
const BY={};IT.forEach(i=>BY[i.id]=i);
let ready=0;
/* register the products with the main script once it exists */
function init(){if(ready||typeof PROD==="undefined")return;ready=1;
 IT.forEach(i=>{let p=PROD.find(x=>x.id===i.id);if(!p){p={id:i.id,n:i.n,e:i.e,p:i.p,a:"toilet"};PROD.push(p)}else if(i.id==="perf")p.a2="toilet";PN[i.id]=i.n;PE[i.id]=i.e})}
const tu=()=>G.tu||(G.tu={}),tc=()=>G.tc||(G.tc={});
function has(id){return (tu()[id]||0)>0||(G.inv&&(G.inv[id]||0)>0)}
function left(id){return (tu()[id]||0)+((G.inv&&G.inv[id])||0)*BY[id].u}
/* use one: open a new one from your stock when the current one runs out */
function take(id){const u=tu();if(!(u[id]>0)){if(!(G.inv&&G.inv[id]>0))return false;G.inv[id]--;u[id]=BY[id].u}u[id]--;return true}
const fresh=h=>{G.freshT=Math.max(G.freshT||0,G.t+h*60)};
/* called by the bathroom when a shower finishes */
function shower(){init();const m=[];let mo=0;
 if(take("gel")||take("bsoap")){fresh(8);mo+=2;m.push("soap")}
 if(take("shampoo")){mo+=2;m.push("shampoo")}
 if(take("lotion")){mo+=2;G.hy=Math.min(100,(G.hy||0)+2);m.push("lotion")}
 if(mo)G.mo=cl(G.mo+mo);return m.length?" With your "+m.join(", ")+": fresh for longer.":""}
function brush(){init();if(take("tpaste")){G.hy=Math.min(100,(G.hy||0)+4);G.mo=cl(G.mo+1);return " Minty fresh."}return " (Buy toothpaste for a better clean.)"}
function face(){init();if(take("cleanser")){G.hy=Math.min(100,(G.hy||0)+4);return " The cleanser left your face soft."}return ""}
const cd=(k,h)=>{const c=tc();return c[k]&&G.t<c[k]?Math.ceil((c[k]-G.t)/60):0},set=(k,h)=>{tc()[k]=G.t+h*60};
function view(){init();const l=[];
 const own=IT.filter(i=>has(i.id));
 if(has("deo")){const w=cd("deo");l.push(["🫧 Use deodorant",w?"Fresh already · again in "+w+"h":"Fresh for 6 hours, Hygiene +3",()=>{take("deo");set("deo",4);fresh(6);G.hy=Math.min(100,(G.hy||0)+3);return "Roll-on done. You smell nice."},!!w])}
 if(has("perf")){const w=cd("perf");l.push(["🌸 Spray perfume",w?"Again in "+w+"h":"Mood +3, Rep +1 (once a day)",()=>{take("perf");set("perf",24);G.mo=cl(G.mo+3);G.rep=cl(G.rep+1);return "Two sprays. People will notice. 🌸"},!!w])}
 if(has("pads")){const w=cd("pads");l.push(["🩹 Change your pad",w?"Again in "+w+"h":"Hygiene +8",()=>{take("pads");set("pads",4);G.hy=Math.min(100,(G.hy||0)+8);return "Done. You feel clean and comfortable."},!!w])}
 if(has("lotion")){const w=cd("lotion");l.push(["🧴 Rub body lotion",w?"Again in "+w+"h":"Mood +2, Hygiene +2",()=>{take("lotion");set("lotion",8);G.mo=cl(G.mo+2);G.hy=Math.min(100,(G.hy||0)+2);return "Cocoa butter. Your skin is glowing."},!!w])}
 if(has("cleanser")||has("moist")){const w=cd("skin"),home=MODE==="home";l.push(["✨ Skincare routine (10 min)",!home?"Do it at home":w?"Done today · again in "+w+"h":"Hygiene +5, Mood +4"+(has("cleanser")&&has("moist")?", Health +1 (both)":""),()=>{const both=has("cleanser")&&has("moist");take("cleanser");take("moist");set("skin",20);return go({t:.17,mo:4,hp:both?1:0},"",()=>{G.hy=Math.min(100,(G.hy||0)+5);return "Cleanse, moisturise, glow. ✨"})},!home||!!w])}
 l.push(["⬅ Back","",()=>{cur={fn:typeof HX!=="undefined"&&HX.invView?HX.invView:null};if(!cur.fn){cur=null;draw()}return ""}]);
 return{t:"🧴 Toiletries",raw:1,d:own.length?"<b>You have:</b><br>"+own.map(i=>i.e+" "+i.n+" · "+left(i.id)+" uses").join("<br>")+(G.freshT>G.t?"<br>🌬️ Fresh for "+Math.ceil((G.freshT-G.t)/60)+" more hour(s).":""):"No toiletries yet. Buy them on the toiletries wall at the Supermarket.",o:l}}
function text(){init();const own=IT.filter(i=>has(i.id));return own.length?own.map(i=>i.e+" "+i.n.replace(/ \(.*\)/,"")+" ("+left(i.id)+")").join(" · "):"None. Supermarket toiletries wall."}
const IDS=IT.map(i=>i.id);
return{IT,IDS,init,shower,brush,face,view,text,has,left}})();
