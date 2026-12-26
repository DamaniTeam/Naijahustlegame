/* =====================================================================
   Naija Hustle — hudx.js · fullscreen mobile game interface (interface only; no gameplay changes)
   The 3D view fills the screen. Floating, translucent controls sit on top:
     top-left profile · top-centre day and time (+ pause) · top-right cash
     wellbeing strip (tap to expand, eye to hide) · objective pill
     joystick bottom-left · contextual action button bottom-right · Map / Phone / Inventory / Camera bar
   The old header, status line, stats grid and button rows stay in the page (hidden) so nothing that writes to them breaks.
   Loads before the main script and uses its globals lazily.
   ===================================================================== */
const HX=(()=>{
"use strict";
const DOW=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
let on=false,exp=false,hid=false,obj=false,camMenu=false,lastSig="",pDirty=true,pTime=0;
const css=`
body.fs{overflow:hidden;position:fixed;inset:0;width:100%;height:100%;overscroll-behavior:none}
body.fs .wrap{max-width:none;margin:0;padding:0}
body.fs .top,body.fs #gl,body.fs #hud,body.fs .vw,body.fs .hint{display:none!important}
body.fs #st{position:fixed;inset:0;width:100vw;height:100vh;height:100dvh;z-index:1;overflow:hidden;background:#000}
body.fs #st canvas#c{width:100vw;height:100vh;height:100dvh}
body.fs #joy{left:calc(14px + env(safe-area-inset-left,0px));bottom:calc(84px + env(safe-area-inset-bottom,0px));width:112px;height:112px;background:radial-gradient(circle,rgba(255,255,255,.16) 0 55%,rgba(255,255,255,.08) 56% 100%);border:2px solid rgba(255,255,255,.45);box-shadow:0 4px 18px rgba(0,0,0,.25)}
body.fs #knob{width:48px;height:48px;margin:-24px 0 0 -24px;background:rgba(232,197,71,.9);border:2px solid rgba(18,18,18,.6);box-shadow:0 2px 6px rgba(0,0,0,.35)}
body.fs #act{right:calc(14px + env(safe-area-inset-right,0px));bottom:calc(92px + env(safe-area-inset-bottom,0px));max-width:min(52vw,260px);min-height:52px;padding:6px 16px 6px 8px;border-radius:999px;border:2px solid rgba(255,255,255,.85);background:linear-gradient(180deg,#f3d469,#d9ac2e);box-shadow:0 6px 16px rgba(0,0,0,.35);font:700 13.5px system-ui,sans-serif;display:none;align-items:center;gap:8px}
body.fs #jobB{position:fixed;z-index:40;right:calc(14px + env(safe-area-inset-right,0px));bottom:calc(152px + env(safe-area-inset-bottom,0px));min-height:46px;padding:8px 16px;border-radius:999px;border:2px solid rgba(255,255,255,.85);background:linear-gradient(180deg,#2fae6b,#008751);color:#fff;box-shadow:0 6px 16px rgba(0,0,0,.35);font:700 13.5px system-ui,sans-serif}
#act .ai{width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.85);display:inline-flex;align-items:center;justify-content:center;font-size:20px;flex:0 0 auto}
body.fs #act .at{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
body.fs #ov{top:calc(env(safe-area-inset-top,0px) + 104px);left:12%;right:12%;background:rgba(36,26,54,.82);backdrop-filter:blur(6px);border:1px solid rgba(232,197,71,.35);border-radius:14px;color:#fff3d6;font:600 12.5px/1.35 system-ui,sans-serif;padding:7px 10px}
body.fs #amenu,body.fs #actbar{top:calc(env(safe-area-inset-top,0px) + 104px);background:rgba(36,26,54,.9);backdrop-filter:blur(6px);border-radius:14px}
body.fs #pn{left:calc(8px + env(safe-area-inset-left,0px));right:calc(8px + env(safe-area-inset-right,0px));bottom:calc(8px + env(safe-area-inset-bottom,0px));max-height:min(72%,calc(100% - 120px));z-index:12;background:rgba(40,30,58,.96);backdrop-filter:blur(8px);border-radius:18px;border:1px solid rgba(232,197,71,.25)}
body.fs .bub{font-size:12px;padding:4px 8px;max-width:min(56%,210px);border-radius:12px}
#hx{position:absolute;inset:0;pointer-events:none;z-index:5;font-family:system-ui,"Segoe UI",sans-serif;color:#fff}
#hx .p{pointer-events:auto;background:rgba(36,26,54,.78);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);border:1px solid rgba(255,255,255,.14);box-shadow:0 4px 14px rgba(0,0,0,.28);border-radius:16px}
#hx .tl{position:absolute;top:calc(env(safe-area-inset-top,0px) + 8px);left:calc(8px + env(safe-area-inset-left,0px));display:flex;align-items:center;gap:6px;padding:3px 9px 3px 3px;border-radius:999px;max-width:100px}
#hx .tl img,#hx .tl .ph{width:40px;height:40px;border-radius:50%;border:2px solid #e8c547;object-fit:cover;background:#5b4565;flex:0 0 auto}
#hx .tl .nm{font-weight:700;font-size:12.5px;max-width:52px;line-height:1.1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#hx .tl .lv{font-size:10.5px;color:#e8c547;display:flex;align-items:center;gap:4px;margin-top:2px;white-space:nowrap}#hx .xp{width:24px;height:5px;border-radius:3px;background:rgba(255,255,255,.18);overflow:hidden}#hx .xp i{display:block;height:100%;background:linear-gradient(90deg,#9b6dff,#c9a6ff)}
#hx .tc{position:absolute;top:calc(env(safe-area-inset-top,0px) + 10px);left:calc(50% + 12px);transform:translateX(-50%);display:flex;align-items:center;gap:5px;padding:5px 5px 5px 9px;border-radius:999px;font-size:11.5px;font-weight:600;white-space:nowrap}
#hx .tc button{border:0;background:rgba(255,255,255,.14);color:#fff;border-radius:50%;width:22px;height:22px;font-size:12px;padding:0}
#hx .tr{position:absolute;top:calc(env(safe-area-inset-top,0px) + 10px);right:calc(8px + env(safe-area-inset-right,0px));padding:7px 10px;border-radius:999px;font-weight:800;font-size:13px;color:#fff;background:linear-gradient(180deg,rgba(28,110,62,.92),rgba(18,82,45,.92));border-color:rgba(160,230,180,.35)}
#hx .wb{position:absolute;top:calc(env(safe-area-inset-top,0px) + 60px);left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:2px;padding:4px 6px;border-radius:999px}
#hx .wb .m{display:flex;flex-direction:column;align-items:center;width:34px;font-size:15px;line-height:1}#hx .wb .m .b{width:24px;height:4px;border-radius:2px;background:rgba(255,255,255,.18);margin-top:3px;overflow:hidden}#hx .wb .m .b i{display:block;height:100%;background:#7ed39a}
#hx .wb .m.md .b i{background:#f2c14e}#hx .wb .m.or .b i{background:#f08a3c}#hx .wb .m.sk .b i{background:#b48cff}#hx .wb .m.lo .b i{background:#ff5d5d}#hx .wb .m{position:relative}#hx .wb .m.lo::after{content:"!";position:absolute;top:-3px;right:1px;width:12px;height:12px;border-radius:50%;background:#ff3b3b;color:#fff;font:800 9px/12px system-ui;text-align:center;box-shadow:0 0 0 1.5px rgba(36,26,54,.9)}#hx .wb .m.lo{animation:hxp 1.8s ease-in-out infinite;background:rgba(255,77,77,.28);border-radius:10px}
@keyframes hxp{0%,100%{transform:scale(1);filter:none}50%{transform:scale(1.12);filter:drop-shadow(0 0 4px #ff5d5d)}}
#hx .wb .eye{border:0;background:none;color:#fff;font-size:13px;padding:0 2px 0 4px;opacity:.8}
#hx .wbh{position:absolute;top:calc(env(safe-area-inset-top,0px) + 60px);left:50%;transform:translateX(-50%);padding:5px 12px;border-radius:999px;font-size:12px;border:0;color:#fff}
#hx .wx{position:absolute;top:calc(env(safe-area-inset-top,0px) + 100px);left:50%;transform:translateX(-50%);width:min(320px,86vw);padding:10px 12px;display:grid;grid-template-columns:1fr 1fr;gap:7px 14px;font-size:11.5px}
#hx .wx .r{display:flex;flex-direction:column;gap:3px}#hx .wx .r span{display:flex;justify-content:space-between}#hx .wx .r b{color:#e8c547;font-weight:700}#hx .wx .bar{height:5px;border-radius:3px;background:rgba(255,255,255,.15);overflow:hidden}#hx .wx .bar i{display:block;height:100%;background:#7ed39a}#hx .ox .lgx{margin:2px 0 6px;line-height:1.35}#hx .ox .lgx span{font-size:10.5px;opacity:.7}#hx .ox .lgx i{font-size:11px;opacity:.8}#hx .ox .lgx.m b{color:#e8c547}#hx .wx .md i{background:#f2c14e}#hx .wx .or i{background:#f08a3c}#hx .wx .sk i{background:#b48cff}#hx .wx .lo i{background:#ff5d5d}#hx .wx .r.lo b{color:#ff7b7b}#hx .wbh.crit{background:rgba(200,40,40,.85);animation:hxp 1.8s ease-in-out infinite}
#hx .wx .nt{grid-column:1/-1;font-size:10.5px;color:#cbbfa6;margin-top:2px}
#hx .ob{position:absolute;top:calc(env(safe-area-inset-top,0px) + 62px);left:calc(8px + env(safe-area-inset-left,0px));border:0;color:#fff;padding:6px 9px;border-radius:999px;font-size:13px}
#hx .ox{position:absolute;top:calc(env(safe-area-inset-top,0px) + 100px);left:calc(8px + env(safe-area-inset-left,0px));width:min(300px,80vw);padding:10px 12px;font-size:12.5px;line-height:1.4}
#hx .ox h5{margin:0 0 4px;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#e8c547}#hx .ox div{margin-bottom:7px}
#hx .nav{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(10px + env(safe-area-inset-bottom,0px));display:flex;gap:7px;padding:6px;border-radius:20px}
#hx .nav button{width:66px;border:0;border-radius:14px;padding:6px 0 5px;background:linear-gradient(180deg,#5b3f86,#432d66);color:#fff;font-size:19px;line-height:1;box-shadow:inset 0 1px 0 rgba(255,255,255,.18)}#hx .nav button small{display:block;font-size:10.5px;margin-top:3px;font-weight:600}
#hx .nav button .dot{position:absolute;margin:-6px 0 0 12px;width:9px;height:9px;border-radius:50%;background:#ff4d6d}
#hx .cm{position:absolute;right:calc(10px + env(safe-area-inset-right,0px));bottom:calc(78px + env(safe-area-inset-bottom,0px));padding:8px;display:flex;flex-direction:column;gap:6px;min-width:150px}
#hx .cm button{border:0;border-radius:12px;padding:8px 10px;background:rgba(255,255,255,.1);color:#fff;font-size:13px;text-align:left}#hx #hxP .lv{display:none} /* levels are not built yet (Phase 3): the Lv. badge is hidden */.cm button.on{background:#e8c547;color:#2a1d07;font-weight:700}.cm button.cx{background:rgba(255,255,255,.22);text-align:center;font-weight:700}
#hx.dim .nav,#hx.dim .ob,#hx.dim .ox,#hx.dim .wx,#hx.dim .cm{display:none!important}
@media (max-width:410px) and (orientation:portrait){#hx .tc{top:calc(env(safe-area-inset-top,0px) + 58px);left:50%}#hx .wb,#hx .wbh{top:calc(env(safe-area-inset-top,0px) + 96px)}#hx .ob{top:calc(env(safe-area-inset-top,0px) + 58px)}
 #hx .wx,#hx .ox{top:calc(env(safe-area-inset-top,0px) + 136px)}body.fs #ov,body.fs #amenu,body.fs #actbar{top:calc(env(safe-area-inset-top,0px) + 140px)}#hx .wb .m{width:31px}}
@media (orientation:landscape){#hx .wb{top:calc(env(safe-area-inset-top,0px) + 10px);left:auto;right:calc(140px + env(safe-area-inset-right,0px));transform:none}#hx .wbh{top:calc(env(safe-area-inset-top,0px) + 10px);left:auto;right:calc(140px + env(safe-area-inset-right,0px));transform:none}
 #hx .tc{left:calc(50% - 70px)}#hx .ob{top:calc(env(safe-area-inset-top,0px) + 62px)}#hx .wx{top:calc(env(safe-area-inset-top,0px) + 52px);left:auto;right:calc(140px + env(safe-area-inset-right,0px));transform:none}
 body.fs #joy{bottom:calc(20px + env(safe-area-inset-bottom,0px));width:100px;height:100px}body.fs #act{bottom:calc(20px + env(safe-area-inset-bottom,0px))}#hx .nav{bottom:calc(8px + env(safe-area-inset-bottom,0px))}#hx .nav button{width:58px}body.fs #ov{top:calc(env(safe-area-inset-top,0px) + 58px)}}
body.fsc{overflow:hidden;position:fixed;inset:0;width:100%;height:100%;overscroll-behavior:none}
body.fsc .wrap{max-width:none;margin:0;padding:0}
body.fsc .top,body.fsc #gl,body.fsc #hud,body.fsc .vw,body.fsc .hint{display:none!important}
body.fsc #st{position:fixed;inset:0;width:100vw;height:100vh;height:100dvh;overflow:hidden;background:#000}
body.fsc #st canvas#c{width:100vw;height:100vh;height:100dvh}
body.fsc #sel{padding-top:calc(14px + env(safe-area-inset-top,0px));padding-bottom:calc(18px + env(safe-area-inset-bottom,0px));padding-left:calc(14px + env(safe-area-inset-left,0px));padding-right:calc(14px + env(safe-area-inset-right,0px));overscroll-behavior:contain}
body.fsc #sel.mk{top:50%;padding-top:14px;border-top:1px solid rgba(232,197,71,.35);border-radius:22px 22px 0 0;background:rgba(44,33,60,.97);box-shadow:0 -10px 30px rgba(0,0,0,.35)}
body.fsc #ov{top:calc(env(safe-area-inset-top,0px) + 10px);left:12%;right:12%;background:rgba(36,26,54,.82);border:1px solid rgba(232,197,71,.35);border-radius:14px;color:#fff3d6;font:600 12.5px/1.35 system-ui,sans-serif;padding:7px 10px}
@media (orientation:landscape){body.fsc #sel.mk{top:0;left:44%;border-top:0;border-left:1px solid rgba(232,197,71,.35);border-radius:22px 0 0 22px;padding-top:calc(14px + env(safe-area-inset-top,0px))}body.fsc #ov{left:4%;right:58%}}
`;
/* ---------- level: based on milestones you have reached (ready for a real XP system later) ---------- */
function level(){const n=(typeof MS!=="undefined"&&G.ms)?MS.filter(m=>G.ms[m[0]]).length:0;return{lv:1+Math.floor(n/2),p:(n%2)/2,n}}
/* ---------- the portrait: render the player's head into a small image ---------- */
let PS=null,PC=null,RT=null,PR=null;
function portrait(){if(!G||!G.look||typeof mkP!=="function")return null;try{
 if(!PS){PS=new THREE.Scene();PS.background=new THREE.Color(0x5b4565);PS.add(new THREE.HemisphereLight(0xfff4e6,0x6a5070,1.0));const d=new THREE.DirectionalLight(0xffffff,.8);d.position.set(1,2,3);PS.add(d);PC=new THREE.PerspectiveCamera(24,1,.05,10);RT=new THREE.WebGLRenderTarget(128,128);RT.texture.encoding=THREE.sRGBEncoding}
 if(PR&&PR.g.parent)PR.g.parent.remove(PR.g);PR=mkP(G.look,PS);if(PR.cs)PR.cs.visible=false;humanPose(PR,{});PR.g.updateMatrixWorld(true);
 const hp=new THREE.Vector3();PR.B.head.getWorldPosition(hp);PC.position.set(hp.x,hp.y+.1,hp.z+.75);PC.lookAt(hp.x,hp.y+.08,hp.z);
 const prev=R.getRenderTarget(),tm=R.toneMapping;R.setRenderTarget(RT);R.render(PS,PC);const px=new Uint8Array(128*128*4);R.readRenderTargetPixels(RT,0,0,128,128,px);R.setRenderTarget(prev);
 const c=document.createElement("canvas");c.width=c.height=128;const q=c.getContext("2d"),im=q.createImageData(128,128);for(let y=0;y<128;y++)im.data.set(px.subarray((127-y)*512,(128-y)*512),y*512);q.putImageData(im,0,0);return c.toDataURL()}catch(e){console.warn(e);return null}}
/* ---------- build ---------- */
let el=null;
let cssOn=false;function addCss(){if(cssOn)return;cssOn=true;const s=document.createElement("style");s.textContent=css;document.head.appendChild(s)}
function build(){if(el)return;addCss();
 el=document.createElement("div");el.id="hx";el.innerHTML=
 '<button class="p tl" id="hxP" aria-label="Your profile"><span class="ph" id="hxImgW"><img id="hxImg" alt=""></span><span style="text-align:left;min-width:0"><div class="nm" id="hxN"></div><div class="lv"><span id="hxL"></span><span class="xp"><i id="hxX"></i></span></div></span></button>'+
 '<div class="p tc"><span id="hxW"></span><span id="hxD"></span><button id="hxPa" aria-label="Pause">⏸</button></div>'+
 '<button class="p tr" id="hxM" aria-label="Your money"></button>'+
 '<div class="p wb" id="hxB" role="button" aria-label="Your needs"></div><button class="p wbh" id="hxBh" style="display:none">📊 Needs</button>'+
 '<div class="p wx" id="hxE" style="display:none"></div>'+
 '<button class="p ob" id="hxO" aria-label="Your objectives">🎯</button><div class="p ox" id="hxOx" style="display:none"></div>'+
 '<div class="p cm" id="hxC" style="display:none"></div>'+
 '<div class="p nav"><button id="hxMap">🗺️<small>Map</small></button><button id="hxPh">📱<small>Phone</small></button><button id="hxInv">🎒<small>Inventory</small></button><button id="hxCam">🎥<small>Camera</small></button></div>';
 document.getElementById("st").appendChild(el);
 const $=id=>document.getElementById(id);
 $("hxP").onclick=()=>{close();openLife()};$("hxPa").onclick=()=>pauseGame();
 $("hxM").onclick=()=>{close();if(typeof BANK!=="undefined"){cur={fn:moneyView};draw()}};
 $("hxB").onclick=e=>{if(e.target.closest(".eye")){hid=true;exp=false;paint(true);return}exp=!exp;obj=false;camMenu=false;paint(true)};$("hxBh").onclick=()=>{hid=false;paint(true)};$("hxE").onclick=()=>{exp=false;paint(true)};
 $("hxO").onclick=()=>{obj=!obj;exp=false;camMenu=false;paint(true)};$("hxOx").onclick=()=>{obj=false;paint(true)};
 $("hxMap").onclick=()=>{close();if(typeof CMAP!=="undefined")CMAP.open();else{const b=document.getElementById("mapB");if(b)b.click()}};
 $("hxPh").onclick=()=>{close();const b=document.getElementById("phB0");if(b)b.click()};
 $("hxInv").onclick=()=>{close();cur={fn:invView};G.pm="";draw()};
 $("hxCam").onclick=()=>{camMenu=!camMenu;exp=false;obj=false;paint(true)};
 /* tap anywhere outside the camera menu to close it */
 document.addEventListener("pointerdown",e=>{if(!camMenu)return;const c=document.getElementById("hxC"),b=document.getElementById("hxCam");if(c&&c.contains(e.target)||b&&b.contains(e.target))return;camMenu=false;paint(true)},true);
 /* the action button: icon in a circle + short label */
 const act=$("act");let busy=false;new MutationObserver(()=>{if(busy)return;const t=act.textContent||"";if(act.querySelector(".ai"))return;busy=true;const m=t.replace(/^👆\s*/,"").match(/^(\p{Extended_Pictographic}️?)\s*(.*)$/u);
  act.innerHTML='<span class="ai">'+(m?m[1]:"👆")+'</span><span class="at">'+esc(m?m[2]:t.replace(/^👆\s*/,""))+'</span>';busy=false}).observe(act,{childList:true,characterData:true,subtree:true});
 addEventListener("resize",()=>{if(on)fit()});addEventListener("orientationchange",()=>setTimeout(()=>{if(on)fit()},250))}
function close(){exp=false;obj=false;camMenu=false;paint(true)}
/* ---------- views that reuse existing data ---------- */
function moneyView(){const b=BANK.B?BANK.B():{};return{t:"💰 Your money",d:"Cash in hand: <b>"+money(G.cash)+"</b><br>"+(b.acct?"Bank account: <b>"+money(b.bal)+"</b>":"No bank account yet")+(typeof INVEST!=="undefined"&&INVEST.total()?"<br>Investments: <b>"+money(INVEST.total())+"</b>":"")+(b.acct?"<br><small>"+BANK.summary()+"</small>":""),
 o:[["🏦 Open the bank app","Accounts, loans and investments",()=>{cur={fn:BANK.online};return null}],["Close","",()=>{cur=null;return ""}]]}}
function invView(){const own=(typeof MAP!=="undefined"?MAP.owned():[]).filter(i=>OUT[i]);return{t:"🎒 Inventory",raw:1,d:(typeof NEEDS!=="undefined"?"<b>🎒 In your bag:</b> "+NEEDS.bagText()+"<br>":"")+(typeof MOOD!=="undefined"&&MOOD.list().length?"<b>😊 Feelings:</b> "+MOOD.list().join(", ")+"<br>":"")+(typeof LAGOS!=="undefined"&&G.ajo?"<b>🪙 Ajo:</b> "+LAGOS.ajoText()+"<br>":"")+(typeof SB!=="undefined"&&SB.carried().length?"<b>🛍️ Shopping you're carrying:</b> "+SB.text()+"<br>":"")+"<b>🍲 Food in your kitchen:</b>"+(typeof invHTML==="function"?invHTML():stockText())+"<b>👕 Clothes you own:</b><br>"+(own.length?own.map(i=>OUT[i].n).join(" · "):"Just what you're wearing")+(G.ownP&&G.ownP.length?"<br><small>Plus "+G.ownP.length+" mix-and-match pieces and fabrics in your wardrobe.</small>":""),
 o:(typeof NEEDS!=="undefined"?NEEDS.bagOpts():[]).concat(typeof SB!=="undefined"&&SB.carried().length&&MODE==="home"?[["🧊 Put your shopping away","Into the fridge before it spoils",()=>{cur={fn:SB.view};return null}]]:[]).concat(typeof TOIL!=="undefined"?[["🧴 Toiletries",TOIL.text(),()=>{cur={fn:TOIL.view};return ""}]]:[]).concat([["🚀 Your things at home","Phone, fan, fridge, bed and other upgrades",()=>{cur={fn:JUMIA.life};return null}],["Close","",()=>{cur=null;return ""}]])}}
/* ---------- fit the 3D view to the whole screen ---------- */
function fit(){const vw=innerWidth,vh=innerHeight;if(!vw||!vh)return;const q=(G&&G.gfx)||"med",base=q==="low"?1:q==="med"?1.5:2,dpr=window.devicePixelRatio||1;
 R.setPixelRatio(Math.min(3,Math.min(base,dpr)*vw/W));CH=-1;setCH(Math.round(W*vh/vw))}
/* ---------- paint ---------- */
/* the six primary meters (Phase 2): Energy = nourishment (G.fd), Sleep = rest (G.en), Thirst = G.th */
const NEEDS6=[["⚡","Energy",()=>G.fd,0],["🧼","Hygiene",()=>G.hy==null?70:G.hy,0],["💧","Thirst",()=>G.th==null?80:G.th,0],["🛌","Sleep",()=>G.en,0],["🙂","Mood",()=>G.mo,0],["🧠","Smarts",()=>G.sm,1]];
const ALL=NEEDS6.map(n=>[n[0]+" "+n[1],n[2],0,n[3]]);
/* 70–100 green · 40–69 yellow · 20–39 orange · 0–19 red; Smarts is a skill, shown in purple */
const cls=(v,inv,skill)=>{if(skill)return "sk";const g=inv?100-v:v;return g<20?"lo":g<40?"or":g<70?"md":""};
let lastB="";function paint(force){if(!el)return;const $=id=>document.getElementById(id);const L2=level(),h=hr(),wi=h>=19||h<6?"🌙":h<8||h>=17?"🌅":"☀️";
 const sig=[G.nm,Math.floor(G.t),G.cash,L2.lv,Math.round(G.fd),Math.round(G.en),Math.round(G.hy||0),Math.round(G.th||0),Math.round(G.mo),Math.round(G.sm),Math.round(G.st),exp,hid,obj,camMenu,typeof CVM!=="undefined"?CVM:0].join("|");if(!force&&sig===lastSig)return;lastSig=sig;
 $("hxN").textContent=(G.nm||"").split(" ")[0];$("hxL").textContent="Lv. "+L2.lv;$("hxX").style.width=Math.round(L2.p*100+8)+"%";
 const hh=Math.floor(h),mm=Math.floor(G.t%60);$("hxD").textContent="Day "+day()+" ("+DOW[(day()-1)%7]+") · "+((hh%12)||12)+":"+(mm<10?"0":"")+mm+(hh>=12?" PM":" AM");$("hxW").textContent=wi;
 $("hxM").textContent=money(G.cash);
 $("hxB").style.display=hid?"none":"flex";$("hxBh").style.display=hid?"block":"none";{const cr=NEEDS6.filter(n=>!n[3]&&n[2]()<20);$("hxBh").classList.toggle("crit",cr.length>0);$("hxBh").textContent=cr.length?"⚠️ "+cr.map(n=>n[0]).join(" "):"📊 Needs"}
 {const hb=NEEDS6.map(n=>{const v=n[2](),c=cls(v,0,n[3]);return '<div class="m '+c+'" title="'+n[1]+'">'+n[0]+'<div class="b"><i style="width:'+Math.round(v)+'%"></i></div></div>'}).join("")+'<button class="eye" aria-label="Hide needs">👁</button>';if(hb!==lastB){lastB=hb;$("hxB").innerHTML=hb}}
 $("hxE").style.display=exp&&!hid?"grid":"none";if(exp)$("hxE").innerHTML=ALL.map(a=>{const v=a[1]();return '<div class="r '+cls(v,a[2],a[3])+'"><span>'+a[0]+'<b>'+Math.round(v)+'</b></span><div class="bar '+cls(v,a[2],a[3])+'"><i style="width:'+Math.round(v)+'%"></i></div></div>'}).join("")+'<div class="nt">Tap to close. Health, Bladder, Stress, Rep and Family are in your profile: tap your picture.</div>';
 $("hxOx").style.display=obj?"block":"none";if(obj){const job=status(),where=MODE==="out"?rg().a:MODE==="island"?(typeof MKTS!=="undefined"?MKTS.cur().dist+" · "+MKTS.cur().mk:"Lagos Island · CMS"):"Inside "+((B.find(x=>x.k===MODE)||{n:"the salon"}).n.replace(/^\S+ /,""));
  const lg=typeof LS!=="undefined"?LS.next():[];$("hxOx").innerHTML=(lg.length?'<h5>Your life goals</h5>'+lg.map(g=>'<div class="lgx'+(g.main?' m':'')+'">'+(g.main?'⭐ ':'')+g.icon+' <b>'+g.name+'</b> <span>'+g.n+'/'+g.of+'</span><br>→ '+LANG.tr(g.step)+(g.hint?'<br><i>'+LANG.tr(g.hint)+'</i>':'')+'</div>').join(''):(typeof LS!=="undefined"&&G.nm?'<h5>Your life goals</h5><div>🌟 Not set yet: tap your picture → Pick my life goals</div>':''))+'<h5>Next step</h5><div>🎯 '+LANG.tr(goal())+'</div><h5>Now</h5><div>'+job+' · 📍 '+where+'</div>'+(G.crs&&!G.deg?'<h5>School</h5><div>🎓 '+COURSES[G.crs].n+', '+G.lvl+'00 level</div>':'')+(G.job?'<h5>Work</h5><div>💼 '+JOBS[G.job].n+'</div>':'')+(G.shop?'<h5>Business</h5><div>🏪 '+G.trade+' shop, level '+G.shop+'</div>':'')+'<div style="font-size:10.5px;color:#cbbfa6">Tap to close.</div>'}
 $("hxC").style.display=camMenu?"flex":"none";if(camMenu){const m=typeof CVM!=="undefined"?CVM:0,mu=typeof MUSIC!=="undefined"&&MUSIC.playing,so=document.getElementById("sndB");
  $("hxC").innerHTML=[[0,"🛰️ Aerial view"],[1,"🔎 Close view"],[2,"🧍 Portrait"]].map(v=>'<button data-v="'+v[0]+'"'+(m===v[0]?' class="on"':'')+'>'+v[1]+'</button>').join("")+'<button data-mu="1">'+(mu?"🎵 Music: on":"🎵 Music: off")+'</button><button data-so="1">'+(so?so.textContent:"🔊 Sound")+'</button><button data-gx="1">⚙️ Graphics & settings</button><button data-pf="1">📊 Performance'+(typeof PERF!=="undefined"&&PERF.on?": on":"")+'</button><button data-cx="1" class="cx">✕ Close</button>';
  $("hxC").querySelectorAll("button").forEach(b=>b.onclick=()=>{if(b.dataset.v!=null){vm(+b.dataset.v);camMenu=false}else if(b.dataset.mu)MUSIC.toggle();else if(b.dataset.so)STREET.toggleSound();else if(b.dataset.gx){camMenu=false;pauseGame()}else if(b.dataset.pf&&typeof PERF!=="undefined"){PERF.toggle();camMenu=false}else if(b.dataset.cx)camMenu=false;paint(true)})}
 /* hide the floating HUD bits while a menu panel or the phone is open, so they don't cover it */
 /* the chat answer box (#amenu) sits at the bottom too: hide the Map/Phone/Inventory/Camera bar while it's open */
 const am=document.getElementById("amenu"),chat=!!(am&&am.style.display!=="none"&&am.style.display!==""&&am.classList.contains("cv"));
 const menu=!!(cur&&document.getElementById("pn").style.display!=="none")||chat;el.classList.toggle("dim",menu);{const j=document.getElementById("joy");if(j)j.style.visibility=chat?"hidden":""}}
/* ---------- on/off with gameplay ---------- */
/* character creation also fills the whole screen: character in the top half, options in a sheet below (or on the right in landscape) */
let crOn=false,crKey="";
function fitC(){const vw=innerWidth,vh=innerHeight;if(!vw||!vh)return;const dpr=window.devicePixelRatio||1;R.setPixelRatio(Math.min(3,Math.min(1.5,dpr)*vw/W));const h=Math.round(W*vh/vw);CH=-1;setCH(h);
 if(vw>vh)cam.setViewOffset(W,h,W*.22,0,W,h);else cam.setViewOffset(W,h,0,h*.13,W,h);cam.updateProjectionMatrix();crKey=vw+"x"+vh+":"+h}
function tick(){if(typeof G==="undefined")return;{/* the "💼 Jobs here" button lived in a bar the fullscreen HUD hides: bring it onto the screen */const jb=document.getElementById("jobB");if(jb&&jb.parentNode!==document.body)document.body.appendChild(jb);if(jb){const busy=!!(cur||(typeof ACTV!=="undefined"&&ACTV)||(typeof CMAP!=="undefined"&&CMAP.on));jb.style.visibility=busy?"hidden":""}}const wc=!!(G&&G.sel);if(wc!==crOn){crOn=wc;addCss();document.body.classList.toggle("fsc",wc);if(wc)fitC();else{cam.clearViewOffset();cam.updateProjectionMatrix()}}
 if(crOn&&(crKey!==innerWidth+"x"+innerHeight+":"+CH||!cam.view||!cam.view.enabled))fitC();
 const want=!!(G&&!G.sel&&G.nm);if(want!==on){on=want;document.body.classList.toggle("fs",on);if(on){build();fit();pDirty=true;paint(true)}else{CH=-1;R.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5))}}
 if(!on)return;paint();const now=performance.now();if(pDirty&&now-pTime>800){pTime=now;pDirty=false;const u=portrait();if(u){document.getElementById("hxImg").src=u}}}
setInterval(()=>{try{tick()}catch(e){console.warn(e)}},250);
return{invView,tick,fit,dirty(){pDirty=true},paint,get on(){return on}}})();
