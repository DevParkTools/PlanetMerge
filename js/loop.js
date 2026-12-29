'use strict';
function updateFx(dt){
updateParticles(dt);
for(let i=0;i<16;i++){const w=waves[i];if(!w.m.visible)continue;w.life+=dt;const t=w.life/w.dur;if(t>=1){w.m.visible=false;continue;}w.u.t.value=t;const s=w.size*(.15+.85*(1-Math.pow(1-t,3)));w.m.scale.set(s,s,1);}
for(let i=0;i<MAXP;i++){
const p=planets[i];if(!p.on)continue;
p.sv+=(-p.s*260-p.sv*13)*dt;p.s+=p.sv*dt;p.s=Math.max(-.32,Math.min(.32,p.s));
p.pop+=(1-p.pop)*Math.min(1,dt*14);p.hit=Math.max(0,p.hit-dt*3.5);
p.av+=(-p.vx/p.r-p.av)*Math.min(1,dt*6);p.rot+=p.av*dt;
const k=p.r*p.pop*(p.k===2&&p.fuse>0?1+Math.sin(uTime.value*30)*.1:1);
p.g.position.set(p.x,p.y,0);p.body.scale.set(k*(1-p.s*.7),k*(1+p.s),k);if(p.rock.visible){p.rock.scale.copy(p.body.scale);p.rock.rotation.set(Math.sin(p.rot*.5)*.4,Math.sin(uTime.value*.4+p.t)*.5,p.rot);}
const hs=k*1.2;p.halo.scale.set(hs,hs,1);p.halo.position.set(k*.05,-k*.1,-.2);
p.ring.scale.setScalar(k*.92);
p.u.rot.value=p.rot;p.u.flash.value=p.hit;p.u.warn.value=p.over>.3||p.k===2&&p.fuse>0?1:0;
p.hu.power.value=1;
if(mode==='play'&&p.vy<-9&&Math.random()<.2)spark(p.x+(Math.random()-.5)*p.r,p.y+p.r*.6,0,1,.35,p.r*.35,HALO[p.t],0,.8);
if(false){const a=Math.random()*TAU;spark(p.x+Math.cos(a)*p.r,p.y+Math.sin(a)*p.r,Math.cos(a)*2.4,Math.sin(a)*2.4,.8,.13,0xffa51f,-1,1.6);}
}
}
let titleT=-1;
function setTier(p,t){p.t=t;styleKind(p.u,p.hu,0,t);}
function titleUpdate(){
const t=uTime.value/1.7,land=vw>vh,ox=land?vw/unit*.235:0,cy=land?MIDY+1.2:MIDY+1.05,sc=land?Math.min(1.15,vw/unit/20):1,k=Math.floor(t)%9,f=t-Math.floor(t);
let n=0;
for(let i=0;i<MAXP;i++){
const p=planets[i];if(!p.on)continue;
p.vx=0;p.vy=0;
if(n<2){const s=n?1:-1,q=Math.min(1,f/.42),d=3.6*(1-q*q)+.95;if(k!==titleT)setTier(p,k);p.x=ox+s*d*sc;p.y=cy+Math.abs(Math.sin(q*6.3))*.35;p.r=f<.42?1.12*sc:.001;p.rot=s*(1-q)*1.6;}
else if(n===2){if(k!==titleT)setTier(p,k+1);const q=Math.max(0,(f-.42)/.58),b=1+Math.sin(Math.min(1,q*2.2)*3.1416)*.28;p.x=ox;p.y=cy;p.r=f<.42?.001:1.75*b*sc*(q>.9?(1-q)*10:1);p.rot=Math.sin(q*9)*.12*(1-q);}
else{const m=n-3,xs=[-2.5,2.45,0,-1.3,1.35,3.55],ys=[0,0,-.35,-1.5,-1.5,-1.6],rs=[1.15,1.1,1.3,.8,.75,.6];p.x=ox+xs[m]*sc;p.y=cy-3.5*sc+ys[m]*sc*.7+Math.abs(Math.sin(uTime.value*2.2+m))*.12;p.r=rs[m]*sc;p.rot=Math.sin(uTime.value*1.3+m*2)*.14;}
n++;
}
if(f<.42&&titleT===k)for(let i=0,c=0;i<MAXP&&c<2;i++)if(planets[i].on){planets[i].over=0;c++;}
if(titleF<.42&&f>=.42){burst(ox,cy,46,HALO[k+1],8,.16,6);wave(ox,cy,3.6,0xffffff,.45);punch=.05;}
titleF=f;titleT=k;
}
let titleF=0;
function update(dt,sim){
if(MP.hold)return;
uTime.value+=dt;
let ts=1;
if(hitstop>0){hitstop-=dt;ts=0;}
else if(slow>0){slow-=dt;ts=.32;}
if(mode==='title'||mode==='slots'){titleUpdate();updateFx(dt);return;}
if(paused&&!sim)return;
const gdt=dt*ts;
if(!ended){
if(!demo){
const dir=(keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0);
if(dir||joyV){aimX+=(dir+joyV)*8.5*dt;clampAim();}
}
cool-=dt;
if(comboT>0)comboT-=gdt;else combo=0;
if(fever>0){fever-=gdt;gauge=Math.max(0,fever/(8+up('feverTime')));if(Math.random()<dt*24)spark((Math.random()-.5)*HW*2,-.2,0,5+Math.random()*7,1.1,.12,Math.random()<.5?0xff5da2:0x4df3ff,0,1.6);if(fever<=0)endFever();}
if(demo&&demo!=='shot')demoUpdate(gdt);
if(demo!=='shot')modeUpdate(gdt);
acc+=gdt;let n=0;while(acc>=1/120&&n<6){physics(1/120);acc-=1/120;n++;}if(n===6)acc=0;
if(demo!=='shot')checkOver(gdt);
saveT+=dt;if(saveT>4){saveT=0;saveRun();}
}else endT+=dt;
updateFx(ended?dt:gdt);
if(demo!=='shot'){hud();goalHud();}
}
function render(dt){
feverV+=((fever>0?1:0)-feverV)*Math.min(1,dt*5);uFever.value=feverV;
shakeAmp*=Math.exp(-dt*6);punch*=Math.exp(-dt*5);flashV*=Math.exp(-dt*6);
const sh=set.shake?shakeAmp*.45:0;
const ox=(Math.random()-.5)*sh,oy=(Math.random()-.5)*sh;
camera.position.set(ox,MIDY+oy,camD);camera.zoom=1+(set.shake?punch*.4:0);camera.updateProjectionMatrix();
camera.rotation.set(0,0,set.shake?ox*.025:0);
const playing=mode!=='title'&&mode!=='slots';
wall.visible=dline.visible=playing;
guide.visible=playing&&!ended&&!demo&&!capMode;
if(guide.visible){const r=curK&&KIND[curK]?KIND[curK][5]:RAD[cur],x=Math.max(-WW+r,Math.min(WW-r,aimX));guide.scale.set(.05,(DROPY-r)/2,1);guide.position.set(x,(DROPY-r)/2,-.2);guideU.col.value.setHex(HALO[cur]);}
if(playing&&!ended&&demo!=='shot'){
const r=curK&&KIND[curK]?KIND[curK][5]:RAD[cur],x=Math.max(-WW+r,Math.min(WW-r,aimX));
preview.visible=true;preview.position.set(x,DROPY+Math.sin(uTime.value*4)*.06,0);const k=r*(cool>0?.7:1);preview.scale.setScalar(k);
styleKind(pu,null,curK,cur);
}else preview.visible=false;
lineU.warn.value=warnAmt;wallMat.uniforms.hw.value=WW;bossRender(dt);
if(dt>0)dropLines();
gfx.blur=set.flash?Math.min(.5,flashV*.8):0;gfx.flare=set.flash?Math.min(.8,flashV*1.4):0;if(gfx.flare>.01)gfx.sun(0,LINE,0);
gfx.before(sceneRT);renderer.setRenderTarget(sceneRT);renderer.render(scene,camera);gfx.after(sceneRT);
const bloomOn=set.bloom;
if(bloomOn){
brightM.uniforms.tex.value=sceneRT.texture;brightM.uniforms.prev.value=trB.texture;brightM.uniforms.decay.value=quality>1?0:(dt>0?Math.pow(.8,dt*60):.8);
pass(brightM,trA);
const bu=blurM.uniforms;
bu.tex.value=trA.texture;bu.d.value.set(1.5/trA.width,0);pass(blurM,q2);
bu.tex.value=q2.texture;bu.d.value.set(0,1/q1.height);pass(blurM,q1);
bu.tex.value=q1.texture;bu.d.value.set(1.6/q1.width,0);pass(blurM,e2);
bu.tex.value=e2.texture;bu.d.value.set(0,1.4/e1.height);pass(blurM,e1);
compM.uniforms.tr.value=trA.texture;
}
compM.uniforms.bloom.value=bloomOn?1:0;
if(!bloomOn)compM.uniforms.tr.value=sceneRT.texture;
compM.uniforms.flash.value=set.flash?flashV*.12:0;
compM.uniforms.ab.value=0;
pass(compM,null);
if(bloomOn){const s=trA;trA=trB;trB=s;}
for(let i=0;i<10;i++){
const q=pops[i];if(q.t>=1)continue;q.t+=dt*1.2;
q.e.style.opacity=q.t>=1?0:1-q.t*q.t;
q.e.style.transform=`translate(${cxs+q.x*unit}px,${cys-(q.y-MIDY+q.t*1.2)*unit}px) translate(-50%,-50%) scale(${1+Math.max(0,.3-q.t)*2})`;
}
}
const pu={cA:{value:new THREE.Color()},cB:{value:new THREE.Color()},cC:{value:new THREE.Color()},cH:{value:new THREE.Color()},type:{value:0},uTime,rot:{value:0},seed:{value:5},flash:{value:0},warn:{value:0},ice:{value:0},face:{value:0},blink:{value:0},look:{value:new THREE.Vector2()},useTex:{value:1},tier:{value:0},gold:{value:0},sk:{value:SKV}};
const preview=new THREE.Mesh(FOOD[0],new THREE.ShaderMaterial({vertexShader:planetVS,fragmentShader:planetFS,uniforms:pu}));OWN.set(pu,preview);
preview.visible=false;scene.add(preview);
function adapt(raw){if(!capMode)GFX.tick(raw);}
let last=performance.now(),manual=false;
function frame(now){
requestAnimationFrame(frame);
const raw=(now-last)/1000;last=now;
if(manual||busy||document.hidden)return;
const dt=Math.min(.05,Math.max(0,raw));
update(dt);render(dt);adapt(raw);
}
pass(bgGen,bgRT);renderer.setRenderTarget(null);
