/* Naija Hustle — bird's-eye city map.
   A 3D miniature of the city you live in: districts, water, roads, hundreds of little buildings and trees, the big
   market and the city's well-known places (markets.js PLACES), each with a label you can tap. Drag to move, pinch or
   scroll to zoom, two-finger twist (or the ⟲ button) to turn. Tapping a place shows what it is and, where the game
   can take you there, a "Go" button (your street, the market by bus, the shops "around town").
   It uses its own small renderer while open, and the game is paused behind it (like the wardrobe). Everything is
   made in code; nothing is downloaded or bought. */
const CMAP=(()=>{
let on=false,ov,cv,lab,card,R2=null,sc=null,camM=null,built=null,raf=0,pins=[],tgt={x:0,z:0},dist=74,yaw0=0,pitch=1.08,home=null,sel=null;
let W=90,D=78,BX0=-45,BX1=45,BZ0=-43,BZ1=35;
/* Dec 25: the map is drawn K times more spread out than the place data (travel distances still use the data) */
const K=2.2;
const TT=p=>typeof SOC!=="undefined"?SOC.t(p):p[1];
const L=c=>new THREE.MeshLambertMaterial({color:c});
const rnd=(a,b)=>a+Math.random()*(b-a);
/* ground colour per city: coastal green, savannah, sahel sand, hills */
const LAND={lagos:0x6fa552,ph:0x66a04e,abuja:0x8fa35e,kano:0xcfae7e,enugu:0x6c9a4f,ibadan:0x8f9a5a};
const ICON={market:"🛍️",bridge:"🌉",theatre:"🎭",square:"🏟️",park:"🌳",beach:"🏖️",stadium:"⚽",uni:"🎓",airport:"✈️",hospital:"🏥",bank:"🏦",studio:"🎬",hotel:"🏨",showroom:"🚘",furn:"🛋️",carwash:"🧽",cafe:"☕",govt:"🏛️",industry:"🏭",rock:"⛰️",mosque:"🕌",church:"⛪",palace:"👑",dye:"🎨",museum:"🏺",wall:"🧱",mall:"🛒",tower:"🏢",hall:"🏛️",junction:"🛣️"};
function css(){const s=document.createElement("style");s.textContent=
 "#cmap{position:fixed;inset:0;z-index:80;background:#9cc6e3;touch-action:none;overscroll-behavior:none;font-family:system-ui,sans-serif}#cmap canvas{position:absolute;inset:0;width:100%;height:100%}"+
 "#cmap .tb{position:absolute;left:0;right:0;top:0;display:flex;gap:8px;align-items:center;padding:calc(10px + env(safe-area-inset-top,0px)) 12px 8px;z-index:3;pointer-events:none}"+
 "#cmap .tb>*{pointer-events:auto}#cmap .tt{flex:1;background:rgba(36,26,54,.86);color:#fff3d6;border:1px solid rgba(232,197,71,.45);border-radius:14px;padding:7px 12px;font:700 15px/1.2 system-ui}#cmap .tt small{display:block;font:500 11px system-ui;opacity:.8}"+
 "#cmap .bt{background:rgba(36,26,54,.86);color:#fff3d6;border:1px solid rgba(232,197,71,.45);border-radius:12px;min-width:44px;height:44px;font:700 15px system-ui;padding:0 10px}"+
 "#cmap .lb{position:absolute;inset:0;z-index:2;pointer-events:none;overflow:hidden}"+
 "#cmap .pin{position:absolute;transform:translate(-50%,-100%);pointer-events:auto;background:rgba(255,255,255,.94);color:#2a1f38;border-radius:10px;padding:3px 7px 3px 5px;font:700 11px/1.15 system-ui;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.25);border:1.5px solid #fff}"+
 "#cmap .pin:after{content:'';position:absolute;left:50%;bottom:-6px;margin-left:-5px;border:5px solid transparent;border-top-color:rgba(255,255,255,.94);border-bottom:0}"+
 "#cmap .pin.mk{background:#e8c547;border-color:#fff7d1}#cmap .pin.mk:after{border-top-color:#e8c547}#cmap .sg{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:6px 0 10px}#cmap .sg button{font:600 12px/1.2 system-ui;padding:8px 4px;border-radius:10px;background:#e6f4ec;color:#0b4d2c;border:0}#cmap .sg button:disabled{opacity:.45}#cmap .pin.hosp{background:#d32f2f;color:#fff;border-color:#ffcdd2;font-size:13px!important}#cmap .pin.hosp:after{border-top-color:#d32f2f}#cmap .pin.st{background:#e6f4ec;color:#0b4d2c;border-color:#fff}#cmap .pin.st:after{border-top-color:#e6f4ec}#cmap .pin.moved:after{display:none}#cmap svg.ll{position:absolute;left:0;top:0;pointer-events:none;overflow:visible}#cmap svg.ll line{stroke:rgba(40,30,58,.55);stroke-width:1.3}#cmap svg.ll circle{fill:#fff;stroke:#2a1f38;stroke-width:1.5}#cmap svg.ll circle.h{fill:#7e57c2}#cmap svg.ll circle.r{fill:#d32f2f}#cmap .pin.me{background:#7e57c2;color:#fff;border-color:#e9ddff;z-index:6;font-size:14px!important;padding:6px 12px!important}#cmap .pin.me:after{border-top-color:#7e57c2}"+
 "#cmap .pin.sel{outline:3px solid #ff7a00}#cmap .ar{position:absolute;transform:translate(-50%,-50%);color:#fff;font:800 12px system-ui;letter-spacing:.08em;text-transform:uppercase;text-shadow:0 1px 3px rgba(0,0,0,.7),0 0 8px rgba(0,0,0,.35);white-space:nowrap}"+
 "#cmap .cd{position:absolute;left:10px;right:10px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:4;background:rgba(36,26,54,.95);color:#fff3d6;border:1px solid rgba(232,197,71,.5);border-radius:16px;padding:12px 14px;display:none;box-shadow:0 8px 24px rgba(0,0,0,.35)}"+
 "#cmap .cd h4{margin:0 0 4px;font:800 16px system-ui}#cmap .cd p{margin:0 0 10px;font:500 13px/1.4 system-ui;opacity:.9}#cmap .cd .rw{display:flex;gap:8px;flex-wrap:wrap}"+
 "#cmap .cd button{flex:1;min-height:44px;border-radius:12px;border:1px solid rgba(232,197,71,.6);background:rgba(232,197,71,.18);color:#fff3d6;font:700 14px system-ui}#cmap .cd button.go{background:#e8c547;color:#2a1f38}"+
 "#cmap .hint{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:3;background:rgba(36,26,54,.8);color:#fff3d6;border-radius:12px;padding:6px 12px;font:600 12px system-ui;pointer-events:none}";
 document.head.appendChild(s)}

/* ---------- the miniature city ---------- */
function inWater(x,z,P){return (P.water||[]).some(w=>Math.abs(x-w[1])<w[3]/2&&Math.abs(z-w[2])<w[4]/2)}
function build(){const rgk=G.rg||"lagos";let P=MKTS.places();sc=new THREE.Scene();sc.background=new THREE.Color(0x9cc6e3);sc.fog=new THREE.Fog(0x9cc6e3,90,170);
 sc.add(new THREE.HemisphereLight(0xffffff,0x8a7a60,.85));const dl=new THREE.DirectionalLight(0xfff1d8,.75);dl.position.set(-30,60,25);sc.add(dl);
 const add=(g,m,x,y,z,ry)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);if(ry)o.rotation.y=ry;sc.add(o);return o};
 const box=(w,h,d,c,x,y,z,ry)=>add(new THREE.BoxGeometry(w,h,d),c.isMaterial?c:L(c),x,y+h/2,z,ry);
 /* spread the city out: every place K times further apart (only on the map) */
 {const P0=P;P=Object.assign({},P0,{water:(P0.water||[]).map(w=>[w[0],w[1]*K,w[2]*K,w[3]*K,w[4]*K]),areas:(P0.areas||[]).map(a=>[a[0],a[1]*K,a[2]*K]),p:P0.p.map(p=>[p[0],p[1],p[2]*K,p[3]*K,p[4],p[5]])})}
 {const xs=P.p.map(p=>p[2]).concat((P.areas||[]).map(a=>a[1])),zs=P.p.map(p=>p[3]).concat((P.areas||[]).map(a=>a[2]));BX0=Math.min(...xs)-16;BX1=Math.max(...xs)+16;BZ0=Math.min(...zs)-16;BZ1=Math.max(...zs)+16;W=BX1-BX0;D=BZ1-BZ0}
 const CX=(BX0+BX1)/2,CZ=(BZ0+BZ1)/2;
 /* land, water with a sandy edge */
 add(new THREE.BoxGeometry(W+30,1,D+30),L(LAND[rgk]||0xa8b97c),CX,-.5,CZ);
 (P.water||[]).forEach(w=>{box(w[3]+2,.06,w[4]+2,0xe2d3a8,w[1],0,w[2]);box(w[3],.1,w[4],0x3d8fc6,w[1],.02,w[2])});
 /* district patches */
 const pal=[0xc9c1aa,0xbdb6a2,0xd3c7ad,0xc4b9a0,0xcfc6b6,0xbfb39a,0xd8cdb4];
 (P.areas||[]).forEach((a,i)=>{const m=box(28,.03,22,pal[i%pal.length],a[1],.01,a[2]);m.material.transparent=true;m.material.opacity=.45});
 /* a road grid every GS units, with bridges where a road crosses water (every other line) and roundabouts */
 const GS=16,road=L(0x6b6862),line=L(0xf2e6b0),bridgeM=L(0x9a958c),gx=[],gz=[];
 for(let x=Math.ceil(BX0/GS)*GS;x<=BX1;x+=GS)gx.push(x);for(let z=Math.ceil(BZ0/GS)*GS;z<=BZ1;z+=GS)gz.push(z);
 const runs=(fixed,from,to,vert,idx)=>{/* split a line into land runs and water runs */let st=from,wet=null;for(let t=from;t<=to+.01;t+=2){const w=vert?inWater(fixed,t,P):inWater(t,fixed,P),end=t>=to;if(wet===null)wet=w;if(w!==wet||end){const a0=st,a1=end?to:t,l=a1-a0;if(l>.5){const m=(a0+a1)/2;if(!wet){vert?box(1.6,.05,l,road,fixed,.04,m):box(l,.05,1.6,road,m,.04,fixed);vert?box(.1,.06,l,line,fixed,.05,m):box(l,.06,.1,line,m,.05,fixed)}else if(idx%2===0){vert?box(1.6,.4,l,bridgeM,fixed,.1,m):box(l,.4,1.6,bridgeM,m,.1,fixed)}}st=t;wet=w}}};
 gx.forEach((x,i)=>runs(x,BZ0,BZ1,1,i));gz.forEach((z,i)=>runs(z,BX0,BX1,0,i));
 gx.forEach((x,i)=>gz.forEach((z,j)=>{if((i+j)%3||inWater(x,z,P))return;add(new THREE.CylinderGeometry(1.5,1.5,.12,16),L(0x5fa04e),x,.08,z);const r=add(new THREE.TorusGeometry(1.9,.45,4,18),road,x,.06,z);r.rotation.x=Math.PI/2}));
 /* short roads from every place and district to the nearest grid line */
 const near0=(v,arr)=>arr.reduce((b,c)=>Math.abs(c-v)<Math.abs(b-v)?c:b,arr[0]);
 P.p.map(p=>[p[2],p[3]]).concat((P.areas||[]).map(a=>[a[1],a[2]])).forEach(([x,z])=>{const lx=near0(x,gx),lz=near0(z,gz);
  if(Math.abs(lx-x)<Math.abs(lz-z)){const l=Math.abs(lx-x);if(l>1&&!inWater((x+lx)/2,z,P))box(l,.05,1.1,road,(x+lx)/2,.035,z)}else{const l=Math.abs(lz-z);if(l>1&&!inWater(x,(z+lz)/2,P))box(1.1,.05,l,road,x,.035,(z+lz)/2)}});
 /* city blocks: buildings on neat plots, denser near the districts; trees fill the gaps */
 const nearP=(x,z)=>P.p.some(p=>Math.hypot(x-p[2],z-p[3])<5),onRoad=(x,z)=>gx.some(g=>Math.abs(x-g)<2.2)||gz.some(g=>Math.abs(z-g)<2.2);
 const dA=(x,z)=>Math.min(...(P.areas||[[0,0,0]]).map(a=>Math.hypot(x-a[1],z-a[2])));
 const spots=[],tr=[];for(let x=BX0+2;x<BX1-1;x+=4)for(let z=BZ0+2;z<BZ1-1;z+=4){if(onRoad(x,z)||inWater(x,z,P)||inWater(x+1.5,z,P)||inWater(x,z+1.5,P)||nearP(x,z))continue;const d=dA(x,z),pr=d<24?.85:d<42?.5:.18;if(Math.random()<pr)spots.push([x,z,d]);else if(Math.random()<.55)tr.push([x+rnd(-1,1),z+rnd(-1,1)])}
 const bg=new THREE.BoxGeometry(1,1,1),bm=new THREE.MeshLambertMaterial({color:0xffffff}),IM=new THREE.InstancedMesh(bg,bm,spots.length),PAD=new THREE.InstancedMesh(bg,L(0xe9e2cf),spots.length),M4=new THREE.Matrix4(),Q=new THREE.Quaternion(),Y=new THREE.Vector3(0,1,0),col=new THREE.Color();
 const roofs=rgk==="kano"?[0xc98f63,0xd6a77a,0xb9805a,0xe0b98e]:[0xe8dcc8,0xc86b4a,0x9fb7c4,0xe3c58f,0xd9a35f,0xb4c49a,0xa8a0c9,0x8d8a83];
 spots.forEach(([x,z,d],i)=>{const tall=rgk!=="kano"&&d<14&&Math.random()<.18,h=rgk==="kano"?rnd(.7,1.5):tall?rnd(5,9):rnd(1,d<24?3:1.8),w=rnd(2.2,3.2),dd=rnd(2.2,3.2);Q.identity();
  M4.compose(new THREE.Vector3(x,h/2,z),Q,new THREE.Vector3(w,h,dd));IM.setMatrixAt(i,M4);IM.setColorAt(i,col.setHex(roofs[i%roofs.length]));M4.compose(new THREE.Vector3(x,.02,z),Q,new THREE.Vector3(3.4,.04,3.4));PAD.setMatrixAt(i,M4)});sc.add(PAD,IM);
 const TI=new THREE.InstancedMesh(new THREE.ConeGeometry(.8,2,6),L(rgk==="kano"?0x7c8f4a:0x3f7d3a),tr.length);tr.forEach(([x,z],i)=>{const s=rnd(.7,1.3);M4.compose(new THREE.Vector3(x,.8*s,z),Q.identity(),new THREE.Vector3(s,s,s));TI.setMatrixAt(i,M4)});sc.add(TI);
 /* billboards along the main roads: spaces kept for advertising later (not sold yet) */
 {const c=document.createElement("canvas");c.width=256;c.height=128;const q=c.getContext("2d");q.fillStyle="#ffffff";q.fillRect(0,0,256,128);q.fillStyle="#008751";q.fillRect(0,0,256,30);q.fillRect(0,98,256,30);
  q.fillStyle="#fff";q.font="bold 20px sans-serif";q.textAlign="center";q.fillText("NAIJA HUSTLE",128,22);q.fillStyle="#008751";q.font="bold 30px sans-serif";q.fillText("AD SPACE",128,74);q.fillStyle="#fff";q.font="15px sans-serif";q.fillText("coming soon",128,119);
  const bmM=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)});let n=0;
  gx.forEach((x,i)=>gz.forEach((z,j)=>{if((i*3+j)%4!==1||n>=16)return;const bx=x+2.6,bz=z+2.6;if(inWater(bx,bz,P)||nearP(bx,bz))return;n++;box(.18,2.4,.18,0x555555,bx,0,bz);const pnl=add(new THREE.BoxGeometry(3.2,1.6,.12),bmM,bx,3,bz);pnl.rotation.y=Math.PI/4}))}
 /* landmarks */
 pins=[];P.p.forEach(p=>{/* each landmark is built around 0,0 in its own group, then placed and scaled down to fit the miniature */
  const g=new THREE.Group(),sc0=sc;g.position.set(p[2],0,p[3]);if(p[1]!=="bridge")g.scale.setScalar(.9*({hospital:1.6,hotel:1.3,showroom:1.4,furn:1.4,carwash:1.5,cafe:1.5,bank:1.3}[p[1]]||1));sc0.add(g);
  const add2=(gg,m,x,y,z,ry)=>{const o=new THREE.Mesh(gg,m);o.position.set(x,y,z);if(ry)o.rotation.y=ry;g.add(o);return o},box2=(w,h,d,c,x,y,z,ry)=>add2(new THREE.BoxGeometry(w,h,d),c.isMaterial?c:L(c),x,y+h/2,z,ry);
  model(p[1],0,0,box2,add2,P,p[2],p[3]);pins.push({n:p[0],k:p[1],x:p[2],z:p[3],note:p[4],go:p[5]})});
 (P.areas||[]).forEach(a=>pins.push({area:1,n:a[0],x:a[1],z:a[2]}));
 /* home: the district that matches where you live, else the first one */
 const ra=(typeof rg==="function"?rg().a:"")||"",ha=(P.areas||[]).find(a=>ra.toLowerCase().includes(a[0].toLowerCase().split(" ")[0]))||(P.areas||[])[0]||["",0,0];
 home={n:"Home",k:"home",x:ha[1]+2.5,z:ha[2]+2,note:"Your street, where you live"+(ra?": "+ra:""),go:"home"};box(2.2,1.8,2.2,0x7e57c2,home.x,0,home.z);add(new THREE.ConeGeometry(1.8,1.2,4),L(0x5e35b1),home.x,2.4,home.z,Math.PI/4);
 /* a tall purple beacon so you can always spot home */
 add(new THREE.CylinderGeometry(.18,.18,7,8),new THREE.MeshBasicMaterial({color:0xb388ff,transparent:true,opacity:.75}),home.x,6.5,home.z);pins.push(home);
 /* your company office, when you rent one */
 if(G.su&&G.su.off&&typeof SU!=="undefined"){const hp=SU.HQ.pos().map(v=>v*K);box(2.2,3,2.2,0x263238,hp[0],0,hp[1]);box(2.24,.3,2.24,0x7bd88f,hp[0],3,hp[1]);pins.push({n:G.su.n+" HQ",k:"hq",ic:"🏢",x:hp[0],z:hp[1],note:"Your company office",go:"hq"})}
 /* the places on your street, in a ring around your home pin (shown when zoomed in) */
 if(typeof TRAVEL!=="undefined")TRAVEL.SPOTS.forEach((s,i,A)=>{const a=i/A.length*Math.PI*2;pins.push({n:s[2],k:"street",st:s[0],ic:s[1],x:home.x+Math.cos(a)*3.6,z:home.z+Math.sin(a)*3.6,note:"On your street"+(s[3]?" · "+s[3]:"")})});
 built=rgk+"|"+(G.su&&G.su.off?G.su.n:"")}
function model(k,x,z,box,add,P,ax,az){
 switch(k){
 case"market":for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++)box(1,.5,1,[0xe53935,0x1e88e5,0xfdd835,0x43a047,0xfb8c00][(i+j+9)%5],x+i*1.15,0,z+j*1.15);break;
 case"bridge":{const w=(P.water||[]).find(w=>Math.abs(ax-w[1])<w[3]/2+2&&Math.abs(az-w[2])<w[4]/2+3);const l=w?w[4]+4:10,cz=w?w[2]-az:0;box(1.1,.25,l,0xb0aaa0,x,.55,cz);for(let t=-l/2+1;t<l/2;t+=2.2)box(.25,.6,.25,0x8d8780,x,0,cz+t);break}
 case"theatre":add(new THREE.CylinderGeometry(2.2,2.4,1.1,18),L(0xe0e0e0),x,.55,z);add(new THREE.ConeGeometry(2.5,.7,18),L(0x8e3b46),x,1.45,z);break;
 case"square":box(5,.05,4,0xe6dcc6,x,0,z);box(.12,2.4,.12,0x555555,x,0,z);box(.8,.5,.04,0x2e7d32,x+.45,2,z);break;
 case"park":box(5,.05,4,0x6fbf4e,x,0,z);for(let i=0;i<6;i++)add(new THREE.SphereGeometry(.6,8,6),L(0x2e7d32),x+rnd(-2,2),.7,z+rnd(-1.5,1.5));break;
 case"beach":box(6,.05,1.8,0xf1dfae,x,0,z);[0xe53935,0xfdd835,0x1e88e5].forEach((cl,i)=>{box(.08,1,.08,0x999999,x-2+i*2,0,z);add(new THREE.ConeGeometry(.6,.35,8),L(cl),x-2+i*2,1.05,z)});break;
 case"stadium":{const r=add(new THREE.TorusGeometry(2.4,.55,6,22),L(0xd7d7d7),x,.5,z);r.rotation.x=Math.PI/2;r.scale.set(1,1.35,1);box(2.6,.04,3.6,0x4caf50,x,0,z);break}
 case"uni":for(let i=0;i<4;i++)box(1.5,1+(i%2),1.1,0xd7ccc8,x+(i%2)*2-1,0,z+(i>>1)*1.8-.9);box(.7,3.4,.7,0xbcaaa4,x+2.2,0,z);break;
 case"airport":box(9,.04,1.2,0x555555,x,0,z);box(3,.9,1.6,0xe0e0e0,x,0,z-2);box(1.8,.2,.4,0xffffff,x-2,.25,z);box(.4,.1,1.8,0xffffff,x-2,.3,z);break;
 case"hospital":box(4,2.2,3,0xf5f5f5,x,0,z);box(4.04,.25,3.04,0x0f766e,x,2.2,z);box(2.6,.12,.8,0xd32f2f,x,2.45,z);box(.8,.12,2.6,0xd32f2f,x,2.45,z);[[0,3.6],[0,3.6]].slice(0,1).forEach(()=>{box(1.6,.5,.15,0xd32f2f,x,3.4,z);box(.5,1.6,.15,0xd32f2f,x,2.95,z)});break;
 case"bank":box(2.6,1.5,2,0xfafafa,x,0,z);for(let i=0;i<4;i++)box(.2,1.5,.2,0xe0e0e0,x-1+i*.66,0,z+1.05);box(2.8,.3,2.2,0x1f6f5c,x,1.5,z);break;
 case"hotel":box(2.4,3.4,2,0xd7c49e,x,0,z);for(let i=0;i<4;i++)box(2.42,.12,2.02,0x5b8dd6,x,.6+i*.7,z);break;
 case"furn":box(3.2,1.2,2.2,0xf5f1ea,x,0,z);box(3.22,.3,2.22,0x00704a,x,1.2,z);box(1,.5,.5,0x00704a,x+.9,0,z+1.35);break;
 case"showroom":box(3.4,1.1,2.2,0xb3e5fc,x,0,z);box(3.42,.25,2.22,0xe53935,x,1.1,z);box(.8,.35,.5,0xc62828,x-.6,0,z+1.4);break;
 case"carwash":box(3.4,.2,2.6,0x1e88e5,x,1.5,z);[-1.5,1.5].forEach(d=>{box(.2,1.5,.2,0x1565c0,x+d,0,z+1.1);box(.2,1.5,.2,0x1565c0,x+d,0,z-1.1)});box(1.1,.5,.6,0xfdd835,x,0,z);add(new THREE.SphereGeometry(.35,8,6),L(0xffffff),x-.5,.7,z+.4);add(new THREE.SphereGeometry(.3,8,6),L(0xe3f2fd),x+.3,.8,z+.3);break;
 case"cafe":box(2.6,1.3,2,0x6d4c41,x,0,z);box(2.7,.25,2.1,0xffcc80,x,1.3,z);add(new THREE.ConeGeometry(1,.45,10),L(0xffb300),x+2,1.2,z+.8);add(new THREE.CylinderGeometry(.04,.04,1.2,6),L(0x555555),x+2,.6,z+.8);break;
 case"studio":box(3.4,2,2.6,0x212121,x,0,z);box(3.44,.3,2.64,0xffd54f,x,2,z);box(1.2,.5,.1,0xffffff,x,1.2,z+1.32);break;
 case"govt":box(3.2,1.3,2,0xfafafa,x,0,z);add(new THREE.SphereGeometry(.8,12,8,0,Math.PI*2,0,Math.PI/2),L(0x2e7d32),x,1.3,z);break;
 case"industry":for(let i=0;i<3;i++)box(1.8,.9,1.4,0x90a4ae,x+i*2-2,0,z);box(.3,2.6,.3,0x6d4c41,x+2.6,0,z-1);break;
 case"rock":{const m=add(new THREE.SphereGeometry(2.8,14,10),L(0x8a8178),x,0,z);m.scale.set(1.2,.9,1);break}
 case"mosque":box(2.6,1.2,2.6,0xf5f5f5,x,0,z);add(new THREE.SphereGeometry(1,14,10,0,Math.PI*2,0,Math.PI/2),L(0xd4af37),x,1.2,z);[-1.5,1.5].forEach(d=>{box(.3,3,.3,0xf5f5f5,x+d,0,z-1.5);add(new THREE.ConeGeometry(.25,.6,8),L(0xd4af37),x+d,3.3,z-1.5)});break;
 case"church":box(2.2,1.5,3,0xeeeeee,x,0,z);box(.8,3.2,.8,0xeeeeee,x,0,z-1.6);add(new THREE.ConeGeometry(.6,1.4,4),L(0x5c6bc0),x,3.9,z-1.6);break;
 case"palace":box(5,.6,4,0xb5651d,x,0,z);box(2.6,1.4,1.8,0xc97a3a,x,0,z);box(.6,.5,.6,0x7c2d12,x-1,1.4,z);box(.6,.5,.6,0x7c2d12,x+1,1.4,z);break;
 case"dye":for(let i=0;i<6;i++)add(new THREE.CylinderGeometry(.35,.35,.08,12),L(i%2?0x1a237e:0x283593),x+(i%3)*.9-.9,.05,z+(i>>2?.9:-.2));break;
 case"museum":box(2.8,1.2,2,0xd7c4a3,x,0,z);for(let i=0;i<4;i++)box(.18,1.2,.18,0xf5f5f5,x-1.1+i*.73,0,z+1.1);break;
 case"wall":box(7,.9,.6,0xb5651d,x,0,z);box(1.2,1.4,.8,0x8d4a18,x,0,z);break;
 case"mall":box(3.6,1.3,2.6,0xeceff1,x,0,z);box(3.62,.3,2.62,0xe53935,x,1,z);break;
 case"tower":box(1.2,5.5,1.2,0xcfd8dc,x,0,z);break;
 case"hall":box(3,1.4,2,0xe0d2b4,x,0,z);for(let i=0;i<5;i++)box(.16,1.4,.16,0xffffff,x-1.2+i*.6,0,z+1.05);break;
 case"junction":{const r=add(new THREE.TorusGeometry(1.6,.3,6,20),L(0x6b6862),x,.05,z);r.rotation.x=Math.PI/2;break}
 default:box(1.5,1.5,1.5,0xcccccc,x,0,z)}}

/* ---------- labels, camera, gestures ---------- */
function labels(){lab.innerHTML=pins.map((p,i)=>p.area?'<div class="ar" data-i="'+i+'">'+p.n+"</div>":'<div class="pin'+(p.k==="home"?" me":p.go==="market"?" mk":p.st?" st":p.k==="hospital"?" hosp":"")+'" data-i="'+i+'">'+(p.ic||(p.k==="home"?"🏠":ICON[p.k]||"📌"))+" "+p.n+"</div>").join("");
 lab.querySelectorAll(".pin").forEach(el=>el.addEventListener("click",e=>{e.stopPropagation();pick(pins[+el.dataset.i])}));svg=null}
const V=new THREE.Vector3();
/* labels spread out over the screen: each label is pushed away from the others (and pulled gently back
   to its place), and a thin line joins it to the dot that marks the real spot */
let svg=null;
function place(){const w=ov.clientWidth,h=ov.clientHeight,zoomed=dist<34,L=[];
 if(!svg){svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("class","ll");lab.prepend(svg)}
 lab.querySelectorAll(".pin,.ar").forEach(el=>{const p=pins[+el.dataset.i];V.set(p.x,p.area?.2:p.k==="home"?2.6:2.2,p.z).project(camM);const vis=V.z<1&&Math.abs(V.x)<1.15&&Math.abs(V.y)<1.15&&(!p.st||dist<50);
  if(!vis){el.style.display="none";p._lx=null;return}el.style.display="block";
  if(!p._w||p._fs!==zoomed){el.style.fontSize=(p.area?11:zoomed?12:10.5)+"px";p._fs=zoomed;p._w=el.offsetWidth||80;p._h=el.offsetHeight||20}
  const ax=(V.x+1)/2*w,ay=(1-V.y)/2*h;if(p._lx==null||Math.abs(p._ax-ax)>40||Math.abs(p._ay-ay)>40){p._lx=ax;p._ly=ay-6}p._ax=ax;p._ay=ay;L.push({el,p,ax,ay,bw:p._w+6,bh:p._h+5})});
 /* a few rounds of pushing apart, warm-started from the last frame so labels don't jump */
 for(let it=0;it<32;it++){for(let a=0;a<L.length;a++)for(let b=a+1;b<L.length;b++){const A=L[a].p,B=L[b].p,dx=B._lx-A._lx,dy=B._ly-A._ly,ox=(L[a].bw+L[b].bw)/2-Math.abs(dx),oy=(L[a].bh+L[b].bh)/2-Math.abs(dy);
   if(ox>0&&oy>0){const wa=L[a].p.area?1:rank(A)<=2?.2:.5,wb=L[b].p.area?1:rank(B)<=2?.2:.5;if(ox<oy*1.6){const s=(dx>=0?1:-1)*ox/2;A._lx-=s*wa/(wa+wb)*2;B._lx+=s*wb/(wa+wb)*2}else{const s=(dy>=0?1:-1)*oy/2;A._ly-=s*wa/(wa+wb)*2;B._ly+=s*wb/(wa+wb)*2}}}
  L.forEach(o=>{const p=o.p;p._lx+=(o.ax-p._lx)*.04;p._ly+=(o.ay-6-p._ly)*.04;p._lx=Math.max(o.bw/2+2,Math.min(w-o.bw/2-2,p._lx));p._ly=Math.max(64+o.bh,Math.min(h-8,p._ly))})}
 let lines="";L.forEach(o=>{const p=o.p;o.el.style.left=p._lx+"px";o.el.style.top=p._ly+"px";const far=Math.hypot(p._lx-o.ax,p._ly-6-o.ay)>14;o.el.classList.toggle("moved",far);
  if(!p.area){if(far)lines+='<line x1="'+o.ax.toFixed(1)+'" y1="'+o.ay.toFixed(1)+'" x2="'+p._lx.toFixed(1)+'" y2="'+(p._ly-2).toFixed(1)+'"/>';lines+='<circle cx="'+o.ax.toFixed(1)+'" cy="'+o.ay.toFixed(1)+'" r="3.2"'+(p.k==="home"?' class="h"':p.k==="hospital"?' class="r"':'')+'/>';o.el.style.zIndex=rank(p)<=2?3:1}});
 svg.setAttribute("width",w);svg.setAttribute("height",h);svg.innerHTML=lines}
function rank(p){return p.k==="home"?0:p.k==="hq"?1:p.go==="market"?2:p.k==="hospital"?3:p.area?9:p.st?6:p.go?4:5}
function camSet(){const cy=Math.sin(pitch)*dist,cr=Math.cos(pitch)*dist;camM.position.set(tgt.x+Math.sin(yaw0)*cr,cy,tgt.z+Math.cos(yaw0)*cr);camM.lookAt(tgt.x,0,tgt.z)}
function frame(){raf=requestAnimationFrame(frame);camSet();if(sc.fog){sc.fog.near=dist*1.1;sc.fog.far=dist*2.2+60}R2.render(sc,camM);place()}
function resize(){const w=ov.clientWidth,h=ov.clientHeight;R2.setSize(w,h,false);camM.aspect=w/h;camM.updateProjectionMatrix()}
function gestures(){const pts=new Map();let last=null,moved=0;
 const pan=(dx,dy)=>{const k=dist/ov.clientHeight*1.15,c=Math.cos(yaw0),s=Math.sin(yaw0);tgt.x-=(dx*c+dy*s*1.25)*k;tgt.z-=(-dx*s+dy*c*1.25)*k;tgt.x=Math.max(BX0,Math.min(BX1,tgt.x));tgt.z=Math.max(BZ0,Math.min(BZ1,tgt.z))};
 cv.addEventListener("pointerdown",e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=0;last=null});
 cv.addEventListener("pointermove",e=>{if(!pts.has(e.pointerId))return;const o=pts.get(e.pointerId),dx=e.clientX-o.x,dy=e.clientY-o.y;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});moved+=Math.abs(dx)+Math.abs(dy);
  if(pts.size===1)pan(dx,dy);else if(pts.size===2){const[a,b]=[...pts.values()],d=Math.hypot(a.x-b.x,a.y-b.y),ang=Math.atan2(b.y-a.y,b.x-a.x);if(last){dist=Math.max(14,Math.min(520,dist*last.d/d));yaw0+=ang-last.a}last={d,a:ang}}});
 const up=e=>{pts.delete(e.pointerId);last=null;if(pts.size===0&&moved<8){card.style.display="none";sel=null;lab.querySelectorAll(".pin.sel").forEach(x=>x.classList.remove("sel"))}};
 cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
 cv.addEventListener("wheel",e=>{e.preventDefault();dist=Math.max(14,Math.min(520,dist*(e.deltaY>0?1.1:.9)))},{passive:false})}

/* ---------- tapping a place ---------- */
function pick(p){sel=p;lab.querySelectorAll(".pin").forEach(el=>el.classList.toggle("sel",pins[+el.dataset.i]===p));tgt.x=p.x;tgt.z=p.z+2;
 const here=(p.st&&MODE===p.st)||(p.k==="home"&&MODE==="home")||(p.go==="market"&&MODE==="island");let go="";
 if(here)go='<button disabled>📍 You are here</button>';
 else if(p.go==="market")go='<button class="go" data-a="mkt">🚌 Go there by bus</button>';
 else if(p.go==="home")go=MODE==="island"?'<button class="go" data-a="mkt">🚌 Ride home</button>':MODE==="home"?'<button disabled>📍 You are home</button>':'<button class="go" data-a="gohome">🏠 Go home</button>';
 else if(p.go==="hq")go=MODE==="hq"?'<button disabled>📍 You are here</button>':'<button class="go" data-a="hq">🏢 Go to the office</button>';
 else if(p.go==="bank")go=MODE==="bank"?'<button disabled>📍 You are here</button>':'<button class="go" data-a="bank">🏦 Go to the bank</button>';
 else if(p.k==="uni")go='<button class="go" data-a="uni">🎓 Visit the campus</button>';
 else if(p.go&&p.go.indexOf("pl:")===0)go=MODE===p.go.slice(3)?'<button disabled>📍 You are here</button>':'<button class="go" data-a="pl">🚶🏾 Go there</button>';
 else if(p.st)go='<button class="go" data-a="st">🚶🏾 Go there</button>';
 else if(p.k==="airport")go=MODE==="airport"?'<button disabled>📍 You are here</button>':'<button class="go" data-a="air">✈️ Go to the airport</button>';
 else if(typeof LMK!=="undefined"&&LMK.KIND[p.k])go=MODE==="lmk"&&LMK.at&&LMK.at.n===p.n?'<button disabled>📍 You are here</button>':'<button class="go" data-a="lm">📍 Visit</button>';
 else go='<button disabled>Not open to visit yet</button>';
 card.innerHTML="<h4>"+(p.ic||(p.k==="home"?"🏠":ICON[p.k]||"📌"))+" "+p.n+"</h4><p>"+p.note+(p.go||p.st||p.k==="airport"||p.k==="uni"||(typeof LMK!=="undefined"&&LMK.KIND[p.k])?"":"<br><small>You can see it on the map. Visiting it comes in a later update.</small>")+'</p>'+(p.k==="home"&&typeof TRAVEL!=="undefined"?'<button class="sgt" data-t="1" style="margin:2px 0 4px;background:none;border:0;color:inherit;font-weight:700;padding:4px 0">🛣️ Places on your street ▾</button><div class="sg" style="display:none">'+TRAVEL.SPOTS.map(s=>'<button data-a="st" data-k="'+s[0]+'"'+(MODE===s[0]?' disabled':'')+'>'+s[1]+' '+s[2]+'</button>').join('')+'</div>':'')+'<div class="rw">'+go+'<button data-a="x">Close</button></div>';card.style.display="block";
 {const tg=card.querySelector(".sgt");if(tg)tg.onclick=()=>{const g=card.querySelector(".sg"),op=g.style.display==="none";g.style.display=op?"":"none";tg.textContent="🛣️ Places on your street "+(op?"▴":"▾")}}
 card.querySelectorAll("button[data-a]").forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a==="x"){card.style.display="none";return}
  close();if(a==="mkt"){if(typeof TRANS!=="undefined"){if(MODE==="island"){cur={fn:TRANS.stopView};draw()}else TRANS.offer("island")}}
  else if(a==="lm"){if(typeof LMK!=="undefined")LMK.trip(p)}
  else if(a==="hq"){if(typeof SU!=="undefined")SU.HQ.trip()}
  else if(a==="bank"){if(typeof TRAVEL!=="undefined")TRAVEL.go("bank")}
  else if(a==="uni"){if(typeof UNI!=="undefined")UNI.trip(p.n,p.x,p.z)}
  else if(a==="pl"){if(typeof PLC!=="undefined")PLC.trip(p.go.slice(3))}
  else if(a==="st"){if(typeof TRAVEL!=="undefined")TRAVEL.go(b.dataset.k||p.st)}
  else if(a==="air"){if(typeof AIR!=="undefined")AIR.trip()}
  else if(a==="gohome"){if(typeof TRAVEL!=="undefined")TRAVEL.go("home");else if(typeof MAP!=="undefined")MAP.go("home")}
  else if(a==="home"){if(MODE!=="out"&&MODE!=="island"&&typeof exitInt==="function")exitInt()}})}

function open(){if(on)return;if(typeof ACTV!=="undefined"&&ACTV){toast("Finish what you're doing first.");return}if(typeof MKTS==="undefined")return;
 if(!ov){css();ov=document.createElement("div");ov.id="cmap";ov.innerHTML='<canvas></canvas><div class="lb"></div><div class="tb"><div class="tt"></div><button class="bt" data-a="home" aria-label="Find my home">🏠</button><button class="bt" data-a="all" aria-label="Whole city">⤢</button><button class="bt" data-a="turn" aria-label="Turn the map">⟲</button><button class="bt" data-a="list" aria-label="Places list">📋</button><button class="bt" data-a="x" aria-label="Close map">✕</button></div><div class="cd"></div><div class="hint">Drag to move · pinch to zoom · tap a place</div>';
  document.body.appendChild(ov);cv=ov.querySelector("canvas");lab=ov.querySelector(".lb");card=ov.querySelector(".cd");gestures();
  ov.querySelector(".tb").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const a=b.dataset.a;if(a==="x")close();else if(a==="all")fitAll();else if(a==="home"&&home){tgt={x:home.x,z:home.z};dist=Math.min(dist,40);pick(home)}else if(a==="turn")yaw0+=Math.PI/4;else if(a==="list"){close();if(typeof MAP!=="undefined"&&MAP.open)MAP.open()}});
  addEventListener("resize",()=>{if(on)resize()})}
 ov.style.display="block";on=true;
 if(!R2){R2=new THREE.WebGLRenderer({canvas:cv,antialias:true});R2.setPixelRatio(Math.min(2,devicePixelRatio||1));camM=new THREE.PerspectiveCamera(38,1,.5,400)}
 if(built!==(G.rg||"lagos")+"|"+(G.su&&G.su.off?G.su.n:""))build();
 ov.querySelector(".tt").innerHTML="🗺️ "+(typeof rg==="function"?rg().n:"City")+"<small>"+MKTS.cur().mk+" and "+(pins.filter(p=>!p.area&&p.k!=="home").length-1)+" more places</small>";
 labels();card.style.display="none";resize();fitAll();/* open tilted over your neighbourhood (⤢ shows the whole city) */if(home){tgt={x:home.x,z:home.z+6};dist=Math.min(dist,78);pitch=.98;yaw0=0}
 const hn=ov.querySelector(".hint");hn.style.display="block";setTimeout(()=>{hn.style.display="none"},3500);
 cancelAnimationFrame(raf);frame()}
/* open spread out: every place on one screen, no pinching needed (portrait phones turn the map so its long side runs up) */
function fitAll(){const P=pins.filter(p=>!p.st);if(!P.length){dist=86;return}let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;P.forEach(p=>{x0=Math.min(x0,p.x);x1=Math.max(x1,p.x);z0=Math.min(z0,p.z);z1=Math.max(z1,p.z)});
 const asp=ov.clientWidth/Math.max(1,ov.clientHeight),sx=x1-x0+8,sz=z1-z0+8,turn=asp<1&&sx>sz*1.15;yaw0=turn?Math.PI/2:0;pitch=1.32;
 const across=turn?sz:sx,along=turn?sx:sz,fv=2*Math.tan(19*Math.PI/180);dist=Math.min(520,Math.max(40,Math.max(across/(fv*asp),along*Math.sin(pitch)/fv)*1.05));
 tgt={x:(x0+x1)/2,z:(z0+z1)/2}}
function close(){if(!on)return;on=false;ov.style.display="none";cancelAnimationFrame(raf)}
return{open,close,get on(){return on},get pins(){return pins}}})();
