'use strict';
const css=c=>'#'+c.toString(16).padStart(6,'0');
const ICO=[],BICO=[],KICO={};
{const n=160,rt=new THREE.WebGLRenderTarget(n,n,{samples:4}),sc=new THREE.Scene(),cm=new THREE.OrthographicCamera(-1.22,1.22,1.22,-1.22,.1,10),bf=new Uint8Array(n*n*4);cm.position.z=5;
const cu={uTime:{value:0},rot:{value:0},seed:{value:0},flash:{value:0},warn:{value:0},ice:{value:0},face:{value:1},blink:{value:0},look:{value:new THREE.Vector2(0,0)},tier:{value:0},gold:{value:0},sk:{value:new THREE.Vector3(0,1,1)}};
const fm=new THREE.ShaderMaterial({vertexShader:planetVS,fragmentShader:planetFS,uniforms:cu}),bm=meshMat({flash:{value:0},warn:{value:0},uTime:{value:0}}),ms=new THREE.Mesh(FOOD[0],fm);sc.add(ms);
const snap=()=>{renderer.setRenderTarget(rt);renderer.setClearColor(0,0);renderer.clear();renderer.render(sc,cm);renderer.readRenderTargetPixels(rt,0,0,n,n,bf);const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),d=x.createImageData(n,n);for(let y=0;y<n;y++)d.data.set(bf.subarray((n-1-y)*n*4,(n-y)*n*4),y*n*4);x.putImageData(d,0,0);c.url=c.toDataURL();return c;};
for(let t=0;t<=TOP;t++){ms.geometry=FOOD[t];cu.tier.value=t;ICO.push(snap());}
cu.face.value=0;for(const k of [2,3,4]){ms.geometry=KGEO[k];KICO[k]=snap();}
cu.gold.value=1;cu.tier.value=1;ms.geometry=FOOD[1];cu.face.value=1;KICO[7]=snap();
ms.material=bm;ms.rotation.y=-.25;for(let i=0;i<10;i++){ms.geometry=MESH[i];BICO.push(snap());}
renderer.setRenderTarget(null);renderer.setClearColor(0,1);rt.dispose();fm.dispose();bm.dispose();}
const ITEMI={shake:'🌀',hammer:'🔨',bomb:KICO[2].url,rainbow:KICO[3].url,hole:KICO[4].url,up:'⏫',clean:'🧹',slow:'🎈'};
const picBg=u=>`url(${u}) center/contain no-repeat`;
const grad=t=>picBg(ICO[t].url);
const hue=sk=>sk&&(sk[1]||sk[2]!==1||sk[3]!==1)?`hue-rotate(${Math.round(sk[1]*360)}deg) saturate(${sk[2]}) brightness(${sk[3]})`:'';
for(let t=0;t<=TOP;t++){const e=document.createElement('i');const s=17+t*1.5;e.style.width=e.style.height=s+'px';e.style.background=grad(t);e.title=NAMES[t];$('evo').appendChild(e);}
function setNextIcon(){const e=$('nextIcon');e.style.background=KICO[nxtK]?picBg(KICO[nxtK].url):grad(nxt);e.style.filter=nxtK?'':hue(SKINS[meta?meta.skin:0]);}
let shownScore=-1;
function hud(){
if(score!==shownScore){shownScore=score;$('score').textContent=score.toLocaleString();if(score>best&&!demo)best=score;$('best').textContent='👑 '+Math.max(best,demo?0:score).toLocaleString();}
}
function refreshHud(){shownScore=-1;hud();setNextIcon();$('shakeN').textContent=shakes;if(meta&&!$('tray').classList.contains('hide'))itemCounts();$('shakeBtn').style.opacity=shakes?1:.4;}
function addPlanet(t,x,y,vx,vy){
for(let i=0;i<MAXP;i++){
const p=planets[i];if(p.on)continue;
p.on=true;p.k=0;p.ice=0;p.fuse=0;p.life=0;p.u.ice.value=0;p.t=t;p.r=RAD[t];p.x=Math.max(-WW+p.r,Math.min(WW-p.r,x));p.y=y;p.vx=vx||0;p.vy=vy||0;p.age=0;p.over=0;p.s=0;p.sv=0;p.rot=0;p.av=0;p.pop=1;p.hit=0;
const c=PAL[t];p.u.cA.value.setHex(c[0]);p.u.cB.value.setHex(c[1]);p.u.cC.value.setHex(c[2]);p.u.cH.value.setHex(HALO[t]);p.u.type.value=c[3];p.u.seed.value=(i*7.31)%29;
p.hu.col.value.setHex(HALO[t]);p.hu.ray.value=t===TOP?1:0;p.hu.power.value=1;
p.ring.visible=false;p.g.visible=true;p.rock.visible=false;p.body.visible=true;styleKind(p.u,p.hu,0,t);
return p;
}
return null;
}
function removePlanet(p){p.on=false;p.g.visible=false;}
function clearAll(){for(let i=0;i<MAXP;i++)removePlanet(planets[i]);np=0;pm.count=0;for(let i=0;i<16;i++){waves[i].m.visible=false;}hitstop=slow=shakeAmp=flashV=punch=0;}
const pops=[];
for(let i=0;i<10;i++){const e=document.createElement('div');e.className='pop';document.body.appendChild(e);pops.push({e,t:1,x:0,y:0});}
let popI=0;
function popup(x,y,text,size){if(capMode||mode!=='play'||demo)return;const q=pops[popI++%10];q.t=0;q.x=x;q.y=y;q.e.textContent=text;q.e.style.fontSize=Math.round(Math.min(size,36)*Math.max(.6,Math.min(1.2,unit/46)))+'px';}
function showCombo(text){if(capMode)return;const c=$('combo');c.textContent=text;c.style.opacity=1;clearTimeout(c.h);c.h=setTimeout(()=>c.style.opacity=0,900);}
let capTimer=0;
function caption(ms){if(capMode)return;$('cap').style.opacity=1;clearTimeout(capTimer);capTimer=setTimeout(()=>$('cap').style.opacity=0,ms);}
function vibr(ms){if(set.vib&&navigator.vibrate&&!demo&&mode==='play'&&navigator.userActivation&&navigator.userActivation.hasBeenActive)navigator.vibrate(ms);}
function push(x,y,rad,power){
for(let i=0;i<MAXP;i++){const p=planets[i];if(!p.on)continue;const dx=p.x-x,dy=p.y-y,d=Math.hypot(dx,dy);if(d>.01&&d<rad+p.r){const k=power*(1-d/(rad+p.r))/(1+p.r);p.vx+=dx/d*k;p.vy+=dy/d*k;p.sv+=k*.4;}}
}
