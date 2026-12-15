/* Naija Hustle · street life: city transport styles, waypoint traffic, pedestrians, roadside life, ambient sound.
   Loaded before the main script; everything here runs lazily after the scene exists. */
const STREET=(()=>{
/* ---------- 1. city transport identity (data, not scene code) ---------- */
const CITY={
 lagos:{ready:1,place:"Yaba",
  taxi:{body:0xf6b800,stripe:0x121212},danfo:{body:0xf2b705,stripe:0x121212},big:{body:0x1f5fae,stripe:0xd62828,roof:0xf2f2f2},
  keke:{body:0xf6b800,canopy:0x1e6b3a},okada:2,/* Yaba is inside the 2022 okada ban, so few bikes, mostly delivery riders */
  traffic:1,peds:1,mix:{outer:{danfo:5,big:1,keke:3,okada:1,car:1},inner:{car:4,taxi:3,danfo:2,okada:1}},
  sound:{rumble:.9,horn:1,chatter:.85,engines:1},
  calls:[["Oshodi! Oshodi! Enter with your change o!","Oshodi! Oshodi! Get in, have your change ready!"],["Ojuelegba, Obalende! Wole, wole!","Ojuelegba, Obalende! Get in, get in!"],["CMS! CMS! One chance remain!","CMS! CMS! One seat left!"],["Ikeja along! Shift body, make person siddon!","Ikeja along! Shift over so someone can sit!"]],
  shout:[["Oga, comot for road!","Sir, get off the road!"],["You wan die? Waka for side!","Do you want to die? Walk on the side!"],["Ah ah! Na road be this o!","Hey! This is a road!"]]},
 abuja:{ready:1,place:"Wuse",
  calls:[["Wuse! Berger! Enter with change!","Wuse! Berger! Get in, have your change ready!"],["Area 1, Garki! Shiga!","Area 1, Garki! Get in!"]],
  shout:[["Oga, shift for road!","Sir, move out of the road!"],["Abeg waka for side!","Please walk on the side!"]],taxi:{body:0x1e8449,stripe:0xffffff},danfo:{body:0x1e8449,stripe:0xffffff},big:{body:0x1e8449,stripe:0xffffff,roof:0xf2f2f2},
  keke:{body:0x1e8449,canopy:0xf2f2f2},okada:0,traffic:.6,peds:.55,mix:{outer:{big:2,danfo:2,car:3,taxi:2},inner:{car:5,taxi:3}},sound:{rumble:.6,horn:.25,chatter:.4,engines:.8}},
 ph:{ready:1,place:"D-Line",
  calls:[["Mile One! Rumuokoro! Enter with change!","Mile One! Rumuokoro! Get in, have your change ready!"],["Garrison, Waterlines! Oya!","Garrison, Waterlines! Let's go!"]],
  shout:[["Bros, comot for road!","Bro, get off the road!"],["You wan make motor jam you?","Do you want a car to hit you?"]],taxi:{body:0x1f5fae,stripe:0xffffff},danfo:{body:0x1f5fae,stripe:0xffffff},big:{body:0x1f5fae,stripe:0xffffff,roof:0xf2f2f2},
  keke:{body:0x1f5fae,canopy:0xf2f2f2},okada:2,traffic:.85,peds:.8,mix:{outer:{danfo:3,keke:3,okada:2,car:2},inner:{car:4,taxi:3,danfo:1}},sound:{rumble:.8,horn:.6,chatter:.8,engines:1}},
 /* Kano: kekes (Adaidaita Sahu) and okadas everywhere, few danfos, cream and green paint */
 kano:{ready:1,place:"Sabon Gari",taxi:{body:0xf2efe6,stripe:0x1e6b3a},danfo:{body:0xf2efe6,stripe:0x1e6b3a},big:{body:0x1e6b3a,stripe:0xf2efe6,roof:0xf2f2f2},
  keke:{body:0xf2c200,canopy:0x1e6b3a},okada:3,traffic:.85,peds:.85,mix:{outer:{keke:7,okada:6,danfo:1,car:1},inner:{keke:5,okada:4,car:2,taxi:1}},sound:{rumble:.7,horn:.7,chatter:.75,engines:1},
  calls:[["Sabon Gari! Kofar Nassarawa! Shiga!","Sabon Gari! Kofar Nassarawa! Get in!"],["Kurmi, Kofar Mata! Mu je!","Kurmi, Kofar Mata! Let's go!"]],
  shout:[["Bawan Allah, ka matsa!","Please, move aside!"],["Kai! Waka for side!","Hey! Walk on the side!"]]},
 /* Enugu: blue and yellow taxis and buses on the hilly roads */
 enugu:{ready:1,place:"Ogui",taxi:{body:0x1f5fae,stripe:0xf6d34a},danfo:{body:0x1f5fae,stripe:0xf6d34a},big:{body:0x1f5fae,stripe:0xf6d34a,roof:0xf2f2f2},
  keke:{body:0xf6d34a,canopy:0x1f5fae},okada:1,traffic:.7,peds:.7,mix:{outer:{danfo:3,keke:3,car:3,okada:1},inner:{car:4,taxi:3,keke:1}},sound:{rumble:.7,horn:.5,chatter:.7,engines:.9},
  calls:[["Ogbete! Main Market! Bia, bia!","Ogbete! Main Market! Come, come!"],["Abakpa, Emene! Enter quick!","Abakpa, Emene! Get in quickly!"]],
  shout:[["Nwanne, comot for road!","Brother, get off the road!"],["Ehn! You no see motor?","Hey! Can't you see the car?"]]},
 /* Ibadan: rust-orange buses and plenty kekes and okadas */
 ibadan:{ready:1,place:"Bodija",taxi:{body:0xd35400,stripe:0x121212},danfo:{body:0xd35400,stripe:0x121212},big:{body:0xd35400,stripe:0xf2f2f2,roof:0xf2f2f2},
  keke:{body:0xd35400,canopy:0x1e6b3a},okada:2,traffic:.75,peds:.8,mix:{outer:{danfo:3,keke:3,okada:2,car:2},inner:{car:4,taxi:2,keke:1,okada:1}},sound:{rumble:.75,horn:.7,chatter:.8,engines:1},
  calls:[["Dugbe! Mokola! Wole pelu change!","Dugbe! Mokola! Get in with your change!"],["Iwo Road, Challenge! Wole wole!","Iwo Road, Challenge! Get in, get in!"]],
  shout:[["Eyin ti e n rin, e ya!","You walking there, move aside!"],["Ah! Road ni yi o!","Hey! This is a road!"]]}
};
const cfg=()=>CITY[G.rg]||null,isOn=()=>{const c=cfg();return !!(c&&c.ready)};
const rn=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
const TT=p=>typeof SOC!=="undefined"?SOC.t(p):p[0];

/* ---------- vertex-coloured mesh builder: one draw call per vehicle / prop set ---------- */
const VMAT=new THREE.MeshLambertMaterial({vertexColors:true});
function VB(){const parts=[],m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),s=new THREE.Vector3(),p=new THREE.Vector3();
 function add(geo,c,x,y,z,rx,ry,rz,sx,sy,sz){e.set(rx||0,ry||0,rz||0);q.setFromEuler(e);p.set(x,y,z);s.set(sx||1,sy||1,sz||1);m.compose(p,q,s);const g=geo.index?geo.toNonIndexed():geo;g.applyMatrix4(m);parts.push([g,new THREE.Color(c).convertSRGBToLinear()]);return api}
 const api={
  box:(w,h,d,c,x,y,z,rx,ry,rz)=>add(new THREE.BoxGeometry(w,h,d),c,x,y,z,rx,ry,rz),
  cylX:(r,len,c,x,y,z,seg)=>add(new THREE.CylinderGeometry(r,r,len,seg||10),c,x,y,z,0,0,Math.PI/2),
  cylZ:(r,len,c,x,y,z,seg)=>add(new THREE.CylinderGeometry(r,r,len,seg||10),c,x,y,z,Math.PI/2,0,0),
  cyl:(rt,rb,h,c,x,y,z,seg,rx,rz)=>add(new THREE.CylinderGeometry(rt,rb,h,seg||10),c,x,y,z,rx,0,rz),
  sph:(r,c,x,y,z,sx,sy,sz)=>add(new THREE.SphereGeometry(r,8,6),c,x,y,z,0,0,0,sx,sy,sz),
  wedge:(r,h,c,x,y,z,t0,tl)=>add(new THREE.CylinderGeometry(0,r,h,3,1,true,t0,tl),c,x,y,z),
  build(){let n=0;parts.forEach(([g])=>n+=g.attributes.position.count);const pos=new Float32Array(n*3),nor=new Float32Array(n*3),col=new Float32Array(n*3);let o=0;
   parts.forEach(([g,c])=>{const k=g.attributes.position.count;pos.set(g.attributes.position.array,o*3);nor.set(g.attributes.normal.array,o*3);for(let i=0;i<k;i++){col[(o+i)*3]=c.r;col[(o+i)*3+1]=c.g;col[(o+i)*3+2]=c.b}o+=k;g.dispose()});
   const G2=new THREE.BufferGeometry();G2.setAttribute("position",new THREE.BufferAttribute(pos,3));G2.setAttribute("normal",new THREE.BufferAttribute(nor,3));G2.setAttribute("color",new THREE.BufferAttribute(col,3));G2.computeBoundingSphere();return G2},
  mesh(cs){const me=new THREE.Mesh(api.build(),VMAT);me.castShadow=cs!==false;me.receiveShadow=true;return me}};
 return api}
const SKN=[0x4a2a1a,0x5c3521,0x6e4129,0x7f4c30,0x93603e],SHIRT=[0xf2ead8,0x1c2a4a,0x8e2c48,0xe07a1f,0x0b6b3a,0x5b2a86,0x2b2b2b,0xc4683f,0x4f8a8b];
/* small seated figure for drivers and riders (vehicles move fast, so a light figure reads fine) */
function rider(b,x,y,z,o){o=o||{};const sh=o.sh||pick(SHIRT),sk=o.sk||pick(SKN);b.box(.36,.5,.42,sh,x,y+.25,z,0,0,o.lean||0);b.sph(.13,sk,x+.04,y+.66,z,1,1.12,1);
 if(o.helmet)b.sph(.15,o.helmet,x+.02,y+.71,z,1.05,.9,1.05);else if(o.cap)b.box(.26,.07,.27,o.cap,x+.03,y+.77,z);
 if(o.arms!==false){b.box(.34,.1,.1,sh,x+.2,y+.36,z-.22);b.box(.34,.1,.1,sh,x+.2,y+.36,z+.22)}
 if(o.legs){b.box(.42,.13,.14,o.legs,x+.22,y-.02,z-.11);b.box(.42,.13,.14,o.legs,x+.22,y-.02,z+.11)}}
function wheels(b,xs,zs,r,w){xs.forEach(x=>zs.forEach(z=>{b.cylZ(r,w,0x151515,x,r,z,12);b.cylZ(r*.55,w+.02,0x9a9a9a,x,r,z,8)}))}
const GLASS=0x22303a,DARK=0x161616,CHROME=0xb8bcc0,LAMP=0xfff3c4,TAIL=0xc0392b;

/* ---------- 2. vehicle models (front faces +x, right/kerb side is +z) ---------- */
const MODELS={
 car(c){const b=VB(),L=4.2,Wd=1.72,col=c.col||pick([0xc9ccd0,0x1d1f22,0xf2f2f2,0x6b1e1e,0x203a5a,0x8a7a5a,0x9aa3a8,0x3d4a3f]);
  b.box(L,.55,Wd,col,0,.6,0);b.box(L-.15,.12,Wd-.06,shadeC(col,.8),0,.3,0);b.box(2.1,.5,Wd-.16,col,-.25,1.12,0);b.box(2.0,.4,Wd-.12,GLASS,-.25,1.12,0);b.box(1.92,.08,Wd-.18,col,-.25,1.39,0);
  b.box(.06,.42,Wd-.3,GLASS,.82,1.1,0,0,0,-.5);b.box(.06,.38,Wd-.3,GLASS,-1.33,1.1,0,0,0,.45);
  b.box(.12,.18,Wd-.1,CHROME,L/2,.5,0);b.box(.12,.18,Wd-.1,CHROME,-L/2,.5,0);[-.6,.6].forEach(z=>{b.box(.05,.13,.3,LAMP,L/2+.04,.7,z);b.box(.05,.12,.3,TAIL,-L/2-.04,.72,z)});
  wheels(b,[1.3,-1.3],[-.78,.78],.32,.22);if(!c.parked)rider(b,.05,.62,-.4,{arms:false});return{m:b.mesh(),L,Wd,sp:rn(64,74),nm:["Motor","Car"]}},
 taxi(c){const k=c.taxi,b=VB(),L=4.2,Wd=1.72;b.box(L,.55,Wd,k.body,0,.6,0);b.box(L+.01,.14,Wd+.01,k.stripe,0,.66,0);
  if(k.stripe===0x121212)for(let i=0;i<8;i++)b.box(.22,.07,Wd+.02,i%2?k.body:0x121212,-1.6+i*.42,.79,0);
  b.box(L-.15,.12,Wd-.06,shadeC(k.body,.75),0,.3,0);b.box(2.1,.5,Wd-.16,k.body,-.25,1.12,0);b.box(2.0,.4,Wd-.12,GLASS,-.25,1.12,0);b.box(1.92,.08,Wd-.18,k.body,-.25,1.39,0);
  b.box(.5,.16,.3,0xf4f4f4,-.25,1.51,0);b.box(.06,.42,Wd-.3,GLASS,.82,1.1,0,0,0,-.5);b.box(.06,.38,Wd-.3,GLASS,-1.33,1.1,0,0,0,.45);
  b.box(.12,.18,Wd-.1,DARK,L/2,.5,0);b.box(.12,.18,Wd-.1,DARK,-L/2,.5,0);[-.6,.6].forEach(z=>{b.box(.05,.13,.3,LAMP,L/2+.04,.7,z);b.box(.05,.12,.3,TAIL,-L/2-.04,.72,z)});
  wheels(b,[1.3,-1.3],[-.78,.78],.32,.22);rider(b,.05,.62,-.4,{arms:false});if(!c.noPax)rider(b,-.85,.62,.4,{arms:false});return{m:b.mesh(),L,Wd,sp:rn(62,72),nm:["Taxi","Taxi"]}},
 danfo(c){const k=c.danfo,b=VB(),L=4.6,Wd=1.86;
  b.box(L,1.0,Wd,k.body,0,.95,0);b.box(L-.25,.62,Wd-.04,k.body,-.1,1.76,0);b.box(L-.3,.08,Wd-.1,k.body,-.1,2.1,0);
  b.box(L+.01,.1,Wd+.01,k.stripe,0,.78,0);b.box(L+.01,.08,Wd+.01,k.stripe,0,1.32,0);
  b.box(L-.45,.4,Wd+.02,GLASS,-.18,1.72,0);for(let i=0;i<4;i++)b.box(.07,.42,Wd+.04,k.body,-1.85+i*.95,1.72,0);
  b.box(.08,.5,Wd-.2,GLASS,L/2-.08,1.65,0,0,0,-.18);b.box(.06,.2,Wd-.1,k.stripe,L/2+.02,.62,0);
  b.box(1.0,1.15,.04,0x1d1d1d,.6,1.18,Wd/2+.01);/* sliding door left open, kerb side */
  for(let i=0;i<4;i++)b.sph(.12,pick(SKN),-1.4+i*.8,1.78,pick([-.45,.4]));rider(b,1.55,.95,-.45,{arms:false});
  rider(b,.8,.62,Wd/2+.24,{sh:pick(SHIRT),arms:false});b.box(.1,.42,.1,pick(SHIRT),.95,1.25,Wd/2+.36);/* conductor hanging out of the door */
  b.box(2.6,.06,1.5,DARK,-.3,2.2,0);[-1.5,1.0].forEach(x=>[-.7,.7].forEach(z=>b.box(.05,.14,.05,DARK,x,2.17,z)));b.box(.8,.3,.6,pick([0x5a3b2a,0x2c3e66,0x8e2c48]),-.7,2.38,.2);b.box(.5,.22,.5,0x9a8a6a,.2,2.34,-.3);
  [-.6,.6].forEach(z=>{b.box(.05,.16,.28,LAMP,L/2+.04,.7,z);b.box(.05,.16,.2,TAIL,-L/2-.03,.8,z)});b.box(.1,.18,Wd-.1,DARK,-L/2,.48,0);
  wheels(b,[1.45,-1.45],[-.82,.82],.34,.24);return{m:b.mesh(),L,Wd,sp:rn(54,62),nm:["Danfo","Danfo"],door:.6}},
 big(c){const k=c.big,b=VB(),L=10.5,Wd=2.3;b.box(L,2.3,Wd,k.body,0,1.65,0);b.box(L-.1,.12,Wd-.1,k.roof,0,2.86,0);
  b.box(L+.01,.22,Wd+.01,k.stripe,0,.92,0);b.box(L-1.6,.78,Wd+.02,GLASS,-.55,2.08,0);for(let i=0;i<7;i++)b.box(.08,.8,Wd+.04,k.body,-4.7+i*1.3,2.08,0);
  b.box(.08,1.3,Wd-.2,GLASS,L/2-.02,1.95,0);b.box(.9,1.7,.04,0x24303a,3.6,1.45,Wd/2+.01);b.box(.9,1.7,.04,0x24303a,-1.2,1.45,Wd/2+.01);
  for(let i=0;i<6;i++)b.sph(.13,pick(SKN),-4+i*1.35,2.02,pick([-.6,.5]));rider(b,4.4,1.0,-.6,{arms:false});
  [-.8,.8].forEach(z=>{b.box(.05,.2,.35,LAMP,L/2+.03,.8,z);b.box(.05,.3,.2,TAIL,-L/2-.03,1.0,z)});
  wheels(b,[3.5,-3.3],[-1.0,1.0],.48,.3);return{m:b.mesh(),L,Wd,sp:rn(44,50),nm:["BRT bus","BRT bus"]}},
 keke(c,parked){const k=c.keke,b=VB(),L=2.65,Wd=1.32;b.box(1.9,.55,Wd,k.body,-.25,.55,0);b.box(.6,.75,Wd-.25,k.body,.95,.75,0,0,0,.25);b.box(.06,.5,Wd-.3,GLASS,1.18,1.42,0,0,0,-.25);
  b.box(2.3,.07,Wd+.1,k.canopy,-.1,1.88,0);[[1.05,-.55],[1.05,.55],[-1.2,-.6],[-1.2,.6]].forEach(([x,z])=>b.box(.05,1.3,.05,DARK,x,1.25,z));b.box(.04,.95,Wd,k.canopy,-1.22,1.4,0);
  b.box(.06,.25,Wd-.1,DARK,-.95,.95,0);b.box(.4,.4,Wd-.15,0x2a2a2a,-.85,.98,0);
  b.cylZ(.25,.12,0x151515,1.15,.25,0,10);wheels(b,[-.9],[-.62,.62],.25,.14);b.box(.05,.1,.18,LAMP,1.3,.95,0);
  if(!parked){rider(b,.45,.75,0,{arms:true});if(Math.random()<.75){rider(b,-.75,.78,-.32,{arms:false});rider(b,-.75,.78,.32,{arms:false})}}
  return{m:b.mesh(),L,Wd,sp:rn(38,46),nm:["Keke","Keke"]}},
 okada(c){const b=VB(),L=1.95,Wd=.75,del=Math.random()<.6,col=pick([0xb22222,0x1a1a1a,0x1f4e8c,0x6b6b6b]);
  b.cylZ(.3,.1,0x151515,.7,.3,0,12);b.cylZ(.3,.1,0x151515,-.7,.3,0,12);b.box(1.2,.12,.12,DARK,0,.5,0,0,0,.05);b.box(.45,.24,.3,col,.25,.72,0);b.box(.55,.1,.3,0x111111,-.2,.8,0);
  b.box(.05,.5,.05,CHROME,.62,.8,0,0,0,-.35);b.box(.05,.05,.6,DARK,.55,1.05,0);b.box(.08,.12,.14,LAMP,.72,.92,0);
  rider(b,-.15,.86,0,{helmet:pick([0x111111,0xd62828,0xf2f2f2]),legs:0x22283a,lean:-.15});
  if(del){b.box(.5,.45,.5,pick([0xe07a1f,0xd62828,0x1e8449]),-.62,1.12,0)}else if(Math.random()<.5)rider(b,-.55,.88,0,{legs:0x3f4a33});
  return{m:b.mesh(),L,Wd,sp:rn(68,78),nm:["Okada","Okada"]}}};
function shadeC(c,k){const r=((c>>16)&255)*k,g=((c>>8)&255)*k,b=(c&255)*k;return(Math.min(255,r)<<16)|(Math.min(255,g)<<8)|Math.min(255,b)}

/* ---------- 3. traffic: four 3 m lanes, waypoint loops, car-following, lights, bus stop ---------- */
const LANES=[{y:184.5,d:-1,outer:1},{y:214.5,d:-1},{y:246,d:1},{y:275,d:1,outer:1}];
const STOPX=318,STOPY=281;/* bus stop for east-bound danfos, in front of the shelter */
let built=0,active=0,oldV=null,oldVM=null,VEH=[],props=null,aud=null,cbub=null;
function wpick(mix){const ks=Object.keys(mix),tot=ks.reduce((a,k)=>a+mix[k],0);let r=Math.random()*tot;for(const k of ks){r-=mix[k];if(r<=0)return k}return ks[0]}
function buildTraffic(c){VEH.forEach(v=>v.mesh.parent&&v.mesh.parent.remove(v.mesh));VEH=[];
 LANES.forEach((ln,li)=>{const mix=ln.outer?c.mix.outer:c.mix.inner,n=Math.round(6*c.traffic);let x=ln.d>0?W+60:-60;
  for(let i=0;i<n;i++){let t=wpick(mix);if(t==="okada"&&!c.okada)t="car";const md=MODELS[t](c);md.m.visible=true;S3.add(md.m);
   const v={t,ln:li,y:ln.y,y0:ln.y,d:ln.d,L:md.L*10,w:md.L*10,h:md.Wd*10,sp:md.sp,cs:md.sp*.8,nm:md.nm,mesh:md.m,door:md.door,mv:1,act:true,done:Math.random()<.3,dw:0};
   x+=-ln.d*(v.L/2);v.x=x;x+=-ln.d*(v.L/2+rn(25,70));VEH.push(v)}});}
function ahead(v){let best=null,bg=1e9;for(const o of VEH){if(o===v||o.ln!==v.ln||!o.act)continue;const gp=v.d>0?(o.x-o.L/2)-(v.x+v.L/2):(v.x-v.L/2)-(o.x+o.L/2);if(gp>-v.L*.5&&gp<bg){bg=gp;best=o}}return[best,bg]}
let hornCD=0,shoutCD=0;
function traffic(dt){if(!active)return false;const ls=lc(),h=hr(),night=h<5.5||h>=22.5,red=ls>=14;
 for(const v of VEH){if(v.own)continue;
  if(!v.act){v.mesh.visible=false;if(!night&&Math.random()<dt*.2){respawn(v,night);v.act=true}continue}
  const front=v.x+v.d*v.L/2;let tgt=v.sp;const brake=d=>{/* target speed that stops within distance d (units) */tgt=Math.min(tgt,Math.max(0,Math.sqrt(Math.max(0,d)*2*90)))};
  const [o,gp]=ahead(v);if(o)brake(gp-6-(v.t==="okada"?0:3));
  const sl=v.d>0?160:200;if(red&&(v.d>0?front<=sl+1:front>=sl-1)&&Math.abs(front-sl)<70)brake(Math.abs(front-sl)-1);
  /* people in the lane ahead: the player, or anyone crossing */
  const halfW=v.h/2+6,chk=(px,py)=>{if(Math.abs(py-v.y)>halfW)return;const dd=(px-front)*v.d;if(dd>-v.L*.3&&dd<45)brake(dd-8)};
  if(MODE==="out"&&P.y>170&&P.y<290){const before=tgt;chk(P.x,P.y);if(tgt<before-5&&tgt<v.cs){v.honk=(v.honk||0)+dt;if(v.honk>.6&&hornCD<=0){hornCD=1.6;if(aud)aud.horn(v,1);if(shoutCD<=0&&cfg().shout){shoutCD=7;say(v,TT(pick(cfg().shout)),2.2)}}}else v.honk=0}
  N.forEach(n=>{if(!n.off&&n.y>170&&n.y<290)chk(n.x,n.y)});
  /* danfo pulls into the bus stop */
  if(v.t==="danfo"&&v.d>0&&v.ln===3&&!v.done&&front<STOPX+2&&front>STOPX-120){brake(STOPX-front);v.y+=(STOPY-v.y)*Math.min(1,dt*1.5);
   if(front>STOPX-4&&v.cs<4){v.dw+=dt;if(!v.called){v.called=1;board(v);if(Math.random()<.8)say(v,TT(pick(cfg().calls)),3)}if(v.dw>rn(5,7)){v.done=true;v.dw=0}}}
  else if(v.y!==v.y0)v.y+=(v.y0-v.y)*Math.min(1,dt*1.2);
  const acc=tgt>v.cs?32:140;v.cs+=Math.max(-acc*dt,Math.min(acc*dt,tgt-v.cs));if(v.cs<0)v.cs=0;v.x+=v.d*v.cs*dt;v.mv=v.cs>3;
  v.ry=(v.y-v.y0)*-.01*v.d;
  /* loop: leave one end, re-enter the other behind the last car in the lane */
  if((v.d>0&&v.x-v.L/2>W+90)||(v.d<0&&v.x+v.L/2<-90))respawn(v,night);
  v.mesh.visible=v.act}
 hornCD-=dt;shoutCD-=dt;
 /* Lagos: people honk when stuck at red, and at random */
 if(aud&&cfg()&&hornCD<=0&&Math.random()<dt*cfg().sound.horn*(red?.9:.35)){const q=VEH.filter(v=>v.act);if(q.length){aud.horn(pick(q),0);hornCD=rn(.8,2.5)}}
 return true}
function respawn(v,night){let back=v.d>0?-60:W+60;for(const q of VEH)if(q!==v&&q.ln===v.ln&&q.act)back=v.d>0?Math.min(back,q.x-q.L/2):Math.max(back,q.x+q.L/2);
 v.x=back-v.d*(v.L/2+rn(20,80));v.cs=v.sp*.9;v.done=Math.random()<.3;v.called=0;v.dw=0;v.y=v.y0;v.act=!(night&&Math.random()<.5)}
function say(v,txt,sec){if(cbub){cbub.until=1}const who={g:{position:new THREE.Vector3()}},b=bubble(who,txt);b.until=performance.now()+(sec||2.5)*1000;b.yo=2.3;b.veh=v;cbub=b;b._who=who}
function bubFollow(){if(cbub&&cbub.veh){const v=cbub.veh;cbub._who.g.position.set(X(v.x),0,Z(v.y))}if(cbub&&cbub.until<performance.now())cbub=null}

/* ---------- 4. pedestrians (extra MakeHuman people), roles and simple routes ---------- */
const NS={min:140,max:167,lanes:[149,154,158]},SS={min:296,max:323,lanes:[300,305,311]};
const DOORS=()=>B.filter(b=>b.k!=="home").map(b=>({x:b.dx,y:b.dy,side:b.dy<200?NS:SS}));
const OBS=[[136,150,10,7],[72,164,9,5],[288,164,9,5],[119,295,10,6],[298,323,16,6],[238,300,8,5],[58,303,8,5],[218,157,7,5],[350,158,14,6]];
/* slots where people stand: vendors stay, customers come and go, bus-stop people board danfos */
const SLOTS=[
 {x:286,y:308,f:Math.PI,stop:1},{x:296,y:311,f:Math.PI-.4,stop:1},{x:307,y:307,f:Math.PI+.3,stop:1},{x:279,y:313,f:Math.PI*.8,stop:1},
 {x:66,y:155,f:0,pose:"cross"},{x:79,y:156,f:-.3},{x:281,y:156,f:.2,pose:"phone"},{x:295,y:155,f:-.2},
 {x:240,y:313,f:Math.PI,vend:1,pose:"hip"},{x:233,y:294,f:.4},
 {x:58,y:316,f:Math.PI,vend:1},{x:52,y:297,f:.3,pose:"phone"},
 {x:224,y:150,f:-.6,vend:1,pose:"cross"},{x:340,y:150,f:-1.2,vend:1,pose:"phone"}];
const POSE={phone:t=>({aR:-.25,oR:.35,eR:-2.45,hy:-.15,hd:.05}),cross:t=>({aL:-.55,aR:-.55,eL:-1.75,eR:-1.75,oL:-.25,oR:-.25,hd:Math.sin(t*.5)*.05}),
 hip:t=>({aL:.05,oL:.55,eL:-1.35,hy:Math.sin(t*.4)*.2}),tray:t=>({aR:-2.75,eR:-.35,oR:.12}),idle:null};
const CROWD=[];let pbuilt=0;
function lookR(i){const fem=Math.random()<.5;return{fem:fem?1:0,skin:Math.floor(Math.random()*6),hair:pick(HAIRF[fem?"f":"m"]),out:OUTF[fem?"f":"m"][(i*5+3)%OUTF[fem?"f":"m"].length],col:[0,2,3,5,1,8,6,7,4][(i*4)%9],beard:!fem&&Math.random()<.4?1:0,build:Math.random()<.35?1:0}}
function buildCrowd(){if(pbuilt)return;pbuilt=1;const n0=N.length;
 for(let k=0;k<18;k++){const l=lookR(k),side=Math.random()<.5?NS:SS,n={x:rn(10,350),y:pick(side.lanes),v:0,ph:Math.random()*6,w:0,l,cr:1,i:n0+k,role:"walk",side,st:0,off:1};
  n.by=n.y;n.v=(Math.random()<.5?-1:1)*rn(13,24);N.push(n);const r=mkP(l);NP.push(r);r.g.visible=false;CROWD.push(n);
  if(k<4){n.tray=1;n.ware=["water","snack","bread","drinks"][k];const tr=VB();tr.cyl(.32,.28,.06,0x9a9aa0,0,1.83,0,16);const gd=[0xf2f2f2,0xe0a030,0xd9c48a,0x7a1030][k];for(let j=0;j<7;j++)tr.box(.12,.08,.16,gd,Math.cos(j)*.18,1.89,Math.sin(j)*.18);n.trm=tr.mesh();r.g.add(n.trm)}}}
function placeCrowd(c){const want=Math.round(18*c.peds);SLOTS.forEach(s=>s.who=null);
 /* vendors first, then three at the bus stop and a few customers; the rest walk */
 const order=SLOTS.filter(s=>s.vend).concat(SLOTS.filter(s=>s.stop).slice(0,3),SLOTS.filter(s=>!s.vend&&!s.stop).slice(0,3));let si=0;
 CROWD.forEach((n,k)=>{const r=NP[n.i];if(k>=want){hide(n);return}n.off=0;n.st=0;r.g.visible=true;n.talk=0;r.ovf=null;
  if(!n.tray&&si<order.length)stand(n,order[si++]);else{n.role="walk";n.side=Math.random()<.5?NS:SS;n.by=pick(n.side.lanes);n.y=n.by;n.x=rn(10,350);n.v=(Math.random()<.5?-1:1)*rn(13,24)}})}
function hide(n){n.off=1;n.st=9;n.x=-999;n.y=-999;n.role="off";const r=NP[n.i];if(r){r.g.visible=false;r.ovf=null}if(n.slot){n.slot.who=null;n.slot=null}}
function stand(n,s){n.role="stand";n.slot=s;s.who=n;n.x=s.x;n.y=s.y;n.mv=0;n.st=0;n.tl=s.vend?1e9:rn(25,70);const r=NP[n.i];r.tang=s.f;r.ovf=null;n.pose=s.pose||(s.stop?pick(["phone","idle","cross","idle"]):pick(["idle","cross","hip"]))}
function board(v){/* up to two waiting people walk to the open door and get in */let k=0;CROWD.forEach(n=>{if(k>=2||n.role!=="stand"||!n.slot||!n.slot.stop||n.talk)return;if(Math.random()<.35&&k>0)return;k++;
 n.slot.who=null;n.slot=null;n.role="go";n.tx=v.x+v.d*(v.L/2)-v.L/2+v.door*10;n.ty=292;n.then="board";n.st=3;NP[n.i].ovf=null})}
const sideLane=s=>pick(s.lanes);
function ped(n,dt,ls){if(!n.cr)return false;const r=NP[n.i];if(n.off){n.mv=0;return true}
 if(n.talk){n.mv=0;return true}
 const tray=()=>{if(n.tray&&!r.ovf)r.ovf=POSE.tray};
 if(n.role==="stand"){n.mv=0;if(!r.ovf&&POSE[n.pose])r.ovf=POSE[n.pose];if(r.tang===undefined||Math.abs(r.tang-n.slot.f)>.01)r.tang=n.slot.f;
  n.tl-=dt;if(n.tl<0){const s=n.slot;s.who=null;n.slot=null;r.ovf=null;n.role="walk";n.side=s.y<200?NS:SS;n.by=sideLane(n.side);n.v=(Math.random()<.5?-1:1)*rn(13,22)}return true}
 if(n.role==="go"){const dx=n.tx-n.x,dy=n.ty-n.y,m=Math.hypot(dx,dy),sp=Math.abs(n.v)||16;n.mv=1;n.ph+=sp*dt*.22;
  if(m<2){if(n.then==="board"||n.then==="door"){n.role="hid";n.hidT=n.then==="board"?rn(25,50):rn(8,22);n.st=9;r.g.visible=false;n.x=-999;n.y=-999;n.mv=0}
   else if(n.then&&n.then.slot){if(n.then.slot.who&&n.then.slot.who!==n){n.role="walk";n.st=0}else stand(n,n.then.slot)}return true}
  n.x+=dx/m*sp*dt;n.y+=dy/m*sp*dt;tray();return true}
 if(n.role==="hid"){n.hidT-=dt;n.mv=0;if(n.hidT<0){/* come back out of a doorway or from the end of the street */const ds=DOORS(),d=Math.random()<.6?pick(ds):null;
   if(d){n.x=d.x;n.y=d.y;n.side=d.side}else{n.side=Math.random()<.5?NS:SS;n.x=Math.random()<.5?-8:368;n.y=sideLane(n.side)}
   n.by=sideLane(n.side);n.v=(n.x>300?-1:n.x<60?1:(Math.random()<.5?-1:1))*rn(13,24);n.role="walk";n.st=0;r.g.visible=true}return true}
 if(n.role==="wait"){n.mv=0;n.st=3;r.tang=n.y<230?0:Math.PI;if(ls===2&&lc()>=19){n.role="cross";n.ty=n.y<230?sideLane(SS):sideLane(NS)}return true}
 if(n.role==="cross"){const dy=n.ty-n.y;n.mv=1;n.ph+=24*dt*.22;n.y+=Math.sign(dy)*24*dt;if(Math.abs(dy)<2){n.y=n.ty;n.side=n.y<230?NS:SS;n.by=n.y;n.role="walk";n.st=0}return true}
 /* walking along the pavement, stepping around stalls */
 n.mv=1;n.x+=n.v*dt;n.ph+=Math.abs(n.v)*dt*.22;tray();
 let ty=n.by;const sd=n.side;for(const o of OBS){if(Math.abs(n.x-o[0])<o[2]+5&&((o[1]<200)===(sd===NS))){const a=o[1]-o[3]-3,b2=o[1]+o[3]+3,okA=a>=sd.min,okB=b2<=sd.max;ty=okA&&(!okB||Math.abs(n.by-a)<=Math.abs(n.by-b2))?a:okB?b2:ty}}
 n.y+=(ty-n.y)*Math.min(1,dt*3);
 if(Math.abs(n.x-180)<2.5&&!n.ro){n.ro=1;if(Math.random()<.4){n.x=180;n.role="wait";return true}}if(Math.abs(n.x-180)>6)n.ro=0;
 if(!n.dr){for(const d of DOORS())if(d.side===sd&&Math.abs(n.x-d.x)<2){n.dr=1;if(Math.random()<.22){n.role="go";n.tx=d.x;n.ty=d.y;n.then="door";n.st=3;return true}}}else if(!DOORS().some(d=>Math.abs(n.x-d.x)<6))n.dr=0;
 if(!n.tray&&Math.random()<dt*.6)for(const s of SLOTS){if(!s.who&&!s.vend&&((s.y<200)===(sd===NS))&&Math.abs(n.x-s.x)<4&&Math.random()<.5){s.who=n;n.role="go";n.tx=s.x;n.ty=s.y;n.then={slot:s};n.st=3;return true}}
 if(Math.random()<dt*.03){n.w=rn(1,3)}if(n.w>0){n.w-=dt;n.x-=n.v*dt;n.mv=0}
 if(n.x>368){n.x=-8;if(Math.random()<.4){n.side=n.side===NS?SS:NS;n.by=sideLane(n.side);n.y=n.by}}if(n.x<-8){n.x=368}
 return true}
let fr=0;
function animAll(){/* distance culling: far people are hidden, mid-distance ones skip shadows and pose every third frame */fr++;const cx=cam.position.x,cz=cam.position.z,lod=fr%6===0;
 N.forEach((n,i)=>{if(n.off)return;if(n.cr){const r=NP[i],dx=X(n.x)-cx,dz=Z(n.y)-cz,d2=dx*dx+dz*dz;
  if(lod&&n.role!=="hid"){const vis=d2<26*26,sh=d2<13*13;r.g.visible=vis;if(r.sh!==sh){r.sh=sh;r.g.traverse(o=>{if(o.isMesh)o.castShadow=sh})}}
  if(!r.g.visible||(d2>400&&(fr+i)%3))return}anim(NP[i],n.x,n.y,n.ph,n.mv)})}

/* ---------- 5. roadside life: drains, lane edges, bus stop, stalls, keke rank ---------- */
function buildProps(c){const g=new THREE.Group(),b=VB(),Xp=X,Zp=Z;
 /* covered roadside drains along both kerbs, with open gaps and gratings */
 [[-6.78,1],[4.78,-1]].forEach(([z,s])=>{for(let x=-21.8;x<21.8;x+=1.2){const open=(Math.floor((x+22)/1.2)%5)===2;b.box(1.16,.03,.4,open?0x26231f:0x9e978a,x+.6,.112,z);if(!open)for(let j=0;j<3;j++)b.box(.04,.032,.36,0x6c665c,x+.3+j*.3,.114,z);else b.box(1.1,.012,.3,0x3a4a3a,x+.6,.1,z)}
  b.box(43.6,.03,.06,0xf2f0ea,0,.11,z-s*.32)});
 /* bus stop: shelter, bench, sign and a painted bay on the road */
 const sx=Xp(298),sz=Zp(322);[[-1.5,-.45],[1.5,-.45],[-1.5,.45],[1.5,.45]].forEach(([a,d])=>b.box(.08,2.4,.08,0x3b3f44,sx+a,1.2,sz+d));
 b.box(3.4,.08,1.3,0x2c5f8a,sx,2.44,sz,.06);b.box(3.1,1.4,.05,0xd8e2ea,sx,1.25,sz+.48);b.box(2.6,.06,.4,0x6b4a2a,sx,.48,sz+.22);[-1.1,1.1].forEach(a=>b.box(.06,.45,.3,0x3b3f44,sx+a,.24,sz+.22));
 b.box(.07,2.6,.07,0x555555,Xp(281),1.3,Zp(299));
 const bx=Xp(STOPX)-2.6;b.box(5.6,.013,.1,0xf6b800,bx,.106,Zp(STOPY)-1.05);b.box(5.6,.013,.1,0xf6b800,bx,.106,Zp(STOPY)+.85);for(let i=0;i<6;i++)b.box(.1,.013,1.9,0xf6b800,bx-2.75+i*1.1,.106,Zp(STOPY)-.1,0,.5);
 /* fruit seller: wheelbarrow of oranges and a bunch of bananas, under a big umbrella */
 const fx=Xp(238),fz=Zp(302);b.box(1.2,.32,.8,0x6f7a80,fx,.62,fz);b.box(.08,.5,.08,0x333333,fx-.4,.3,fz);b.box(.08,.5,.08,0x333333,fx-.4,.3,fz+.3);b.cylZ(.2,.08,0x151515,fx+.65,.2,fz+.15);b.box(.9,.04,.05,0x333333,fx-1,.62,fz-.25);b.box(.9,.04,.05,0x333333,fx-1,.62,fz+.55);
 for(let i=0;i<22;i++){const a=i%6,r2=Math.floor(i/6);b.sph(.09,i%5?0xf08a1c:0x7cae3a,fx-.45+a*.18,.84+r2*.1,fz-.25+r2*.12+((i*7)%3)*.1)}
 for(let i=0;i<5;i++)b.cyl(.04,.035,.32,0xf0d44a,fx+.35+i*.06,.92,fz+.25,6,0,.4);
 umbrella(b,fx-.2,fz+.4,2.4,[0xd62828,0xf2f2f2],1.5);
 /* recharge card and phone accessories table */
 const px=Xp(58),pz=Zp(305);b.box(1.4,.06,.75,0x8a6a4a,px,.85,pz);[[-.6,-.3],[.6,-.3],[-.6,.3],[.6,.3]].forEach(([a,d])=>b.box(.05,.82,.05,0x4a3a2a,px+a,.42,pz+d));
 for(let i=0;i<10;i++)b.box(.16,.05,.1,[0xf6b800,0x1e8449,0xd62828,0x1f5fae,0x111111][i%5],px-.55+(i%5)*.27,.9,pz-.15+Math.floor(i/5)*.3);
 b.box(.3,.5,.3,0x2a2a2a,px+.9,.25,pz+.2);umbrella(b,px,pz+.2,2.5,[0xf6b800,0x1e8449],1.6);
 /* pure water and soft drinks cooler */
 const wx=Xp(218),wz=Zp(158);b.box(.9,.6,.55,0x1f6fb5,wx,.3,wz);b.box(.94,.06,.6,0xf2f2f2,wx,.62,wz);for(let i=0;i<6;i++)b.box(.22,.05,.16,0xeaf4fb,wx-.3+(i%3)*.3,.68+Math.floor(i/3)*.06,wz-.1+(i%2)*.18);
 b.box(.5,.6,.5,0x3a3a3a,wx+.8,.3,wz-.2);umbrella(b,wx+.3,wz-.1,2.3,[0x1f6fb5,0xf2f2f2],1.4);
 g.add(b.mesh());
 /* keke rank at the east end */
 [[346,159,.25],[361,157,-.1]].forEach(([x,y,r])=>{const k=MODELS.keke(c,1).m;k.position.set(Xp(x),0,Zp(y));k.rotation.y=Math.PI+r;g.add(k)});
 /* signs */
 const sg=(txt,bg,fg,w,h,x,y,z,ry,flat)=>{const ch=Math.round(512*h/w),fs=Math.min(Math.round(ch*.6),Math.floor(470/(txt.length*.62)));const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:txtTex(txt,bg,fg,512,ch,"bold "+fs+"px system-ui,sans-serif"),toneMapped:false,transparent:!!flat}));m.position.set(x,y,z);if(flat){m.rotation.x=-Math.PI/2;m.rotation.z=ry||0}else m.rotation.y=ry||0;g.add(m);return m};
 sg("BUS STOP · "+c.place.toUpperCase(),"#f6b800","#121212",1.3,.36,Xp(281),2.5,Zp(299)-.05,Math.PI);sg("BUS STOP · "+c.place.toUpperCase(),"#f6b800","#121212",1.3,.36,Xp(281),2.5,Zp(299)+.05,0);
 sg("BUS STOP","rgba(0,0,0,0)","#f6b800",3.2,.6,bx,.108,Zp(STOPY)-.1,0,1);
 sg("RECHARGE CARD • CHARGER • POS","#121212","#f6b800",1.4,.24,px,1.15,pz-.38,Math.PI);
 sg("PURE WATER • MINERALS","#1f6fb5","#fff",1.2,.22,wx,.42,wz-.29,Math.PI);
 sg("FRESH ORANGES","#d62828","#fff",1.1,.22,fx,1.02,fz-.41,Math.PI);
 S3.add(g);return g}
function umbrella(b,x,z,h,cols,r){b.box(.04,h,.04,0x3a3a3a,x,h/2,z);for(let i=0;i<8;i++)b.wedge(r,.42,cols[i%2],x,h+.12,z,i*Math.PI/4,Math.PI/4);b.sph(.05,0x3a3a3a,x,h+.34,z)}
function hit(x,y){if(!active)return false;return[[298,323,16,6],[238,302,9,6],[58,305,8,5],[220,157,8,5],[353,158,13,6]].some(o=>Math.abs(x-o[0])<o[2]&&Math.abs(y-o[1])<o[3])}

/* ---------- 6. ambient sound, made in the browser (no audio files) ---------- */
function AudioMix(){let ctx=null,mst,rum,rumG,chG,chF,eng=[],ok=false;
 function init(){if(ctx)return;try{ctx=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
  mst=ctx.createGain();mst.gain.value=0;mst.connect(ctx.destination);
  const nb=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),d=nb.getChannelData(0);let lp=0;for(let i=0;i<d.length;i++){const w=Math.random()*2-1;lp=(lp+.02*w)/1.02;d[i]=lp*3.5}
  const wb=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),d2=wb.getChannelData(0);for(let i=0;i<d2.length;i++)d2[i]=Math.random()*2-1;
  rum=ctx.createBufferSource();rum.buffer=nb;rum.loop=true;const rf=ctx.createBiquadFilter();rf.type="lowpass";rf.frequency.value=260;rumG=ctx.createGain();rumG.gain.value=0;/* noise bed removed: it sounded like wind */
  const ch=ctx.createBufferSource();ch.buffer=wb;ch.loop=true;chF=ctx.createBiquadFilter();chF.type="bandpass";chF.frequency.value=900;chF.Q.value=1.6;const f2=ctx.createBiquadFilter();f2.type="lowpass";f2.frequency.value=2200;chG=ctx.createGain();chG.gain.value=0;/* noise bed removed: it sounded like wind */
  for(let i=0;i<3;i++){const o=ctx.createOscillator(),f=ctx.createBiquadFilter(),gn=ctx.createGain(),pn=ctx.createStereoPanner?ctx.createStereoPanner():null;o.type="sawtooth";f.type="lowpass";f.frequency.value=340;gn.gain.value=0;o.connect(f).connect(gn);if(pn){gn.connect(pn).connect(mst)}else gn.connect(mst);o.start();eng.push({o,f,gn,pn})}
  ok=true}
 const BASE={car:62,taxi:60,danfo:48,big:38,keke:92,okada:118},HORN={car:[420,520],taxi:[440,540],danfo:[330,415],big:[260,330],keke:[690,700],okada:[620,630]};
 function rel(v){const dx=X(v.x)-cam.position.x,dz=Z(v.y)-cam.position.z,d=Math.hypot(dx,dz),rx=Math.cos(yaw),rz=-Math.sin(yaw);return{d,pan:Math.max(-1,Math.min(1,(dx*rx+dz*rz)/(d+2)))}}
 let syl=0;
 return{init,get ok(){return ok},resume(){if(ctx&&ctx.state!=="running")ctx.resume()},suspend(){if(ctx&&ctx.state==="running")ctx.suspend()},
  tick(dt){if(!ok)return;const on=G.snd!==0&&active&&!document.hidden,c=cfg(),S=c?c.sound:{rumble:0,horn:0,chatter:0,engines:0},out=MODE==="out",t=ctx.currentTime;
   mst.gain.setTargetAtTime(on?(out?.55:.12):0,t,.25);if(!on)return;
   const mv=VEH.filter(v=>v.act&&v.mv);let near=0;mv.forEach(v=>{const r=rel(v);near+=1/(1+r.d*r.d/60)});rumG.gain.setTargetAtTime(S.rumble*Math.min(.9,.18+near*.22),t,.4);
   let pc=0;N.forEach(n=>{if(n.off)return;const dx=X(n.x)-cam.position.x,dz=Z(n.y)-cam.position.z;pc+=1/(1+(dx*dx+dz*dz)/80)});
   syl-=dt;if(syl<=0){syl=rn(.08,.22);chF.frequency.setTargetAtTime(rn(500,1500),t,.03);chG.gain.setTargetAtTime(S.chatter*Math.min(.35,pc*.06)*rn(.3,1),t,.04)}
   const ns=VEH.filter(v=>v.act).map(v=>[v,rel(v)]).sort((a,b)=>a[1].d-b[1].d).slice(0,3);
   eng.forEach((e,i)=>{const q=ns[i];if(!q){e.gn.gain.setTargetAtTime(0,t,.2);return}const [v,r]=q,f=BASE[v.t]*(.75+.5*Math.min(1,v.cs/v.sp));e.o.frequency.setTargetAtTime(f,t,.15);e.o.type=v.t==="okada"||v.t==="keke"?"square":"sawtooth";
    e.gn.gain.setTargetAtTime(S.engines*(v.t==="big"?.16:v.t==="danfo"?.12:.08)/(1+r.d*r.d/18),t,.15);if(e.pn)e.pn.pan.setTargetAtTime(r.pan,t,.1)})},
  horn(v,urgent){if(!ok||G.snd===0||!active)return;const r=rel(v);if(r.d>30)return;const t=ctx.currentTime,h=HORN[v.t]||HORN.car,vol=.22/(1+r.d*r.d/80),n=urgent?2:(Math.random()<.5?1:2);
   for(let k=0;k<n;k++){const t0=t+k*.22,ln=urgent?.16:rn(.12,.3),gn=ctx.createGain();gn.gain.setValueAtTime(0,t0);gn.gain.linearRampToValueAtTime(vol,t0+.015);gn.gain.setValueAtTime(vol,t0+ln);gn.gain.linearRampToValueAtTime(0,t0+ln+.04);
    const f=ctx.createBiquadFilter();f.type="lowpass";f.frequency.value=1800;const pn=ctx.createStereoPanner?ctx.createStereoPanner():null;if(pn){pn.pan.value=r.pan;gn.connect(pn).connect(mst)}else gn.connect(mst);f.connect(gn);
    h.forEach(fq=>{const o=ctx.createOscillator();o.type="square";o.frequency.value=fq;o.connect(f);o.start(t0);o.stop(t0+ln+.06)})}}}}
aud=AudioMix();
function soundBtn(){const b=document.getElementById("sndB");if(b)b.textContent=G.snd===0?"🔇 Sound off":"🔊 Sound on"}
function toggleSound(){G.snd=G.snd===0?1:0;aud.init();aud.resume();soundBtn();if(typeof save==="function")save()}
["pointerdown","keydown"].forEach(e=>addEventListener(e,()=>{try{if(G.snd!==0&&active){aud.init();aud.resume()}}catch(_){}},{passive:true}));

/* ---------- mobile hawkers: buy from their tray and bargain like in real life ---------- */
const WARES={water:{n:["Pure water","Pure water"],items:[["Pure water (sachet)",100,{th:25}],["Bag of pure water (20)",1000,null,["water",20]],["Bottled water",300,{th:35}]]},
 snack:{n:["Snacks","Snacks"],items:[["Sausage roll",400,{f:10,mo:2}],["Chin chin (pack)",500,{f:8,mo:3}],["Plantain chips",500,{f:8,mo:3}],["Puff-puff (5 pieces)",300,{f:10,mo:2}],["Groundnut (cup)",200,{f:5,mo:1}]]},
 bread:{n:["Bread","Bread"],items:[["Agege bread (loaf)",1200,null,["bread",1]],["Buns (4 pieces)",400,{f:10,mo:2}],["Coconut candy",200,{mo:2}]]},
 drinks:{n:["Cold drinks","Cold drinks"],items:[["Malt (can)",700,null,["malt",1]],["Zobo (bottle)",500,null,["zobo",1]],["Soft drink",500,{th:25,mo:3}],["Kunu",400,{f:5,th:30,mo:2}]]}};
const r50=v=>Math.max(50,Math.round(v/50)*50),nm=v=>"₦"+Math.round(v).toLocaleString("en-NG");
let H=null,HP=null;
function hawk(i){const n=N[i];if(!n||!n.tray||n.off||(typeof ACTV!=="undefined"&&ACTV))return false;
 if(Math.hypot(P.x-n.x,P.y-n.y)>13){HP=i;n.talk=1;T={x:n.x,y:n.y+(n.y<230?6:-6)};toast(T_(["Waka go meet the hawker…","Walking over to the hawker…"]));return true}
 openHawk(i);return true}
function T_(p){return TT(p)}
function hawkTick(){if(HP!=null){const n=N[HP];if(!n||n.off){HP=null;return}if(Math.hypot(P.x-n.x,P.y-n.y)<11){const i=HP;HP=null;T=null;openHawk(i)}else if(!T){n.talk=0;HP=null}}
 if(H){if(P.mv&&!H.closing){walkAway()}else{const n=H.n,r=H.r;r.tang=Math.atan2(X(P.x)-X(n.x),Z(P.y)-Z(n.y));pl.tang=Math.atan2(X(n.x)-X(P.x),Z(n.y)-Z(P.y))}}}
function hSay(txt,sec){bubClear();const b=bubble(H.r,txt);b.until=performance.now()+(sec||3.2)*1000}
function pSay(txt){bubClear();const b=bubble(pl,txt);b.until=performance.now()+2000}
function panel(title,btns,input){amenu.innerHTML="<b>"+title+"</b>"+(input?'<div class="ty"><input id="hgI" inputmode="numeric" maxlength="24" autocomplete="off" enterkeyhint="send" placeholder="'+input.ph+'"><button id="hgS">'+input.btn+"</button></div>":"")+
 btns.map((b,i)=>'<button data-h="'+i+'"'+(b[2]?" disabled":"")+">"+b[0]+"</button>").join("")+'<button data-h="x" class="ax" aria-label="Close">✕</button>';
 amenu.classList.add("cv");amenu.style.display="flex";amenu.style.top="";if(typeof ovPos==="function")ovPos();
 amenu.querySelectorAll("[data-h]").forEach(b=>b.onclick=e=>{e.stopPropagation();if(b.dataset.h==="x"){walkAway();return}const f=btns[+b.dataset.h][1];f&&f()});
 if(input){const inp=document.getElementById("hgI"),go=()=>{const v=inp.value.trim();if(v)input.on(v)};document.getElementById("hgS").onclick=e=>{e.stopPropagation();go()};inp.onkeydown=e=>{e.stopPropagation();if(e.key==="Enter"){e.preventDefault();go()}};try{inp.focus({preventScroll:true})}catch(_){}}}
function later(ms,f){const h=H;setTimeout(()=>{if(H===h)f()},ms)}
function openHawk(i){const n=N[i],w=WARES[n.ware];if(typeof closeOpts==="function")closeOpts();n.talk=1;if(typeof vd!=="undefined"){vd=5;vp=.3;vt=1.3}H={i,n,r:NP[i],w,mood:0,asks:w.items.map(it=>r50(it[1]*rn(1.15,1.35)))};NP[i].ovf=t=>({aR:-2.75,eR:-.35,oR:.12,aL:-.4,eL:-.8});
 hSay(TT(["Customer! Fine "+w.n[0].toLowerCase()+" dey o! Wetin you wan buy?","Customer! Fresh "+w.n[1].toLowerCase()+" here! What would you like?"]));menu()}
function menu(){const w=H.w;panel("🧺 "+TT(["Hawker","Street hawker"])+" · "+TT(w.n),w.items.map((it,j)=>[it[0]+" · "+nm(H.asks[j]),()=>ask(it,j)]))}
function ask(it,j){const fair=it[1];H.it=it;H.ask=H.ask0=H.asks[j];H.min=r50(fair*rn(.82,.95));H.rounds=0;H.best=null;
 pSay(TT(["How much be "+it[0].replace(/\s*\(.*\)/,"").toLowerCase()+"?","How much is the "+it[0].replace(/\s*\(.*\)/,"").toLowerCase()+"?"]));
 later(1100,()=>{hSay(TT(["Na "+nm(H.ask)+". Fresh one!","It's "+nm(H.ask)+". Very fresh!"]));offer()})}
function offer(){const it=H.it;panel(it[0]+" · "+TT(["price","price"])+" "+nm(H.ask),[["✅ "+TT(["Buy for ","Buy for "])+nm(H.ask),()=>buy(H.ask)],["🤝 "+TT(["Bargain","Bargain"]),bargain,H.rounds>=3],["↩ "+TT(["Something else","Something else"]),()=>{hSay(TT(["Okay, wetin else?","Okay, what else?"]));menu()}]])}
function bargain(){const a=H.ask,sug=[r50(a*.6),r50(a*.75),r50(a*.88)].filter((v,i,l)=>v<a&&l.indexOf(v)===i);
 panel("🤝 "+TT(["Type your price","Type your price"])+" ("+TT(["asking ","asking "])+nm(a)+")",sug.map(v=>[nm(v),()=>propose(String(v))]).concat([["↩ "+TT(["Back","Back"]),offer]]),{ph:TT(["e.g. ","e.g. "])+r50(a*.7),btn:TT(["Offer","Offer"]),on:propose})}
const WORDN={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,twenty:20,fifty:50};
function parseN(txt){const s=txt.toLowerCase().replace(/,/g,"");let m=s.match(/(\d+(?:\.\d+)?)\s*(k\b|thousand)?/);if(m)return Math.round(parseFloat(m[1])*(m[2]?1000:1));
 m=s.match(/\b(one|two|three|four|five|six|seven|eight|nine|ten|twenty|fifty)\s+(hundred|thousand)\b/);if(m)return WORDN[m[1]]*(m[2]==="hundred"?100:1000);return null}
function propose(txt){const v=parseN(txt),a=H.ask,it=H.it;H.rounds++;
 if(!v){pSay(txt);later(1100,()=>{if(/last|reduce|too much|abeg|discount|expensive|costly|dey cost|small|drop/i.test(txt)){const c=Math.max(H.min,r50(a-Math.max(50,a*.08)));H.ask=c;hSay(TT(["Okay, because of you: "+nm(c)+".","Okay, just for you: "+nm(c)+"."]))}else hSay(TT(["Wetin you talk? Tell me your price for naira.","Sorry? Tell me your price in naira."]));offer()});return}
 pSay(v>=a?TT(["Oya, "+nm(v)+".","Okay, "+nm(v)+"."]):v<a*.5?TT(["Abeg, "+nm(v)+".","Please, "+nm(v)+"."]):TT(["I go pay "+nm(v)+".","I'll pay "+nm(v)+"."]));
 later(1300,()=>{
  if(v>=a){hSay(TT(["Ehen! Na "+nm(a)+" I talk. Oya take am.","No need to add, the price is "+nm(a)+". Here you go."]));deal(a);return}
  if(v>=H.min){hSay(TT(rnd2([["Okay o, bring "+nm(v)+". You sabi price!","Okay, give me "+nm(v)+". You know your prices!"],["Hmm… oya, "+nm(v)+". Na because I like your face.","Hmm… fine, "+nm(v)+". Only because I like you."]])));deal(v);return}
  if(v<a*.3){hSay(TT(["Ah! "+nm(v)+" for "+it[0].replace(/\s*\(.*\)/,"").toLowerCase()+"? Abeg comot, I no dey sell!","What? "+nm(v)+" for "+it[0].replace(/\s*\(.*\)/,"").toLowerCase()+"? Please go, I'm not selling!"]),3);H.mood--;later(2400,close);return}
  const c=Math.max(H.min,r50(v<a*.55?a*.92:(a+v)/2)),c2=c>=a?r50(a-50):c;H.ask=Math.max(H.min,c2);
  if(H.rounds>=3){hSay(TT(["Na "+nm(H.ask)+" be last price o. Buy or leave am.","My last price is "+nm(H.ask)+". Take it or leave it."]));offer();return}
  hSay(v<a*.55?TT(["Ah! "+nm(v)+"? You wan make I cry? Add money. "+nm(H.ask)+".","What, "+nm(v)+"? Do you want me to cry? Add something. "+nm(H.ask)+"."]):TT(["Ah, add small. Make am "+nm(H.ask)+".","Add a little. Make it "+nm(H.ask)+"."]));offer()})}
function rnd2(a){return a[Math.floor(Math.random()*a.length)]}
function deal(price){panel("🤝 "+TT(["Deal","Deal"])+": "+H.it[0]+" · "+nm(price),[["💵 "+TT(["Pay ","Pay "])+nm(price),()=>buy(price)],["✕ "+TT(["Change my mind","Change my mind"]),walkAway]])}
function buy(price){const it=H.it;if(G.cash<price){pSay(TT(["Ehn… my money no reach.","Hmm… I don't have enough cash."]));later(1100,()=>{hSay(TT(["You no get money? Go find change come 😒","No money? Come back when you have cash 😒"]));later(2200,close)});return}
 G.cash-=price;if(it[3]){G.inv[it[3][0]]=(G.inv[it[3][0]]||0)+it[3][1]}else if(it[2]&&typeof use==="function")use(Object.assign({t:.05},it[2]));
 pSay(TT(["Oya take "+nm(price)+".","Here's "+nm(price)+"."]));const saved=H.ask0-price;
 later(1100,()=>{hSay(TT(["Thank you o! God bless you. Come again!","Thank you! God bless you. Come again!"]));toast("🧺 "+it[0]+" for "+nm(price)+(it[3]?" · added to your fridge":"")+(saved>0?" · you saved "+nm(saved):""));if(typeof hud==="function")hud();if(typeof save==="function")save();later(1800,close)})}
function walkAway(){if(!H||H.closing)return;H.closing=1;amenu.style.display="none";
 if(H.it&&H.rounds>0&&Math.random()<.55){/* the classic: you walk away and they call you back */const c=H.min;bubClear();const b=bubble(H.r,TT(["Customer! Come o! Oya bring "+nm(c)+"!","Wait, customer! Okay, "+nm(c)+"!"]));b.until=performance.now()+2600;
  const h=H;H.closing=0;H.ask=c;setTimeout(()=>{if(H===h){deal(c)}},300);return}
 if(H.it){bubClear();const b=bubble(H.r,TT(rnd2([["Okay o, another time!","Okay, another time!"],["Customer, you no buy? Next time o!","Not buying? Next time then!"]])));b.until=performance.now()+2200}
 close()}
function close(){if(!H)return;const n=H.n;if(typeof vm==="function"&&MODE==="out")vm(0);n.talk=0;H.r.ovf=null;amenu.style.display="none";amenu.classList.remove("cv");H=null}

/* ---------- switching city ---------- */
function apply(){const c=cfg(),on=!!(c&&c.ready);if(!built){built=1;oldV=V.slice();oldVM=VM.slice();buildCrowd()}
 if(props){props.parent&&props.parent.remove(props);props=null}
 if(on){active=1;oldVM.forEach(m=>m.visible=false);buildTraffic(c);V.length=0;VM.length=0;VEH.forEach(v=>{V.push(v);VM.push(v.mesh)});props=buildProps(c);placeCrowd(c);
}
 else{active=0;VEH.forEach(v=>v.mesh.parent&&v.mesh.parent.remove(v.mesh));VEH=[];V.length=0;VM.length=0;oldV.forEach(v=>V.push(v));oldVM.forEach(m=>{m.visible=true;VM.push(m)});CROWD.forEach(hide)}
 soundBtn()}
function render(dt){bubFollow();if(aud)aud.tick(dt)}
return{board,pauseAudio(p){try{p?aud.suspend():aud.resume()}catch(e){}},hawk,hawkTick,CITY,apply,traffic,ped,hit,render,animAll,toggleSound,soundBtn,get on(){return !!active},get VEH(){return VEH},get CROWD(){return CROWD},MODELS,LANES}})();
