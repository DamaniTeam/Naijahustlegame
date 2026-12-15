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
 film:{i:"🎬",n:"Film studio",d:"Nollywood films and series",arpu:30,cac:300,sal:30000,names:["Lagos Lens Pictures","Nollyfire Studios","Big Screen Naija"],build:"Shoot new content",users:"viewers"}};
const nm=n=>"₦"+Math.round(n).toLocaleString("en-NG");
const n0=n=>Math.round(n).toLocaleString("en-NG");
const STAGES=["Idea","Product","Launched","Seed-funded","Series A","Market leader"];
function s(){return G.su||null}
function val(x){x=x||s();if(!x)return 0;const rev=daily(x);return Math.round((Math.max(0,rev)*120+x.users*2000+x.prod*60000)*(1+x.stage*.35)/10000)*10000}
function daily(x){const t=T[x.k];return Math.round(x.users*t.arpu*(.3+.7*x.prod/100))}
function cost(x){return x.team*T[x.k].sal}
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
 [50000,250000,1000000].forEach(a=>l.push(["📣 Marketing · "+nm(a),"About "+n0(a/t.cac)+" new "+t.users+" · paid from the company"+(x.bank<a?" (company has "+nm(Math.max(0,x.bank))+")":""),()=>{if(x.prod<30)return "Build the product to 30 first. Nobody will use it yet.";if(x.bank<a)return "The company doesn't have "+nm(a)+". Put money in first.";x.bank-=a;const u=Math.round(a/t.cac*(.7+Math.random()*.6)*(x.lic||x.k!=="fintech"||x.users<1500?1:.3));x.users+=u;if(x.stage<2)x.stage=2;use({t:1});return "Ads on Instagram, X and radio. +"+n0(u)+" "+t.users+" (now "+n0(x.users)+")."},x.bank<a]));
 l.push(["💸 Put your money into the company","You have "+nm(G.cash),()=>{cur={fn:fund};return ""},G.cash<1000]);
 l.push(["👩🏾‍💻 Hire staff · "+nm(t.sal)+" a day each","Team "+x.team+" · each one builds and grows faster",()=>{x.team++;return "You hired your number "+x.team+" staff. Salary comes from the company every morning."},x.team>=12]);
 if(x.team)l.push(["Let one staff go","Saves "+nm(t.sal)+" a day",()=>{x.team--;use({mo:-3});return "You let one staff go. E pain you."}]);
 const cd=(x.pd||0)>day();l.push(["🤝 Pitch investors (2h)",cd?"Investors want to see progress. Try again on Day "+x.pd:"Needs Product 40 and 300 "+t.users+" · you give 20% of the company",()=>pitch(),cd||x.prod<40||x.users<300]);
 if(x.k==="fintech"&&x.users>=1500&&!x.lic)l.push(["🏦 Get a CBN licence · "+nm(3000000),"Without it, growth slows down hard",()=>{if(x.bank<3000000)return "The company needs "+nm(3000000)+" for the licence.";x.bank-=3000000;x.lic=1;use({t:2,rep:4});return "Licence approved! You can grow freely now."},x.bank<3000000]);
 l.push(["💰 Pay yourself","Company money "+nm(Math.max(0,x.bank)),()=>{cur={fn:payView};return ""},x.bank<10000]);
 const v=val(x);l.push(["🏷️ Sell the company · about "+nm(v*x.own*.9),"Needs value "+nm(20000000)+" and Launched · you own "+Math.round(x.own*100)+"%",()=>{const got=Math.round(v*x.own*.9);G.cash+=got;G.su=null;G.rep=cl(G.rep+10);if(G.cash>=1e6&&typeof ms==="function")ms("mil");return "🎉 A bigger company bought "+x.n+". You walked away with "+nm(got)+"!"},v<20000000||x.stage<2]);
 l.push(["🛑 Shut it down","Close the company. Money left comes back to you",()=>{const b=Math.max(0,x.bank);G.cash+=b;G.su=null;use({mo:-10});return "You closed "+x.n+". "+(b?nm(b)+" came back to you.":"")+" Every founder fails sometimes."}]);
 return{t:t.i+" "+x.n,raw:1,d:"<b>"+STAGES[Math.min(x.stage,5)]+"</b> · Product "+x.prod+"/100 · "+n0(x.users)+" "+t.users+" · Team "+x.team+"<br>Company money <b>"+nm(x.bank)+"</b> · earns about "+nm(daily(x))+" − pays "+nm(cost(x))+" every morning<br>Value about <b>"+nm(v)+"</b> · you own "+Math.round(x.own*100)+"%"+(x.neg?"<br>⚠️ The company is broke ("+x.neg+"/3 mornings). Put money in or it shuts.":"")+(G.pm?"<br><br><b>"+G.pm+"</b>":""),o:l}}
function pitch(){const x=s(),t=T[x.k];return go({t:2,e:-12,me:12},"",()=>{x.pd=day()+2;const ch=.18+(G.rep||0)/250+Math.min(.3,x.users/20000)+x.prod/500-x.stage*.04;
 if(Math.random()<ch){const v=val(x),r=Math.max(2000000,Math.round(v*.25/100000)*100000);x.bank+=r;x.own=Math.round(x.own*.8*1000)/1000;x.stage=Math.max(3,x.stage+1);G.rep=cl(G.rep+5);return "🎉 Investors are in! They put "+nm(r)+" into "+x.n+" for 20%. You now own "+Math.round(x.own*100)+"%."}
 G.rep=cl(G.rep-1);return rnd(["“Come back when you have more "+t.users+".”","“We like you, but the numbers are not there yet.”","“Interesting… we'll get back to you.” They never did."])})}
function fund(){const x=s(),l=[50000,200000,1000000,5000000].filter(a=>a<=G.cash).map(a=>["Put in "+nm(a),"From your cash",()=>{G.cash-=a;x.bank+=a;cur={fn:view};return "You put "+nm(a)+" into "+x.n+"."}]);
 if(G.cash>=1000)l.push(["Put in all your cash · "+nm(G.cash),"",()=>{const a=G.cash;G.cash=0;x.bank+=a;cur={fn:view};return "You put "+nm(a)+" into "+x.n+"."}]);
 l.push(["⬅ Back","",()=>{cur={fn:view};return ""}]);return{t:"💸 Fund "+x.n,d:"Money you put in belongs to the company. You get it back only by paying yourself or selling.",o:l}}
function payView(){const x=s(),b=Math.max(0,x.bank),l=[.1,.25,.5].map(f=>Math.round(b*f/1000)*1000).filter(a=>a>=1000).map(a=>["Pay yourself "+nm(a),"From company money",()=>{x.bank-=a;G.cash+=a;cur={fn:view};return "You paid yourself "+nm(a)+"."}]);
 l.push(["⬅ Back","",()=>{cur={fn:view};return ""}]);return{t:"💰 Pay yourself",d:"Company money: "+nm(b)+". Leave enough for salaries and marketing.",o:l}}
/* ---------- every morning ---------- */
function morning(){const x=s();if(!x||x.day===day())return "";const t=T[x.k];x.day=day();let m=[];
 let g=x.prod>=50?.06:x.prod>=25?.03:-.03;g+=x.team*.005;if(x.k==="fintech"&&x.users>=1500&&!x.lic)g=Math.min(g,0);x.users=Math.max(0,Math.round(x.users*(1+g)));
 if(x.team&&x.prod<100)x.prod=Math.min(100,x.prod+x.team);
 const ev=Math.random();
 if(x.k==="crypto"&&ev<.06){x.users=Math.round(x.users*.7);m.push("⚠️ Regulators warned crypto platforms. 30% of your traders left.")}
 else if(x.k==="crypto"&&ev<.12){x.users=Math.round(x.users*1.25);m.push("🚀 Bitcoin is rallying. +25% traders.")}
 else if(x.k==="fashion"&&ev<.08&&x.users>50){x.users=Math.round(x.users*1.4);G.rep=cl(G.rep+3);m.push("🔥 A celebrity wore your outfit! +40% customers.")}
 else if(x.k==="film"&&ev<.08&&x.prod>=40){const v=1000000*(x.stage+1);x.bank+=v;m.push("📺 A streaming platform licensed your film for "+nm(v)+".")}
 else if(x.k==="market"&&ev<.08&&x.users>100){m.push("🛵 Delivery riders went on strike. Half a day's sales lost.");x.bank-=Math.round(daily(x)/2)}
 else if(x.k==="fintech"&&ev<.06&&x.users>100){x.bank-=Math.round(daily(x)*.5);m.push("🕵🏾 Fraudsters tried your app. You refunded customers.")}
 const r=daily(x),c=cost(x);x.bank+=r-c;
 if(x.bank<0){x.neg++;if(x.neg>=3){G.su=null;G.mo=cl(G.mo-15);return " 💔 "+x.n+" ran out of money and shut down."}m.push("⚠️ "+x.n+" is broke ("+x.neg+"/3). Put money in.")}else x.neg=0;
 return " 🚀 "+x.n+": +"+nm(r)+" earned, −"+nm(c)+" salaries."+(m.length?" "+m.join(" "):"")}
function goal(){const x=s();if(!x)return null;const t=T[x.k];if(x.neg)return "🚀 "+x.n+" is broke: put money in at the Tech Hub";if(x.prod<30)return "🚀 Tech Hub Founders' desk: "+t.build.toLowerCase()+" ("+x.prod+"/30)";if(x.users<300)return "🚀 Get "+t.users+" for "+x.n+" ("+n0(x.users)+"/300)";if(x.stage<3)return "🚀 Pitch investors for "+x.n;return null}
function status(){const x=s();return x?"Founder of "+x.n:""}

/* ---------- acting ---------- */
function A(){if(!G.act)G.act={roles:0,role:null,ad:0};return G.act}
function actOpts(){const a=A(),l=[],today=a.ad===day();
 if(a.role)l.push(["🎬 Shoot your scenes (8h)","“"+a.role.n+"” · pay "+nm(a.role.p),()=>go({t:8,e:-30,f:-15,me:30},"",()=>{const r=a.role;G.cash+=r.p;const f=Math.round(150*(a.roles+1)+(G.fans||0)*.05);G.fans=(G.fans||0)+f;G.rep=cl(G.rep+2+(r.lead?3:0));a.roles++;a.role=null;if(G.fans>=10000&&typeof ms==="function")ms("fans");return "That's a wrap! You were paid "+nm(r.p)+" and gained "+n0(f)+" fans. Roles played: "+a.roles+"."})]);
 else l.push(["🎭 Audition for a Nollywood role (2h)",today?"One audition a day. Come back tomorrow":"Roles played "+a.roles+" · chance grows with Rep and fans",()=>go({t:2,c:-2000,e:-10,me:10},"",()=>{a.ad=day();const lead=a.roles>=4&&Math.random()<.4,ch=.25+(G.rep||0)/200+Math.min(.25,(G.fans||0)/20000)+a.roles*.04-(lead?.15:0);
  if(Math.random()<ch){const p=Math.round(50000*Math.pow(1+a.roles,1.3)*(lead?3:1)/1000)*1000;a.role={n:rnd(["Love in Lekki","The Landlord","Ajala Returns","Village Chief","Okada Boys","Wedding Wahala","Oga Madam"])+(lead?" (lead role)":""),p,lead};return "🎉 The director said, “You get am!” You got a role in “"+a.role.n+"”. Shoot your scenes when you're ready."}
  return rnd(["“Next!” They didn't even look up.","They said you're too tall for the role. You're not.","Almost! They called back, then picked the producer's cousin."])}),today||G.cash<2000]);
 return l}

return{T,view,start,seed,morning,goal,status,actOpts,val}})();
