/* =====================================================================
   guide.js — GUIDE: first-play guide (Dec 26, owner approved)
   A short, skippable tour of the real on-screen controls, shown once to a
   new player after the welcome message. The game is paused while it shows
   (PAUSED, same flag as the pause button; no clock time passes). Each step
   puts a green ring around the real button and a card next to it; a step
   whose button isn't on screen just shows the card in the middle.
   Replay: Pause → "📖 How to play".
   Saved: G.gd = 1 once finished or skipped. Old saves past day 1 are marked
   done so they never see it unasked.
   ===================================================================== */
const GUIDE=(()=>{
const T=p=>typeof SOC!=="undefined"?SOC.t(p):p[1];
const STEPS=[
 {t:"👋🏾 Welcome to Naija Hustle!",d:"Quick tour of your screen: about one minute. The game is paused while you read. You can skip anytime."},
 {s:"#joy",t:"🚶🏾 Walking",d:"Drag the joystick to walk; push it further to go faster. You can also tap the ground. Drag anywhere else on the screen to turn the camera."},
 {s:"#act",t:"🟡 The action button",d:"When you stand near a door, a seat, a trader or anything you can use, a yellow button appears here, just above the Camera button. Tap it to go inside, sit, buy or talk."},
 {s:"#hxB",t:"📊 Your needs",d:"⚡ Energy (food) · 🧼 Hygiene · 💧 Thirst · 🛌 Sleep · 🙂 Mood · 🧠 Smarts. When a bar runs low you work worse, walk slower, even faint. Eat, drink, bathe and sleep to fill them. Tap the strip for Health, Stress, Bladder and more."},
 {s:"#hxO",t:"🎯 Your goals",d:"The goals you chose at the start live here. Tap to see the next step. Reaching a step lifts your Mood."},
 {s:"#hxD",t:"🕐 Time",d:"One game hour passes every real minute. Places have opening hours, and rent and bills come round, so plan your day. ⏸ pauses the game."},
 {s:"#hxM",t:"💵 Your money",d:"Cash in hand. Tap it for your bank account. If money gets low, a small green box will suggest ways to earn."},
 {s:"#hxP",t:"🙂🏾 My life",d:"Tap your picture for your life menu: career hub, jobs, school, business and family."},
 {s:"#hxMap",t:"🗺️ The city map",d:"See your whole city. Tap a place, then pick a ride ticket: trek, keke, bus or cab. Each ticket shows the fare and when you'll arrive."},
 {s:"#hxPh",t:"📱 Your phone",d:"Messages, calls, social, videos, games and your bank app. Phone time uses game time too."},
 {s:"#hxInv",t:"🎒 Inventory",d:"Your bag and shopping: eat and drink from here anywhere. It also shows how you feel and what you own."},
 {t:"🇳🇬 Oya, go hustle!",d:"Start small: find food and water, then work toward your goals. Every choice counts. Replay this guide anytime from ⏸ Pause → 📖 How to play."}];
let i=0,ov=null,ring=null,card=null,wasPaused=false,timer=null;
const css=document.createElement("style");css.textContent=
 "#gdO{position:fixed;inset:0;z-index:90}"+
 "#gdR{position:fixed;border-radius:16px;box-shadow:0 0 0 4px #00c46a,0 0 0 9999px rgba(6,20,12,.66);transition:all .25s;pointer-events:none}"+
 "#gdR.none{width:0!important;height:0!important;left:50%!important;top:40%!important;box-shadow:0 0 0 9999px rgba(6,20,12,.66)}"+
 "#gdC{position:fixed;left:14px;right:14px;max-width:420px;margin:auto;background:#fff;color:#123;border-radius:16px;overflow:hidden;box-shadow:0 10px 30px #0007;font:15px/1.4 system-ui,sans-serif}"+
 "#gdC .gh{background:#008751;color:#fff;font-weight:800;padding:9px 14px;display:flex;justify-content:space-between;align-items:center}"+
 "#gdC .gh small{font-weight:600;opacity:.85}#gdC p{margin:10px 14px}"+
 "#gdC .gf{display:flex;gap:8px;justify-content:space-between;align-items:center;padding:8px 14px 12px}"+
 "#gdC .gf button{border:0;border-radius:18px;padding:8px 16px;font-weight:800;font-size:14px}"+
 "#gdC .gs{background:none;color:#4b6b58;text-decoration:underline}#gdC .gn{background:#008751;color:#fff}#gdC .gb{background:#e3f4ea;color:#0d3b22}"+
 "#gdC .dots{display:flex;gap:4px;justify-content:center;padding:0 14px 2px}#gdC .dots i{width:7px;height:7px;border-radius:50%;background:#cfe5d7}#gdC .dots i.on{background:#008751}"+
 "#gdC::before{content:'';display:block;height:5px;background:linear-gradient(90deg,#008751 33%,#fff 33% 66%,#008751 66%)}";
document.head.appendChild(css);
function vis(el){if(!el)return null;const r=el.getBoundingClientRect(),s=getComputedStyle(el);if(r.width<4||r.height<4||s.display==="none"||s.visibility==="hidden")return null;return r}
function place(){const st=STEPS[i];let r=st.s?vis(document.querySelector(st.s)):null;
 /* the action button is hidden until you stand near something: ring its usual corner */
 if(!r&&st.s==="#act"){const bt=innerHeight-92,w=Math.min(innerWidth*.52,220);r={left:innerWidth-14-w,top:bt-52,width:w,height:52,right:innerWidth-14,bottom:bt}} /* hudx.js: right 14px, bottom 92px */
 const p=8;
 if(r){ring.classList.remove("none");Object.assign(ring.style,{left:(r.left-p)+"px",top:(r.top-p)+"px",width:(r.width+2*p)+"px",height:(r.height+2*p)+"px"});
  const below=r.top+r.height/2<innerHeight/2;card.style.top=below?Math.min(innerHeight-260,r.bottom+p+14)+"px":"";card.style.bottom=below?"":Math.max(14,innerHeight-r.top+p+14)+"px"}
 else{ring.classList.add("none");card.style.top="";card.style.bottom=Math.round(innerHeight*.32)+"px"}}
function render(){const st=STEPS[i],last=i===STEPS.length-1;
 /* the HUD hides its bottom bar while a menu is open and only refreshes while the game runs: show it for the tour */
 {const hx=document.getElementById("hx");if(hx)hx.classList.remove("dim")}
 card.innerHTML='<div class="gh"><span>'+st.t+'</span><small>'+(i+1)+" / "+STEPS.length+'</small></div><p>'+st.d+(st.s==="#act"?'<br><span style="display:inline-flex;align-items:center;gap:6px;margin-top:8px;padding:4px 12px 4px 4px;border-radius:999px;background:linear-gradient(180deg,#f3d469,#d9ac2e);font-weight:700;font-size:13px"><i style="font-style:normal;width:28px;height:28px;border-radius:50%;background:#fffd;display:inline-grid;place-items:center">🚪</i>Go into the Tech Hub</span> <small style="color:#4b6b58">example</small>':'')+'</p><div class="dots">'+STEPS.map((x,j)=>"<i"+(j===i?' class="on"':"")+"></i>").join("")+'</div><div class="gf">'+
  (last?"<span></span>":'<button class="gs" data-g="skip">Skip guide</button>')+'<span style="display:flex;gap:8px">'+(i>0?'<button class="gb" data-g="back">‹ Back</button>':"")+'<button class="gn" data-g="next">'+(i===0?"Start tour ›":last?"Let's go!":"Next ›")+"</button></span></div>";
 place()}
function start(force){if(ov)return;if(!force&&(G.gd||G.sel||G.end))return;i=0;
 wasPaused=typeof PAUSED!=="undefined"&&PAUSED;if(typeof PAUSED!=="undefined"&&!wasPaused&&typeof pauseGame==="function"){pauseGame();const ps=document.getElementById("pauseS");if(ps)ps.style.display="none"}
 const pz=document.getElementById("pauseS");if(pz)pz.style.display="none";
 ov=document.createElement("div");ov.id="gdO";ring=document.createElement("div");ring.id="gdR";card=document.createElement("div");card.id="gdC";ov.append(ring,card);document.body.appendChild(ov);
 ov.onclick=e=>{const b=e.target.closest("[data-g]");if(!b)return;const g=b.dataset.g;if(g==="skip")return end(1);if(g==="back"){i=Math.max(0,i-1);return render()}if(i>=STEPS.length-1)return end(0);i++;render()};
 addEventListener("resize",place);render()}
function end(skipped){if(!ov)return;ov.remove();ov=null;removeEventListener("resize",place);G.gd=1;if(typeof save==="function")save();
 if(!wasPaused&&typeof resumeGame==="function")resumeGame();
 else{const ps=document.getElementById("pauseS");if(ps)ps.style.display="flex"} /* opened from the pause screen: go back to it */
 if(skipped&&typeof toast==="function")toast("📖 Guide skipped. Replay it from ⏸ Pause → How to play.")}
/* show once for a new game, after the welcome message has been closed */
timer=setInterval(()=>{try{if(!G||G.sel||G.end)return;if(G.gd)return;if(day()>1){G.gd=1;return}
 if(cur||(typeof Q!=="undefined"&&Q.length)||(typeof ACTV!=="undefined"&&ACTV)||(typeof CMAP!=="undefined"&&CMAP.on))return;
 if(!document.getElementById("hxB"))return;start(0)}catch(e){}},1200);
/* replay button in the pause screen */
(function addBtn(){const pb=document.querySelector("#pauseS .pbox");if(!pb)return setTimeout(addBtn,800);if(document.getElementById("gdP"))return;
 const b=document.createElement("button");b.id="gdP";b.className="pr";b.textContent="📖 How to play";b.onclick=()=>{start(1)};
 const first=pb.querySelector("button.pr");pb.insertBefore(b,first)})();
return{start,end,STEPS}})();
