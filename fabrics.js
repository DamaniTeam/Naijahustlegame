/* =====================================================================
   Naija Hustle — fabrics.js · cloth painted in code (wardrobe stage 1, Jan 2027)
   Every fabric is drawn on a 512×512 canvas that tiles seamlessly, with a palette built
   from the colour the player picks (base, deep outline, a contrasting accent, a warm
   second accent, cream and gold). Original designs in the style of each cloth — no
   copied prints, no third-party art:
     ankara   bold wax print: big ringed medallions with petals, dotted ground, wax crackle
     ankara2  wax print: paisley / seed-pod swirls in staggered rows
     adire    indigo resist-dye: hand-drawn squares of circles, rays, ladders and dots, mottled dye
     asooke   hand-woven strips sewn side by side, weft lines, metallic threads, open-work eyelets
     lace     guipure-style lace: corded flowers, leaves and eyelets in tone-on-tone
     george   big woven madras check with a metallic thread (Igbo / Niger Delta wrapper)
     kente    narrow-strip woven blocks (worn across West Africa)
     stripes, check, dots, denim — everyday prints
     plain    a soft woven/knit grain so plain clothes are not flat plastic
   FAB.tex(kind,colour) → THREE.CanvasTexture (cached). FAB.swatch(kind,colour) → data URL.
   ===================================================================== */
const FAB=(()=>{
"use strict";
const S=512,CACHE={};
/* ---- colour helpers ---- */
const rgb=c=>[(c>>16)&255,(c>>8)&255,c&255];
function hsl(c){let[r,g,b]=rgb(c).map(v=>v/255);const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;
 if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h/=6}return[h,s,l]}
const css=(h,s,l,a)=>"hsla("+Math.round(((h%1)+1)%1*360)+","+Math.round(Math.max(0,Math.min(1,s))*100)+"%,"+Math.round(Math.max(0,Math.min(1,l))*100)+"%,"+(a==null?1:a)+")";
/* palette from the chosen colour: works for dark, light and grey picks */
function pal(c){const[h,s0,l]=hsl(c),s=Math.max(s0,.45),grey=s0<.12;
 return{base:css(h,s0,l),deep:css(h,Math.min(1,s+.1),Math.max(.08,l*.38)),mid:css(h,s0,Math.min(.92,l+.12)),
  acc:grey?css(.08,.85,.55):css(h+.5,Math.min(1,s+.15),l>.6?.38:.55),acc2:grey?css(.55,.7,.45):css(h+.12,.85,l>.6?.42:.6),
  cream:"#f6ecd2",gold:"#e0a526",ink:l>.55?"#1d1a24":"#fbf3e2",light:l>.55}}
/* seeded random so the same fabric always looks the same */
function rnd(seed){let x=seed>>>0||1;return()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return((x>>>0)%100000)/100000}}
/* draw fn at (x,y) and its wrapped copies so the tile has no seams */
function wrap(q,x,y,r,fn){for(const dx of[-S,0,S])for(const dy of[-S,0,S]){const X=x+dx,Y=y+dy;if(X+r<0||X-r>S||Y+r<0||Y-r>S)continue;fn(X,Y)}}
/* fine cloth grain on top of any print */
function grain(q,R,amt,kind){q.save();for(let i=0;i<S*S/90;i++){const x=R()*S,y=R()*S,v=R();q.fillStyle=v<.5?"rgba(0,0,0,"+(amt*R())+")":"rgba(255,255,255,"+(amt*.8*R())+")";
  kind==="knit"?q.fillRect(x,y,1.2,3):q.fillRect(x,y,2.5,1.1)}q.restore()}
function crackle(q,R,col,n){q.save();q.strokeStyle=col;q.lineWidth=1.1;for(let i=0;i<n;i++){let x=R()*S,y=R()*S;q.beginPath();q.moveTo(x,y);for(let k=0;k<6;k++){x+=(R()-.5)*60;y+=(R()-.5)*60;q.lineTo(x,y)}q.stroke()}q.restore()}
function ring(q,x,y,r,col,w){q.strokeStyle=col;q.lineWidth=w;q.beginPath();q.arc(x,y,r,0,7);q.stroke()}
function disc(q,x,y,r,col){q.fillStyle=col;q.beginPath();q.arc(x,y,r,0,7);q.fill()}
function petal(q,x,y,a,len,wid,fill,line){q.save();q.translate(x,y);q.rotate(a);q.beginPath();q.moveTo(0,0);q.quadraticCurveTo(wid,len*.5,0,len);q.quadraticCurveTo(-wid,len*.5,0,0);q.fillStyle=fill;q.fill();if(line){q.strokeStyle=line;q.lineWidth=3;q.stroke()}q.restore()}
/* ---- the cloths ---- */
const D={
 plain(q,P,R){q.fillStyle=P.base;q.fillRect(0,0,S,S);grain(q,R,.07,"weave")},
 knit(q,P,R){q.fillStyle=P.base;q.fillRect(0,0,S,S);q.globalAlpha=.06;for(let x=0;x<S;x+=4){q.fillStyle=x%8?"#000":"#fff";q.fillRect(x,0,2,S)}q.globalAlpha=1;grain(q,R,.05,"knit")},
 ankara(q,P,R){q.fillStyle=P.base;q.fillRect(0,0,S,S);
  for(let i=0;i<220;i++)disc(q,R()*S,R()*S,2.2+R()*2.5,P.light?"rgba(40,30,20,.18)":"rgba(255,245,220,.22)");
  const M=[[128,128],[384,384],[384,128,1],[128,384,1]];
  M.forEach(([x,y,alt])=>wrap(q,x,y,130,(X,Y)=>{const big=alt?78:108;
   for(let a=0;a<(alt?8:12);a++)petal(q,X,Y,a/(alt?8:12)*6.283,big+(alt?18:22),alt?18:22,alt?P.acc2:P.acc,P.deep);
   disc(q,X,Y,big*.72,P.deep);disc(q,X,Y,big*.62,alt?P.acc:P.cream);ring(q,X,Y,big*.5,P.deep,6);disc(q,X,Y,big*.4,alt?P.cream:P.acc2);
   for(let a=0;a<10;a++)disc(q,X+Math.cos(a*.628)*big*.5,Y+Math.sin(a*.628)*big*.5,5,P.deep);disc(q,X,Y,big*.18,P.deep);disc(q,X,Y,big*.08,P.gold)}));
  crackle(q,R,P.light?"rgba(60,40,20,.12)":"rgba(255,240,210,.12)",40);grain(q,R,.05)},
 ankara2(q,P,R){q.fillStyle=P.base;q.fillRect(0,0,S,S);
  for(let row=0;row<4;row++)for(let k=0;k<3;k++){const x=k*S/3+(row%2)*S/6+S/12,y=row*S/4+S/8,a=(row%2?1:-1)*.6+k*.4;
   wrap(q,x,y,90,(X,Y)=>{q.save();q.translate(X,Y);q.rotate(a);
    const pod=(sc,fill)=>{q.beginPath();q.moveTo(0,-62*sc);q.bezierCurveTo(48*sc,-40*sc,44*sc,40*sc,0,58*sc);q.bezierCurveTo(-30*sc,40*sc,-20*sc,6*sc,6*sc,-4*sc);q.bezierCurveTo(-18*sc,-26*sc,-14*sc,-48*sc,0,-62*sc);q.fillStyle=fill;q.fill();q.strokeStyle=P.deep;q.lineWidth=4;q.stroke()};
    pod(1,(row+k)%2?P.acc:P.acc2);pod(.66,P.cream);pod(.38,(row+k)%2?P.acc2:P.acc);
    for(let d=0;d<7;d++)disc(q,22+Math.cos(d*.9)*10,-30+d*12,4,P.deep);q.restore()})}
  crackle(q,R,P.light?"rgba(60,40,20,.1)":"rgba(255,240,210,.1)",30);grain(q,R,.05)},
 adire(q,P,R){const[h]=hsl(P._c),dark=css(P._grey?.62:h,.55,.17),dye=css(P._grey?.62:h,.5,.3),pale="rgba(214,228,255,.92)";
  q.fillStyle=dye;q.fillRect(0,0,S,S);for(let i=0;i<70;i++){const g=q.createRadialGradient(0,0,0,0,0,40+R()*60);g.addColorStop(0,dark.replace("1)",".35)"));g.addColorStop(1,"rgba(0,0,0,0)");q.save();q.translate(R()*S,R()*S);q.fillStyle=g;q.fillRect(-100,-100,200,200);q.restore()}
  const C=S/4;q.strokeStyle=pale;q.fillStyle=pale;q.lineCap="round";
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){const x=i*C,y=j*C,cx=x+C/2,cy=y+C/2,t=(i+j*3)%5;q.lineWidth=3;q.strokeRect(x+6,y+6,C-12,C-12);
   if(t===0){for(let r=14;r<C/2-12;r+=11)ring(q,cx,cy,r+R()*1.5,pale,3.2)}
   else if(t===1){for(let a=0;a<16;a++){q.beginPath();q.moveTo(cx,cy);q.lineTo(cx+Math.cos(a*.39)*(C/2-14),cy+Math.sin(a*.39)*(C/2-14));q.lineWidth=2.5;q.stroke()}disc(q,cx,cy,12,pale)}
   else if(t===2){for(let k=0;k<5;k++)for(let m=0;m<5;m++)disc(q,x+18+k*(C-36)/4,y+18+m*(C-36)/4,4.5+R(),pale)}
   else if(t===3){for(let k=0;k<6;k++){q.beginPath();q.moveTo(x+14,y+16+k*(C-32)/5);q.lineTo(x+C-14,y+16+k*(C-32)/5+(R()-.5)*4);q.lineWidth=2.8;q.stroke()}for(let k=0;k<4;k++){q.beginPath();q.moveTo(x+20+k*(C-40)/3,y+14);q.lineTo(x+20+k*(C-40)/3,y+C-14);q.lineWidth=1.6;q.stroke()}}
   else{for(let a=0;a<6;a++)petal(q,cx,cy,a*1.047,C/2-20,11,"rgba(0,0,0,0)",pale);disc(q,cx,cy,7,pale)}}
  grain(q,R,.06)},
 asooke(q,P,R){const W=S/6;q.fillStyle=P.base;q.fillRect(0,0,S,S);
  for(let s=0;s<6;s++){const x=s*W;for(let y=0;y<S;y+=4){q.fillStyle=(y/4)%2?P.mid:P.base;q.globalAlpha=.55;q.fillRect(x,y,W,2)}q.globalAlpha=1;
   const g=q.createLinearGradient(x,0,x+W,0);g.addColorStop(0,"rgba(0,0,0,.22)");g.addColorStop(.12,"rgba(0,0,0,0)");g.addColorStop(.88,"rgba(0,0,0,0)");g.addColorStop(1,"rgba(0,0,0,.22)");q.fillStyle=g;q.fillRect(x,0,W,S);
   for(const f of[.3,.7]){q.fillStyle=P.gold;q.globalAlpha=.85;q.fillRect(x+W*f-2,0,4,S);q.globalAlpha=.35;q.fillStyle="#fff6c8";q.fillRect(x+W*f-1,0,1.5,S)}q.globalAlpha=1;
   for(let y=(s%2)*S/16;y<S;y+=S/8){q.fillStyle=P.deep;for(let k=0;k<3;k++)disc(q,x+W*(.32+k*.18),y+S/32,3.2,P.deep)}}
  grain(q,R,.05)},
 lace(q,P,R){const[h,s,l]=hsl(P._c),bg=css(h,s,Math.min(.95,l+.06)),cord=P.light?css(h,s*.8,l*.72):css(h,s*.6,Math.min(.95,l+.3));
  q.fillStyle=bg;q.fillRect(0,0,S,S);q.globalAlpha=.25;q.strokeStyle=cord;q.lineWidth=1;for(let i=-S;i<S;i+=10){q.beginPath();q.moveTo(i,0);q.lineTo(i+S,S);q.stroke();q.beginPath();q.moveTo(i+S,0);q.lineTo(i,S);q.stroke()}q.globalAlpha=1;
  const F=[[96,96],[352,160],[224,352],[448,430],[40,330]];
  F.forEach(([x,y],n)=>wrap(q,x,y,80,(X,Y)=>{const r=n%2?34:44;for(let a=0;a<5;a++)petal(q,X,Y,a*1.257+n,r,r*.55,css(h,s,P.light?l*.92:Math.min(.95,l+.1)),cord);
   disc(q,X,Y,r*.25,cord);for(let a=0;a<5;a++)disc(q,X+Math.cos(a*1.257+n+.6)*r*1.15,Y+Math.sin(a*1.257+n+.6)*r*1.15,4,"rgba(0,0,0,.25)");
   petal(q,X+r*.9,Y+r*.3,1.2+n,r*.9,r*.3,"rgba(0,0,0,0)",cord)}));
  for(let i=0;i<60;i++)disc(q,R()*S,R()*S,3,"rgba(0,0,0,.18)");grain(q,R,.04)},
 george(q,P,R){q.fillStyle=P.base;q.fillRect(0,0,S,S);const B=S/4;
  for(let i=0;i<4;i++){q.globalAlpha=.5;q.fillStyle=i%2?P.deep:P.acc;q.fillRect(i*B+B*.35,0,B*.3,S);q.fillRect(0,i*B+B*.35,S,B*.3);q.globalAlpha=.9;q.fillStyle=P.gold;q.fillRect(i*B+B*.49,0,4,S);q.fillRect(0,i*B+B*.49,S,4);
   q.globalAlpha=.6;q.fillStyle=P.cream;q.fillRect(i*B+B*.1,0,3,S);q.fillRect(0,i*B+B*.1,S,3)}q.globalAlpha=1;grain(q,R,.06)},
 kente(q,P,R){const W=S/8;for(let s=0;s<8;s++)for(let b=0;b<8;b++){const x=s*W,y=b*W,k=(s+b)%4;q.fillStyle=[P.base,P.gold,P.acc,P.deep][k];q.fillRect(x,y,W,W);
   if(k===0||k===2){q.fillStyle=k?P.gold:P.acc2;for(let l=4;l<W;l+=10)q.fillRect(x,y+l,W,4)}else{q.fillStyle=k===1?P.deep:P.acc;for(let l=4;l<W;l+=10)q.fillRect(x+l,y,4,W)}}
  for(let s=0;s<8;s++){q.fillStyle="rgba(0,0,0,.25)";q.fillRect(s*W,0,2,S)}grain(q,R,.06)},
 stripes(q,P,R){q.fillStyle=P.base;q.fillRect(0,0,S,S);for(let y=0;y<S;y+=S/8){q.fillStyle=P.ink;q.globalAlpha=.9;q.fillRect(0,y,S,S/24);q.globalAlpha=.5;q.fillRect(0,y+S/16,S,3)}q.globalAlpha=1;grain(q,R,.05,"knit")},
 check(q,P,R){q.fillStyle=P.base;q.fillRect(0,0,S,S);q.fillStyle=P.ink;for(let i=0;i<S;i+=S/8){q.globalAlpha=.32;q.fillRect(i,0,S/16,S);q.fillRect(0,i,S,S/16)}q.globalAlpha=.2;q.fillStyle=P.acc;for(let i=S/32;i<S;i+=S/8){q.fillRect(i+S/16,0,3,S);q.fillRect(0,i+S/16,S,3)}q.globalAlpha=1;grain(q,R,.05)},
 dots(q,P,R){q.fillStyle=P.base;q.fillRect(0,0,S,S);for(let i=0;i<8;i++)for(let j=0;j<8;j++)disc(q,i*S/8+(j%2)*S/16+S/32,j*S/8+S/16,S/42,P.ink);grain(q,R,.05)},
 denim(q,P,R){q.fillStyle="#36557d";q.fillRect(0,0,S,S);q.globalAlpha=.16;q.strokeStyle="#cfdcf0";q.lineWidth=1.4;for(let i=-S;i<S;i+=5){q.beginPath();q.moveTo(i,0);q.lineTo(i+S,S);q.stroke()}q.globalAlpha=1;
  for(let i=0;i<14;i++){const g=q.createRadialGradient(0,0,0,0,0,60+R()*80);g.addColorStop(0,"rgba(200,215,235,.14)");g.addColorStop(1,"rgba(0,0,0,0)");q.save();q.translate(R()*S,R()*S);q.fillStyle=g;q.fillRect(-150,-150,300,300);q.restore()}
  grain(q,R,.09)}
};
/* motif size on the body: repeat per kind (garment UVs are large, so <1 = bigger motifs) */
const REP={plain:1,knit:1,denim:1,stripes:.4,check:.3,dots:.25,asooke:.22,kente:.18,george:.13,lace:.16,adire:.11,ankara:.075,ankara2:.08};
function paint(k,c,size){const v=document.createElement("canvas");v.width=v.height=S;const q=v.getContext("2d"),P=pal(c);P._c=c;P._grey=hsl(c)[1]<.12;(D[k]||D.plain)(q,P,rnd(c*7+k.length*131));
 if(size&&size!==S){const w=document.createElement("canvas");w.width=w.height=size;w.getContext("2d").drawImage(v,0,0,size,size);return w}return v}
function tex(k,c){const key=k+":"+c;if(CACHE[key])return CACHE[key];/* cheaper phones: 256 px cloth */const low=typeof G!=="undefined"&&G&&G.gfx==="low";const t=new THREE.CanvasTexture(paint(k,c,low?256:S));t.encoding=THREE.sRGBEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;
 t.anisotropy=4;const r=REP[k]||.3;t.repeat.set(r,r);t.__k=k;t.__c=c;return CACHE[key]=t}
function swatch(k,c){/* the swatch shows a zoomed-in corner so motifs read at button size */const v=paint(k,c),w=document.createElement("canvas");w.width=w.height=64;
 const z=Math.min(S,S*(REP[k]||.3)*2.2);w.getContext("2d").drawImage(v,0,0,z,z,0,0,64,64);return w.toDataURL()}
/* Print the cloth by position on the body (tri-planar, in the garment's rest-pose metres) instead of the
   garment's own UV map, so motifs keep one size everywhere and are not smeared on backs and sleeves.
   TILE = metres one 512 px tile covers. */
const TILE={plain:.12,knit:.1,denim:.14,stripes:.22,check:.28,dots:.18,asooke:.34,kente:.36,george:.5,lace:.3,adire:.42,ankara:.42,ankara2:.4};
/* garment extras in the same shader (garments.js sets them per body): sleeve / crop / hem cuts, legs shown as skin below
   a hem, and trims painted by position (collar, embroidered placket, cuffs, lapels, buttons, pocket, strings, jersey). */
const GH=`varying vec3 vTriP;varying vec3 vTriN;uniform float triS;uniform vec4 gCut;uniform vec3 gSkin;uniform vec4 gTrim;uniform vec4 gJ;uniform vec4 gE;
float gBit(float m,float b){return mod(floor(m/b),2.0);}
float gBox(vec2 p,vec2 a,vec2 b){return step(a.x,p.x)*step(p.x,b.x)*step(a.y,p.y)*step(p.y,b.y);}
float gSeg(float d,float b){float c=d<0.5?63.:d<1.5?6.:d<2.5?91.:d<3.5?79.:d<4.5?102.:d<5.5?109.:d<6.5?125.:d<7.5?7.:d<8.5?127.:111.;return gBit(c,b);}
float gDigit(vec2 p,float d){float w=.22,m=0.;
 m+=gSeg(d,1.)*gBox(p,vec2(0.,1.-w),vec2(1.,1.));m+=gSeg(d,2.)*gBox(p,vec2(1.-w,.5),vec2(1.,1.));m+=gSeg(d,4.)*gBox(p,vec2(1.-w,0.),vec2(1.,.5));
 m+=gSeg(d,8.)*gBox(p,vec2(0.,0.),vec2(1.,w));m+=gSeg(d,16.)*gBox(p,vec2(0.,0.),vec2(w,.5));m+=gSeg(d,32.)*gBox(p,vec2(0.,.5),vec2(w,1.));
 m+=gSeg(d,64.)*gBox(p,vec2(0.,.5-w*.5),vec2(1.,.5+w*.5));return min(m,1.);}
`;
const GF=`vec3 gP=vTriP;float gAx=abs(gP.x);bool gToSkin=false;
if(gAx>gCut.x)discard;if(gP.y<gCut.y)discard;if(gCut.w>0.5&&gP.y<gCut.z){if(gCut.w<1.5)discard;gToSkin=true;}
`;
const GT=`if(gTrim.w>0.5&&!gToSkin){float M=gTrim.w,nY=gJ.x,front=step(0.25,normalize(vTriN).z),back=step(0.25,-normalize(vTriN).z),t=0.,dk=0.;
 if(gBit(M,1.)>0.5)t=max(t,step(nY-.06,gP.y)*step(gAx,.11));
 if(gBit(M,2.)>0.5){float pl=front*step(gAx,.02)*step(nY-.34,gP.y)*step(gP.y,nY-.05);t=max(t,pl*step(.35,fract(gP.y*55.)));
   float dm=front*step(abs(gAx-.045)+abs(fract((gP.y-nY)*14.)-.5)*.06,.012)*step(nY-.24,gP.y)*step(gP.y,nY-.07);t=max(t,dm);}
 if(gBit(M,4.)>0.5)t=max(t,step(gE.x-.055,gAx));
 if(gBit(M,8.)>0.5){float k=clamp((nY-.02-gP.y)/.34,0.,1.),xi=.025+.1*(1.-k);dk=max(dk,front*step(gP.y,nY-.02)*step(nY-.36,gP.y)*step(xi,gAx)*step(gAx,xi+.05));
   t=max(t,front*step(length(vec2(gP.x,gP.y-(nY-.42)))-.011,0.)+front*step(length(vec2(gP.x,gP.y-(nY-.5)))-.011,0.));}
 if(gBit(M,16.)>0.5){float pk=front*step(gJ.w+.02,gP.y)*step(gP.y,gJ.w+.17)*step(gAx,.13-(gP.y-gJ.w)*.25);dk=max(dk,pk*.6);
   t=max(t,front*step(abs(gAx-.035),.004)*step(nY-.24,gP.y)*step(gP.y,nY-.07));}
 if(gBit(M,32.)>0.5){t=max(t,step(abs(gAx-(gJ.z+.09)),.016));
   vec2 q=vec2(-gP.x,gP.y-(nY-.4))/vec2(.085,.24);float n=gE.y,d1=floor(n/10.),d0=mod(n,10.);
   float num=back*(gBox(q,vec2(-1.05,0.),vec2(-.05,1.))*gDigit(vec2(q.x+1.05,q.y),d1)+gBox(q,vec2(.05,0.),vec2(1.05,1.))*gDigit(vec2(q.x-.05,q.y),d0));t=max(t,num);}
 if(gBit(M,64.)>0.5){float e=length(vec2(gP.x/.15,(gP.y-(nY-.04))/.27));float u=front*step(gP.y,nY-.03)*step(abs(e-1.),.07);t=max(t,u*step(.3,fract(atan(gP.y-(nY-.04),gP.x)*9.)));
   t=max(t,front*step(abs(e-.82),.018)*step(gP.y,nY-.05));}
 diffuseColor.rgb*=1.-dk*.3;diffuseColor.rgb=mix(diffuseColor.rgb,gTrim.rgb,clamp(t,0.,1.));}
if(gToSkin)diffuseColor.rgb=gSkin;
`;
function gU(mat){if(mat.userData.gU)return mat.userData.gU;const u={gCut:{value:new THREE.Vector4(99,-99,-99,0)},gSkin:{value:new THREE.Color(.3,.18,.1)},gTrim:{value:new THREE.Vector4(0,0,0,0)},gJ:{value:new THREE.Vector4(1.5,.5,.22,.97)},gE:{value:new THREE.Vector4(.5,10,0,0)}};mat.userData.gU=u;return u}
function tri(mat,k){const sc=1/(TILE[k]||.35);mat.userData.triS=sc;if(mat.userData.tri){if(mat.userData.triU)mat.userData.triU.value=sc;return mat}mat.userData.tri=1;const G=gU(mat);
 mat.onBeforeCompile=sh=>{const u={value:mat.userData.triS};mat.userData.triU=u;sh.uniforms.triS=u;Object.assign(sh.uniforms,G);
  sh.vertexShader=sh.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 vTriP;varying vec3 vTriN;").replace("#include <begin_vertex>","#include <begin_vertex>\nvTriP=position;vTriN=normal;");
  sh.fragmentShader=sh.fragmentShader.replace("#include <common>","#include <common>\n"+GH).replace("#include <map_fragment>",
   GF+"#ifdef USE_MAP\nvec3 tw=pow(abs(normalize(vTriN)),vec3(4.0));tw/=(tw.x+tw.y+tw.z);vec3 tp=vTriP*triS;vec4 texelColor=texture2D(map,tp.zy)*tw.x+texture2D(map,tp.xz)*tw.y+texture2D(map,tp.xy)*tw.z;texelColor=mapTexelToLinear(texelColor);diffuseColor*=texelColor;\n#endif\n"+GT)};
 mat.customProgramCacheKey=()=>"nhTri2";mat.needsUpdate=true;return mat}
return{tex,swatch,paint,tri,gU,KINDS:Object.keys(D)}})();
