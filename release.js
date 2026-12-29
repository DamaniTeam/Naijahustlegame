/* =====================================================================
   release.js — release basics (Dec 26, owner approved)
   Adds to the ⏸ Pause screen:
   • "Talk": Pidgin / English / Mixed (G.lang, the same choice as on the
     first screen — conversations, menus and lines follow it).
   • "Local languages": On / Off (G.loc; citylang.js — Hausa in Kano, Igbo
     in Enugu, Yoruba in Ibadan; Off = English/Pidgin only).
   • "📜 Credits": who made what, and the licences.
   ===================================================================== */
const REL=(()=>{
const $=id=>document.getElementById(id);
function talkBtns(){const el=$("relT");if(!el)return;const g=typeof G!=="undefined"&&G?G:null,q=(g&&g.lang)||"mix";
 el.innerHTML=[["pg","Pidgin"],["en","English"],["mix","Mixed"]].map(a=>'<button class="'+(a[0]===q?"on":"")+'" data-l="'+a[0]+'">'+a[1]+"</button>").join("");
 el.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{G.lang=b.dataset.l;talkBtns();if(typeof save==="function")save();if(typeof lastG!=="undefined")lastG="";if(typeof hud==="function")hud()})}
function locBtns(){const el=$("relL");if(!el)return;const g=typeof G!=="undefined"&&G?G:null,on=!g||g.loc!==0;
 el.innerHTML='<button class="'+(on?"on":"")+'" data-o="1">On</button><button class="'+(on?"":"on")+'" data-o="0">Off</button>';
 el.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{G.loc=b.dataset.o==="1"?1:0;locBtns();if(typeof save==="function")save()})}
const CREDITS=
 '<h2>📜 Credits</h2>'+
 '<p class="cr1"><b>Naija Hustle</b><br>A Damani game · made by Damani Group</p>'+
 '<h4>Made for this game</h4><p>Streets, buildings, markets, homes, vehicles, props, textures, packaging art, sounds and the Afrobeats-style background music are all made in code for Naija Hustle. Businesses, brands and products in the game are made up.</p>'+
 '<h4>Characters</h4><p>3D people generated from the <b>MakeHuman</b> base mesh (CC0), with clothes and hair made for Naija Hustle.</p>'+
 '<h4>Body moves</h4><p>Walking, standing and sitting moves from the <b>Universal Animation Library</b> by <b>Quaternius</b> (quaternius.com), CC0 1.0, fitted to our characters. Thank you, Quaternius!</p>'+'<h4>Furniture models</h4><p><b>Furniture Kit</b> by <b>Kenney</b> (kenney.nl), CC0 1.0. Thank you, Kenney!</p>'+
 '<h4>3D engine</h4><p><b>three.js</b> r128 with GLTFLoader and SkeletonUtils. MIT licence, © 2010–2021 three.js authors. <button id="relLic" class="lk">Show licence</button></p><pre id="relLicT" style="display:none"></pre>'+
 '<h4>Real places</h4><p>Nigerian cities, areas, landmarks and universities appear as the setting. Prices, fares and local-language lines are approximate and are being checked with people who live there.</p>'+
 '<button id="relX" class="cx">Close</button>';
const LIC="The MIT License\n\nCopyright © 2010-2021 three.js authors\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the \"Software\"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.";
function credits(){let ov=$("relC");if(ov){ov.style.display="flex";return}
 ov=document.createElement("div");ov.id="relC";ov.innerHTML='<div class="cbox">'+CREDITS+"</div>";document.body.appendChild(ov);
 $("relX").onclick=()=>{ov.style.display="none"};ov.onclick=e=>{if(e.target===ov)ov.style.display="none"};
 $("relLic").onclick=()=>{const t=$("relLicT");t.textContent=LIC;t.style.display=t.style.display==="none"?"block":"none"}}
const st=document.createElement("style");st.textContent=
 "#relC{position:fixed;inset:0;z-index:95;display:flex;align-items:center;justify-content:center;background:rgba(6,20,12,.7);padding:14px}"+
 "#relC .cbox{background:#fff;color:#123;border-radius:16px;max-width:440px;width:100%;max-height:86vh;overflow:auto;padding:0 16px 14px;font:14px/1.45 system-ui,sans-serif}"+
 "#relC .cbox::before{content:'';display:block;height:6px;margin:0 -16px 10px;background:linear-gradient(90deg,#008751 33%,#fff 33% 66%,#008751 66%)}"+
 "#relC h2{color:#008751;margin:6px 0}#relC h4{margin:12px 0 2px;color:#0d3b22}#relC p{margin:2px 0}#relC .cr1{font-size:15px}"+
 "#relC pre{white-space:pre-wrap;font-size:11px;background:#f1f7f3;padding:8px;border-radius:8px}"+
 "#relC .lk{background:none;border:0;color:#008751;text-decoration:underline;padding:0;font:inherit;width:auto;margin:0}"+
 "#relC .cx{display:block;width:100%;margin-top:14px;background:#008751;color:#fff;border:0;border-radius:18px;padding:10px;font-weight:800;font-size:15px}";
document.head.appendChild(st);
(function add(){const pb=document.querySelector("#pauseS .pbox"),jr=$("jsB");if(!pb||!jr)return setTimeout(add,800);if($("relT"))return;
 const row=pb.querySelector(".gfxn")||jr.closest(".gfx")||jr.parentNode;
 const t=document.createElement("div");t.className="gfx";t.innerHTML='Talk: <span id="relT"></span>';
 const l=document.createElement("div");l.className="gfx";l.innerHTML='Local languages: <span id="relL"></span>';
 const n=document.createElement("p");n.className="gfxn";n.textContent="Local languages: Hausa in Kano, Igbo in Enugu, Yoruba in Ibadan. Off = English or Pidgin only.";
 row.after(t,l,n);
 const c=document.createElement("button");c.id="relCr";c.className="pr";c.textContent="📜 Credits";c.onclick=credits;
 const g=$("gdP");if(g)g.after(c);else pb.insertBefore(c,pb.querySelector("button.pr"));
 try{talkBtns();locBtns()}catch(e){}
 /* refresh whenever the pause screen opens */
 new MutationObserver(()=>{if($("pauseS").style.display!=="none"){talkBtns();locBtns()}}).observe($("pauseS"),{attributes:true,attributeFilter:["style"]})})();
return{credits,talkBtns,locBtns}})();
