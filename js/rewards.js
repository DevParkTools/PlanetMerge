'use strict';
let runT=0,giftI=0,recordDone=false,heartT=0,ambT=1,blinkSeed=0,edgeState='',chestPending=0,countScore=0,countTo=0,starShown=0;
function edge(s){if(s!==edgeState){edgeState=s;$('edge').className=s;}}
function updateChip(){
const show=run.mode==='classic'&&!demo&&!ended&&giftI<GIFTS.length&&mode==='play'&&!capMode;
const c=$('chip');c.classList.toggle('hide',!show);if(!show)return;
const g=GIFTS[giftI],left=Math.max(0,Math.ceil(g[0]-runT)),text=g[1]+' '+(left/60|0)+':'+String(left%60).padStart(2,'0');
if(c.dataset.t!==text){c.dataset.t=text;c.textContent=text;c.classList.toggle('soon',left<=3);}
}
function giveGift(i){
const g=GIFTS[i];toast(g[1]+' '+g[2]+'!');confetti(120);beam(0,6,12,0xffd24a,1.4);tone(523,1046,.4,'triangle',.22);tone(784,1568,.5,'sine',.18);
if(i===0){curK=3;setNextIcon();}
if(i===1&&fever<=0)startFever();
if(i===2)openChest('사은품 상자');
if(i===3)for(let k=0;k<3;k++){const p=addPlanet(1+k,-2.4+k*2.4,DROPY-.2*k);if(p){p.k=7;styleKind(p.u,p.hu,7,p.t);}}
if(i===4){nxtK=2;setNextIcon();dbl=20;}
if(i===5){const p=addSpecial(4,0,5);if(p){p.life=4;holeList.push(p);}}
if(i===6){nova(4);if(bestTier<TOP){pairDrop(8,8.4);}else{addSpecial(3,-2,DROPY);addSpecial(3,2,DROPY);}}
}
function openChest(title){
const x=ext();if(!x||demo)return;
const roll=Math.random();let k='dust',n=50,icon='🪙';
if(roll<.03){n=1000;}else if(roll<.18){n=250;}else if(roll<.45){n=80+(Math.random()*5|0)*10;}else{const it=ITEMS[Math.random()*ITEMS.length|0];k=it[0];n=roll<.55?3:1;icon=it[1];}
if(k==='dust')meta.dust+=n;else meta.inv[k]+=n;
persist();paused=true;
const box=$('chest');box.classList.remove('hide','open');$('chestTitle').textContent=title;$('chestOk').classList.add('hide');
let step=0;const reel=$('reel'),all=ITEMS.map(a=>a[1]).concat('🪙');
const spin=()=>{if(box.classList.contains('hide'))return;if(step<16){reel.textContent=all[step%all.length];step++;tone(500+step*40,700+step*40,.05,'square',.05);setTimeout(spin,40+step*step*.7);}else{reel.textContent=icon;$('chestPrize').textContent=(roll<.03?'🎉 1등 당첨! ':'')+(k==='dust'?'포인트 +'+n:itemOf(k)[2]+' +'+n);box.classList.add('open');$('chestOk').classList.remove('hide');tone(1046,2093,.5,'triangle',.25);vibr(60);}};
$('chestPrize').textContent=' ';spin();
}
function closeChest(){$('chest').classList.add('hide');paused=!$('settings').classList.contains('hide')||!$('insta').classList.contains('hide');}
function loginCheck(){
const x=ext(),d=today();if(x.login===d||demo)return;
const y=new Date();y.setDate(y.getDate()-1);
x.streak=x.login===y.getFullYear()+'-'+(y.getMonth()+1)+'-'+y.getDate()?x.streak+1:1;x.login=d;
const day=(x.streak-1)%7,r=LOGIN[day];if(r[0]==='dust')meta.dust+=r[1];else meta.inv[r[0]]+=r[1];persist();
const g=$('days');g.textContent='';
LOGIN.forEach((l,i)=>{const e=el('div',i<day?'got':i===day?'now':'',null,g);el('b','',l[0]==='dust'?'🪙':itemOf(l[0])[1],e);el('small','',l[0]==='dust'?String(l[1]):'×'+l[1],e);el('small','',(i+1)+'일',e);});
$('streak').textContent='🔥 '+x.streak+'일 연속';$('login').classList.remove('hide');
}
function hubExtras(){
const x=ext(),ms=missions(),L=$('pBody');
const top=el('div','panel',null,null);
el('b','','Lv.'+x.lv+' '+TITLES[Math.min(9,x.lv/5|0)],top);const bar=el('u','',null,top);el('s','',null,bar).style.width=x.xp/needXp(x.lv)*100+'%';
for(const m of ms)el('small',m.done?'ok':'',(m.done?'✅ ':'▫ ')+mLabel(m)+'  '+Math.min(m.p,m.g).toLocaleString()+'/'+m.g.toLocaleString()+'  🪙'+m.r,top);
L.insertBefore(top,L.firstChild);
icon(card2(L,'','기록',x.records.length?'👑 '+x.records[0][0].toLocaleString():'아직 없음',toStats).firstChild,'📊');
icon(card2(L,'','사은품 상자','🪙150',()=>{if(meta.dust<150){toast('🪙 부족');return;}meta.dust-=150;openChest('사은품 상자');$('pDust').textContent='🪙 '+meta.dust.toLocaleString();}).firstChild,'🎁');
}
function toStats(){
const x=ext(),L=page('📊 기록',toHub);
const s=meta.st,rows=[['⏱️ 플레이 시간',(x.playSec/60|0)+'분'],['💥 총 합체',s.merges],['🍉 수박',s.suns],['🎟️ 수박 1+1',s.bangs],['⛓️ 최고 연속',s.maxCombo],['🔥 타임세일',s.fevers],['👹 보스 격파',s.bosses],['🔥 연속 출석',x.streak+'일']];
const G2=el('div','grid2',null,L);for(const r of rows){const t=el('div','tile',null,G2);el('small','',r[0],t);el('b','',r[1].toLocaleString(),t);}
el('b','','🏅 내 순위',L);
if(!x.records.length)el('small','','첫 기록을 남겨보세요',L);
x.records.forEach((r,i)=>el('div','rank',(['🥇','🥈','🥉'][i]||(i+1)+'.')+'  '+r[0].toLocaleString()+'  '+NAMES[r[1]]+'  '+r[2],L));
}
