/* Naija Hustle · original Afrobeats-style background music, played live in the browser (no audio files, no real songs).
   Drums, log drum, shaker, agogo bell, bass, highlife guitar and keys, scheduled a little ahead of time. */
const MUSIC=(()=>{
let ctx=null,out=null,comp=null,noise=null,on=false,next=0,step=0,bar=0,song=0,timer=null,started=false;
const SONGS=[
 {n:"Danfo Dey Go",bpm:104,key:57,prog:[[0,3,7,10],[-4,0,3,7],[3,7,10,14],[-2,2,5,9]],kick:[0,7,8,11],clap:[4,12],log:[0,3,6,10,12],bassR:[0,3,6,10,13]},
 {n:"Owambe for Yaba",bpm:110,key:55,prog:[[0,4,7,11],[5,9,12,16],[-3,0,4,7],[7,11,14,17]],kick:[0,8,10],clap:[4,12,15],log:[0,3,8,11,14],bassR:[0,6,8,11,14]},
 {n:"Hustle No Dey Rest",bpm:100,key:52,prog:[[0,3,7,10],[5,8,12,15],[-2,2,5,9],[3,7,10,14]],kick:[0,6,8,14],clap:[4,12],log:[2,6,10,13],bassR:[0,3,8,10]}];
const mf=m=>440*Math.pow(2,(m-69)/12);
function init(){if(ctx)return true;try{ctx=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return false}
 comp=ctx.createDynamicsCompressor();comp.threshold.value=-18;comp.ratio.value=4;out=ctx.createGain();out.gain.value=0;out.connect(comp).connect(ctx.destination);
 const b=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;noise=b;return true}
function env(g,t,a,peak,dec){g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(0.0001,t+a+dec)}
function osc(type,f,t,dur,peak,dest,a,fEnd){const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(fEnd)o.frequency.exponentialRampToValueAtTime(fEnd,t+dur);env(g,t,a||.005,peak,dur);o.connect(g).connect(dest||out);o.start(t);o.stop(t+dur+.05);return o}
function nz(t,dur,peak,type,freq,q){const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=noise;f.type=type;f.frequency.value=freq;f.Q.value=q||1;env(g,t,.002,peak,dur);s.connect(f).connect(g).connect(out);s.start(t,Math.random()*.5);s.stop(t+dur+.05)}
const kick=(t,v)=>osc("sine",150,t,.32,.9*v,out,.002,42);
const clap=t=>{for(let k=0;k<3;k++)nz(t+k*.011,.09,.35,"bandpass",1500,.8);nz(t+.03,.18,.18,"bandpass",1100,.6)};
const shaker=(t,acc)=>nz(t,.045,acc?.11:.05,"highpass",7000,.7);
const logd=(t,m)=>{osc("sine",mf(m),t,.42,.55,out,.004,mf(m)*.82);osc("triangle",mf(m+12),t,.08,.12)};
const bell=(t,hi)=>{const f=hi?1180:880;osc("square",f,t,.12,.05);osc("sine",f*1.5,t,.09,.04)};
function bass(t,m,dur){const o=ctx.createOscillator(),f=ctx.createBiquadFilter(),g=ctx.createGain();o.type="sawtooth";o.frequency.setValueAtTime(mf(m),t);f.type="lowpass";f.frequency.setValueAtTime(420,t);f.Q.value=4;env(g,t,.01,.42,dur);o.connect(f).connect(g).connect(out);o.start(t);o.stop(t+dur+.05)}
function pluck(t,m,v){const o=ctx.createOscillator(),f=ctx.createBiquadFilter(),g=ctx.createGain();o.type="sawtooth";o.frequency.value=mf(m);f.type="lowpass";f.frequency.setValueAtTime(3200,t);f.frequency.exponentialRampToValueAtTime(500,t+.18);env(g,t,.003,.11*v,.22);o.connect(f).connect(g).connect(out);o.start(t);o.stop(t+.3)}
function keys(t,notes,dur){notes.forEach(m=>{osc("sine",mf(m),t,dur,.05,out,.02);osc("triangle",mf(m+12),t,dur*.6,.015,out,.02)})}
function schedule(horizon){if(!on||!ctx)return;const S=SONGS[song],spb=60/S.bpm/4;
 while(next<(horizon||ctx.currentTime+.25)){const t=next,st=step%16,ch=S.prog[Math.floor(bar/2)%4],root=S.key+ch[0]-12;
  const section=Math.floor(bar/8)%4,breakBar=bar%8===7&&st>=8,intro=bar<2;
  /* drums */
  if(!intro&&!breakBar&&S.kick.includes(st))kick(t,st===0?1:.75);
  if(!intro&&S.clap.includes(st))clap(t);
  shaker(t,st%4===2);
  if(section!==0&&S.log.includes(st))logd(t,S.key-12+(st%6===0?0:st%5===0?3:7));
  if([0,3,6,8,10,12,14].includes(st)&&section!==3)bell(t,st===0||st===8);
  /* bass on a tresillo feel */
  if(!intro&&S.bassR.includes(st))bass(t,root+(st>=10?7:0)-(st===13?2:0),spb*2.2);
  /* highlife guitar: rolling arpeggio of the chord */
  if(section>=1&&st%2===0){const n=ch[[0,2,1,3,2,1,3,2][st/2]]+S.key+12;pluck(t,n,st%4===0?1:.7)}
  /* keys: off-beat stabs */
  if((st===2||st===10)&&section!==2)keys(t,ch.map(c=>S.key+c),spb*1.6);
  next+=spb;step++;if(step%16===0){bar++;if(bar>=48){bar=0;song=(song+1)%SONGS.length;now()}}}}
function vol(){if(!out)return;const t=ctx.currentTime,inside=typeof MODE!=="undefined"&&MODE!=="out",club=typeof MODE!=="undefined"&&MODE==="club";
 out.gain.setTargetAtTime(on?(club?.55:inside?.2:.16):0,t,.4)}
function now(){if(typeof toast==="function"&&on)toast("🎵 Naija FM: “"+SONGS[song].n+"”")}
function start(){if(!init())return;if(ctx.state!=="running")ctx.resume();on=true;if(!timer){next=ctx.currentTime+.1;timer=setInterval(()=>{schedule();vol()},60)}vol();if(!started){started=true;now()}}
function stop(){on=false;vol()}
function enabled(){try{return G.mus!==0}catch(e){return true}}
function btn(){const b=document.getElementById("musB");if(b)b.textContent=enabled()?"🎵 Music on":"🎵 Music off"}
function toggle(){try{G.mus=G.mus===0?1:0}catch(e){}if(enabled())start();else stop();btn();if(typeof save==="function")save()}
["pointerdown","keydown"].forEach(e=>addEventListener(e,()=>{if(enabled()&&!on)start()},{passive:true}));
document.addEventListener("visibilitychange",()=>{if(!ctx)return;if(document.hidden)ctx.suspend();else if(on)ctx.resume()});
/* offline render, used to check the mix (returns a WAV as base64) */
async function render(sec,si){const sv={ctx,out,comp,noise,on,next,step,bar,song};ctx=new OfflineAudioContext(2,44100*sec,44100);comp=ctx.createDynamicsCompressor();comp.threshold.value=-18;comp.ratio.value=4;out=ctx.createGain();out.gain.value=.5;out.connect(comp).connect(ctx.destination);
 const b=ctx.createBuffer(1,44100,44100),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;noise=b;on=true;next=0;step=0;bar=0;song=si||0;schedule(sec);const buf=await ctx.startRendering();
 ({ctx,out,comp,noise,on,next,step,bar,song}=sv);const L=buf.getChannelData(0),n=L.length,ab=new ArrayBuffer(44+n*2),v=new DataView(ab);const w=(o,s2)=>{for(let i=0;i<s2.length;i++)v.setUint8(o+i,s2.charCodeAt(i))};
 w(0,"RIFF");v.setUint32(4,36+n*2,true);w(8,"WAVEfmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,44100,true);v.setUint32(28,88200,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,"data");v.setUint32(40,n*2,true);
 for(let i=0;i<n;i++)v.setInt16(44+i*2,Math.max(-1,Math.min(1,L[i]))*32767,true);let bin="";const u=new Uint8Array(ab);for(let i=0;i<u.length;i+=8192)bin+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(bin)}
return{render,toggle,btn,start,stop,get playing(){return on},get song(){return SONGS[song].n}}})();
