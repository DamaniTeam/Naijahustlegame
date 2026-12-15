/* Naija Hustle — graphics tiers per phone and crowd detail.
   High   : full-detail people (humans.glb), every NPC drawn, shadows, sharpest resolution.  (strong phones)
   Medium : full-detail people, but NPCs far away (or beyond the nearest 30) are not drawn, and tiny face
            pieces (eyes, brows, lashes) are skipped on people more than 10 m away.
   Low    : light people (humans_lite.glb: same skeletons and outfits, ~30% of the triangles, 3.7 MB instead of
            8.5 MB), only the nearest 14 NPCs within 24 m are drawn, no shadows, lower resolution.  (budget phones)
   The tier is picked automatically the first time the game opens on a phone, from its graphics chip, memory and
   cores (NH_TIER() in index.html), and players can change it in ⚙️ Graphics. Hiding uses render layers, so it
   never touches any object's own visibility. */
const CROWD=(()=>{
const RULES={high:null,med:{far:38,max:30,face:10},low:{far:24,max:14,face:6}};
const ALL=[];let last=0;
function reg(r){if(r&&r.g){ALL.push(r);r.lodM=null}}
function meshes(r){if(!r.lodM){const a=[],f=[];r.g.traverse(o=>{if(o.isMesh){a.push(o);if(/_(eyes|brows|lashes)$/.test(o.name))f.push(o)}});r.lodM=a;r.lodF=f}return r.lodM}
function root(o){while(o.parent)o=o.parent;return o}
function setLayer(list,on){for(const m of list){if(on)m.layers.enable(0);else m.layers.disable(0)}}
const V=new THREE.Vector3(),PV=new THREE.Vector3();
function tick(){const now=performance.now();if(now-last<250)return;last=now;if(typeof G==="undefined"||!G||typeof pl==="undefined"||!pl||!pl.g)return;
 const q=RULES[G.gfx||"med"];
 if(!q){for(const r of ALL)if(r.lodOff||r.lodFaceOff){setLayer(meshes(r),true);r.lodOff=r.lodFaceOff=false}return}
 pl.g.getWorldPosition(PV);const sc=root(pl.g),near=[];
 for(const r of ALL){if(r===pl||!r.g.parent)continue;if(root(r.g)!==sc)continue;r.g.getWorldPosition(V);near.push([V.distanceToSquared(PV),r])}
 near.sort((a,b)=>a[0]-b[0]);
 near.forEach(([d2,r],i)=>{const d=Math.sqrt(d2),hide=d>q.far||i>=q.max;meshes(r);
  if(hide!==!!r.lodOff){setLayer(r.lodM,!hide);r.lodOff=hide;r.lodFaceOff=hide}
  if(!hide){const ff=d>q.face;if(ff!==!!r.lodFaceOff){setLayer(r.lodF,!ff);r.lodFaceOff=ff}}})}
function stats(){let shown=0,hidden=0;for(const r of ALL){if(!r.g.parent)continue;if(r.lodOff)hidden++;else shown++}return{shown,hidden}}
return{reg,tick,stats,RULES}})();
