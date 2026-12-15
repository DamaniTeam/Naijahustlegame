/* Naija Hustle — character creation look: Nigerian green and white.
   · a white studio around your character while you create them (walls, floor, a sofa and a plant), removed when
     you start playing;
   · a flag bar at the top;
   · the options as tabs (Me, Look, Closet, Family), each a white card with a green header, and a big green button.
   Our own design: green #008751 (the flag's green) on white. */
const CRE=(()=>{
let tab="me",grp=null,props=null,camSet=false;
const STUDIO=2;/* render layer: while creating, the camera sees only the studio and your character, not the street */
const GREEN="#008751";
function css(){const s=document.createElement("style");s.textContent=
 /* recolour every creation screen by redefining the colour variables it already uses */
 "body.fsc #sel{--card:#ffffff;--ink:#14301f;--mute:#527061;--line:#cfe5d7;--yel:"+GREEN+";--btn:#f5faf7;--btnb:#cfe5d7;--blk:"+GREEN+";--grn:"+GREEN+";color-scheme:light;background:#fff!important;color:#14301f}"+
 "body.fsc #sel.mk{border-top:4px solid "+GREEN+"!important;box-shadow:0 -8px 24px rgba(0,60,30,.18)!important}"+
 "body.fsc #sel h3{color:"+GREEN+";font-family:system-ui,sans-serif;font-weight:800}body.fsc #sel .ch{background:#fff;border-color:#cfe5d7;color:#14301f;font-weight:600}"+
 "body.fsc #sel .ch[aria-pressed=\"true\"]{background:"+GREEN+";border-color:"+GREEN+";color:#fff}"+
 "body.fsc #sel .sw{width:46px;height:46px;border-radius:12px;border:3px solid #fff;box-shadow:0 0 0 1.5px #cfe5d7}body.fsc #sel .sw[aria-pressed=\"true\"]{box-shadow:0 0 0 3px "+GREEN+";transform:scale(1.06)}"+
 "body.fsc #sel #nmI,body.fsc #sel #agI{background:#fff;color:#14301f;border:2px solid #9fd0b4;border-radius:12px;font-weight:700}body.fsc #sel #nmI:focus,body.fsc #sel #agI:focus{border-color:"+GREEN+";outline:none}"+
 "body.fsc #sel .a{background:#f5faf7;border:1.5px solid #cfe5d7;color:#14301f;border-radius:14px}body.fsc #sel .a small{color:#527061}"+
 "body.fsc #sel .a.go,body.fsc #sel #lgGo:not([disabled]){background:"+GREEN+"!important;color:#fff!important;border-color:#006b40!important;text-align:center;font:800 17px system-ui;min-height:54px;border-radius:16px;box-shadow:0 4px 0 #006b40}"+
 "body.fsc #sel .a.go:active{transform:translateY(2px);box-shadow:0 2px 0 #006b40}"+
 "body.fsc #sel .lgc{background:#fff;border-color:#cfe5d7}body.fsc #sel .lgc.m{background:#e6f4ec;border-color:"+GREEN+";box-shadow:0 0 0 2px rgba(0,135,81,.3)}body.fsc #sel .lgc.m em{color:"+GREEN+"}body.fsc #sel .lgc.o{background:#f1f8f4;border-color:#7cc39c}body.fsc #sel .lgc.o em{color:#2f7d55}"+
 /* tabs and cards */
 "#sel .ctabs{display:flex;gap:6px;position:sticky;top:-12px;z-index:2;background:#fff;padding:6px 0 8px;margin:-4px 0 0}"+
 "#sel .ctab{flex:1;min-width:0;border:2px solid #cfe5d7;border-radius:14px;background:#fff;color:#14301f;font:700 12px system-ui;padding:6px 2px;min-height:56px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}"+
 "#sel .ctab .i{font-size:21px;line-height:1}#sel .ctab.on{background:"+GREEN+";border-color:"+GREEN+";color:#fff}"+
 "#sel .ccard{border:1.5px solid #cfe5d7;border-radius:18px;overflow:hidden;margin-top:4px;background:#fff}"+
 "#sel .ccard h4{margin:0;background:linear-gradient(180deg,#00a064,"+GREEN+");color:#fff;text-align:center;font:800 19px system-ui;letter-spacing:.02em;padding:10px}"+
 "#sel .ccard .bd{padding:2px 14px 14px}#sel .ccard .fl{color:#14301f}#sel .cgo{position:sticky;bottom:-14px;background:linear-gradient(rgba(255,255,255,0),#fff 35%);padding:12px 0 6px;margin-top:6px;z-index:2}"+
 "#sel .cnote{font-size:11.5px;color:#7a9486;margin-top:10px}"+
 /* flag bar */
 "#ngflag{position:fixed;z-index:30;left:50%;transform:translateX(-50%);top:calc(10px + env(safe-area-inset-top,0px));display:none;align-items:center;gap:10px;background:#fff;border:1.5px solid #cfe5d7;border-radius:999px;padding:6px 14px 6px 8px;box-shadow:0 4px 14px rgba(0,60,30,.15);font:800 16px system-ui;color:"+GREEN+";white-space:nowrap}"+
 "#ngflag i{display:block;width:42px;height:26px;border-radius:5px;overflow:hidden;background:linear-gradient(90deg,"+GREEN+" 0 33.3%,#fff 33.3% 66.6%,"+GREEN+" 66.6%);box-shadow:inset 0 0 0 1px rgba(0,0,0,.12)}"+
 /* the wardrobe in the same green and white */
 "#wd{background:#fff!important;color:#14301f!important}#wd .wl{background:linear-gradient(180deg,#ffffff,#eef4f0)!important}#wd .wr{background:#fff!important;border-left:1.5px solid #cfe5d7}"+
 "#wd .wt{background:#f3f8f5!important;border-bottom:1.5px solid #cfe5d7}#wd .wt button{background:#fff!important;color:#14301f!important;border:1.5px solid #cfe5d7!important}#wd .wt button[aria-pressed=true]{background:#008751!important;color:#fff!important;border-color:#008751!important}"+
 "#wd h4{color:#008751!important}#wd .cd{background:#f5faf7!important;color:#14301f!important;border-color:#e1efe6!important}#wd .cd[aria-pressed=true]{border-color:#008751!important;box-shadow:0 0 0 2px #008751 inset!important;background:#e6f4ec!important}"+
 "#wd .pt button[aria-pressed=true]{border-color:#008751!important;box-shadow:0 0 0 2px #008751}#wd .wsw button{border-color:#cfe5d7!important}#wd .wsw button[aria-pressed=true]{border-color:#fff!important;box-shadow:0 0 0 3px #008751!important}"+
 "#wd .ok{background:#008751!important;color:#fff!important;box-shadow:0 4px 0 #006b40}#wd .cx{background:rgba(20,48,31,.72)!important}#wd .wz button{background:rgba(20,48,31,.7)!important}"+
 "#wd .nt,#wd .sum{color:#527061!important}#wd .sum{border-top-color:#cfe5d7!important}"+
 "@media (orientation:landscape){#ngflag{left:calc(14px + env(safe-area-inset-left,0px));transform:none}}body.fsc #ngflag{display:flex}body.fsc #ov{top:calc(env(safe-area-inset-top,0px) + 56px)!important;background:rgba(255,255,255,.95)!important;color:#14301f!important;border-color:#cfe5d7!important}";
 document.head.appendChild(s);
 const f=document.createElement("div");f.id="ngflag";f.innerHTML='<i aria-hidden="true"></i><span>Naija Hustle</span>';f.setAttribute("aria-label","Naija Hustle");document.body.appendChild(f)}

/* ---------- the white studio around the character ---------- */
function makeStudio(){grp=new THREE.Group();const white=c=>new THREE.MeshLambertMaterial({color:c});
 const wall=new THREE.Mesh(new THREE.CylinderGeometry(6.2,6.2,7,48,1,true),new THREE.MeshLambertMaterial({color:0xf6f7f5,emissive:0x6a6c6a,side:THREE.BackSide}));wall.position.y=3.5;grp.add(wall);
 const fl=new THREE.Mesh(new THREE.CircleGeometry(6.2,48),new THREE.MeshLambertMaterial({color:0xf3f4f0,emissive:0x505250}));fl.rotation.x=-Math.PI/2;fl.position.y=.012;fl.receiveShadow=true;grp.add(fl);
 const ce=new THREE.Mesh(new THREE.CircleGeometry(6.2,48),white(0xffffff));ce.rotation.x=Math.PI/2;ce.position.y=7;grp.add(ce);
 /* soft light so the studio is bright at any time of day */
 grp.add(new THREE.HemisphereLight(0xffffff,0xdfe8e1,.95));{const d=new THREE.DirectionalLight(0xffffff,.55);d.position.set(-3,6,4);grp.add(d,d.target)}
 props=new THREE.Group();const b=(w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),white(c));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;props.add(m);return m};
 /* sofa */
 b(2.2,.45,.85,0xfafafa,0,.25,0);b(2.2,.6,.2,0xfafafa,0,.75,-.34);b(.18,.6,.85,0xfafafa,-1.1,.5,0);b(.18,.6,.85,0xfafafa,1.1,.5,0);b(.55,.4,.14,0xe9efe9,-.55,.68,-.18);b(.55,.4,.14,0x008751,.55,.68,-.18);
 /* plant in a white pot */
 const pot=new THREE.Mesh(new THREE.CylinderGeometry(.32,.26,.6,16),white(0xffffff));pot.position.set(2.4,.3,.3);props.add(pot);
 for(let i=0;i<7;i++){const lf=new THREE.Mesh(new THREE.ConeGeometry(.12,1.1,5),white(0x3f8f5a));lf.position.set(2.4+Math.cos(i)*.15,1.05,.3+Math.sin(i)*.15);lf.rotation.set(Math.sin(i*2)*.5,0,Math.cos(i*2)*.5);props.add(lf)}
 grp.add(props);grp.traverse(o=>o.layers.set(STUDIO));return grp}
function studioTick(){const want=document.body.classList.contains("fsc")&&typeof G!=="undefined"&&G&&G.sel&&typeof pl!=="undefined"&&pl&&pl.g&&pl.g.parent;
 if(!want){if(grp&&grp.parent)grp.parent.remove(grp);if(camSet&&typeof cam!=="undefined"){cam.layers.set(0);camSet=false}return}
 if(!grp)makeStudio();if(grp.parent!==pl.g.parent)pl.g.parent.add(grp);
 pl.g.traverse(o=>o.layers.enable(STUDIO));const first=!camSet;if(typeof cam!=="undefined"&&!camSet){cam.layers.set(STUDIO);camSet=true}
 const p=pl.g.position;grp.position.set(p.x,0,p.z);
 /* aim once when creation opens: a three-quarter view of the character's front (re-aiming every tick made the picture shake) */
 if(first&&typeof yaw!=="undefined")yaw=pl.g.rotation.y+.42;
 /* keep the sofa and plant behind the character, as seen from the camera */
 if(first&&typeof yaw!=="undefined"){let dx=-Math.sin(yaw),dz=-Math.cos(yaw);props.position.set(dx*3.1,0,dz*3.1);props.rotation.y=Math.atan2(-dx,-dz)}
 if(false){let dx=p.x-cam.position.x,dz=p.z-cam.position.z;const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;props.position.set(dx*3.1,0,dz*3.1);props.rotation.y=Math.atan2(-dx,-dz)}}

/* ---------- tabs for the first creation screen ---------- */
function tabs(){const T=[["me","👤","Me"],["look","🧬","Look"],["closet","👗","Closet"],["family","👪","Family"]];
 return '<div class="ctabs" role="tablist">'+T.map(t=>'<button type="button" class="ctab'+(t[0]===tab?" on":"")+'" role="tab" aria-selected="'+(t[0]===tab)+'" data-tab="'+t[0]+'"><span class="i">'+t[1]+"</span>"+t[2]+"</button>").join("")+"</div>"}
function card(id,title,body){return '<div class="ccard" data-pane="'+id+'"'+(id===tab?"":' style="display:none"')+"><h4>"+title+'</h4><div class="bd">'+body+"</div></div>"}
function setTab(t){tab=t;const s=document.getElementById("sel");if(!s)return;s.querySelectorAll(".ctab").forEach(b=>{const on=b.dataset.tab===t;b.classList.toggle("on",on);b.setAttribute("aria-selected",on)});s.querySelectorAll("[data-pane]").forEach(p=>p.style.display=p.dataset.pane===t?"":"none");s.scrollTop=0}
function bind(){const s=document.getElementById("sel");if(!s||s.dataset.creB)return;s.dataset.creB=1;s.addEventListener("click",e=>{const b=e.target.closest(".ctab");if(b){e.stopPropagation();setTab(b.dataset.tab)}})}
function init(){css();setInterval(studioTick,120);bind()}
if(document.readyState==="loading")addEventListener("DOMContentLoaded",init);else init();
return{tabs,card,setTab,bind,get tab(){return tab},set tab(v){tab=v}}})();
