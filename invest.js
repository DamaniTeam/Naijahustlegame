/* =====================================================================
   Naija Hustle — invest.js
   Investments from your bank balance: at the bank's investment desk, in the bank app on your phone, or on your home computer.
   Each game day is about 2 months of life, so daily returns are roughly 2-month returns. These are game numbers, not advice.
   Every morning there is one piece of market news that pushes some investments up or down.
   Uses main-script globals lazily (G, cur, draw, money, day, toast, cl).
   ===================================================================== */
const INVEST=(()=>{
"use strict";
/* m = average change per day, v = how much it swings, fee = buying fee, lock = days before you can sell without losing the interest */
const P={
 tbill:{i:"🏛️",n:"FGN Treasury bills",risk:1,m:.028,v:0,fee:0,min:10000,d:"Lend money to the Federal Government. Fixed, steady return. Very safe."},
 fd:{i:"🔒",n:"Fixed deposit",risk:1,m:.024,v:0,fee:0,min:20000,lock:3,d:"Your money is locked for 3 days at a fixed rate. Break it early and you get back only what you put in."},
 mmf:{i:"💧",n:"Money market fund",risk:1,m:.025,v:.004,fee:0,min:5000,d:"Pooled savings in short-term bank deposits and bills. Steady, withdraw any time."},
 bank:{i:"🏦",n:"Nigerian bank stocks",risk:3,m:.025,v:.09,fee:.015,min:5000,d:"Shares in big Nigerian banks on the stock exchange. They pay dividends but can swing."},
 oil:{i:"🛢️",n:"Oil & gas stocks",risk:4,m:.03,v:.14,fee:.015,min:5000,d:"Shares in oil and gas companies. Big gains when crude prices rise, big losses when they crash."},
 estate:{i:"🏘️",n:"Real estate fund",risk:2,m:.022,v:.05,fee:.01,min:20000,d:"A fund that owns flats and shops and earns rent. Slow and steady."},
 agro:{i:"🌾",n:"Agriculture fund",risk:3,m:.03,v:.12,fee:.01,min:10000,d:"Farms growing rice, cassava and maize. Good rains pay; floods and droughts hurt."},
 tech:{i:"💻",n:"Tech startups fund",risk:5,m:.04,v:.22,fee:.02,min:10000,d:"Young Nigerian tech companies. Some fly, some fold. Very risky."},
 usd:{i:"💵",n:"Dollar fund",risk:2,m:.03,v:.06,fee:.01,min:20000,d:"Savings in US dollars. Gains when the naira weakens."},
 crypto:{i:"🪙",n:"Crypto",risk:5,m:.03,v:.3,fee:.02,min:5000,d:"Digital coins. Prices can double or halve quickly. Only money you can afford to lose."}};
const ORDER=Object.keys(P);
/* market news: [headline, {product: extra change}] */
const NEWS=[
 ["Oil prices jump after OPEC cuts output",{oil:.14,usd:-.02}],["Crude oil prices crash on weak global demand",{oil:-.18,usd:.03}],
 ["Pipeline attack shuts a major Niger Delta field",{oil:-.08}],["New oil discovery announced offshore",{oil:.09}],
 ["CBN raises interest rates to fight inflation",{tbill:.006,mmf:.004,bank:.03,tech:-.06,estate:-.02}],["CBN cuts interest rates",{tbill:-.006,mmf:-.004,bank:-.03,tech:.06,estate:.03}],
 ["Banks report record half-year profits",{bank:.1}],["A mid-sized bank is fined by the regulator",{bank:-.07}],
 ["Naira weakens against the dollar",{usd:.08,bank:-.02}],["Naira strengthens at the official window",{usd:-.06}],
 ["Good rains give farmers a bumper harvest",{agro:.12}],["Floods wash away farms in the north",{agro:-.15}],
 ["Lagos tech startup raises $50m from investors",{tech:.18}],["Big startup shuts down after running out of cash",{tech:-.2}],
 ["Bitcoin hits a new high",{crypto:.3}],["Crypto exchange hacked; coins tumble",{crypto:-.35}],
 ["Housing demand booms in Lagos and Abuja",{estate:.06}],["New rent law worries landlords",{estate:-.05}],
 ["Stock market rallies on foreign investment",{bank:.05,oil:.05,tech:.04}],["Stock market slides as investors panic",{bank:-.06,oil:-.06,tech:-.08}],
 ["Quiet day on the markets",{}],["Quiet day on the markets",{}]];
const fmt=n=>money(Math.round(n));
const pct=x=>(x>=0?"+":"")+(x*100).toFixed(1)+"%";
function S(){if(!G.invst)G.invst={px:{},h:{},hist:{},news:null,nd:0,day:0};const s=G.invst;ORDER.forEach(k=>{if(!s.px[k])s.px[k]=100;if(!s.hist[k])s.hist[k]=[100]});return s}
function value(k){const s=S(),h=s.h[k];if(!h)return 0;return h.u*s.px[k]}
function total(){return ORDER.reduce((a,k)=>a+value(k),0)}
function cost(){const s=S();return ORDER.reduce((a,k)=>a+(s.h[k]?s.h[k].cost:0),0)}
function gauss(){let u=0;for(let i=0;i<6;i++)u+=Math.random();return (u-3)/1.2}
/* once per game day: move every price, apply the morning's news */
function morning(){const s=S(),d=day();if(s.day===d)return "";s.day=d;const n=NEWS[Math.floor(Math.random()*NEWS.length)];s.news=n[0];s.nd=d;
 const before=total();
 ORDER.forEach(k=>{const p=P[k];let r=p.m+gauss()*p.v+(n[1][k]||0);if(k==="tech"&&Math.random()<.04)r-=.45;if(k==="crypto"&&Math.random()<.04)r-=.4;
  r=Math.max(-.85,r);s.px[k]=Math.max(1,s.px[k]*(1+r));s.hist[k].push(Math.round(s.px[k]*100)/100);if(s.hist[k].length>12)s.hist[k].shift()});
 if(!before)return "";const after=total();return " 📈 Market news: "+n[0]+". Your investments: "+fmt(after)+" ("+pct(after/before-1)+" today)."}
function dayChange(k){const h=S().hist[k];return h.length>1?h[h.length-1]/h[h.length-2]-1:0}
function spark(k){const h=S().hist[k].slice(-8),lo=Math.min(...h),hi=Math.max(...h),bars="▁▂▃▄▅▆▇█";return h.map(v=>bars[hi>lo?Math.round((v-lo)/(hi-lo)*7):3]).join("")}
const stars=r=>"🔥".repeat(r)+"·".repeat(5-r);
/* money you can invest: your bank balance, topped up from the cash in your hand */
const avail=()=>{const b=BANK.B();return Math.floor((b.bal||0)+Math.max(0,G.cash||0))};
function buy(k,a){const b=BANK.B(),p=P[k],s=S();a=Math.floor(+a||0);if(!b.acct)return "Open a bank account first.";if(!a||a<p.min)return "The minimum for "+p.n+" is "+fmt(p.min)+".";if(avail()<a)return "Not enough money. Bank "+fmt(b.bal)+" + cash "+fmt(G.cash)+" = "+fmt(avail())+".";
 const fromCash=Math.max(0,a-Math.max(0,b.bal));if(fromCash){G.cash-=fromCash;b.bal+=fromCash}
 const fee=Math.round(a*p.fee),net=a-fee,u=net/s.px[k];b.bal-=a;const h=s.h[k]||(s.h[k]={u:0,cost:0,since:day()});h.u+=u;h.cost+=a;if(p.lock)h.lock=day()+p.lock;
 if(typeof save==="function")save();if(typeof hud==="function")hud();return "✅ Invested "+fmt(a)+" in "+p.n+(fromCash?" ("+fmt(fromCash)+" from your cash)":"")+(fee?" ("+fmt(fee)+" fee)":"")+(p.lock?". Locked until Day "+h.lock+".":".")}
function sell(k,frac){const b=BANK.B(),p=P[k],s=S(),h=s.h[k];if(!h)return "You don't hold any "+p.n+".";
 let val=h.u*s.px[k]*frac;const early=p.lock&&day()<h.lock;if(early)val=Math.min(val,h.cost*frac);
 b.bal+=val;h.u*=1-frac;h.cost*=1-frac;if(h.u<1e-6||frac>=1)delete s.h[k];if(typeof save==="function")save();
 return "💰 Sold "+(frac>=1?"all your ":"half your ")+p.n+" for "+fmt(val)+(early?" (broken early, so no interest)":"")+". The money is in your account."}
const amts=(min,cap)=>{const a=[min,20000,50000,100000,250000].filter((x,i,arr)=>x>=min&&x<=cap&&arr.indexOf(x)===i);if(cap>=min&&!a.includes(Math.floor(cap)))a.push(Math.floor(cap));return a};
let BACK=null;
const msg=()=>G.pm?'<div style="background:rgba(255,255,255,.08);padding:6px 8px;border-radius:8px;margin-bottom:6px"><b>'+G.pm+"</b></div>":"";
function view(){const s=S(),b=BANK.B(),tv=total(),tc=cost(),l=[];
 if(!b.acct)return{t:"📈 Investments",d:"You need a bank account first. Open one at the bank or in the app.",o:[["⬅ Back","",()=>{cur=BACK?{fn:BACK}:null;return ""}]]};
 ORDER.forEach(k=>{const p=P[k],v=value(k),h=s.h[k];l.push([p.i+" "+p.n+(v?" · "+fmt(v):""),"Risk "+stars(p.risk)+" · today "+pct(dayChange(k))+(h?" · you "+pct(v/h.cost-1):""),()=>{cur={fn:()=>prod(k)};return ""}])});
 l.push(["⬅ Back","",()=>{cur=BACK?{fn:BACK}:null;return ""}]);
 return{t:"📈 Investments",raw:1,d:msg()+"Bank balance <b>"+fmt(b.bal)+"</b> · cash "+fmt(G.cash)+(tv?" · Invested <b>"+fmt(tv)+"</b> ("+pct(tc?tv/tc-1:0)+" overall)":"")+"<br>📰 "+(s.news||"Markets open. Choose what to invest in.")+"<br><small>Each day is about 2 months. Game numbers, not real advice. Higher risk can mean higher gains or bigger losses.</small>",o:l}}
function prod(k){const p=P[k],s=S(),b=BANK.B(),h=s.h[k],v=value(k),l=[];
 const locked=p.lock&&h&&day()<h.lock;
 amts(p.min,avail()).forEach(a=>l.push(["Invest "+fmt(a)+(a===avail()?" (all)":""),(p.fee?"Fee "+fmt(a*p.fee):"No fee")+(p.lock?" · locked "+p.lock+" days":""),()=>buy(k,a)]));
 if(avail()>=p.min)l.unshift(["✏️ Invest the amount I typed","Minimum "+fmt(p.min)+(p.fee?" · fee "+(p.fee*100)+"%":" · no fee")+(p.lock?" · locked "+p.lock+" days":""),()=>{const el=document.getElementById("invAmt");const a=Math.floor(+String(el&&el.value||"").replace(/[^0-9.]/g,""));if(!a)return "Type how much you want to invest.";return buy(k,a)}]);
 else l.push(["Minimum "+fmt(p.min)+" · you have "+fmt(avail()),"Bank balance plus the cash in your hand",null,true]);
 if(h){l.push(["Sell half · about "+fmt(locked?Math.min(v,h.cost)/2:v/2),locked?"Locked until Day "+h.lock+": you get back only what you put in":"To your bank balance",()=>sell(k,.5)]);
  l.push(["Sell all · about "+fmt(locked?Math.min(v,h.cost):v),locked?"Locked until Day "+h.lock+": you get back only what you put in":"To your bank balance",()=>sell(k,1)])}
 l.push(["⬅ All investments","",()=>{cur={fn:view};return ""}]);
 return{t:p.i+" "+p.n,raw:1,d:msg()+p.d+"<br><br>Risk "+stars(p.risk)+" · last 8 days "+spark(k)+" · today "+pct(dayChange(k))+
  (h?"<br>You hold <b>"+fmt(v)+"</b> (you put in "+fmt(h.cost)+", "+pct(v/h.cost-1)+")"+(p.lock?(locked?" · locked until Day "+h.lock:" · unlocked"):""):"")+"<br>You can invest <b>"+fmt(avail())+"</b> (bank "+fmt(b.bal)+" + cash "+fmt(G.cash)+")",html:avail()>=p.min?'<input id="invAmt" inputmode="numeric" placeholder="Type an amount, e.g. 75000" style="width:100%;box-sizing:border-box;padding:12px;margin:8px 0;border-radius:10px;border:1px solid #8e6d91;font-size:16px;color:#fff;background:rgba(255,255,255,.1)">':"",o:l}}
function open(back){BACK=back||null;cur={fn:view};if(typeof draw==="function")draw();return null}
function summary(){const tv=G.invst?total():0;return tv?" · Investments "+fmt(tv):""}
return{open,view,morning,summary,total,P}})();
