/* Naija Hustle · the family parlour, rebuilt with Kenney furniture (CC0) and detailed decor made in code.
   Called from family.js when the furniture kit has loaded; otherwise the old parlour is used. */
const HOMEKIT=(()=>{
const lc=c=>new THREE.Color(c).convertSRGBToLinear();
let FAC=0;/* Kenney models face +z; this offset is added to every ry */
function parlour(I,o){const sc=I.sc,K=KIT,M=K.mats(),P={};const px=10,S=[];
 const add=(g,m,x,y,z,ry,cast)=>{const e=new THREE.Mesh(g,m);e.position.set(x,y,z);if(ry)e.rotation.y=ry;e.castShadow=cast!==false;e.receiveShadow=true;sc.add(e);return e};
 const kit=(n,x,z,ry,s,m,y)=>K.place(n,sc,{x,z,y:y||0,ry:(ry||0)+FAC,s,m});
 const sol=(a,b,c,d)=>I.sol.push([a,b,c,d]);
 /* ---------- floor, skirting and walls ---------- */
 const tz=K.terrazzoTex("#d8cdb9");tz.repeat.set(10.3/2.2,8.3/2.2);const fl=new THREE.MeshStandardMaterial({map:tz,roughness:.38,metalness:0});add(new THREE.BoxGeometry(10.3,.02,4.1),fl,10,.012,2.05,0,false);
 const sk=new THREE.MeshStandardMaterial({color:lc(0x5a3b22),roughness:.6});[[10,.09,10,.1,.025],[10,3.99,10,.1,.025]].forEach(a=>add(new THREE.BoxGeometry(a[2],a[3],a[4]),sk,a[0],.05,a[1],0,false));add(new THREE.BoxGeometry(.025,.1,4),sk,14.99,.05,2,0,false);
 /* ---------- rug, coffee table and the things on it ---------- */
 const rug=new THREE.MeshStandardMaterial({map:K.rugTex("#7b2d26","#2b1a12","#e0b35c","#f2e4c4"),roughness:.95});rug.map.wrapS=rug.map.wrapT=THREE.ClampToEdgeWrapping;add(new THREE.BoxGeometry(3.0,.015,1.9),rug,10.2,.02,2.25,0,false);
 kit("tableCoffee",10.2,2.0,0,2,{wood:"woodDark"});sol(9.55,10.85,1.62,2.38);K.blob(sc,10.2,2.0,1.6,1.0,.55);
 const remote=add(new THREE.BoxGeometry(.18,.025,.05),new THREE.MeshStandardMaterial({color:lc(0x151515),roughness:.4}),9.9,.475,1.85,.3);
 const bowl=add(new THREE.LatheGeometry([[0,0],[.08,.005],[.15,.05],[.16,.07],[.155,.075]].map(p=>new THREE.Vector2(p[0],p[1])),16),new THREE.MeshStandardMaterial({color:lc(0xeee6d8),roughness:.3,side:THREE.DoubleSide}),10.5,.465,2.05,0);
 [[0xe67e22,.04,.03],[0xf39c12,-.05,.02],[0x7cb342,0,-.05]].forEach(([c,dx,dz])=>add(new THREE.SphereGeometry(.045,10,8),new THREE.MeshStandardMaterial({color:lc(c),roughness:.5}),10.5+dx,.53,2.05+dz));
 const np=K.cv(256,180,(q,w,h)=>{q.fillStyle="#f1ede3";q.fillRect(0,0,w,h);q.fillStyle="#1d1d1d";q.font="900 30px Georgia";q.fillText("THE DAILY",14,34);q.fillText("NAIJA NEWS",14,66);q.fillRect(14,76,w-28,3);q.font="bold 15px Georgia";q.fillText("Fuel price: what next?",14,100);for(let y=112;y<h-8;y+=9){q.fillStyle="#8a8a8a";q.fillRect(14,y,w/2-24,4);q.fillRect(w/2+4,y,w/2-18,4)}});np.wrapS=np.wrapT=THREE.ClampToEdgeWrapping;
 const npm=add(new THREE.PlaneGeometry(.38,.27),new THREE.MeshStandardMaterial({map:np,roughness:.9}),9.95,.468,2.2,0,false);npm.rotation.x=-Math.PI/2;npm.rotation.z=.25;
 /* ---------- sofa, armchair, cushions ---------- */
 const sofa=kit("loungeSofa",10.2,3.55,Math.PI,[2.35,1.9,1.95],{carpet:"velvet",wood:"woodDark"});const SOFA_H=topAt(sofa,10.2,3.42,.45);sol(9.05,11.35,3.22,4.0);K.blob(sc,10.2,3.55,2.6,1.0,.7);
 kit("loungeSofa",13.55,2.05,-Math.PI/2,[1.2,1.9,1.95],{carpet:"velvet",wood:"woodDark"});sol(13.15,14.05,1.45,2.65);K.blob(sc,13.55,2.05,1.0,1.4,.7);
 const pillow=(()=>{const g=new THREE.BoxGeometry(1,1,1,4,4,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)*2,y=p.getY(i)*2,z=p.getZ(i);p.setZ(i,z*(1-.55*Math.max(x*x,y*y)));p.setX(i,p.getX(i)*(1-.08*y*y));p.setY(i,p.getY(i)*(1-.08*x*x))}g.computeVertexNormals();return g})();
 [[9.45,M.ankara,.15],[10.95,M.ankara2,-.2],[10.2,M.ankara,0]].forEach(([x,m,r],i)=>{const c=add(pillow,m,x,.62,3.66,r);c.scale.set(.42,.42,.16);c.rotation.x=-.35;if(i===2)c.visible=false});
 const ac=add(pillow,M.ankara2,13.75,.62,2.05,-Math.PI/2);ac.scale.set(.4,.4,.15);ac.rotation.order="YXZ";ac.rotation.x=-.3;
 /* ---------- TV wall: unit, TV, speakers, decoder, plant, photos and a clock ---------- */
 kit("cabinetTelevisionDoors",10.2,.36,0,[1.95,2,2],{wood:"wood",metal:"metalDark"});sol(9.05,11.35,.08,.66);K.blob(sc,10.2,.38,2.5,.7,.6);
 const tvm=kit("televisionModern",10.2,.32,0,2.05,{metalDark:"screen",metal:"metalDark"},.62);const tb=boxOf(tvm),tsz=new THREE.Vector3();tb.getSize(tsz);
 const TVP=tvPainter();P.tvTex=TVP;P.tv=add(new THREE.PlaneGeometry(tsz.x*.9,tsz.y*.72),new THREE.MeshBasicMaterial({map:TVP.tex,toneMapped:false}),10.2,tb.min.y+tsz.y*.6,tb.max.z+.004,0,false);
 kit("speaker",8.62,.3,0,2,{wood:"woodDark",metalMedium:"metalDark"});kit("speaker",11.78,.3,0,2,{wood:"woodDark",metalMedium:"metalDark"});sol(8.45,8.8,.1,.5);sol(11.6,11.95,.1,.5);
 add(new THREE.BoxGeometry(.32,.06,.22),new THREE.MeshStandardMaterial({color:lc(0x1a1a1a),roughness:.4}),9.3,.65,.4);add(new THREE.BoxGeometry(.03,.012,.005),new THREE.MeshBasicMaterial({color:0x33ff66}),9.25,.66,.512,0,false);
 kit("plantSmall1",11.05,.42,0,2.1,null,.62);
 kit("pottedPlant",14.5,.5,0,2.1,{wood:"woodDark",woodDark:"woodDark"});sol(14.2,14.8,.2,.8);K.blob(sc,14.5,.5,.6,.6,.6);
 const photo=(w,h,draw,x,y)=>{const t=K.cv(Math.round(256*w/h),256,draw);t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;const fr=add(new THREE.BoxGeometry(w+.07,h+.07,.03),M.woodDark,x,y,.1,0,false);add(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:t,roughness:.35}),x,y,.117,0,false)};
 const person=(q,x,y,s,skin,cloth,hat)=>{q.fillStyle=cloth;q.beginPath();q.ellipse(x,y+s*1.15,s*.75,s*.9,0,Math.PI,0);q.fill();q.fillRect(x-s*.75,y+s*1.1,s*1.5,s);q.fillStyle=skin;q.beginPath();q.arc(x,y,s*.45,0,7);q.fill();if(hat){q.fillStyle=hat;q.fillRect(x-s*.5,y-s*.62,s,s*.22);q.fillRect(x-s*.28,y-s*.78,s*.56,s*.2)}};
 photo(.74,.52,(q,w,h)=>{const g=q.createLinearGradient(0,0,0,h);g.addColorStop(0,"#5d7fa3");g.addColorStop(1,"#2d415a");q.fillStyle=g;q.fillRect(0,0,w,h);[[.2,"#5a3a2a","#1f4e9c"],[.38,"#6b4430","#c0392b"],[.56,"#4a2e20","#2e7d32"],[.74,"#6b4430","#f39c12"],[.88,"#5a3a2a","#8e44ad"]].forEach(([fx,sk,cl],i)=>person(q,w*fx,h*(i%2?.46:.4),h*(i<2?.17:.14),sk,cl))},10.2,1.92);
 photo(.34,.44,(q,w,h)=>{q.fillStyle="#efe7d8";q.fillRect(0,0,w,h);person(q,w*.36,h*.42,h*.16,"#5a3a2a","#1c1c1c");person(q,w*.66,h*.44,h*.15,"#6b4430","#f8f8f8","#f8f8f8")},9.25,1.86);
 photo(.34,.44,(q,w,h)=>{q.fillStyle="#7a1f2b";q.fillRect(0,0,w,h);person(q,w/2,h*.42,h*.2,"#5a3a2a","#111","#111");q.fillStyle="#d4af37";q.fillRect(w*.3,h*.88,w*.4,h*.05)},11.15,1.86);
 /* wall clock that shows the game time */
 const clk=K.cv(128,128,()=>{});clk.wrapS=clk.wrapT=THREE.ClampToEdgeWrapping;const ck=add(new THREE.CylinderGeometry(.2,.2,.04,24),[M.woodDark,new THREE.MeshStandardMaterial({map:clk,roughness:.3}),M.woodDark],13.9,2.0,.11,0,false);ck.rotation.x=Math.PI/2;
 P.clock=()=>{const c=clk.image,q=c.getContext("2d"),m=Math.floor(G.t%1440),h=m/60;q.fillStyle="#fbf7ee";q.fillRect(0,0,128,128);q.save();q.translate(64,64);q.fillStyle="#222";for(let i=0;i<12;i++){q.save();q.rotate(i*Math.PI/6);q.fillRect(-1.5,-56,3,i%3?7:12);q.restore()}
  q.font="bold 11px Arial";q.textAlign="center";q.fillStyle="#7a1f2b";q.fillText("NAIJA",0,-24);q.strokeStyle="#111";q.lineCap="round";q.lineWidth=5;q.beginPath();q.moveTo(0,0);q.lineTo(Math.sin(h/12*Math.PI*2)*30,-Math.cos(h/12*Math.PI*2)*30);q.stroke();q.lineWidth=3;q.beginPath();q.moveTo(0,0);q.lineTo(Math.sin((m%60)/60*Math.PI*2)*44,-Math.cos((m%60)/60*Math.PI*2)*44);q.stroke();q.restore();clk.needsUpdate=true};P.clock();
 /* ---------- ceiling fan and a standing fan ---------- */
 const fan=new THREE.Group();fan.position.set(10.2,2.66,2.15);sc.add(fan);P.fanG=fan;const fm=new THREE.MeshStandardMaterial({color:lc(0xf2efe8),roughness:.4});fan.add(new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.12,6),M.metal));const hub=new THREE.Mesh(new THREE.CylinderGeometry(.1,.08,.1,16),fm);hub.position.y=-.1;fan.add(hub);
 const bl=new THREE.Group();bl.position.y=-.13;fan.add(bl);for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(.6,.012,.13),M.woodLight);b.position.set(.38,0,0);const a=new THREE.Group();a.rotation.y=i*Math.PI*2/3;b.rotation.x=.12;a.add(b);bl.add(a)}P.fan=bl;
 const sf=new THREE.Group();sf.position.set(14.45,0,3.55);sf.rotation.y=-2.4;sc.add(sf);const pm=new THREE.MeshStandardMaterial({color:lc(0x2f5aa8),roughness:.4});const base=new THREE.Mesh(new THREE.CylinderGeometry(.2,.24,.04,20),pm);base.position.y=.02;sf.add(base);
 const pole=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,1.1,8),M.metal);pole.position.y=.6;sf.add(pole);const head=new THREE.Group();head.position.set(0,1.18,.05);sf.add(head);const mot=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,.14,12),pm);mot.rotation.x=Math.PI/2;mot.position.z=-.08;head.add(mot);
 const cage=new THREE.Mesh(new THREE.TorusGeometry(.22,.008,6,28),M.metal);cage.position.z=.02;head.add(cage);const cg=new THREE.Mesh(new THREE.CircleGeometry(.22,20),new THREE.MeshBasicMaterial({color:0xcccccc,wireframe:true,transparent:true,opacity:.5}));cg.position.z=.03;head.add(cg);
 const sb=new THREE.Group();sb.position.z=.02;head.add(sb);for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.CircleGeometry(.1,10,0,.9),new THREE.MeshStandardMaterial({color:lc(0x9fd3ff),transparent:true,opacity:.8,side:THREE.DoubleSide}));b.rotation.z=i*Math.PI*2/3;sb.add(b)}P.sfan=sb;P.sfanHead=head;sol(14.25,14.65,3.35,3.75);
 /* floor lamp */
 kit("lampRoundFloor",8.75,3.62,0,2,{lamp:"lamp"});sol(8.6,8.9,3.47,3.77);
 /* ---------- east window with louvres, burglar bars and curtains; a south window too ---------- */
 const sky=K.cv(256,192,(q,w,h)=>{const g=q.createLinearGradient(0,0,0,h);g.addColorStop(0,"#8ec5ef");g.addColorStop(.62,"#d6ecf7");g.addColorStop(.63,"#c9b08a");g.addColorStop(1,"#a88a64");q.fillStyle=g;q.fillRect(0,0,w,h);q.fillStyle="#e9e1cf";q.fillRect(0,h*.45,w,h*.2);q.fillStyle="#b23a2b";q.fillRect(0,h*.43,w,h*.03);
  q.fillStyle="#2e6b2e";for(let i=0;i<3;i++){const x=40+i*90;q.fillStyle="#6b4a2a";q.fillRect(x-3,h*.2,6,h*.45);q.fillStyle="#2f7d32";for(let k=0;k<7;k++){q.save();q.translate(x,h*.2);q.rotate(-1.4+k*.47);q.beginPath();q.ellipse(22,0,24,6,0,0,7);q.fill();q.restore()}}});sky.wrapS=sky.wrapT=THREE.ClampToEdgeWrapping;
 const louvM=new THREE.MeshStandardMaterial({color:lc(0xbfe0f0),roughness:.1,transparent:true,opacity:.45}),frM=new THREE.MeshStandardMaterial({color:lc(0xf4f1ea),roughness:.4}),barM=new THREE.MeshStandardMaterial({color:lc(0x2b2b2b),roughness:.5,metalness:.5});
 const curtain=(w,h,mat)=>{const g=new THREE.PlaneGeometry(w,h,24,1),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.sin(p.getX(i)/w*Math.PI*9)*.035);g.computeVertexNormals();const m=new THREE.Mesh(g,mat);m.castShadow=false;return m};
 const curM=new THREE.MeshStandardMaterial({map:K.fabricTex("#8a2433","#2a050a"),roughness:.9,side:THREE.DoubleSide}),gold=new THREE.MeshStandardMaterial({color:lc(0xd4a64a),roughness:.6,side:THREE.DoubleSide}),lace=new THREE.MeshStandardMaterial({color:lc(0xfbf8f2),roughness:.9,transparent:true,opacity:.55,side:THREE.DoubleSide});
 function windowAt(cx,cz,ry,wd){const g=new THREE.Group();g.position.set(cx,0,cz);g.rotation.y=ry;g.userData.wallDecor=1;sc.add(g);const H0=.95,H1=2.15,hh=H1-H0;
  const out=new THREE.Mesh(new THREE.PlaneGeometry(wd+.6,hh+.5),new THREE.MeshBasicMaterial({map:sky}));out.position.set(0,(H0+H1)/2,-.45);g.add(out);
  [[0,H0,wd+.12,.06],[0,H1,wd+.12,.06]].forEach(a=>{const m=new THREE.Mesh(new THREE.BoxGeometry(a[2],a[3],.18),frM);m.position.set(a[0],a[1],0);g.add(m)});[-wd/2,0,wd/2].forEach(x=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.05,hh,.16),frM);m.position.set(x,(H0+H1)/2,0);g.add(m)});
  for(let y=H0+.12;y<H1-.05;y+=.13)[-wd/4,wd/4].forEach(x=>{const l=new THREE.Mesh(new THREE.BoxGeometry(wd/2-.06,.11,.008),louvM);l.position.set(x,y,0);l.rotation.x=.55;g.add(l)});
  for(let x=-wd/2+.1;x<wd/2-.05;x+=.12){const r=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,hh,5),barM);r.position.set(x,(H0+H1)/2,.1);g.add(r)}[H0+.35,H1-.35].forEach(y=>{const r=new THREE.Mesh(new THREE.BoxGeometry(wd,.02,.01),barM);r.position.set(0,y,.1);g.add(r)});
  const sill=new THREE.Mesh(new THREE.BoxGeometry(wd+.25,.04,.22),frM);sill.position.set(0,H0-.03,.08);g.add(sill);
  const rod=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,wd+.9,8),M.chrome);rod.rotation.z=Math.PI/2;rod.position.set(0,H1+.22,.2);g.add(rod);
  [-1,1].forEach(s=>{const c=curtain(.5,H1+.2,curM);c.position.set(s*(wd/2+.2),(H1+.2)/2+.02,.2);g.add(c);const tb=new THREE.Mesh(new THREE.TorusGeometry(.07,.012,6,12),gold);tb.position.set(s*(wd/2+.2),1.1,.24);g.add(tb)});
  const n=curtain(wd,H1-H0+.25,lace);n.position.set(0,(H0+H1)/2+.12,.16);g.add(n);return g}
 windowAt(14.98,2.1,-Math.PI/2,1.5);windowAt(12.4,3.98,Math.PI,1.3);
 /* ---------- dining: table, chairs, cloth, Mama's pot, flask, plates ---------- */
 kit("table",7.4,2.4,0,[2,2.2,2],{wood:"wood"});sol(6.55,8.25,1.95,2.85);K.blob(sc,7.4,2.4,2.0,1.2,.6);
 const cloth=K.cv(256,128,(q,w,h)=>{q.fillStyle="#f7f2e6";q.fillRect(0,0,w,h);q.strokeStyle="#d8c9a8";q.lineWidth=2;for(let x=8;x<w;x+=16)for(let y=8;y<h;y+=16){q.beginPath();q.arc(x,y,5,0,7);q.stroke()}q.fillStyle="#c0392b";q.fillRect(0,0,w,6);q.fillRect(0,h-6,w,6)});cloth.wrapS=cloth.wrapT=THREE.ClampToEdgeWrapping;
 add(new THREE.BoxGeometry(1.2,.006,.94),new THREE.MeshStandardMaterial({map:cloth,roughness:.9}),7.4,.735,2.4,0,false);
 const chairG=new THREE.Group();{const legM=M.woodDark,seatM=M.velvet;const sP=new THREE.Mesh(new THREE.BoxGeometry(.44,.06,.42),seatM);sP.position.y=.46;chairG.add(sP);const fr=new THREE.Mesh(new THREE.BoxGeometry(.46,.05,.44),legM);fr.position.y=.42;chairG.add(fr);
  [[-.19,-.18],[.19,-.18],[-.19,.18],[.19,.18]].forEach(([x,z])=>{const l=new THREE.Mesh(new THREE.BoxGeometry(.04,.42,.04),legM);l.position.set(x,.21,z);chairG.add(l)});
  [-.19,.19].forEach(x=>{const p=new THREE.Mesh(new THREE.BoxGeometry(.04,.5,.04),legM);p.position.set(x,.7,-.2);chairG.add(p)});const top=new THREE.Mesh(new THREE.BoxGeometry(.44,.1,.04),legM);top.position.set(0,.92,-.2);chairG.add(top);[-.08,0,.08].forEach(x=>{const s=new THREE.Mesh(new THREE.BoxGeometry(.03,.32,.02),legM);s.position.set(x,.72,-.2);chairG.add(s)})}
 chairG.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});
 [[6.85,1.62,0],[7.95,1.62,0],[6.85,3.18,Math.PI],[7.95,3.18,Math.PI]].forEach(([x,z,r])=>{const c=chairG.clone();c.position.set(x,0,z);c.rotation.y=r;sc.add(c);K.blob(sc,x,z,.6,.6,.45)});
 const potM=new THREE.MeshStandardMaterial({color:lc(0xb9bec2),metalness:.85,roughness:.35});if(!HK.potSpot){const pot=add(new THREE.LatheGeometry([[0,0],[.17,0],[.2,.03],[.2,.22],[.21,.23]].map(p=>new THREE.Vector2(p[0],p[1])),20),potM,7.4,.74,2.4);
 const lid=add(new THREE.LatheGeometry([[0,.06],[.04,.06],[.04,.045],[.2,.0],[.215,-.005]].map(p=>new THREE.Vector2(p[0],p[1])),20),potM,7.4,.97,2.4);[-1,1].forEach(s=>{const h=add(new THREE.TorusGeometry(.04,.012,6,10,Math.PI),M.metalDark,7.4+s*.22,.92,2.4,s>0?-Math.PI/2:Math.PI/2)});
 P.steam=new THREE.Mesh(new THREE.SphereGeometry(.12,8,6),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.3,depthWrite:false}));P.steam.position.set(7.4,1.2,2.4);sc.add(P.steam)}else{const bowlM=new THREE.MeshStandardMaterial({color:lc(0xe8e0d0),roughness:.3});add(new THREE.CylinderGeometry(.16,.1,.08,18),bowlM,7.4,.78,2.4);[[0xe67e22,0,0],[0xf1c40f,.05,.03],[0x7cb342,-.04,.03]].forEach(([c,dx,dz])=>add(new THREE.SphereGeometry(.045,10,8),new THREE.MeshStandardMaterial({color:lc(c),roughness:.5}),7.4+dx,.84,2.4+dz))}
 const flask=K.cv(256,128,(q,w,h)=>{q.fillStyle="#c0392b";q.fillRect(0,0,w,h);for(let i=0;i<12;i++){q.fillStyle=["#f1c40f","#ffffff","#27ae60"][i%3];q.beginPath();q.arc(i*22+10,h/2,12,0,7);q.fill()}q.fillStyle="#7b1f16";q.fillRect(0,0,w,14);q.fillRect(0,h-14,w,14)});
 add(new THREE.CylinderGeometry(.13,.14,.3,18),new THREE.MeshStandardMaterial({map:flask,roughness:.35}),7.95,.89,2.62);add(new THREE.CylinderGeometry(.1,.13,.05,18),new THREE.MeshStandardMaterial({color:lc(0x7b1f16),roughness:.4}),7.95,1.065,2.62);
 const plateM=new THREE.MeshStandardMaterial({color:lc(0xfaf7f0),roughness:.25});[[6.95,2.15],[6.95,2.65]].forEach(([x,z])=>add(new THREE.CylinderGeometry(.13,.1,.02,20),plateM,x,.75,z));
 const cupM=new THREE.MeshStandardMaterial({color:lc(0xe74c3c),roughness:.4});add(new THREE.CylinderGeometry(.04,.035,.1,12),cupM,7.0,.79,2.4);
 /* ---------- display cabinet ("showglass") with plates and a trophy ---------- */
 kit("bookcaseClosedWide",5.45,3.3,Math.PI/2,2,{wood:"woodDark"});sol(5.18,5.75,2.5,4.0);K.blob(sc,5.45,3.3,.7,1.8,.6);
 [[2.85,1.08],[3.3,1.08],[3.75,1.08]].forEach(([z,y])=>{const p=add(new THREE.CylinderGeometry(.13,.13,.015,20),plateM,5.62,y+.13,z);p.rotation.z=Math.PI/2-.25});
 const tro=add(new THREE.LatheGeometry([[0,0],[.05,0],[.05,.03],[.015,.05],[.015,.12],[.06,.17],[.07,.24],[0,.24]].map(p=>new THREE.Vector2(p[0],p[1])),14),new THREE.MeshStandardMaterial({color:lc(0xd4af37),metalness:.9,roughness:.25}),5.6,1.6,3.3);
 /* ---------- calendar and wall light ---------- */
 const cal=K.cv(160,220,(q,w,h)=>{q.fillStyle="#fff";q.fillRect(0,0,w,h);const g=q.createLinearGradient(0,0,0,h*.5);g.addColorStop(0,"#1f5aa6");g.addColorStop(1,"#5dade2");q.fillStyle=g;q.fillRect(0,0,w,h*.5);q.fillStyle="#f4d03f";q.beginPath();q.arc(w*.5,h*.28,26,0,7);q.fill();q.fillStyle="#fff";q.font="bold 14px Arial";q.textAlign="center";q.fillText("GRACE ASSEMBLY",w/2,h*.47);
  q.fillStyle="#c0392b";q.font="900 22px Arial";q.fillText("2027",w/2,h*.6);q.fillStyle="#555";for(let r=0;r<5;r++)for(let c=0;c<7;c++)q.fillRect(14+c*19,h*.65+r*14,12,8)});cal.wrapS=cal.wrapT=THREE.ClampToEdgeWrapping;add(new THREE.PlaneGeometry(.34,.47),new THREE.MeshStandardMaterial({map:cal,roughness:.8}),6.1,1.65,.1,0,false);
 const lamp=new THREE.PointLight(0xffc98a,.7,7.5,1.6);lamp.position.set(10.2,2.35,2.1);lamp.castShadow=false;sc.add(lamp);P.lamp=lamp;
 /* per-frame: fans spin, clock ticks, lamp follows NEPA */
 let lastMin=-1;P.anim=(t,dt)=>{P.tvTex.tick(t);P.fanG.visible=cam.position.distanceTo(P.fanG.position)>3.4;const power=!(G.blk&&!(typeof JUMIA!=="undefined"&&JUMIA.power()));if(power){P.fan.rotation.y+=dt*9;P.sfan.rotation.z+=dt*18;P.sfanHead.rotation.y=Math.sin(t*.4)*.6}const m=Math.floor(G.t%1440);if(m!==lastMin){lastMin=m;P.clock()}
  const h=G.t%1440/60,day=h>=6.5&&h<18.5;P.lamp.intensity=power?(day?.45:1.15):.05;if(P.steam&&!HK.potSpot)P.steam.position.y=1.2+Math.sin(t*2)*.04};
 /* anchors for the game */
 P.sofaSpot={x:10.2,z:2.78,seat:{x:10.2,z:3.42,ry:Math.PI,h:SOFA_H,bk:.12}};P.potSpot=HK.potSpot||{x:7.4,z:1.35};P.diningSeat={x:6.85,z:1.68,ry:0,h:.49,bk:.08,ap:{x:6.85,z:1.05}};P.diningTable={x:6.85,y:.755,z:2.12};
 P.way={papa:[11.6,2.85],mamaA:[12.4,1.2],mamaB:[8.7,1.25],sib:x=>[10.9+x*.55,1.25]};
 return P}

/* ---------- helpers shared by the rooms ---------- */
function topAt(obj,x,z,fallback){try{obj.updateMatrixWorld(true);const rc=new THREE.Raycaster(new THREE.Vector3(x,3,z),new THREE.Vector3(0,-1,0));const h=rc.intersectObject(obj,true);return h.length?h[0].point.y:fallback}catch(e){return fallback}}
function boxOf(obj){obj.updateMatrixWorld(true);return new THREE.Box3().setFromObject(obj)}
function meshesOf(obj){const a=[];obj.traverse(m=>{if(m.isMesh)a.push(m)});return a}
/* TV picture: four channels drawn on a small canvas, ~10 frames a second */
function tvPainter(){const c=document.createElement("canvas");c.width=192;c.height=108;const q=c.getContext("2d"),tex=new THREE.CanvasTexture(c);tex.encoding=THREE.sRGBEncoding;let last=-1;
 const TICK="BREAKING: Fuel price drops small  •  Super Eagles qualify  •  NEPA promises 24-hour light in Lagos  •  JAMB results out next week  •  ";
 function draw(t){const w=192,h=108,off=!!(G.blk&&!(typeof JUMIA!=="undefined"&&JUMIA.power()));if(off){q.fillStyle="#07090c";q.fillRect(0,0,w,h);q.fillStyle="rgba(255,255,255,.05)";q.fillRect(20,10,60,90);return}
  const ch=Math.floor(t/18)%4;
  if(ch===0){const g=q.createLinearGradient(0,0,w,h);g.addColorStop(0,"#0d2b5c");g.addColorStop(1,"#1b4f9c");q.fillStyle=g;q.fillRect(0,0,w,h);q.fillStyle="rgba(255,255,255,.08)";for(let i=0;i<6;i++)q.fillRect(110+i*12,10,6,60);
   q.fillStyle="#2c1a12";q.beginPath();q.arc(62,42,15,0,7);q.fill();q.fillStyle="#1d2a44";q.beginPath();q.ellipse(62,82,30,24,0,Math.PI,0);q.fill();q.fillRect(32,80,60,22);q.fillStyle="#c0392b";q.fillRect(56,62,12,16);
   q.fillStyle="#c0392b";q.fillRect(0,h-20,w,20);q.fillStyle="#fff";q.font="bold 11px Arial";const tx=(t*40)%(TICK.length*6.2);q.fillText(TICK+TICK,-tx,h-6);q.fillStyle="#fff";q.font="900 12px Arial";q.fillText("NTV NEWS",w-70,16);q.fillStyle="#e74c3c";q.beginPath();q.arc(w-78,12,3,0,7);q.fill()}
  else if(ch===1){for(let i=0;i<8;i++){q.fillStyle=i%2?"#2e8b3e":"#34a047";q.fillRect(i*24,0,24,h)}q.strokeStyle="rgba(255,255,255,.8)";q.lineWidth=1.5;q.strokeRect(8,8,w-16,h-16);q.beginPath();q.moveTo(w/2,8);q.lineTo(w/2,h-8);q.stroke();q.beginPath();q.arc(w/2,h/2,16,0,7);q.stroke();
   const bx=w/2+Math.sin(t*1.3)*70,by=h/2+Math.sin(t*2.1)*30;for(let i=0;i<10;i++){const px=w/2+Math.sin(t*1.3-i*.4)*(60-i*3)+(i%2?20:-20),py=h/2+Math.cos(t*.9+i)*35;q.fillStyle=i%2?"#ffffff":"#1b8a2f";q.beginPath();q.arc(px,py,4,0,7);q.fill();q.fillStyle=i%2?"#0f7a2f":"#f1c40f";q.fillRect(px-1,py-1,2,2)}
   q.fillStyle="#fff";q.beginPath();q.arc(bx,by,2.5,0,7);q.fill();q.fillStyle="rgba(0,0,0,.65)";q.fillRect(6,6,86,16);q.fillStyle="#fff";q.font="bold 11px Arial";q.fillText("NGA 1 - 0 GHA  "+(10+Math.floor(t/3)%80)+"'",10,18)}
  else if(ch===2){q.fillStyle="#120a22";q.fillRect(0,0,w,h);for(let i=0;i<16;i++){const v=(Math.sin(t*6+i*.9)+1)/2*60+10;q.fillStyle="hsl("+((i*22+t*60)%360)+",80%,55%)";q.fillRect(4+i*12,h-v-6,8,v)}const s=1+Math.sin(t*8)*.06;q.save();q.translate(w/2,52);q.scale(s,s);q.fillStyle="#f1c40f";q.beginPath();q.arc(0,-18,8,0,7);q.fill();q.fillRect(-9,-10,18,24);q.rotate(Math.sin(t*6)*.5);q.fillRect(9,-8,16,4);q.rotate(-Math.sin(t*6));q.fillRect(-25,-8,16,4);q.restore();q.fillStyle="#fff";q.font="900 13px Arial";q.fillText("NAIJA HITS",8,18)}
  else{const g=q.createLinearGradient(0,0,0,h);g.addColorStop(0,"#5b3a29");g.addColorStop(1,"#2b1a12");q.fillStyle=g;q.fillRect(0,0,w,h);q.fillStyle="#8a5a3a";q.fillRect(0,70,w,38);q.fillStyle="#f6d7a7";q.fillRect(130,14,40,30);
   const nod=Math.sin(t*3)*2;[[60,"#c0392b",0],[128,"#1f5aa6",1]].forEach(([x,c,k])=>{q.fillStyle="#3b2416";q.beginPath();q.arc(x,40+(k?0:nod),11,0,7);q.fill();q.fillStyle=c;q.beginPath();q.ellipse(x,78,20,26,0,Math.PI,0);q.fill();q.fillRect(x-20,76,40,30)});
   q.fillStyle="rgba(0,0,0,.6)";q.fillRect(0,h-22,w,22);q.fillStyle="#ffeb3b";q.font="bold 11px Arial";q.textAlign="center";q.fillText(["“You cannot marry that man!”","“Mama, I love him o!”","“Over my dead body!”"][Math.floor(t/3)%3],w/2,h-8);q.textAlign="left";q.fillStyle="#fff";q.font="900 10px Arial";q.fillText("NOLLYWOOD TV",6,14)}}
 return{tex,tick(t){const f=Math.floor(t*10);if(f===last)return;last=f;draw(t);tex.needsUpdate=true}}}
/* desktop computer screen: off, booting, then a desktop with a JAMB practice app */
function pcPainter(){const c=document.createElement("canvas");c.width=256;c.height=160;const q=c.getContext("2d"),tex=new THREE.CanvasTexture(c);tex.encoding=THREE.sRGBEncoding;let last=-1,onAt=-1,was=false;
 function draw(t,on){const w=256,h=160;if(!on){q.fillStyle="#05070a";q.fillRect(0,0,w,h);q.fillStyle="rgba(255,255,255,.06)";q.beginPath();q.moveTo(20,0);q.lineTo(90,0);q.lineTo(40,h);q.lineTo(0,h);q.fill();q.fillStyle="#1d6fd6";q.fillRect(w-14,h-10,4,4);return}
  const a=t-onAt;if(a<1.6){q.fillStyle="#000";q.fillRect(0,0,w,h);q.fillStyle="#2ecc71";q.font="900 22px Arial";q.textAlign="center";q.fillText("NaijaOS",w/2,h/2);q.fillStyle="#333";q.fillRect(w/2-40,h/2+16,80,5);q.fillStyle="#2ecc71";q.fillRect(w/2-40,h/2+16,80*a/1.6,5);q.textAlign="left";return}
  const g=q.createLinearGradient(0,0,w,h);g.addColorStop(0,"#0b6b3a");g.addColorStop(1,"#0c3d63");q.fillStyle=g;q.fillRect(0,0,w,h);q.fillStyle="rgba(255,255,255,.07)";q.beginPath();q.arc(200,40,60,0,7);q.fill();
  [["📁",10],["🌐",42],["🏦",74]].forEach(([e,y])=>{q.fillStyle="rgba(255,255,255,.15)";q.fillRect(8,y,20,20)});
  const ap=Math.floor(a/9)%3,x0=38,y0=12,ww=210,hh=124;q.fillStyle="#f4f6f8";q.fillRect(x0,y0,ww,hh);q.fillStyle=["#1f5aa6","#c0392b","#117a65"][ap];q.fillRect(x0,y0,ww,14);q.fillStyle="#fff";q.font="bold 9px Arial";q.fillText(["JAMB CBT Practice","NaijaJobs Portal","FirstBank Online"][ap],x0+5,y0+10);
  q.fillStyle="#222";q.font="9px Arial";
  if(ap===0){q.fillText("Q"+(1+Math.floor(a/3)%40)+". Which gas do plants absorb?",x0+6,y0+28);const pick=Math.floor(a*1.2)%4;["Oxygen","Carbon dioxide","Nitrogen","Hydrogen"].forEach((o,i)=>{q.fillStyle=i===pick?"#d6eaff":"#fff";q.fillRect(x0+6,y0+34+i*17,ww-12,14);q.strokeStyle="#bbb";q.strokeRect(x0+6,y0+34+i*17,ww-12,14);q.fillStyle="#222";q.fillText(String.fromCharCode(65+i)+".  "+o,x0+10,y0+44+i*17)});q.fillStyle="#ddd";q.fillRect(x0+6,y0+hh-12,ww-12,5);q.fillStyle="#2ecc71";q.fillRect(x0+6,y0+hh-12,(ww-12)*((a%30)/30),5)}
  else if(ap===1){const sc=(a*14)%80;q.save();q.beginPath();q.rect(x0,y0+14,ww,hh-14);q.clip();["Bank cleaner · Yaba · ₦60k","Sales rep · Ikeja · ₦80k","Data entry · VI · ₦120k","Teacher · Surulere · ₦90k","Cashier · Lekki · ₦75k","Driver · Ikoyi · ₦100k","Intern · Tech Hub · ₦50k","Security · Ojota · ₦55k"].forEach((j,i)=>{const yy=y0+24+i*20-sc;q.fillStyle="#fff";q.fillRect(x0+6,yy,ww-12,17);q.fillStyle="#c0392b";q.fillRect(x0+6,yy,3,17);q.fillStyle="#222";q.fillText(j,x0+13,yy+12)});q.restore()}
  else{q.fillText("Account balance",x0+8,y0+30);q.font="bold 18px Arial";q.fillText("₦"+Math.round(G.cash||0).toLocaleString(),x0+8,y0+52);q.font="9px Arial";for(let i=0;i<4;i++){q.fillStyle="#eef";q.fillRect(x0+8,y0+62+i*14,ww-16,11);q.fillStyle="#555";q.fillText(["Airtime  -₦500","Transfer  +₦5,000","POS  -₦2,000","SMS alert  -₦50"][i],x0+12,y0+70+i*14)}}
  if(Math.floor(t*2)%2){q.fillStyle="#222";q.fillRect(x0+ww-30,y0+hh-26,1,9)}
  q.fillStyle="rgba(10,20,30,.85)";q.fillRect(0,h-14,w,14);q.fillStyle="#2ecc71";q.fillRect(4,h-11,10,8);q.fillStyle="#fff";q.font="bold 9px Arial";q.fillText(clock(),w-52,h-4)}
 return{tex,tick(t,on){if(on&&!was)onAt=t;was=on;const f=Math.floor(t*8);if(f===last)return;last=f;draw(t,on);tex.needsUpdate=true}}}
/* a real wardrobe: carcass, two doors with handles, a mirror, crown and plinth */
function wardrobe(M){const g=new THREE.Group(),W=1.6,Dp=.58,H=2.1,wood=M.wood,dark=M.woodDark;const box=(w,h,d,m,x,y,z)=>{const e=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);e.position.set(x,y,z);e.castShadow=true;e.receiveShadow=true;g.add(e);return e};
 box(W,H-.12,Dp,wood,0,(H-.12)/2+.08,0);box(W+.06,.08,Dp+.05,dark,0,H+.0,0);box(W+.1,.04,Dp+.08,dark,0,H+.05,0);box(W-.04,.08,Dp-.04,dark,0,.04,0);
 const mirror=new THREE.MeshStandardMaterial({color:0xdfe8ee,metalness:.95,roughness:.06}),chrome=M.chrome;
 [-1,1].forEach(s=>{const d=box(W/2-.03,H-.22,.03,dark,s*W/4,H/2+.03,Dp/2+.015);[[.55],[1.35]].forEach(()=>{});box(W/2-.13,H-.4,.012,wood,s*W/4,H/2+.03,Dp/2+.035);
  const hdl=box(.025,.32,.03,chrome,s*.07,1.05,Dp/2+.06)});box(.33,1.1,.006,mirror,W/4,1.15,Dp/2+.044);return g}
/* side-by-side double-door fridge with lights inside */
function fridge(M,c){const g=new THREE.Group(),W=.9,Dp=.72,H=1.8,steel=new THREE.MeshStandardMaterial({color:0xc6cbd0,metalness:.75,roughness:.3}),dk=new THREE.MeshStandardMaterial({color:0x2b2f33,metalness:.4,roughness:.4});
 const body=new THREE.Mesh(new THREE.BoxGeometry(W,H,Dp-.05),dk);body.position.set(0,H/2+.02,-.025);g.add(body);
 const ins=new THREE.Group();g.add(ins);const lite=new THREE.Mesh(new THREE.BoxGeometry(W-.06,H-.1,.01),new THREE.MeshBasicMaterial({color:0xeef6ff}));lite.position.set(0,H/2,-Dp/2+.05);ins.add(lite);
 [.45,.85,1.25].forEach(y=>{const sh=new THREE.Mesh(new THREE.BoxGeometry(W-.08,.012,Dp-.15),new THREE.MeshStandardMaterial({color:0xcfe6f2,transparent:true,opacity:.6}));sh.position.set(0,y,-.05);ins.add(sh)});
 [[0xd8321f,-.25,.5],[0xf6b800,-.1,.5],[0x3a1a0a,.15,.5],[0x2a9d8f,.3,.9],[0xf7f7f2,-.2,.9],[0x7cb342,.05,1.3],[0xe67e22,-.25,1.3]].forEach(([cl,x,y])=>{const b=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.18,10),new THREE.MeshStandardMaterial({color:cl,roughness:.3}));b.position.set(x,y+.1,.0);ins.add(b)});ins.visible=false;
 const door=(s)=>{const hg=new THREE.Group();hg.position.set(s*W/2,0,Dp/2-.03);g.add(hg);const d=new THREE.Mesh(new THREE.BoxGeometry(W/2-.008,H,.06),steel);d.position.set(-s*(W/4),H/2+.02,0);d.castShadow=true;hg.add(d);
  const h=new THREE.Mesh(new THREE.BoxGeometry(.025,.7,.03),M.chrome);h.position.set(-s*(W/2-.06),1.1,.05);hg.add(h);return{hg,d}};
 const L=door(-1),Rr=door(1);const disp=new THREE.Mesh(new THREE.BoxGeometry(.18,.28,.01),dk);disp.position.set(-W/4,1.2,.035);L.hg.add(disp);const led=new THREE.Mesh(new THREE.BoxGeometry(.08,.03,.005),new THREE.MeshBasicMaterial({color:0x5dade2}));led.position.set(-W/4,1.29,.042);L.hg.add(led);
 g.userData.set=k=>{L.hg.rotation.y=-1.75*k;Rr.hg.rotation.y=1.75*k;ins.visible=k>.03};g.userData.meshes=[body,L.d,Rr.d];return g}
function playerArea(I,c){const sc=I.sc,K=KIT,M=K.mats(),FL=c.FL,lv=c.lv,P={};
 const add=(g,m,x,y,z,ry,cast)=>{const e=new THREE.Mesh(g,m);e.position.set(x,y,z);if(ry)e.rotation.y=ry;e.castShadow=cast!==false;e.receiveShadow=true;sc.add(e);return e};
 const kit=(n,x,z,ry,s,m,y)=>K.place(n,sc,{x,z,y:y||0,ry:(ry||0)+FAC,s,m});
 const sol=(a,b,cc,d)=>I.sol.push([a,b,cc,d]);
 const lab=(t,x,z)=>I.labels.push(slab(t,x,2.2,z,sc,1.6));
 /* ---------- walls: a private bedroom with a real door; the kitchen and hallway stay open ---------- */
 c.wall(-1.9,-.75,6.2,0,0,1,[[-3.1,2.1,0,2.7],[2.1,3.0,2.15,2.7],[3.0,3.1,0,2.7]]);c.wall(1.2,-2.375,3.25,Math.PI/2,1,0);
 sol(-5,.2,-.83,-.67);sol(1.1,1.3,-.83,-.67);sol(1.12,1.28,-4,-.67);
 const dh=new THREE.Group();dh.position.set(1.1,0,-.75);sc.add(dh);const leaf=new THREE.Mesh(new THREE.BoxGeometry(.88,2.1,.045),M.woodLight);leaf.position.set(-.44,1.05,0);leaf.castShadow=true;dh.add(leaf);
 const knob=new THREE.Mesh(new THREE.SphereGeometry(.03,10,8),M.chrome);knob.position.set(-.8,1.0,.04);dh.add(knob);const knob2=knob.clone();knob2.position.z=-.04;dh.add(knob2);
 [[-.44,.5],[-.44,1.5]].forEach(([x,y])=>{const p=new THREE.Mesh(new THREE.BoxGeometry(.66,.7,.01),M.wood);p.position.set(x,y,.027);dh.add(p);const p2=p.clone();p2.position.z=-.027;dh.add(p2)});P.door=dh;P.doorO=0;
 const me=(G.nm||"").split(" ")[0]||"Your";lab("🛏️ "+(me==="Your"?"Your":me+"'s")+" room",-2.2,-1.5);lab("🍳 Kitchen",3,-1.4);
 /* ---------- bedroom: a real bed, bedside table and phone, rug, wardrobe, study desk with a desktop PC ---------- */
 const duvet=new THREE.MeshStandardMaterial({map:K.ankaraTex(["#2f6f73","#7a1f2b","#1f5aa6"][Math.min(2,FL("bed"))],"#f2c14e","#ffffff","#e8a317"),roughness:.9});
 const bed=kit("bedDouble",-3.85,-2.92,0,[1.6,1.45,1.75],{carpet:duvet,carpetWhite:"linen",wood:"woodDark",metal:"metalDark"});sol(-4.65,-3.05,-3.92,-1.93);K.blob(sc,-3.85,-2.92,1.8,2.3,.6);
 const bb=boxOf(bed),mt=topAt(bed,-3.85,-2.5,.5);P.bed={x:-3.85,z:-2.92,y:mt,foot:bb.max.z-.12,head:bb.min.z,ex:bb.max.x};
 const pillow=new THREE.Mesh(new THREE.BoxGeometry(1,1,1,3,3,1),M.linen);{const p=pillow.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)*2,y=p.getY(i)*2;p.setZ(i,p.getZ(i)*(1-.6*Math.max(x*x,y*y)))}pillow.geometry.computeVertexNormals()}
 [-4.18,-3.52].forEach(x=>{const pw=pillow.clone();pw.scale.set(.5,.3,.16);pw.rotation.x=-1.25;pw.position.set(x,mt+.07,bb.min.z+.35);pw.castShadow=true;sc.add(pw)});
 const rugB=new THREE.MeshStandardMaterial({map:K.rugTex("#2f6f73","#1b3a3c","#e0b35c","#f2e4c4"),roughness:.95});rugB.map.wrapS=rugB.map.wrapT=THREE.ClampToEdgeWrapping;add(new THREE.BoxGeometry(1.0,.012,1.7),rugB,-2.55,.014,-2.55,0,false);
 const bt=kit("cabinetBedDrawerTable",-4.62,-1.42,Math.PI/2,[1.9,2,2],{wood:"wood"});sol(-4.95,-4.3,-1.68,-1.18);const btop=topAt(bt,-4.62,-1.42,.52);add(new THREE.BoxGeometry(.08,.012,.15),new THREE.MeshStandardMaterial({color:0x111111,roughness:.3}),-4.62,btop+.006,-1.32);kit("lampSquareTable",-4.62,-1.55,0,1.5,{lamp:"lamp"},btop);
 const wd=wardrobe(M);wd.position.set(.89,0,-2.62);wd.rotation.y=-Math.PI/2;sc.add(wd);sol(.58,1.18,-3.44,-1.8);K.blob(sc,.89,-2.62,.8,1.8,.55);
 /* study desk under the window */
 const desk=kit("desk",-1.3,-3.6,0,[1.8,2,1.6],{wood:"woodLight",metal:"metalDark"});sol(-1.96,-.64,-3.92,-3.28);K.blob(sc,-1.3,-3.6,1.5,.8,.5);
 const dTop=topAt(desk,-1.3,-3.45,.76);
 const mon=kit("computerScreen",-1.3,-3.73,0,1.9,{metalDark:"metalDark",metal:"metalDark"},dTop);const mb=boxOf(mon),ms=new THREE.Vector3();mb.getSize(ms);
 const pc=pcPainter();P.pc=pc;const scr=new THREE.Mesh(new THREE.PlaneGeometry(ms.x*.86,ms.y*.56),new THREE.MeshBasicMaterial({map:pc.tex,toneMapped:false}));scr.position.set(-1.3,mb.min.y+ms.y*.62,mb.max.z+.004);sc.add(scr);P.scr=scr;
 kit("computerKeyboard",-1.3,-3.42,0,1.7,{metalDark:"metalDark",metalMedium:"metal"},dTop);add(new THREE.BoxGeometry(.06,.025,.1),M.metalDark,-.82,dTop+.012,-3.42);
 const tower=add(new THREE.BoxGeometry(.2,.42,.44),M.metalDark,-.85,.21,-3.62);add(new THREE.BoxGeometry(.01,.02,.02),new THREE.MeshBasicMaterial({color:0x3ba3ff}),-.85,.36,-3.395,0,false);
 kit("lampSquareTable",-1.85,-3.72,0,1.5,{lamp:"lamp"},dTop);[0xc0392b,0x1f5aa6,0xf1c40f].forEach((cl,i)=>add(new THREE.BoxGeometry(.04,.24,.17),new THREE.MeshStandardMaterial({color:cl,roughness:.6}),-.75+i*.045,dTop+.12,-3.76));
 const chair=kit("chairDesk",-1.3,-2.88,Math.PI,1.55,{metalMedium:"metalDark",carpet:"leather"});const cTop=topAt(chair,-1.3,-2.85,.48);
 P.desk={approach:{x:-1.3,z:-2.15},seat:{x:-1.3,z:-2.92,ry:Math.PI,h:cTop,bk:.05},propAt:{x:-1.3,y:dTop+.01,z:-3.33,ry:Math.PI},meshes:meshesOf(desk)};
 /* ---------- kitchen: worktops, sink, cooker, hood, upper cabinets, tiles, fridge, utensils, Mama's pot ---------- */
 const S=[2,2,1.35];
 kit("kitchenSink",2.66,-3.58,0,S);kit("kitchenCabinet",3.52,-3.58,0,S);kit("kitchenCabinet",4.6,-3.56,-Math.PI/2,S);
 const stove=kit("kitchenStove",4.6,-2.7,-Math.PI/2,S);kit("kitchenCabinet",4.6,-1.84,-Math.PI/2,S);kit("hoodModern",4.72,-2.7,-Math.PI/2,2,{metalMedium:"metal"},1.55);
 sol(2.2,4.95,-3.95,-3.2);sol(4.25,4.95,-3.95,-1.4);K.blob(sc,3.4,-3.55,2.6,.9,.5);K.blob(sc,4.6,-2.6,.9,2.6,.5);
 const gran=new THREE.MeshStandardMaterial({map:K.cv(256,256,(q,w,h)=>{q.fillStyle="#3b3936";q.fillRect(0,0,w,h);for(let i=0;i<3000;i++){const v=Math.random();q.fillStyle=v<.5?"rgba(255,255,255,"+(Math.random()*.25)+")":"rgba(0,0,0,"+(Math.random()*.3)+")";q.fillRect(Math.random()*w,Math.random()*h,2,2)}}),roughness:.25,metalness:.1});
 const ctop=topAt(stove,4.6,-2.4,.9);add(new THREE.BoxGeometry(1.8,.035,.7),gran,3.08,ctop+.012,-3.58,0,false);add(new THREE.BoxGeometry(.72,.035,.92),gran,4.6,ctop+.012,-3.52,0,false);add(new THREE.BoxGeometry(.72,.035,.9),gran,4.6,ctop+.012,-1.84,0,false);
 add(new THREE.BoxGeometry(.3,ctop,.66),M.white,4.1,ctop/2,-3.58);
 const tile=K.cv(256,128,(q,w,h)=>{for(let x=0;x<w;x+=32)for(let y=0;y<h;y+=32){const v=225+Math.floor(Math.random()*20);q.fillStyle="rgb("+v+","+(v+2)+","+(v-4)+")";q.fillRect(x+1,y+1,30,30);if(Math.random()<.12){q.fillStyle="#2f6f73";q.fillRect(x+8,y+8,16,16)}}q.fillStyle="#b9b4a8";for(let x=0;x<w;x+=32)q.fillRect(x,0,1,h);for(let y=0;y<h;y+=32)q.fillRect(0,y,w,1)});tile.wrapS=tile.wrapT=THREE.RepeatWrapping;
 const tm=new THREE.MeshStandardMaterial({map:tile,roughness:.3});const t1=tile.clone();t1.needsUpdate=true;t1.repeat.set(2.7/1.6,1);add(new THREE.PlaneGeometry(2.7,.62),new THREE.MeshStandardMaterial({map:t1,roughness:.3}),3.58,ctop+.33,-3.905,0,false);
 const t2=tile.clone();t2.needsUpdate=true;t2.repeat.set(2.5/1.6,1);const bs=add(new THREE.PlaneGeometry(2.5,.62),new THREE.MeshStandardMaterial({map:t2,roughness:.3}),4.905,ctop+.33,-2.68,-Math.PI/2,false);
 const upM=M.wood;[[2.66,-3.75],[3.52,-3.75]].forEach(([x,z])=>{add(new THREE.BoxGeometry(.84,.62,.34),upM,x,1.85,z);add(new THREE.BoxGeometry(.012,.5,.012),M.chrome,x-.05,1.7,z+.18);add(new THREE.BoxGeometry(.012,.5,.012),M.chrome,x+.05,1.7,z+.18);add(new THREE.BoxGeometry(.004,.56,.004),M.woodDark,x,1.85,z+.172)});
 add(new THREE.BoxGeometry(.34,.62,.84),upM,4.75,1.85,-1.86);
 /* Mama's pot, idle pot, kettle, utensils, chopping board, plate rack, gas cylinder */
 const potM=new THREE.MeshStandardMaterial({color:0xb9bec2,metalness:.85,roughness:.35});const mp=new THREE.Group();mp.position.set(4.6,ctop+.03,-1.84);sc.add(mp);
 const pb=new THREE.Mesh(new THREE.LatheGeometry([[0,0],[.2,0],[.23,.03],[.23,.26],[.24,.27]].map(p=>new THREE.Vector2(p[0],p[1])),20),potM);pb.castShadow=true;mp.add(pb);const pl2=new THREE.Mesh(new THREE.LatheGeometry([[0,.06],[.045,.06],[.045,.045],[.23,0],[.245,-.005]].map(p=>new THREE.Vector2(p[0],p[1])),20),potM);pl2.position.y=.27;mp.add(pl2);
 [-1,1].forEach(s=>{const h=new THREE.Mesh(new THREE.TorusGeometry(.045,.012,6,10,Math.PI),M.metalDark);h.position.set(0,.22,s*.25);h.rotation.y=Math.PI/2*(s>0?0:2);mp.add(h)});
 P.steam=new THREE.Mesh(new THREE.SphereGeometry(.13,8,6),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.3,depthWrite:false}));P.steam.position.set(4.6,ctop+.5,-1.84);sc.add(P.steam);P.steamY=ctop+.5;
 P.potSpot={x:3.78,z:-1.84};
 const pot0=add(new THREE.CylinderGeometry(.13,.12,.16,18),potM,4.62,ctop+.09,-2.9);P.pot0=pot0;
 {const kt=FL("kettle");if(kt>=1){add(new THREE.CylinderGeometry(.07,.09,.2,14),new THREE.MeshStandardMaterial({color:kt>1?0xf2f2f2:0xb0b4b8,roughness:.3,metalness:kt>1?0:.7}),4.6,ctop+.11,-3.6)}}
 add(new THREE.BoxGeometry(.4,.02,.26),M.woodLight,3.45,ctop+.025,-3.55,.1);const tom=add(new THREE.SphereGeometry(.04,10,8),new THREE.MeshStandardMaterial({color:0xd8321f,roughness:.4}),3.4,ctop+.07,-3.55);
 add(new THREE.CylinderGeometry(.06,.05,.14,12),M.metal,3.85,ctop+.08,-3.7);[-.02,0,.02].forEach((dx,i)=>add(new THREE.CylinderGeometry(.008,.008,.28,5),i===1?M.woodDark:M.metal,3.85+dx,ctop+.2,-3.7+dx));
 const rack=new THREE.Group();rack.position.set(2.95,ctop+.02,-3.75);sc.add(rack);for(let i=0;i<5;i++){const pl=new THREE.Mesh(new THREE.CylinderGeometry(.11,.11,.012,18),new THREE.MeshStandardMaterial({color:0xfaf7f0,roughness:.25}));pl.rotation.x=Math.PI/2-.2;pl.position.set(-.16+i*.07,.11,0);rack.add(pl)}
 const cyl=add(new THREE.CylinderGeometry(.16,.16,.5,16),new THREE.MeshStandardMaterial({color:0x1f7a4d,roughness:.4,metalness:.3}),4.7,.25,-1.1);add(new THREE.CylinderGeometry(.05,.07,.08,10),M.metal,4.7,.54,-1.1);sol(4.5,4.9,-1.3,-.9);
 const fr=fridge(M);fr.position.set(1.76,0,-3.56);sc.add(fr);sol(1.3,2.22,-3.95,-3.18);K.blob(sc,1.76,-3.55,1.0,.9,.55);
 P.fr={kind:"fridge",stand:{x:1.76,z:-2.62},face:Math.PI,set:fr.userData.set,meshes:fr.userData.meshes};
 P.cook={approach:{x:3.78,z:-2.7},stand:{x:3.98,z:-2.7},propAt:{x:4.6,y:ctop+.01,z:-2.7},face:Math.PI/2};P.stoveMeshes=meshesOf(stove);
 /* ---------- hallway: reading chair, side table and plant, shoe rack, mirror ---------- */
 const rc=kit("loungeChairRelax",-4.15,2.45,Math.PI/2,1.75,{carpet:"leather",wood:"woodDark",metal:"metalDark"});sol(-4.85,-3.55,1.95,2.95);K.blob(sc,-4.15,2.45,1.1,1.0,.55);
 P.chair={x:-3.15,z:2.45,seat:{x:-4.05,z:2.45,ry:Math.PI/2,h:topAt(rc,-4.1,2.45,.45),bk:.08}};
 kit("cabinetBedDrawerTable",-4.62,3.45,Math.PI/2,[1.8,2,1.2],{wood:"wood"});kit("plantSmall2",-4.62,3.45,0,2,null,.52);sol(-4.95,-4.3,3.2,3.75);
 const shoe=new THREE.Group();shoe.position.set(2.3,0,3.75);sc.add(shoe);const sw=new THREE.Mesh(new THREE.BoxGeometry(1,.5,.32),M.wood);sw.position.y=.25;sw.castShadow=true;shoe.add(sw);[0x1c1c1c,0x8e2c48,0xf2f2f2,0x5a3b22].forEach((cl,i)=>{const s=new THREE.Mesh(new THREE.BoxGeometry(.12,.07,.26),new THREE.MeshStandardMaterial({color:cl,roughness:.5}));s.position.set(-.35+i*.23,.535,0);shoe.add(s)});sol(1.75,2.85,3.55,3.95);
 const mir=add(new THREE.PlaneGeometry(.55,.9),new THREE.MeshStandardMaterial({color:0xdfe8ee,metalness:.95,roughness:.05}),2.3,1.55,3.905,Math.PI,false);add(new THREE.BoxGeometry(.62,.97,.02),M.woodDark,2.3,1.55,3.915);
 /* ---------- per frame: bedroom door, desk screen, Mama's pot steam ---------- */
 P.tick=(t,dt)=>{const near=Math.hypot(PI.x-.65,PI.z+.75)<1.35;P.doorO+=((near?1:0)-P.doorO)*Math.min(1,dt*5);P.door.rotation.y=-1.45*P.doorO;
  const on=!!(PI.sit&&Math.abs(PI.sit.x+1.3)<.15&&Math.abs(PI.sit.z+2.92)<.2)||(typeof ACTV!=="undefined"&&ACTV&&/Study/i.test(ACTV.lbl||ACTV.label||""));P.pc.tick(t,on&&!(G.blk&&!(typeof JUMIA!=="undefined"&&JUMIA.power())));
  if(P.steam){P.steam.position.y=P.steamY+Math.sin(t*2)*.04}};
 HK.potSpot=P.potSpot;HK.steam=P.steam;
 return P}
const HK={};

/* ---------- a foam mattress on the floor (off-campus style): rounded foam, fitted sheet, pillow, wrapper ---------- */
let MGEO=null;
function mattress(sc,x,z,o){o=o||{};const K=KIT,M=K.mats();if(!MGEO){const g=new THREE.BoxGeometry(1,1,1,6,2,8),p=g.attributes.position;for(let i=0;i<p.count;i++){const X=p.getX(i)*2,Y=p.getY(i)*2,Z=p.getZ(i)*2;const e=Math.max(Math.abs(X),Math.abs(Z));if(Y>0)p.setY(i,p.getY(i)*(1+.15*(1-e*e)));if(Math.abs(Y)>.9){p.setX(i,p.getX(i)*(1-.035*Math.abs(Y)));p.setZ(i,p.getZ(i)*(1-.02*Math.abs(Y)))}}g.computeVertexNormals();MGEO=g}
 const W=o.w||1.3,L=o.l||1.95,H=o.h||.2,g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=o.ry||0;sc.add(g);
 const sheetT=K.ankaraTex(...(o.cols||["#f2ead8","#2f6f73","#c4683f","#e8a317"]));sheetT.repeat.set(1.3,2);const sheet=new THREE.MeshStandardMaterial({map:sheetT,roughness:.9}),side=new THREE.MeshStandardMaterial({color:K.lc(o.side||0xe9e3d3),roughness:.95});
 const m=new THREE.Mesh(MGEO,[side,side,sheet,side,side,side]);m.scale.set(W,H,L);m.position.y=H/2;m.castShadow=true;m.receiveShadow=true;g.add(m);
 const pg=new THREE.BoxGeometry(1,1,1,3,3,1),pp=pg.attributes.position;for(let i=0;i<pp.count;i++){const a=pp.getX(i)*2,b=pp.getY(i)*2;pp.setZ(i,pp.getZ(i)*(1-.6*Math.max(a*a,b*b)))}pg.computeVertexNormals();
 const pil=new THREE.Mesh(pg,M.linen);pil.scale.set(.62,.34,.16);pil.rotation.x=-1.35;pil.position.set(0,H+.06,-L/2+.3);pil.castShadow=true;g.add(pil);
 const wr=new THREE.Mesh(new THREE.BoxGeometry(W*.96,.035,.55),new THREE.MeshStandardMaterial({map:K.ankaraTex(...(o.wrap||["#7a1f2b","#f2c14e","#1f5aa6","#ffffff"])),roughness:.9}));wr.position.set(0,H+.03,L/2-.45);wr.rotation.y=.04;wr.castShadow=true;g.add(wr);
 K.blob(sc,x,z,W+.4,L+.4,.45);return{g,top:H*1.12}}
/* ---------- roommates: real people who share your room (1 or 2) ---------- */
const RLINES=[["Abeg, who chop my noodles for the cupboard?","Who ate my noodles from the cupboard?"],["NEPA don take light again. My phone don die!","Power is out again. My phone is dead!"],["You go read today abi na only phone?","Are you studying today or just on your phone?"],["Landlord dey call me since morning 😩","The landlord has been calling me all morning 😩"],["Make we contribute buy gas this week.","Let's chip in for cooking gas this week."],["Who leave plate for sink? Abeg wash am.","Who left plates in the sink? Please wash them."],["I get interview tomorrow. Pray for me o!","I have an interview tomorrow. Wish me luck!"],["This hot don too much. Make we on fan.","It's so hot. Let's turn on the fan."]];
function roommates(I,list){const sc=I.sc,K=KIT,M=K.mats(),out=[],TT=p=>typeof SOC!=="undefined"?SOC.t(p):p[1];
 const SPOTS=[{mx:-1.6,mz:-2.9,tx:.55,tz:-3.62,cx:.55,cz:-3.02,cry:Math.PI,hang:{x:.3,z:-.6}},{mx:2.2,mz:2.98,tx:-2.0,tz:3.66,cx:-2.0,cz:3.06,cry:0,hang:{x:1.2,z:1.2}}];
 const tableG=()=>{const g=new THREE.Group(),top=new THREE.Mesh(new THREE.BoxGeometry(.9,.04,.5),M.woodLight);top.position.y=.74;top.castShadow=true;g.add(top);[[-.4,-.2],[.4,-.2],[-.4,.2],[.4,.2]].forEach(([a,b])=>{const l=new THREE.Mesh(new THREE.BoxGeometry(.04,.72,.04),M.woodDark);l.position.set(a,.36,b);g.add(l)});return g};
 const chairG=()=>{const g=new THREE.Group(),pm=new THREE.MeshStandardMaterial({color:K.lc(0xf4f4f0),roughness:.4});const s=new THREE.Mesh(new THREE.BoxGeometry(.44,.04,.42),pm);s.position.y=.45;g.add(s);const bk=new THREE.Mesh(new THREE.BoxGeometry(.44,.42,.04),pm);bk.position.set(0,.68,-.2);bk.rotation.x=-.1;g.add(bk);[[-.19,-.18],[.19,-.18],[-.19,.18],[.19,.18]].forEach(([a,b])=>{const l=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.45,6),pm);l.position.set(a,.22,b);g.add(l)});return g};
 list.slice(0,2).forEach((rm,i)=>{const S=SPOTS[i];
  const mt=mattress(sc,S.mx,S.mz,{w:1.2,cols:i?["#e8f3fb","#1f5aa6","#e74c3c","#f1c40f"]:["#fdf2e9","#8e44ad","#27ae60","#f39c12"],wrap:i?["#1f5aa6","#f2c14e","#e74c3c","#ffffff"]:["#27ae60","#f1c40f","#8e44ad","#ffffff"]});I.sol.push([S.mx-.62,S.mx+.62,S.mz-1.0,S.mz+1.0]);
  const tb=tableG();tb.position.set(S.tx,0,S.tz);sc.add(tb);I.sol.push([S.tx-.47,S.tx+.47,S.tz-.27,S.tz+.27]);K.blob(sc,S.tx,S.tz,1.1,.7,.45);
  const ch=chairG();ch.position.set(S.cx,0,S.cz);ch.rotation.y=S.cry;sc.add(ch);
  /* their things on the table: laptop or books, a cup, a phone */
  const lap=new THREE.Mesh(new THREE.BoxGeometry(.32,.02,.22),M.metalDark);lap.position.set(S.tx-.1,.77,S.tz);sc.add(lap);const scr=new THREE.Mesh(new THREE.BoxGeometry(.32,.2,.01),M.metalDark);scr.position.set(S.tx-.1,.87,S.tz+(S.cry?-.1:.1));scr.rotation.x=S.cry?-.25:.25;sc.add(scr);
  [0xc0392b,0x1f5aa6].forEach((c,k)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(.18,.03,.24),new THREE.MeshStandardMaterial({color:c,roughness:.6}));b.position.set(S.tx+.25,.775+k*.03,S.tz);sc.add(b)});
  const look={fem:rm.fem,skin:rm.skin!=null?rm.skin:2,hair:rm.fem?[3,4,9][i%3]:[0,1,13][i%3],out:rm.fem?[7,1,12][i%3]:[6,7,9][i%3],col:[2,5][i%2]};
  const r=mkP(look,sc);const R={i,rm,r,look,S,x:S.hang.x,z:S.hang.z,ph:0,mv:0,path:null,st:"idle",wait:2+i*3,sw:0,talk:0,lineT:performance.now()+8000+i*9000,mt:mt.top};
  const sid="rm:"+rm.n,preset={n:rm.n,prof:rm.prof,fam:"Shares the room with you",pts:30,k:{n:1,prof:1}};
  R.who={sid,kind:"rm",rm:R,model:r,look,p:typeof SOC!=="undefined"?SOC.person(sid,rm.fem,preset):null,pos:()=>({x:R.x,z:R.z}),y:0};
  const prox=new THREE.Mesh(new THREE.CylinderGeometry(.36,.36,1.8,8),new THREE.MeshBasicMaterial());prox.position.y=.9;prox.visible=false;r.g.add(prox);
  I.picks=I.picks||[];I.picks.push({meshes:[prox],title:"🧑🏾‍🤝‍🧑🏾 "+rm.n+" · your roommate",items:()=>{const a=[["💬 Talk to "+rm.n,()=>{const x=SOC.startConv(R.who);return typeof x==="string"?x:null}]];
    if(typeof HOUSE!=="undefined")HOUSE.rmItems(R).forEach(x=>a.push(x));if(R.st!=="sleep")a.push(["📚 Study together (1h)","Smarts +2, Mood +3, you get closer",()=>{if(typeof go!=="function")return null;const p=R.who.p;if(p)p.pts=Math.min(100,(p.pts||0)+5);return go({t:1,sm:2,mo:3,e:-3},"You and "+rm.n+" quizzed each other. "+TT(["Two heads pass one!","Two heads are better than one!"]))}]);
    else a.push(["🤫 Let them sleep","",()=>rm.n+" is snoring small. You tiptoe away."]);return a},tg:{get x(){return R.x},get z(){return R.z},r:.42}});
  out.push(R)});
 /* behaviour: study at their table, go to the kitchen, chat, sleep on their mattress at night */
 function pickGoal(R){const h=typeof hr==="function"?hr():12,S=R.S;if(h>=22||h<6.5){R.goal="sleep";return{x:S.mx+(S.mx<0?.9:-.9),z:S.mz}}
  const r=Math.random();if(r<.5){R.goal="study";return{x:S.cx,z:S.cz+(S.cry?.55:-.55)}}if(r<.75){R.goal="kitchen";return{x:3.7,z:-2.4+Math.random()*1.2}}R.goal="idle";return{x:S.hang.x+(Math.random()-.5),z:S.hang.z+(Math.random()-.5)}}
 return{list:out,tick(t,dt){out.forEach(R=>{const r=R.r;
   if(R.talk){R.mv=0;R.st="idle";R.sw=Math.max(0,R.sw-dt*3);r.tang=Math.atan2(PI.x-R.x,PI.z-R.z);animW(r,R.x,R.z,R.ph,0);return}
   if(R.dine&&typeof HOUSE!=="undefined"){HOUSE.dineStep(R,dt);return}
   const night=(()=>{const h=hr();return h>=22||h<6.5})();
   if(R.st==="sleep"){if(!night){R.st="idle";R.wait=1}else{animW(r,R.x,R.z,R.ph,0);r.g.position.set(R.S.mx,R.mt+.1,R.S.mz+.85);r.g.rotation.set(-Math.PI/2,0,0);if(now()-R.zT>2600){R.zT=now();const b=bubble(r,"💤");b.until=now()+1600;b.yo=.5}return}}
   r.g.rotation.x=0;r.g.rotation.z=0;
   if(R.st==="study"){R.sw=Math.min(1,R.sw+dt*2.2);R.wait-=dt;animW(r,R.x,R.z,R.ph,0,R.sw,{x:R.S.cx,z:R.S.cz,ry:R.S.cry,h:.47,bk:.1});if(R.sw>=1&&!r.ovf)r.ovf=tt=>({aL:-.9,eL:-1.1+Math.sin(tt*5)*.1,aR:-.9,eR:-1.1+Math.cos(tt*5)*.1,hd:.25});if(R.wait<=0||night){R.st="rise";r.ovf=null}return}
   if(R.st==="rise"){R.sw=Math.max(0,R.sw-dt*2.2);animW(r,R.x,R.z,R.ph,0,R.sw,{x:R.S.cx,z:R.S.cz,ry:R.S.cry,h:.47,bk:.1});if(R.sw<=0)R.st="idle";return}
   if(R.path&&R.path.length){const q=R.path[0],dx=q.x-R.x,dz=q.z-R.z,m=Math.hypot(dx,dz),sp=.9;if(m<.08){R.path.shift();if(!R.path.length){R.path=null;
     if(R.goal==="kitchen"&&typeof HOUSE!=="undefined"&&Math.random()<.35)HOUSE.rmCooked(R);if(R.goal==="study"){R.st="study";R.wait=25+Math.random()*30;R.sw=0}else if(R.goal==="sleep"){R.st="sleep";R.zT=0}else R.wait=6+Math.random()*10}}
    else{R.x+=dx/m*Math.min(m,sp*dt);R.z+=dz/m*Math.min(m,sp*dt);R.ph+=dt*sp*4.6;R.mv=1}}
   else{R.mv=0;R.wait-=dt;if(R.wait<=0||(night&&R.goal!=="sleep")){const g=pickGoal(R);R.path=findPath(I,R.x,R.z,g.x,g.z);if(!R.path)R.wait=3}}
   animW(r,R.x,R.z,R.ph,R.mv);
   if(now()>R.lineT&&Math.hypot(PI.x-R.x,PI.z-R.z)<5&&!night){R.lineT=now()+40000+Math.random()*30000;const b=bubble(r,TT(RLINES[Math.floor(Math.random()*RLINES.length)]));b.until=now()+4200}})}}}
const now=()=>performance.now();
return{parlour,playerArea,tvPainter,mattress,roommates,get FAC(){return FAC},set FAC(v){FAC=v}}})();
