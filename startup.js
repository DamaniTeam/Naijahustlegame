/* Naija Hustle — startups and acting.
   SU: run your own startup (fintech, crypto, online marketplace, fashion label, film studio). Work on it at the
   Founders' desk in the Tech Hub (or from the Career hub): build the product, buy users, hire staff, pitch
   investors, pay yourself, sell the company. Every morning it earns revenue from its users and pays its staff.
   The company has its own money (G.su.bank), separate from yours. If it runs out of money for 3 mornings, it shuts.
   Acting: audition for Nollywood roles in the Tech Hub's content corner, then shoot your scenes for pay and fans.
   All company names are made up. Game numbers, not business advice. */
const SU=(function(){
const T={
 fintech:{i:"💳",n:"Fintech",d:"A payments and savings app",arpu:60,cac:1500,sal:35000,names:["PayKolo","AjoWallet","SendAm","Kudi Box"],build:"Build the app",users:"users"},
 crypto:{i:"🪙",n:"Crypto",d:"A crypto exchange and wallet",arpu:90,cac:1200,sal:35000,names:["NairaChain","CoinGidi","Satoshi Yard"],build:"Build the exchange",users:"traders"},
 market:{i:"🛍️",n:"Online marketplace",d:"Buy and sell online with delivery",arpu:40,cac:900,sal:25000,names:["MarketDey","BuyAm","Oja Online"],build:"Build the store and delivery",users:"customers"},
 fashion:{i:"👗",n:"Fashion label",d:"Your own clothing brand",arpu:120,cac:4000,sal:25000,names:["House of Ada","Aso Atelier","Kente & Co"],build:"Design a new collection",users:"customers"},
 film:{i:"🎬",n:"Film studio",d:"Nollywood films and series",arpu:30,cac:1200,sal:30000,names:["Lagos Lens Pictures","Nollyfire Studios","Big Screen Naija"],build:"Shoot new content",users:"viewers"}};
const nm=n=>"₦"+Math.round(n).toLocaleString("en-NG");
const n0=n=>Math.round(n).toLocaleString("en-NG");
const STAGES=["Idea","Product","Launched","Seed-funded","Series A","Market leader"];
function s(){return G.su||null}
function val(x){x=x||s();if(!x)return 0;const rev=daily(x);return Math.round((Math.max(0,rev)*120+x.users*2000+x.prod*60000)*(1+x.stage*.35)/10000)*10000}
function daily(x){const t=T[x.k];return Math.round(x.users*t.arpu*(.3+.7*x.prod/100))}
function cost(x){return x.team*T[x.k].sal}
/* Stage E balancing (Dec 22): each business has a market size; growth slows near it and marketing gets dearer */
const CAP={fintech:60000,crypto:40000,market:80000,fashion:15000,film:120000};
function room0(x){return Math.max(0,1-x.users/CAP[x.k])}
function cacNow(x){return T[x.k].cac*(1+2*x.users/CAP[x.k])}
function start(k){if(s())return "You already run "+s().n+".";if(G.cash<50000)return "You need "+nm(50000)+" to register the company (CAC) and start.";
 const t=T[k];G.cash-=50000;G.su={k,n:t.names[Math.floor(Math.random()*t.names.length)],stage:0,prod:5,users:0,team:0,bank:0,own:1,day:day(),pd:0,neg:0,lic:0};
 if(typeof ms==="function")ms("biz");return "🚀 You registered "+G.su.n+" with the CAC. "+t.i+" "+t.d+". Build the product first, then get "+t.users+"."}
function seed(x,stage,prod,users,team,bank,own){Object.assign(x,{stage,prod,users,team,bank,own})}
/* ---------- the founder's menu ---------- */
function view(){const x=s(),l=[];
 if(!x){Object.keys(T).forEach(k=>{const t=T[k];l.push([t.i+" Start a "+t.n.toLowerCase()+" startup",t.d+" · "+nm(50000)+" to register",()=>start(k),G.cash<50000])});
  return{t:"🚀 Founders' desk",d:"Nigeria's young people are building fintechs, crypto apps, fashion labels and film studios. Pick yours. Registering with the CAC costs "+nm(50000)+".",o:l}}
 const t=T[x.k],h=hr();
 l.push(["🛠️ "+t.build+" (3h)","Product "+x.prod+"/100 · faster with Code and staff",()=>go({t:3,e:-15,f:-8,me:15},"",()=>{const g=Math.round(5+(G.code||0)/12+x.team*3+(x.k==="fashion"||x.k==="film"?4:0));x.prod=Math.min(100,x.prod+g);if(x.stage<1&&x.prod>=30)x.stage=1;return "Product +"+g+" → "+x.prod+"/100. "+(x.prod>=30&&!x.users?"It's ready for its first "+t.users+". Buy some marketing.":"")})]);
 [50000,250000,1000000].forEach(a=>l.push(["📣 Marketing · "+nm(a),"About "+n0(a/cacNow(x))+" new "+t.users+" · paid from the company"+(x.bank<a?" (company has "+nm(Math.max(0,x.bank))+")":""),()=>{if(x.prod<30)return "Build the product to 30 first. Nobody will use it yet.";if(x.bank<a)return "The company doesn't have "+nm(a)+". Put money in first.";x.bank-=a;const u=Math.round(a/cacNow(x)*(.7+Math.random()*.6)*(x.lic||x.k!=="fintech"||x.users<1500?1:.3));x.users+=u;if(x.stage<2)x.stage=2;use({t:1});return "Ads on Damanigram, X and radio. +"+n0(u)+" "+t.users+" (now "+n0(x.users)+")."},x.bank<a]));
 l.push(["🏷️ Rename "+x.n,"",()=>{cur={fn:nameView};return ""}]);l.push(["💸 Put your money into the company","You have "+nm(G.cash),()=>{cur={fn:fund};return ""},G.cash<1000]);
 l.push(["👩🏾‍💻 Hire staff · "+nm(t.sal)+" a day each","Team "+x.team+" · each one builds and grows faster",()=>{x.team++;return "You hired your number "+x.team+" staff. Salary comes from the company every morning."},x.team>=12]);
 if(x.team)l.push(["Let one staff go","Saves "+nm(t.sal)+" a day",()=>{x.team--;use({mo:-3});return "You let one staff go. E pain you."}]);
 const cd=(x.pd||0)>day(),R=round(x);l.push(["🤝 Pitch investors (2h)",!R?"No more funding rounds: you are the market leader. Grow sales, or list on the stock exchange from your office.":cd?"Investors want to see progress. Try again on Day "+x.pd:R.n+" round · needs Product "+R.p+" and "+n0(R.u)+" "+t.users+" · you give 20% of the company",()=>pitch(),!R||cd||x.prod<R.p||x.users<R.u]);
 if(x.k==="fintech"&&x.users>=1500&&!x.lic)l.push(["🏦 Get a CBN licence · "+nm(3000000),"Without it, growth slows down hard",()=>{if(x.bank<3000000)return "The company needs "+nm(3000000)+" for the licence.";x.bank-=3000000;x.lic=1;use({t:2,rep:4});return "Licence approved! You can grow freely now."},x.bank<3000000]);
 if(x.off)l.push(["🏢 Go to your office",(x.off.t===2?"Full floor":"Startup suite")+" · rent "+nm(OFF[x.off.t].r)+" a day",()=>{HQ.trip();return ""}]);
 else l.push(["🏢 Rent an office","Meetings, clients, support desk, board room · from "+nm(OFF[1].r)+" a day",()=>{cur={fn:offView};return ""},x.stage<1]);
 l.push(["💰 Pay yourself","Company money "+nm(Math.max(0,x.bank)),()=>{cur={fn:payView};return ""},x.bank<10000]);
 const v=val(x);l.push(["🏷️ Sell the company · about "+nm(v*x.own*.9),"Needs value "+nm(20000000)+" and Launched · you own "+Math.round(x.own*100)+"%",()=>{const got=Math.round(v*x.own*.9);G.cash+=got;G.su=null;G.rep=cl(G.rep+10);if(G.cash>=1e6&&typeof ms==="function")ms("mil");return "🎉 A bigger company bought "+x.n+". You walked away with "+nm(got)+"!"},v<20000000||x.stage<2]);
 l.push(["🛑 Shut it down","Close the company. Money left comes back to you",()=>{const b=Math.max(0,x.bank);G.cash+=b;G.su=null;use({mo:-10});return "You closed "+x.n+". "+(b?nm(b)+" came back to you.":"")+" Every founder fails sometimes."}]);
 return{t:t.i+" "+x.n,raw:1,d:"<b>"+STAGES[Math.min(x.stage,5)]+"</b> · Product "+x.prod+"/100 · "+n0(x.users)+" "+t.users+" · Team "+x.team+"<br>Company money <b>"+nm(x.bank)+"</b> · earns about "+nm(daily(x))+" − pays "+nm(cost(x))+" every morning<br>Value about <b>"+nm(v)+"</b> · you own "+Math.round(x.own*100)+"%"+(x.neg?"<br>⚠️ The company is broke ("+x.neg+"/3 mornings). Put money in or it shuts.":"")+(G.pm?"<br><br><b>"+G.pm+"</b>":""),o:l}}
/* one funding round per stage (Dec 23): Seed at 300 users, Series A at 25% of the market, the last round at 60% */
function round(x){if(x.stage<3)return{n:"Seed",p:40,u:300};if(x.stage===3)return{n:"Series A",p:70,u:Math.round(CAP[x.k]*.25)};if(x.stage===4)return{n:"Growth",p:90,u:Math.round(CAP[x.k]*.6)};return null}
function pitch(){const R0=round(s());if(!R0||s().prod<R0.p||s().users<R0.u)return "Investors want to see more progress first.";const x=s(),t=T[x.k];return go({t:2,e:-12,me:12},"",()=>{x.pd=day()+2;const ch=.18+(G.rep||0)/250+Math.min(.3,x.users/20000)+x.prod/500-x.stage*.04;
 if(Math.random()<ch){const v=val(x),r=Math.max(2000000,Math.round(v*.25/100000)*100000);x.bank+=r;x.own=Math.round(x.own*.8*1000)/1000;x.stage=Math.min(5,Math.max(3,x.stage+1));G.rep=cl(G.rep+5);return "🎉 Investors are in! They put "+nm(r)+" into "+x.n+" for 20%. You now own "+Math.round(x.own*100)+"%."}
 G.rep=cl(G.rep-1);return rnd(["“Come back when you have more "+t.users+".”","“We like you, but the numbers are not there yet.”","“Interesting… we'll get back to you.” They never did."])})}
function fund(){const x=s(),l=[50000,200000,1000000,5000000].filter(a=>a<=G.cash).map(a=>["Put in "+nm(a),"From your cash",()=>{G.cash-=a;x.bank+=a;cur={fn:view};return "You put "+nm(a)+" into "+x.n+"."}]);
 if(G.cash>=1000)l.push(["Put in all your cash · "+nm(G.cash),"",()=>{const a=G.cash;G.cash=0;x.bank+=a;cur={fn:view};return "You put "+nm(a)+" into "+x.n+"."}]);
 l.push(["⬅ Back","",()=>{cur={fn:view};return ""}]);return{t:"💸 Fund "+x.n,d:"Money you put in belongs to the company. You get it back only by paying yourself or selling.",o:l}}
function payView(){const x=s(),b=Math.max(0,x.bank),l=[.1,.25,.5].map(f=>Math.round(b*f/1000)*1000).filter(a=>a>=1000).map(a=>["Pay yourself "+nm(a),"From company money",()=>{x.bank-=a;G.cash+=a;cur={fn:view};return "You paid yourself "+nm(a)+"."}]);
 l.push(["⬅ Back","",()=>{cur={fn:view};return ""}]);return{t:"💰 Pay yourself",d:"Company money: "+nm(b)+". Leave enough for salaries and marketing.",o:l}}
/* ---------- every morning ---------- */
function morning(){const x=s();if(!x||x.day===day())return "";const t=T[x.k];x.day=day();let m=[];
 if(x.stage>5)x.stage=5;let g=x.prod>=50?.06:x.prod>=25?.03:-.03;g+=x.team*.005;if(g>0)g*=room0(x);if(x.k==="fintech"&&x.users>=1500&&!x.lic)g=Math.min(g,0);x.users=Math.max(0,Math.round(x.users*(1+g)));
 if(x.team&&x.prod<100)x.prod=Math.min(100,x.prod+x.team);
 const ev=Math.random();
 if(x.k==="crypto"&&ev<.06){x.users=Math.round(x.users*.7);m.push("⚠️ Regulators warned crypto platforms. 30% of your traders left.")}
 else if(x.k==="crypto"&&ev<.12){x.users=Math.round(x.users*1.25);m.push("🚀 Bitcoin is rallying. +25% traders.")}
 else if(x.k==="fashion"&&ev<.08&&x.users>50){x.users=Math.round(x.users*1.4);G.rep=cl(G.rep+3);m.push("🔥 A celebrity wore your outfit! +40% customers.")}
 else if(x.k==="film"&&ev<.08&&x.prod>=40){const v=1000000*(x.stage+1);x.bank+=v;m.push("📺 A streaming platform licensed your film for "+nm(v)+".")}
 else if(x.k==="market"&&ev<.08&&x.users>100){m.push("🛵 Delivery riders went on strike. Half a day's sales lost.");x.bank-=Math.round(daily(x)/2)}
 else if(x.k==="fintech"&&ev<.06&&x.users>100){x.bank-=Math.round(daily(x)*.5);m.push("🕵🏾 Fraudsters tried your app. You refunded customers.")}
 if(x.off){x.bank-=OFF[x.off.t].r;m.push("Office rent "+nm(OFF[x.off.t].r)+".")}
 const r=daily(x),c=cost(x);x.bank+=r-c;x.hist=(x.hist||[]).concat([val(x)]).slice(-12);if(x.ipo)x.ipo.px=Math.max(1,Math.round(x.ipo.px*(val(x)/(x.ipo.v||val(x)))*(.94+Math.random()*.12)*100)/100),x.ipo.v=val(x);
 if(x.bank<0){x.neg++;if(x.neg>=3){G.su=null;G.mo=cl(G.mo-15);return " 💔 "+x.n+" ran out of money and shut down."}m.push("⚠️ "+x.n+" is broke ("+x.neg+"/3). Put money in.")}else x.neg=0;
 return " 🚀 "+x.n+": +"+nm(r)+" earned, −"+nm(c)+" salaries."+(m.length?" "+m.join(" "):"")}
/* Dec 25 (owner): you name your own company, and the game tells you where your office is */
function esc(v){return String(v).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c])}
function area0(){const P=MKTS.PLACES[G.rg]||{};return((P.areas||[])[0]||["town"])[0]}
function where(){const x=s();if(!x)return "";if(!x.off)return "You work from home and the Tech Hub 🚀 Founders' desk for now (rent an office there when you are ready).";
 return "Your office: "+OFF[x.off.t].n+" in "+area0()+" (🗺️ Map → "+x.n+" HQ)."+(x.k==="film"?" Shoots happen at Naija Lights Film Studios (🗺️ Map).":"")}
function nameView(){const x=s();if(!x)return{t:"",o:[]};return{t:"🏷️ Name your company",raw:1,d:"What is your "+T[x.k].n.toLowerCase()+" called? This name goes on your office, your sign and the map.<br><input id='cnm' maxlength='28' value=\""+esc(x.named?x.n:"")+"\" placeholder='e.g. "+esc(x.n)+"' style='width:100%;margin-top:8px;padding:10px;border-radius:10px;border:2px solid #008751;font-size:16px'><br><small>"+where()+"</small>",
 o:[["✅ Save the name","",()=>{const el=document.getElementById("cnm"),v=(el&&el.value||"").trim().replace(/\s+/g," ");if(v.length<2)return "Type a name of at least 2 letters.";x.n=v;x.named=1;if(INT.hq)delete INT.hq;if(typeof save==="function")save();return "🏷️ Your company is now called "+v+". "+where()}],
  ["Keep “"+x.n+"”","",()=>{x.named=1;return "OK, "+x.n+" it is. "+where()}]]}}
/* ask once for a name (new companies and old saves), when nothing else is open */
setInterval(()=>{try{const x=s();if(x&&(MODE==="hq"||(MODE==="lmk"&&/Film Studios/.test(G.lmAt||""))))x.vd=day();if(x&&!x.named&&!G.sel&&!cur&&!(typeof ACTV!=="undefined"&&ACTV)&&!(typeof Q!=="undefined"&&Q.length)){cur={fn:nameView};G.pm="";draw()}}catch(e){}},2500);
function goal(){const x=s();if(!x)return null;const t=T[x.k];if(x.neg)return "🚀 "+x.n+" is broke: put money in at the Tech Hub";if(x.prod<30)return "🚀 Tech Hub Founders' desk: "+t.build.toLowerCase()+" ("+x.prod+"/30)";if(x.users<300)return "🚀 Get "+t.users+" for "+x.n+" ("+n0(x.users)+"/300)";if(!x.off)return "🏢 Rent an office for "+x.n+" (Founders' desk)";if(x.vd!==day())return x.k==="film"?"🎬 Go to Naija Lights Film Studios: shoot for "+x.n:"🏢 Go to your office: "+x.n+" HQ (🗺️ Map)";if(x.stage<3)return "🚀 Pitch investors for "+x.n;return null}
function status(){const x=s();return x?"Founder of "+x.n:""}

/* ---------- acting ---------- */
function A(){if(!G.act)G.act={roles:0,role:null,ad:0};return G.act}
function actOpts(){const a=A(),l=[],today=a.ad===day();
 if(a.role)l.push(["🎬 Shoot your scenes (8h)","“"+a.role.n+"” · pay "+nm(a.role.p),()=>go({t:8,e:-30,f:-15,me:30},"",()=>{const r=a.role;G.cash+=r.p;const f=Math.round(150*(a.roles+1)+(G.fans||0)*.05);G.fans=(G.fans||0)+f;G.rep=cl(G.rep+2+(r.lead?3:0));a.roles++;a.role=null;if(G.fans>=10000&&typeof ms==="function")ms("fans");return "That's a wrap! You were paid "+nm(r.p)+" and gained "+n0(f)+" fans. Roles played: "+a.roles+"."})]);
 else l.push(["🎭 Audition for a Nollywood role (2h)",today?"One audition a day. Come back tomorrow":"Roles played "+a.roles+" · chance grows with Rep and fans",()=>go({t:2,c:-2000,e:-10,me:10},"",()=>{a.ad=day();const lead=a.roles>=4&&Math.random()<.4,ch=.25+(G.rep||0)/200+Math.min(.25,(G.fans||0)/20000)+a.roles*.04-(lead?.15:0)+(a.reh===day()?.1:0); /* rehearsed today at the film studio */
  if(Math.random()<ch){const p=Math.round(50000*Math.pow(1+a.roles,1.3)*(lead?3:1)/1000)*1000;a.role={n:rnd(["Love in Lekki","The Landlord","Ajala Returns","Village Chief","Okada Boys","Wedding Wahala","Oga Madam"])+(lead?" (lead role)":""),p,lead};return "🎉 The director said, “You get am!” You got a role in “"+a.role.n+"”. Shoot your scenes when you're ready."}
  return rnd(["“Next!” They didn't even look up.","They said you're too tall for the role. You're not.","Almost! They called back, then picked the producer's cousin."])}),today||G.cash<2000]);
 return l}

/* ---------- the company office ---------- */
const OFF={0:{n:"Small office",r:15000,cap:3,d:"Two rooms in a shared building · up to 3 desks"},1:{n:"Startup suite",r:80000,cap:6,d:"Small office in a tech building · up to 6 desks"},2:{n:"Full floor, business district",r:250000,cap:12,d:"Big office, glass board room · up to 12 desks · clients pay 25% more"}};
function offView(){const x=s(),l=[0,1,2].map(k=>{const o=OFF[k],dep=o.r*3;return["🏢 "+o.n+" · "+nm(o.r)+" a day",o.d+" · 3 days' deposit "+nm(dep)+" from the company",()=>{if(x.bank<dep)return "The company needs "+nm(dep)+" for the deposit.";x.bank-=dep;x.off={t:k,since:day()};G.rep=cl(G.rep+(k===2?6:3));if(typeof save==="function")save();cur={fn:view};return "🔑 You got the keys to your "+o.n.toLowerCase()+"! It's on your city map now."},x.bank<dep]});
 l.push(["⬅ Back","",()=>{cur={fn:view};return ""}]);return{t:"🏢 Rent an office",d:"A real office: reception, desks for your team, a customer service corner, a meeting room for clients and a board room. Rent is paid from company money every morning.",o:l}}
const HQ=(function(){
function pos(){const P=MKTS.PLACES[G.rg],A=P.areas||[["",0,0]],a=A[0];return[a[1]-4,a[2]-4]}
function homeXY(){const P=MKTS.PLACES[G.rg],ra=(rg().a||"").toLowerCase(),ha=(P.areas||[]).find(x=>ra.includes(x[0].toLowerCase().split(" ")[0]))||(P.areas||[])[0]||["",0,0];return[ha[1]+2.5,ha[2]+2]}
function km(){const a=pos(),h=homeXY();return Math.max(1,Math.min(40,Math.round(Math.hypot(a[0]-h[0],a[1]-h[1])*.8*10)/10))}
function trip(){const x=s();if(!x||!x.off){toast("Rent an office first (Founders' desk).");return}if(MODE==="hq"){toast("📍 You're already here.");return}
 if(MODE==="island"&&typeof TRANS!=="undefined"){cur={fn:TRANS.stopView};G.pm="";draw();toast("🚌 Take the bus back from the market first.");return}
 const d=km();cur={fn:()=>({t:"🏢 Go to "+x.n+" HQ",d:"About <b>"+d+" km</b> away.",o:AIR.rides(d).map(r=>AIR.rideRow(r,rr=>{const after=()=>{cur=null;draw();if(MODE!=="out")exitInt();G.cash-=rr.p;use(Object.assign({t:rr.m/60},rr.o||{}));if(INT.hq&&INT.hq.key!==key())delete INT.hq;enterInt("hq");G.pm="";toast(rr.i+" You arrived at "+x.n+" HQ.");hud();save()};if(MODE==="home"&&typeof NEEDS!=="undefined"&&NEEDS.door(()=>after()))return null;after();return null},1)).concat([["⬅ Not now","",()=>{cur=null;draw();return null}]])})};G.pm="";draw()}
function leave(){const d=km();cur={fn:()=>({t:"🚪 Leave the office",d:"Ride back to your street ("+d+" km).",o:AIR.rides(d).map(r=>AIR.rideRow(r,rr=>{cur=null;draw();G.cash-=rr.p;use(Object.assign({t:rr.m/60},rr.o||{}));exitInt();toast(rr.i+" Back on your street.");hud();save();return null},1)).concat([["⬅ Stay","",()=>{cur=null;draw();return null}]])})};G.pm="";draw();return true}
const key=()=>{const x=s();return x?x.n+"|"+x.off.t+"|"+Math.min(x.team,OFF[x.off.t].cap)+"|"+(x.ipo?1:0):""};
const CL={fintech:["A commercial bank wants to put your app in their branches","A big supermarket chain wants your payment terminals"],crypto:["A big trader wants a private (OTC) deal","A remittance company wants to use your wallet"],market:["A supermarket chain wants to sell on your platform","A logistics company wants to partner on delivery"],fashion:["A Lekki boutique wants 200 pieces of your new collection","A wedding planner wants aso-ebi for 300 guests"],film:["A streaming platform wants a 6-episode series","A brand wants you to shoot their TV advert"]};
function spark(h){if(!h||h.length<2)return "▁";const lo=Math.min(...h),hi=Math.max(...h),bars="▁▂▃▄▅▆▇█";return h.map(v=>bars[hi>lo?Math.round((v-lo)/(hi-lo)*7):3]).join("")}
function runway(x){const net=daily(x)-cost(x)-(x.off?OFF[x.off.t].r:0);return net>=0?"profitable":Math.max(0,Math.floor(x.bank/-net))+" days of money left"}
function reception(){const x=s(),t=T[x.k];return{t:"🛎️ Reception",d:"“Good morning, "+(G.nm||"Boss").split(" ")[0]+"!” "+(x.cd===day()?"No more client visits today.":"A client is waiting in the meeting room."),o:[
 ["🍲 Order lunch for the team · "+nm(5000*(x.team+1)),"From company money · Product +2, Mood +3",()=>{const v=5000*(x.team+1);if(x.bank<v)return "The company doesn't have "+nm(v)+".";x.bank-=v;x.prod=Math.min(100,x.prod+2);return go({t:.5,mo:3},"Jollof, chicken and drinks for everybody. The team is happy. 🍛")},x.bank<5000*(x.team+1)]]}}
function ceo(){const x=s(),t=T[x.k];return{t:"🪑 Your desk",raw:1,d:"<b>"+x.n+"</b> · "+STAGES[Math.min(x.stage,5)]+"<br>"+n0(x.users)+" "+t.users+" · Product "+x.prod+"/100 · Team "+x.team+"<br>Earns "+nm(daily(x))+" − salaries "+nm(cost(x))+" − rent "+nm(x.off?OFF[x.off.t].r:0)+" a day<br>Company money "+nm(x.bank)+" · "+runway(x),o:[
 ["🧠 Plan strategy (2h)","Product +4",()=>go({t:2,e:-10,me:10},"",()=>{x.prod=Math.min(100,x.prod+4);return "You mapped the next three months on the whiteboard. Product "+x.prod+"/100."})],
 ["🚀 Open the founder's menu","Marketing, hiring, pitching, pay yourself",()=>{cur={fn:view};return ""}]]}}
function board(){const x=s(),inv=x.stage>=3,cdn=(x.bm||0)>day(),l=[];
 if(!inv)l.push(["👥 Team meeting (1h)","Product +2 · no investors yet, so no board",()=>go({t:1,e:-5,me:5},"",()=>{x.prod=Math.min(100,x.prod+2);return "Stand-up, sticky notes, plans. Product "+x.prod+"/100."})]);
 else{const done=m=>{x.bm=day()+3;return m};
  l.push(["📈 Board meeting: push for growth (2h)",cdn?"Next board meeting on Day "+x.bm:"Users +12%, Rep +2",()=>go({t:2,e:-10,me:10},"",()=>{x.users=Math.round(x.users*1.12);G.rep=cl(G.rep+2);return done("The board approved a bigger growth plan. "+n0(x.users)+" "+T[x.k].users+" now.")}),cdn]);
  l.push(["💰 Board meeting: ask for more money (2h)",cdn?"Next board meeting on Day "+x.bm:"Maybe +5% of the company's value · you give 3%",()=>go({t:2,e:-10,me:10},"",()=>{if(Math.random()<.5+(G.rep||0)/300){const v=Math.round(val(x)*.05/10000)*10000;x.bank+=v;x.own=Math.round(x.own*.97*1000)/1000;return done("The investors put in "+nm(v)+" more. You now own "+Math.round(x.own*100)+"%.")}return done("“Show us better numbers first.” No new money this time.")}),cdn]);
  l.push(["🗺️ Board meeting: present the roadmap (2h)",cdn?"Next board meeting on Day "+x.bm:"Product +6",()=>go({t:2,e:-10,me:10},"",()=>{x.prod=Math.min(100,x.prod+6);return done("The board loved the roadmap. Product "+x.prod+"/100.")}),cdn])}
 return{t:"🏛️ Board room",d:inv?"Your investors sit around the long glass table.":"Nobody on the board yet: pitch investors first. You can still meet your team here.",o:l}}
function client(){const x=s(),c=CL[x.k],today=x.cd===day(),lbl=c[(day()+x.users)%c.length];return{t:"🤝 Meeting room",d:today?"No more clients today. Come back tomorrow.":"💼 "+lbl+".",o:[
 ["🤝 Meet the client (1h)",today?"One client a day":"Win the deal: money and "+T[x.k].users+" for the company",()=>go({t:1,e:-6,me:6},"",()=>{x.cd=day();const ch=.4+(G.rep||0)/200+x.prod/300+(x.off.t===2?.1:0);
  if(Math.random()<ch){const v=Math.round((daily(x)*3+300000)*(x.off.t===2?1.25:1)/10000)*10000,u=Math.round(x.users*.05+30);x.bank+=v;x.users+=u;G.rep=cl(G.rep+2);return "✍🏾 Deal signed! "+nm(v)+" for the company and "+n0(u)+" new "+T[x.k].users+"."}
  return rnd(["“Let us think about it.” They left with your brochure.","They want a lower price. No deal today.","Their boss travelled. Meeting postponed."])}),today||x.prod<30]]}}
function support(){const x=s(),cm=Math.max(1,Math.round(x.users*.01*Math.max(.3,1-x.team*.05)));return{t:"🎧 Customer service",d:"Your support agents are on calls. "+n0(cm)+" complaints are waiting.",o:[
 ["🎧 Handle complaints (1h)","Fewer people leave: "+T[x.k].users+" +1%, Rep +1",()=>go({t:1,e:-8,me:8},"",()=>{x.users=Math.round(x.users*1.01)+1;G.rep=cl(G.rep+1);return rnd(["“My transfer didn't go!” You fixed it. Happy customer.","You calmed down an angry customer. She left a 5-star review.","You found a bug that was annoying hundreds of people."])})],
 ["👩🏾‍💻 Hire a support agent · "+nm(T[x.k].sal)+" a day","Team +1",()=>{x.team++;if(INT.hq)delete INT.hq.dirty;return "A new support agent starts tomorrow."},x.team>=OFF[x.off.t].cap]]}}
function screen(){const x=s(),v=val(x),l=[];
 if(!x.ipo)l.push(["🔔 List on the stock exchange (IPO)","Needs Series A and value "+nm(500000000)+" · raises 10% of the value, you give 10%",()=>{const r=Math.round(v*.1/100000)*100000;x.ipo={px:100,v};x.bank+=r;x.own=Math.round(x.own*.9*1000)/1000;G.rep=cl(G.rep+15);x.stage=Math.max(x.stage,5);return "🔔 You rang the bell! "+x.n+" is listed. The company raised "+nm(r)+"."},x.stage<4||v<500000000]);
 else l.push(["💹 Sell 5% of the company in shares · about "+nm(v*.05),"Cash to you · you own "+Math.round(x.own*100)+"%",()=>{if(x.own<.1)return "You must keep at least 5%.";const got=Math.round(v*.05);G.cash+=got;x.own=Math.round((x.own-.05)*1000)/1000;if(G.cash>=1e6&&typeof ms==="function")ms("mil");return "Sold. "+nm(got)+" is in your hand."},x.own<.1]);
 return{t:"📊 The big screen",raw:1,d:"Company value <b>"+nm(v)+"</b> · last days "+spark(x.hist)+(x.ipo?"<br>💹 Share price ₦"+x.ipo.px.toFixed(2)+" (listed at ₦100)":"<br>Not listed on the stock exchange yet."),o:l}}
function coffee(){const x=s(),c=(G.hqC||0)>G.t;return{t:"☕ Coffee bar",d:"A proper espresso machine. The team's favourite place.",o:[
 ["☕ Make yourself a coffee",c?"Just had one":"Free · Sleep +5, Thirst +3",()=>{G.hqC=G.t+120;return go({e:5,th:3,t:.1},"Strong espresso. Let's work. ☕")},c],
 ["🍩 Doughnuts for the team · "+nm(15000),"Mood +3, Product +1",()=>{if(G.cash<15000)return "You need "+nm(15000)+".";G.cash-=15000;x.prod=Math.min(100,x.prod+1);return go({mo:3},"Doughnuts disappeared in 4 minutes. 🍩")},G.cash<15000]]}}
function tex(txt,bg,fg,sz,w,h){const c=document.createElement("canvas");c.width=w||512;c.height=h||96;const q=c.getContext("2d");q.fillStyle=bg;q.fillRect(0,0,c.width,c.height);q.fillStyle=fg;q.font="bold "+(sz||42)+"px system-ui,sans-serif";q.textAlign="center";q.textBaseline="middle";q.fillText(txt,c.width/2,c.height/2+2);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}
function chartTex(x){const c=document.createElement("canvas");c.width=512;c.height=256;const q=c.getContext("2d");q.fillStyle="#0b1b33";q.fillRect(0,0,512,256);q.fillStyle="#7bd88f";q.font="bold 26px system-ui";q.fillText(x.n.toUpperCase()+(x.ipo?" · LISTED":""),20,36);
 const h=(x.hist&&x.hist.length>1)?x.hist:[val(x)*.9,val(x)],lo=Math.min(...h),hi=Math.max(...h);q.strokeStyle="#ffd166";q.lineWidth=4;q.beginPath();h.forEach((v,i)=>{const px=30+i*(450/(h.length-1)),py=220-(hi>lo?(v-lo)/(hi-lo):.5)*150;i?q.lineTo(px,py):q.moveTo(px,py)});q.stroke();
 q.fillStyle="#cfe3ff";q.font="22px system-ui";q.fillText("Value "+nm(val(x)),20,248);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}
function build(){const x=s(),o=OFF[x.off.t],big=x.off.t===2,W=big?20:16,D=big?13:11,I=room("hq",W,D,big?0xcfd8dc:0xd7ccc8,0xf5f5f5),b=I.b,sc=I.sc,t=T[x.k];I.follow=1;I.tagR=3.2;I.key=key();
 const M=(c,op)=>new THREE.MeshStandardMaterial(Object.assign({color:c},op||{}));
 /* logo wall */
 b(W,2.6,.1,0x263238,0,1.3,-D/2+.05);const lg=new THREE.Mesh(new THREE.PlaneGeometry(5,.8),new THREE.MeshBasicMaterial({map:tex(t.i+" "+x.n.toUpperCase(),"#263238","#7bd88f",50)}));lg.position.set(-W/4,2,-D/2+.12);sc.add(lg);
 /* big screen with the value chart */
 const sc2=new THREE.Mesh(new THREE.PlaneGeometry(3.2,1.6),new THREE.MeshBasicMaterial({map:chartTex(x)}));sc2.position.set(W/4,1.7,-D/2+.12);sc.add(sc2);b(3.4,1.8,.06,0x111111,W/4,1.7,-D/2+.08);I.spot("Big screen","📊",W/4,-D/2+1.6,screen,1.2);
 /* reception by the door */
 b(2.6,1,.7,0x37474f,W/2-3,.5,D/2-2.2,1);b(2.7,.06,.8,0xffffff,W/2-3,1.03,D/2-2.2);I.npc({fem:1,skin:3,hair:1,out:4,col:6},W/2-3,D/2-1.6,Math.PI,"idle",0);I.spot("Reception","🛎️",W/2-3,D/2-3.2,reception,1.1);
 /* open-plan desks with your team */
 const n=Math.min(x.team,o.cap),cols=big?4:3;for(let i=0;i<Math.max(n,2);i++){const cx=-W/2+2.2+(i%cols)*2.2,cz=-.8+Math.floor(i/cols)*1.9;b(1.6,.06,.8,0xeceff1,cx,.74,cz,1);b(.6,.38,.04,0x111111,cx,1.02,cz-.25);b(.56,.33,.02,M(0x1b6ff5,{emissive:0x1b4fb0,emissiveIntensity:.8}),cx,1.02,cz-.22);
  if(i<n)I.npc({fem:i%2,skin:(i*3+1)%6,hair:i%4,out:i%7,col:(i*2)%7},cx+.5,cz+.7,Math.PI*.9,"talk",0)}
 /* customer service corner with headsets */
 const agents=Math.max(1,Math.min(3,Math.floor(x.team/2)));for(let i=0;i<agents;i++){const cx=-W/2+1.3+i*1.4,cz=D/2-2;b(1.2,.06,.7,0xfff3e0,cx,.74,cz,1);I.npc({fem:(i+1)%2,skin:(i*2+3)%6,hair:i%3,out:3,col:i},cx,cz+.6,Math.PI,"talk",0);
  const hs=new THREE.Mesh(new THREE.TorusGeometry(.13,.02,6,12,Math.PI),M(0x111111));hs.position.set(cx,1.78,cz+.6);sc.add(hs)}
 I.spot("Customer service","🎧",-W/2+2.6,D/2-3.2,support,1.2);
 /* board room: glass walls, long table */
 const gl=M(0x9fd6ee,{transparent:true,opacity:.25});const bx=big?W/2-3.4:W/2-3,bz=-1.2;b(4,2,.06,gl,bx,1,bz+1.5);b(.06,2,3,gl,bx-2,1,bz);I.sol.push([bx-2.05,W/2,bz+1.45,bz+1.55]);
 b(3,.08,1.1,0x4e342e,bx+.2,.75,bz,1);for(let k=0;k<3;k++){b(.4,.5,.4,0x212121,bx-.8+k*1,.3,bz-.85);b(.4,.5,.4,0x212121,bx-.8+k*1,.3,bz+.85)}
 if(x.stage>=3){I.npc({fem:0,skin:1,hair:0,out:3,col:0},bx-.8,bz-.85,0,"talk",0);I.npc({fem:1,skin:4,hair:3,out:4,col:5},bx+1.2,bz+.85,Math.PI,"idle",0)}
 I.spot("Board room","🏛️",bx-2.6,bz-.4,board,1.1);
 /* meeting room for clients + CEO desk + coffee bar */
 b(1.2,.06,1.2,0x8d6e63,0,.74,D/2-4.4,1);I.c(.06,.72,0x555,0,.36,D/2-4.4);if(x.cd!==day())I.npc({fem:1,skin:2,hair:4,out:1,col:2},.9,D/2-4.4,-Math.PI/2,"talk",0);I.spot("Meeting room","🤝",-1.2,D/2-4.4,client,1.1);
 b(2,.08,1,0x3e2723,-W/2+2.2,.78,-D/2+1.6,1);b(.7,.42,.04,0x111,-W/2+2.2,1.08,-D/2+1.3);I.spot("Your desk","🪑",-W/2+2.2,-D/2+2.7,ceo,1.1,{x:-W/2+2.2,z:-D/2+2.2,ry:Math.PI});
 b(1.8,1,.6,0x5d4037,W/2-1,.5,.8,1);b(.4,.5,.35,0x9e9e9e,W/2-1.3,1.25,.8);I.c(.08,.12,0xffffff,W/2-.7,1.06,.8);I.spot("Coffee bar","☕",W/2-2.2,.8,coffee,1.1);
 [[-W/2+.5,D/2-.6],[W/2-.5,-D/2+.6]].forEach(([px,pz])=>{I.c(.25,.45,0xe0e0e0,px,.22,pz,1);const p=new THREE.Mesh(new THREE.SphereGeometry(.42,10,8),M(0x2e7d32));p.position.set(px,.85,pz);sc.add(p)});
 return I}
return{trip,leave,build,pos,key}})();
return{T,view,start,seed,morning,goal,status,actOpts,val,HQ,OFF,nameView,where}})();
