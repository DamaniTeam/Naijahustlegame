import asyncio,json,sys
from playwright.async_api import async_playwright
CLIPS=sys.argv[1].split(",") if len(sys.argv)>1 else ["Idle_Loop","Walk_Loop","Jog_Fwd_Loop","Sitting_Idle_Loop"]
JS=r"""
async(CLIPS)=>{
 const SC=new THREE.Scene();const L=new THREE.GLTFLoader();
 const packs=[];for(const f of ['ual/ual1.glb','ual/ual2.glb']){const g=await new Promise((r,e)=>L.load(f,r,null,e));packs.push(g)}
 const W=new THREE.Vector3(),C=new THREE.Vector3(),Q=new THREE.Quaternion(),Q2=new THREE.Quaternion(),Q3=new THREE.Quaternion();
 const info={};
 /* ---- target rig ---- */
 const r=mkP({fem:0,skin:1,hair:0,out:0,col:0},SC);r.g.position.set(50,0,50);r.g.rotation.set(0,0,0);
 humanPose(r,{});r.g.updateMatrixWorld(true);
 const B=r.B,KEYS=Object.keys(B);
 const restW={};KEYS.forEach(k=>{restW[k]=B[k].getWorldQuaternion(new THREE.Quaternion())});
 const restL={};KEYS.forEach(k=>{restL[k]=B[k].quaternion.clone()});
 const yAx=k=>{const q=B[k].getWorldQuaternion(new THREE.Quaternion());return new THREE.Vector3(0,1,0).applyQuaternion(q)};
 // check: bone +Y vs child direction
 const cdir=(a,b)=>{a.getWorldPosition(W);b.getWorldPosition(C);return C.clone().sub(W).normalize()};
 info.check={uaL_y:yAx('uaL').toArray().map(v=>+v.toFixed(2)),uaL_child:cdir(B.uaL,B.laL).toArray().map(v=>+v.toFixed(2)),thL_y:yAx('thL').toArray().map(v=>+v.toFixed(2)),thL_child:cdir(B.thL,B.shL).toArray().map(v=>+v.toFixed(2)),ftL_y:yAx('ftL').toArray().map(v=>+v.toFixed(2))};
 r.B.root.getWorldPosition(W);const tRootY=W.y;info.tRootY=+tRootY.toFixed(3);
 /* ---- source ---- */
 const src=packs[0].scene;let sk;src.traverse(o=>{if(o.isSkinnedMesh&&!sk)sk=o});
 const sb={};sk.skeleton.bones.forEach(b=>sb[b.name]=b);
 src.updateMatrixWorld(true);
 const sRestW={};for(const n in sb)sRestW[n]=sb[n].getWorldQuaternion(new THREE.Quaternion());
 sb.pelvis.getWorldPosition(W);const sPelvis0=W.clone();
 info.srcFoot=cdir(sb.foot_l,sb.ball_l).toArray().map(v=>+v.toFixed(2));
 // our neutral foot forward
 info.ourFoot=yAx('ftL').toArray().map(v=>+v.toFixed(2));
 const DELTA={root:'pelvis',sp5:'spine_01',sp3:'spine_02',sp1:'spine_03',neck:'neck_01',head:'Head',ftL:'foot_l',ftR:'foot_r'};
 const DIR={clL:['clavicle_l','upperarm_l','uaL'],uaL:['upperarm_l','lowerarm_l','laL'],laL:['lowerarm_l','hand_l','hL'],clR:['clavicle_r','upperarm_r','uaR'],uaR:['upperarm_r','lowerarm_r','laR'],laR:['lowerarm_r','hand_r','hR'],thL:['thigh_l','calf_l','shL'],shL:['calf_l','foot_l','ftL'],thR:['thigh_r','calf_r','shR'],shR:['calf_r','foot_r','ftR']};
 // order parents first
 const order=[];const seen=new Set();const visit=b=>{for(const k of KEYS)if(B[k]===b&&!seen.has(k)){seen.add(k);order.push(k)}b.children.forEach(visit)};visit(B.root);
 KEYS.forEach(k=>{if(!seen.has(k))order.push(k)});
 const out={fps:30,keys:order,clips:{}};
 const FIX=new THREE.Quaternion(); // source->our frame (filled after facing check)
 const sF=info.srcFoot,oF=info.ourFoot;const a1=Math.atan2(sF[0],sF[2]),a2=Math.atan2(oF[0],oF[2]);FIX.setFromAxisAngle(new THREE.Vector3(0,1,0),a2-a1);info.fixDeg=+((a2-a1)*180/Math.PI).toFixed(1);
 const FIXi=FIX.clone().invert();
 for(const name of CLIPS){
  let pack=packs.find(p=>p.animations.find(a=>a.name===name));if(!pack){out.clips[name]={err:'missing'};continue}
  const s2=pack.scene;let sk2;s2.traverse(o=>{if(o.isSkinnedMesh&&!sk2)sk2=o});const bb={};sk2.skeleton.bones.forEach(b=>bb[b.name]=b);
  const clip=pack.animations.find(a=>a.name===name);const mix=new THREE.AnimationMixer(s2);const act=mix.clipAction(clip);act.play();
  const n=Math.max(2,Math.round(clip.duration*30));const frames=[];const ry=[];
  for(let f=0;f<n;f++){mix.setTime(f/30%clip.duration);s2.updateMatrixWorld(true);
   // reset target to neutral
   KEYS.forEach(k=>B[k].quaternion.copy(restL[k]));r.g.updateMatrixWorld(true);
   for(const k of order){const b=B[k];
    if(DELTA[k]){const sn=DELTA[k];const qs=bb[sn].getWorldQuaternion(new THREE.Quaternion());
      const d=qs.multiply(sRestW[sn].clone().invert()); // world delta in source frame
      const dd=FIX.clone().multiply(d).multiply(FIXi);    // into our frame
      const tw=dd.multiply(restW[k]);                     // target world
      const pw=b.parent.getWorldQuaternion(new THREE.Quaternion());b.quaternion.copy(pw.invert().multiply(tw));b.updateMatrixWorld(true)}
    else if(DIR[k]){const [a,c]=DIR[k];bb[a].getWorldPosition(W);bb[c].getWorldPosition(C);const ds=C.clone().sub(W).normalize().applyQuaternion(FIX);
      const dt=cdir(b,B[DIR[k][2]]);const q=new THREE.Quaternion().setFromUnitVectors(dt,ds);
      const tw=q.multiply(b.getWorldQuaternion(new THREE.Quaternion()));const pw=b.parent.getWorldQuaternion(new THREE.Quaternion());b.quaternion.copy(pw.invert().multiply(tw));b.updateMatrixWorld(true)}}
   if(f===0&&name==='Walk_Loop'){const dd={};for(const k of ['uaL','laL','thL','uaR','laR']){const [a,c2,ch]=DIR[k];bb[a].getWorldPosition(W);bb[c2].getWorldPosition(C);dd[k]={src:C.clone().sub(W).normalize().toArray().map(v=>+v.toFixed(2)),our:cdir(B[k],B[ch]).toArray().map(v=>+v.toFixed(2))}}info.dbg=dd}
   frames.push(order.map(k=>restL[k].clone().invert().multiply(B[k].quaternion).toArray().map(v=>Math.round(v*1000)/1000)));
   bb.pelvis.getWorldPosition(W);ry.push(+(W.y-sPelvis0.y).toFixed(4));
  }
  out.clips[name]={dur:+clip.duration.toFixed(3),n,frames,ry};
 }
 KEYS.forEach(k=>B[k].quaternion.copy(restL[k]));
 out.rest=order.map(k=>restL[k].toArray());out.info=info;
 // do all 4 rigs share local rest?
 const rigs={};for(const h of ['man','ada','fem2','man2'])if(HUMANS[h]){const rr=mkP(h==='ada'||h==='fem2'?{fem:1,build:h==='fem2'?1:0}:{fem:0,build:h==='man2'?1:0},SC);humanPose(rr,{});rigs[h]=order.map(k=>rr.B[k].quaternion.toArray().map(v=>+v.toFixed(3)).join(',')).join('|');SC.remove(rr.g)}
 info.sameRest=Object.values(rigs).every(v=>v===Object.values(rigs)[0]);
 SC.remove(r.g);
 return JSON.stringify(out)}
"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"])
    pg=await (await b.new_context(viewport={"width":390,"height":844})).new_page()
    errs=[];pg.on("pageerror",lambda e:errs.append(str(e)[:200]))
    await pg.goto("http://localhost:8800/real.html");await pg.wait_for_timeout(5000)
    s=await pg.evaluate(JS,CLIPS)
    open("/home/claude/anim/baked.json","w").write(s)
    d=json.loads(s);print("info",json.dumps(d["info"]));print({k:(v.get("n"),v.get("err")) for k,v in d["clips"].items()});print("keys",d["keys"]);print("ERR",errs);await b.close()
asyncio.run(main())
