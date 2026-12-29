'use strict';
const _toHub=toHub;toHub=function(){_toHub();hubExtras();loginCheck();edge('');};
$('hubBtn').onclick=()=>toHub();
const _setupRun=setupRun;
setupRun=function(cfg){_setupRun(cfg);runT=0;giftI=0;recordDone=false;seen.fill(0);countTo=0;for(let i=0;i<12;i++){ghosts[i].m.visible=false;ghosts[i].life=1;}for(let i=0;i<3;i++){rays[i].m.visible=false;ripples[i].w=0;}$('chest').classList.add('hide');};
const _play=play;
play=function(cfg){
_play(cfg);const x=ext(),s=store.slots[slot];
if(run.mode==='classic'&&s.run&&s.run.runT){runT=s.run.runT;giftI=s.run.giftI;}
if(!x.tut){$('tut').classList.remove('hide');if(run.mode==='classic'&&!s.run)gauge=.55;}else $('tut').classList.add('hide');
run.prevBest=s.best||0;
};
const _saveRun=saveRun;saveRun=function(){_saveRun();if(mode!=='play'||demo||ended||run.mode!=='classic')return;const s=store.slots[slot];if(s&&s.run){s.run.runT=runT;s.run.giftI=giftI;persist();}};
const _drop=drop;drop=function(){const d=drops;_drop();if(drops!==d&&!demo&&meta){const x=ext();if(!x.tut){x.tut=true;$('tut').classList.add('hide');}}};
const _modeUpdate=modeUpdate;
modeUpdate=function(dt){
_modeUpdate(dt);
if(demo||ended||!meta)return;
runT+=dt;ext().playSec+=dt;
mission('score',score);
if(run.mode==='classic'){
while(giftI<GIFTS.length&&runT>=GIFTS[giftI][0]){giveGift(giftI);giftI++;}
if(!recordDone&&run.prevBest>=500&&score>run.prevBest){recordDone=true;showCombo('👑 신기록!');toast('👑 신기록 달성');confetti(220);beam(0,6,15,0xffd24a,1.8);ripple(0,6,.03);tone(523,2093,.8,'triangle',.25);}
}
};
const _finish=finish;
finish=function(win){
if(MP.on){_finish(win);return;}
if(ended)return;
if(demo||!meta){_finish(win);return;}
const x=ext(),lv=x.lv;
mission('games',1);addXp(20+Math.min(400,score/400)+(win?60:0));
if((run.mode==='classic'||run.mode==='time')&&score>0){const d=new Date();x.records.push([score,bestTier,(d.getMonth()+1)+'/'+d.getDate()]);x.records.sort((a,b)=>b[0]-a[0]);x.records.length=Math.min(10,x.records.length);}
x.chest+=Math.min(.6,.18+score/40000)+(win?.15:0);
_finish(win);
countScore=0;countTo=score;starShown=0;
const stars=run.mode==='stage'&&win?($('rHead').textContent.match(/⭐/g)||[]).length:0;
const box=$('stars');box.textContent='';for(let i=0;i<(run.mode==='stage'?3:0);i++){const e=el('span',i<stars?'on':'','★',box);e.style.animationDelay=(.25+i*.28)+'s';if(i<stars)setTimeout(()=>{tone(660+i*220,1320+i*220,.25,'triangle',.25);vibr(30);},250+i*280);}
if(run.mode==='stage'&&win)$('rHead').textContent='클리어!';
let next='';
if(run.mode==='classic'||run.mode==='time')next=score<run.prevBest?'👑 최고 기록까지 '+(run.prevBest-score).toLocaleString()+'점':bestTier<TOP?'🍉 수박까지 '+(TOP-bestTier)+'단계':'🍉 수박 구매 완료, 다음은 수박 1+1';
else next=win?'다음 도전이 열렸어요':run.type==='merge'?'💥 '+(run.v-run.prog)+'번만 더!':run.type==='score'||run.mode==='daily'?'💯 '+Math.max(0,run.v-score).toLocaleString()+'점 남았어요':run.hp>0?'👹 체력 '+Math.ceil(run.hp/run.max*100)+'% 남았어요':'조금만 더!';
$('rNext').textContent=next;
$('rLv').style.width=x.xp/needXp(x.lv)*100+'%';$('rLvT').textContent='Lv.'+x.lv+(x.lv>lv?'  ⬆':'');
$('rChest').style.width=Math.min(1,x.chest)*100+'%';
if(x.chest>=1){x.chest-=1;chestPending=1.4;}
if(win)confetti(240);
persist();
};
const _updateFx=updateFx;
updateFx=function(dt){
_updateFx(dt);
blinkSeed+=dt;
const face=set.faces?1:0;
let lx=aimX,ly=DROPY;
for(let i=0;i<MAXP;i++){const p=planets[i];if(!p.on)continue;p.u.face.value=p.k===0||p.k===7?face:0;p.u.blink.value=(blinkSeed*.9+i*.37)%3.3<.13?1:0;const dx=lx-p.x,dy=ly-p.y,d=Math.hypot(dx,dy)||1;p.u.look.value.set(dx/d,dy/d);}
pu.face.value=curK===0||curK===7?face:0;pu.blink.value=blinkSeed%2.9<.12?1:0;
for(let i=0;i<12;i++){const g=ghosts[i];if(!g.m.visible)continue;g.life+=dt/.17;if(g.life>=1){g.m.visible=false;continue;}const f=g.life*g.life;g.m.position.set(g.x+(g.tx-g.x)*f,g.y+(g.ty-g.y)*f,.35);const k=g.r*(1-f*.75);g.m.scale.set(k,k,k);}
for(let i=0;i<3;i++){const r=rays[i];if(!r.m.visible)continue;r.life+=dt;if(r.life>=r.dur){r.m.visible=false;continue;}r.u.t.value=r.life/r.dur;}
};
const _render=render;
render=function(dt){
compM.uniforms.asp.value=vw/vh;
for(let i=0;i<3;i++){const v=ripples[i];if(v.w<=0)continue;v.z+=dt*1.25;v.w-=dt*v.w*3.2+dt*.002;if(v.w<0)v.w=0;}
const live=mode==='play'&&!ended&&!demo&&!capMode;
edge(!live?'':warnAmt>0?'danger':fever>0?'fever':combo>=5?'combo':'');
if(live&&warnAmt>0){heartT-=dt;if(heartT<=0){heartT=.75;tone(72,40,.16,'sine',.45);tone(64,36,.14,'sine',.3,AC?AC.currentTime+.18:0);vibr(25);}}
updateChip();
if(countTo>0&&ended){countScore=Math.min(countTo,countScore+Math.max(1,countTo*dt*1.1));$('rScore').textContent=Math.floor(countScore).toLocaleString();if(countScore>=countTo)countTo=0;}
if(chestPending>0&&ended){chestPending-=dt;if(chestPending<=0)openChest('구매 감사 사은품');}
_render(dt);
};
const _tone=tone;tone=function(f,f2,d,type,vol,when){const v=vol*(when?set.bgm:set.sfx);if(v>.0005)_tone(f,f2,d,type,v,when);};
const _noise=noise;noise=function(f,d,vol){if(vol*set.sfx>.0005)_noise(f,d,vol*set.sfx);};
$('chestOk').onclick=closeChest;
$('loginOk').onclick=()=>{$('login').classList.add('hide');confetti(100);tone(784,1568,.4,'triangle',.2);$('pDust').textContent='🪙 '+meta.dust.toLocaleString();};
for(const id of ['bgm','sfx']){const e=$(id);e.value=set[id]*100;e.oninput=()=>{set[id]=e.value/100;persist();};e.onchange=()=>{audioInit();tone(660,880,.15,'triangle',.2);};}
