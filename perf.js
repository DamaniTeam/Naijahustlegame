/* Naija Hustle — performance meter and 30-second phone test.
   Camera menu → "📊 Performance": a small live box (FPS, frame time, draw calls, triangles) and a test that walks
   nothing and changes nothing: it only measures frames for 30 s and reports average FPS, the worst 1% and a verdict,
   with device details, ready to copy and send. */
const PERF=(()=>{
let el=null,on=false,last=0,fr=[],raf=0,test=null,res=null;
function gpu(){try{const gl=R.getContext(),x=gl.getExtension("WEBGL_debug_renderer_info");return x?gl.getParameter(x.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER)}catch(e){return "unknown"}}
function dev(){const n=navigator,m=(n.userAgent.match(/\(([^)]+)\)/)||[,""])[1].split(";").map(s=>s.trim()).filter(s=>!/^(Linux|U|wv|K)$/.test(s)).slice(0,3).join(", ");
 return{phone:m||"unknown",cores:n.hardwareConcurrency||"?",ram:n.deviceMemory?n.deviceMemory+" GB+":"?",gpu:gpu(),screen:screen.width+"×"+screen.height+" @"+(devicePixelRatio||1)+"x"}}
function css(){const s=document.createElement("style");s.textContent=
 "#pf{position:fixed;z-index:60;left:calc(10px + env(safe-area-inset-left,0px));top:calc(190px + env(safe-area-inset-top,0px));min-width:150px;max-width:calc(100vw - 20px);background:rgba(28,20,42,.9);border:1px solid rgba(232,197,71,.4);border-radius:12px;color:#fff3d6;font:600 11.5px/1.4 system-ui,sans-serif;padding:8px 10px;box-shadow:0 6px 18px rgba(0,0,0,.35)}"+
 "#pf b{font-size:20px;color:#7ee08a}#pf b.mid{color:#f2c14e}#pf b.bad{color:#ff6b6b}#pf .r{opacity:.8}#pf .bt{display:flex;gap:6px;margin-top:6px;flex-wrap:wrap}"+
 "#pf button{font:700 11.5px system-ui;border-radius:9px;border:1px solid rgba(232,197,71,.45);background:rgba(232,197,71,.15);color:#fff3d6;padding:6px 9px}#pf .res{margin-top:6px;white-space:pre-wrap;font-weight:500;max-height:40vh;overflow:auto}";document.head.appendChild(s)}
function build(){if(el)return;css();el=document.createElement("div");el.id="pf";document.body.appendChild(el);
 el.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;e.stopPropagation();const a=b.dataset.a;
  if(a==="run")start();else if(a==="copy")copy();else if(a==="close")toggle(false);else if(a==="low"){try{setGfx("low")}catch(x){}lastDraw=0;draw2()}})}
function cls(f){return f>=45?"":f>=25?"mid":"bad"}
function loop(t){raf=requestAnimationFrame(loop);if(last){const d=t-last;fr.push(d);if(fr.length>60)fr.shift();if(test){test.d.push(d);if(t-test.t0>=30000)finish()}}last=t;draw2(t)}
let lastDraw=0,btnKey="";function draw2(t){t=t||performance.now();if(t-lastDraw<500)return;lastDraw=t;if(!el)return;
 if(!el.firstChild)el.innerHTML='<div class="st"></div><div class="res"></div><div class="bt"></div>';
 const avg=fr.length?fr.reduce((a,b)=>a+b,0)/fr.length:16.7,fps=Math.round(1000/avg),i=R.info.render,q=(G&&G.gfx)||"med";
 el.querySelector(".st").innerHTML='<div><b class="'+cls(fps)+'">'+fps+'</b> FPS · '+avg.toFixed(1)+' ms</div><div class="r">'+i.calls+' draw calls · '+Math.round(i.triangles/1000)+'k triangles</div><div class="r">Graphics: '+({low:"Low",med:"Medium",high:"High"})[q]+' · '+R.domElement.width+'×'+R.domElement.height+'</div>'+
  (test?'<div class="r">⏱️ Testing… '+Math.max(0,30-Math.floor((performance.now()-test.t0)/1000))+' s left. Walk around normally.</div>':"");
 const r=el.querySelector(".res");r.style.display=res?"block":"none";if(res&&r.textContent!==res.txt)r.textContent=res.txt;
 /* buttons are rebuilt only when they change, so a tap never lands on a button that is being replaced */
 const key=(test?1:0)+"|"+(res?1:0)+"|"+q;if(key!==btnKey){btnKey=key;el.querySelector(".bt").innerHTML=(test?"":'<button data-a="run">▶ 30-second test</button>')+(res?'<button data-a="copy">📋 Copy result</button>':"")+(q!=="low"?'<button data-a="low">Try Low graphics</button>':"")+'<button data-a="close">✕</button>'}}
function start(){res=null;test={t0:performance.now(),d:[],place:typeof MODE!=="undefined"?MODE:"?",gfx:(G&&G.gfx)||"med",calls:R.info.render.calls,tris:R.info.render.triangles};lastDraw=0;draw2()}
function finish(){const d=test.d.slice().sort((a,b)=>a-b),avg=d.reduce((a,b)=>a+b,0)/d.length,fps=1000/avg,w=d[Math.floor(d.length*.99)]||avg,low=1000/w,D=dev();
 const v=fps>=45?"✅ Smooth. This phone runs the game well.":fps>=28?"🙂 Playable. Fine for a life sim; Low graphics will smooth it.":fps>=18?"⚠️ Choppy. Use Low graphics; the game needs lighter scenes for phones like this.":"❌ Too slow on this phone. The game needs lighter characters and scenes before it can run here.";
 const place={out:"the street",island:"Lagos Island"}[test.place]||("inside: "+test.place);
 res={fps,low,txt:v+"\nAverage "+fps.toFixed(0)+" FPS · worst 1% "+low.toFixed(0)+" FPS\nWhere: "+place+" · graphics "+test.gfx+" · "+test.calls+" draw calls · "+Math.round(test.tris/1000)+"k triangles\nPhone: "+D.phone+" · "+D.cores+" cores · RAM "+D.ram+"\nGPU: "+D.gpu+"\nScreen: "+D.screen};
 test=null;lastDraw=0;draw2()}
function copy(){if(!res)return;const t="Naija Hustle performance test\n"+res.txt;try{navigator.clipboard.writeText(t).then(()=>{if(typeof toast==="function")toast("📋 Result copied. Paste it in the chat.")},()=>prompt("Copy this result:",t))}catch(e){prompt("Copy this result:",t)}}
function toggle(v){on=v==null?!on:v;if(on){build();el.style.display="block";fr=[];last=0;if(!raf)raf=requestAnimationFrame(loop);lastDraw=0;draw2()}else{if(el)el.style.display="none";cancelAnimationFrame(raf);raf=0;test=null}}
return{toggle,get on(){return on},dev}})();
