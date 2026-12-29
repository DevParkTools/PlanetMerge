'use strict';
function setWidth(w){WW=w;wall.scale.x=w+.24;dline.scale.x=w;}
const KIND={1:[0x6e5a4a,0x2c2320,0xc9a37a,0,0xb08a60,.55],2:[0x1c1016,0x3a1010,0xff3a1f,1,0xff3020,.52],3:[0xffffff,0xffffff,0xffffff,5,0xffffff,.55],4:[0x000000,0x140022,0xb060ff,6,0xa040ff,.62]};
function styleKind(u,hu,k,t){
u.useTex.value=!k||k===7||!KIND[k]?1:0;u.gold.value=k===7?1:0;u.tier.value=t;OWN.get(u).geometry=geoOf(k,t);
if(k&&KIND[k]){const c=KIND[k];u.cA.value.setHex(c[0]);u.cB.value.setHex(c[1]);u.cC.value.setHex(c[2]);u.type.value=c[3];u.cH.value.setHex(c[4]);if(hu)hu.col.value.setHex(c[4]);return;}
const c=PAL[t];u.cA.value.setHex(c[0]);u.cB.value.setHex(c[1]);u.cC.value.setHex(c[2]);u.type.value=c[3];u.cH.value.setHex(HALO[t]);if(hu)hu.col.value.setHex(HALO[t]);
if(k===7){u.cA.value.setHex(0xffd24a);u.cB.value.setHex(0xb07800);u.cC.value.setHex(0xfff6c0);u.cH.value.setHex(0xffe066);if(hu)hu.col.value.setHex(0xffd24a);}
}
function addSpecial(k,x,y,t){
const p=addPlanet(t||0,x,y);if(!p)return null;
p.k=k;if(KIND[k])p.r=KIND[k][5];p.ring.visible=false;if(k===1){p.rock.visible=true;p.body.visible=false;}styleKind(p.u,p.hu,k,p.t);p.x=Math.max(-WW+p.r,Math.min(WW-p.r,p.x));
return p;
}
function freeze(p,on){p.ice=on?1:0;p.u.ice.value=p.ice;}
function freezeSome(n){for(let i=0;i<MAXP&&n>0;i++){const p=planets[i];if(p.on&&p.k===0&&!p.ice&&p.t<7&&Math.random()<.5){freeze(p,true);burst(p.x,p.y,12,0xbfefff,3,.1,1);n--;}}}
function junk(n){for(let i=0;i<n;i++)addSpecial(1,(Math.random()-.5)*WW*1.6,DROPY-i*.2);}
function explode(x,y,rad){
for(let i=0;i<MAXP;i++){const p=planets[i];if(!p.on||p.k===6)continue;if(Math.hypot(p.x-x,p.y-y)<rad+p.r*.5&&p.t<8){addScore((p.t+1)*25);burst(p.x,p.y,14,HALO[p.t],7,.12,2);if(p.k===1)rockDown(p);removePlanet(p);}}
wave(x,y,rad*1.8,0xff6a2a,.7);burst(x,y,120,0xffb02e,11,.17,2);push(x,y,rad+3,10);shakeAmp=.45;flashV=.3;hitstop=.08;tone(90,30,.6,'sine',.45);noise(3000,.6,.4);
}
function rockDown(p){addDust(2);if(run.type==='clear')run.prog++;}
function hitRocks(x,y,rad){
for(let i=0;i<MAXP;i++){const p=planets[i];if(!p.on||(p.k!==1&&!p.ice))continue;if(Math.hypot(p.x-x,p.y-y)>rad+p.r)continue;
if(p.k===1){burst(p.x,p.y,30,0xc9a37a,7,.12,6);rockDown(p);removePlanet(p);}else{freeze(p,false);burst(p.x,p.y,16,0xbfefff,5,.1,3);}}
}
function onMerge(t,x,y,n,gold){
stat('merges');
if(meta&&!demo){if(combo>meta.st.maxCombo)meta.st.maxCombo=combo;meta.dex[meta.skin+'_'+t]=1;meta.dex[meta.skin+'_'+Math.min(TOP,t+1)]=1;}
if(t+1===TOP){stat('suns');addDust(60);}
if(t===TOP){stat('bangs');addDust(200);}
if(t>=4)addDust(t-2);
if(gold){const g=addDust(25);popup(x,y+.8,'🪙+'+g,30);burst(x,y,60,0xffd24a,8,.14,3);}
hitRocks(x,y,RAD[Math.min(TOP,t+1)]+.9);
if(n&&up('score'))score+=Math.round((t+1)*(t+2)*up('score'));
if(run.type==='merge')run.prog++;
if((run.mode==='boss'||run.type==='boss')&&!demo){
const d=(t+1)*(t+2)/2*(1+Math.min(combo,6)*.25)*(fever>0?2:1);run.hp-=d;boss.hit=1;
for(let i=0;i<10;i++)spark(x,y,(boss.x-x)*2+(Math.random()-.5)*3,(boss.y-y)*2+(Math.random()-.5)*3,.5,.18,HALO[t],0,1.4);
}
checkGoal(t+1);
}
function checkGoal(made){
if(demo||ended)return;
let win=false;
if(run.mode==='boss'||run.type==='boss')win=run.hp<=0;
else if(run.mode==='daily')win=score>=run.v;
else if(run.mode==='stage'){
const t=run.type;
if(t==='tier')win=made>=run.v;
if(t==='merge'||t==='fever')win=run.prog>=run.v;
if(t==='score')win=score>=run.v;
if(t==='combo')win=combo>=run.v;
}
if(win)run.win=true;
}
function finish(win){
if(MP.on){versusSpill();return;}
if(ended)return;ended=true;endT=0;
const s=store.slots[slot];let stars=0,head='';
if(run.mode==='classic'||run.mode==='time'){head=run.mode==='time'?'⏱️ 영업 종료':'계산이 끝났습니다';s.best=Math.max(s.best||0,score);if(run.mode==='classic')s.run=null;addDust(Math.floor(score/250));}
else if(win){
if(run.mode==='stage'){const rest=run.moves/run.total;stars=rest>=.35?3:rest>=.12?2:1;const gain=Math.max(0,stars-meta.stars[run.i]);meta.stars[run.i]=Math.max(meta.stars[run.i],stars);addDust(20+gain*30+run.sec*5);head='⭐'.repeat(stars)+' 클리어!';
if(run.type==='boss'){stat('bosses');const it=ITEMS[1+run.sec%7];meta.inv[it[0]]+=1;head+=' '+it[1]+'+1';}}
if(run.mode==='boss'){stat('bosses');addDust(80+run.boss*40);head='👹 '+BOSSES[run.boss][0]+' 격파!';const it=ITEMS[1+run.boss%7];meta.inv[it[0]]+=1;head+=' '+it[1]+'+1';}
if(run.mode==='daily'){const d=today();if(meta.daily!==d){meta.daily=d;addDust(200);meta.inv.hole++;meta.inv.up++;}head='📅 오늘의 도전 성공!';}
boss.visible=false;flashV=.5;burst(0,6,300,0xffd24a,13,.2,3);wave(0,6,11,0xffd24a,1);tone(523,1046,.6,'triangle',.25);tone(784,1568,.8,'sine',.2);
}else{head='장보기 실패';addDust(5);tone(330,82,.7,'sawtooth',.18);noise(1200,.6,.25);shakeAmp=.4;vibr(120);}
s.tier=Math.max(s.tier||0,bestTier);s.plays=(s.plays||0)+1;checkAch();persist();
render(0);makeCard();
$('rHead').textContent=head;$('rDust').textContent='🪙 +'+(run.earned||0);
const next=win&&run.mode==='stage'&&run.i<99||win&&run.mode==='boss'&&run.boss<9;
$('nextBtn').classList.toggle('hide',!next);
$('result').classList.remove('hide');itemTray(false);
}
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function setupRun(cfg){
run=Object.assign({prog:0,earned:0,win:false,idle:0,junkAt:50},cfg);
rng=Math.random;evT=0;dbl=0;slowG=0;windF=0;windT=0;narrowT=0;heavyT=0;eventT=0;itemAim=null;nxtK=0;curK=0;
setWidth(HW);boss.visible=false;
let sec=0;
if(run.mode==='stage'){Object.assign(run,stageDef(run.i));run.total=run.moves;sec=run.sec;if(run.type==='boss'){run.hp=run.max=BOSSES[sec][1];boss.set(sec);}}
if(run.mode==='boss'){const b=BOSSES[run.boss];run.hp=run.max=b[1];sec=run.boss;boss.set(run.boss);run.gim='';}
if(run.mode==='time'){run.time=90;sec=3;}
if(run.mode==='vs'){rng=mulberry(MP.match.seed);sec=MP.match.seed%10;}
if(run.mode==='daily'){const d=new Date(),seed=d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate();rng=mulberry(seed);run.gim=DGOALS[seed%DGOALS.length];run.v=2500+(seed%7)*350;run.moves=run.total=80;sec=seed%10;}
if(run.gim==='narrow')setWidth(3.2);
setBg(sec);
}
function fillStage(){
const g=run.gim,sec=run.sec||0;
if(run.type==='clear')for(let i=0;i<run.v;i++){const p=addSpecial(1,-WW+.6+(i%6)*1.35,.6+(i/6|0)*1.15);if(p)p.age=.5;}
else if((g==='rock'||g==='chaos')&&run.mode==='stage')for(let i=0;i<3+(sec>>2);i++){const p=addSpecial(1,-WW+.7+i*1.45,.6);if(p)p.age=.5;}
if(g==='ice'||g==='chaos')for(let i=0;i<4;i++){const p=addPlanet(1+i%3,-2.6+i*1.7,1.9);if(p){freeze(p,true);p.age=.5;}}
}
function gimmick(){return run.mode==='boss'||demo?'':run.gim||'';}
function modeUpdate(dt){
const g=gimmick();
if(narrowT>0){narrowT-=dt;if(narrowT<=0)setWidth(HW);}
if(heavyT>0)heavyT-=dt;if(slowG>0)slowG-=dt;if(dbl>0)dbl-=dt;
if(windT>0){windT-=dt;if(windT<=0)windF=0;}
if(g==='wind'||g==='chaos')windF=Math.sin(uTime.value*.7)*3.5;else if(windT<=0)windF=0;
for(let i=holeList.length-1;i>=0;i--){
const p=holeList[i];if(!p.on||p.k!==4){holeList.splice(i,1);continue;}
p.life-=dt;
for(let j=0;j<MAXP;j++){const q=planets[j];if(!q.on||q===p||q.k===4||q.t>6)continue;const dx=p.x-q.x,dy=p.y-q.y,d=Math.hypot(dx,dy);if(d<4&&d>.01){q.vx+=dx/d*30*dt;q.vy+=(dy/d*30+G*.8)*dt;if(d<p.r+q.r+.1){addScore((q.t+1)*30);burst(q.x,q.y,16,0xb060ff,4,.11,0);if(q.k===1)rockDown(q);removePlanet(q);}}}
if(Math.random()<dt*40){const a=Math.random()*TAU;spark(p.x+Math.cos(a)*1.8,p.y+Math.sin(a)*1.8,-Math.cos(a)*4,-Math.sin(a)*4,.4,.1,0xb060ff,0,1.2);}
if(p.life<=0){wave(p.x,p.y,4,0xa040ff,.6);removePlanet(p);holeList.splice(i,1);}
}
if(demo||ended)return;
if(run.mode==='time'){run.time-=dt;if(run.time<=0){finish(false);return;}}
if(run.mode==='boss'||run.type==='boss'){
const b=run.mode==='boss'?run.boss:run.sec,atk=BOSSES[b][2];
run.atk=(run.atk||0)+dt;
if(run.atk>Math.max(7,13-b*.6)){run.atk=0;run.n=(run.n||0)+1;const a=atk[run.n%atk.length];boss.hit=1;shakeAmp=.3;tone(120,60,.5,'square',.14);
if(a==='rock'){junk(1+(b>5?1:0));toast('📦 반품 투척!');}
if(a==='freeze'){freezeSome(2+(b>>2));toast('🧊 급속 냉동!');}
if(a==='wind'){windF=(Math.random()<.5?-1:1)*5;windT=4;toast('🌬️ 강풍!');}
if(a==='junk'){const p=addSpecial(2,(Math.random()-.5)*5,DROPY);if(p)p.fuse=4;toast('🥤 흔든 콜라!');}
if(a==='narrow'){setWidth(3.1);narrowT=5;toast('↔️ 바구니가 좁아졌다!');}
if(a==='heavy'){heavyT=5;toast('🍚 무거워졌다!');}
}
if(run.hp<=0)run.win=true;
}
if(g==='rain'||g==='chaos'){eventT+=dt;if(eventT>14){eventT=0;junk(1);toast('📦 반품 도착');}}
if(run.mode==='classic'||run.mode==='time'){eventT+=dt;if(eventT>(run.mode==='time'?16:24)){eventT=0;startEvent(Math.random()*EVENTS.length|0);}}
if(run.mode==='classic'&&drops>=run.junkAt){run.junkAt=drops+Math.max(8,28-drops/20|0);junk(Math.min(4,1+drops/90|0));toast('📦 반품 도착');}
if(run.win){finish(true);return;}
if(run.mode!=='classic'&&run.mode!=='time'&&run.mode!=='vs'){
if(run.type==='clear'&&run.mode==='stage'&&rocks()===0&&drops>0){run.win=true;finish(true);return;}
if(run.mode!=='boss'&&run.moves<=0){run.idle+=dt;if(run.idle>3)finish(false);}
}
}
function startEvent(n){
const e=EVENTS[n];toast(e[0]+' '+e[1]);tone(660,1320,.4,'triangle',.2);
if(n===0)junk(2);
if(n===1){const p=addPlanet(1+(Math.random()*3|0),(Math.random()-.5)*5,DROPY);if(p){p.k=7;styleKind(p.u,p.hu,7,p.t);}}
if(n===2){windF=(Math.random()<.5?-1:1)*4;windT=7;}
if(n===3)slowG=8;
if(n===4)for(let i=0;i<2;i++)addSpecial(3,-2+i*4,DROPY);
if(n===5){nxtK=2;setNextIcon();}
if(n===6)dbl=12;
if(n===7){const p=addSpecial(4,(Math.random()-.5)*5,DROPY);if(p){p.life=4;holeList.push(p);}}
if(n===8&&fever<=0){gauge=Math.min(1,gauge+.5);if(gauge>=1)startFever();}
if(n===9){cur=Math.min(5,cur+3);nxt=Math.min(5,nxt+3);curK=0;setNextIcon();}
}
function itemCounts(){for(const b of $('tray').children){const n=meta?meta.inv[b.dataset.k]:0;b.lastElementChild.textContent=n;b.style.opacity=n?1:.35;b.classList.toggle('sel',itemAim===b.dataset.k);}}
function itemTray(on){$('tray').classList.toggle('hide',!on);if(on)itemCounts();else{itemAim=null;}}
function spend(k){meta.inv[k]--;stat('used');itemCounts();persist();checkAch();}
function useItem(k){
if(mode!=='play'||ended||paused||demo||!meta||meta.inv[k]<=0)return;
if(k==='hammer'||k==='up'){itemAim=itemAim===k?null:k;itemCounts();if(itemAim){$('tray').classList.add('hide');toast('👆 상품을 선택');}return;}
if(k==='shake')shakeAll();
if(k==='bomb'){curK=2;setNextIcon();}
if(k==='rainbow'){curK=3;setNextIcon();}
if(k==='hole'){const p=addSpecial(4,aimX,4);if(!p)return;p.life=4;holeList.push(p);}
if(k==='clean'){if(!nova(2))return;}
if(k==='slow'){slowG=10;toast('🎈 헬륨 풍선');}
spend(k);$('tray').classList.add('hide');
}
function tapPlanet(cx,cy){
const r=cv.getBoundingClientRect(),x=((cx-r.left)/viewScale-cxs)/unit,y=MIDY-((cy-r.top)/viewScale-cys)/unit;
let hit=null,bd=.4;for(let i=0;i<MAXP;i++){const p=planets[i];if(!p.on)continue;const d=Math.hypot(p.x-x,p.y-y)-p.r;if(d<bd){bd=d;hit=p;}}
if(!hit)return;
if(itemAim==='hammer'){burst(hit.x,hit.y,40,HALO[hit.t],9,.14,3);wave(hit.x,hit.y,hit.r*3,0xffffff,.4);if(hit.k===1)rockDown(hit);removePlanet(hit);noise(2000,.2,.3);spend('hammer');}
else if(hit.k===0&&hit.t<TOP){const t=hit.t,px=hit.x,py=hit.y;removePlanet(hit);const q=addPlanet(t+1,px,py);if(q){q.sv=6;q.hit=1;}wave(px,py,RAD[t+1]*2.5,HALO[t+1],.5);tone(440,880,.3,'triangle',.25);bestTier=Math.max(bestTier,t+1);spend('up');checkGoal(t+1);}
else return;
itemAim=null;itemCounts();
}
