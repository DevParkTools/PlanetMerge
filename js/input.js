'use strict';
function openSettings(){if(MP.on)return;paused=true;$('settings').classList.remove('hide');$('setHome').classList.toggle('hide',mode!=='play');syncSet();}
function closePanel(){paused=false;$('settings').classList.add('hide');$('insta').classList.add('hide');}
function syncSet(){for(const b of document.querySelectorAll('.tog[data-k]'))b.lastElementChild.textContent=set[b.dataset.k]?'🟢':'⚫';if(master)master.gain.value=set.sound?.55:0;}
for(const b of document.querySelectorAll('.tog[data-k]'))b.onclick=()=>{audioInit();set[b.dataset.k]=!set[b.dataset.k];persist();syncSet();};
$('startBtn').onclick=()=>{audioInit();toSlots();};
$('slotBack').onclick=()=>{mode='title';show('title');};
$('tSet').onclick=openSettings;$('setBtn').onclick=openSettings;$('tInsta').onclick=openInsta;$('instaBtn').onclick=openInsta;
$('setClose').onclick=closePanel;$('instaClose').onclick=closePanel;
$('setHome').onclick=()=>{closePanel();toHub();};
$('retryBtn').onclick=retry;$('nextBtn').onclick=nextRun;$('hubBtn').onclick=toHub;
$('bagBtn').addEventListener('pointerdown',e=>{e.preventDefault();audioInit();if(!demo&&!ended)itemTray($('tray').classList.contains('hide'));});
for(const it of ITEMS){const b=el('button','',null,$('tray'));icon(b,ITEMI[it[0]]);b.dataset.k=it[0];b.title=it[2];el('small','','0',b);b.addEventListener('pointerdown',e=>{e.preventDefault();useItem(it[0]);});}
$('homeBtn').onclick=toTitle;
$('shareBtn').onclick=share;
$('capBtn').onclick=()=>{audioInit();setCapture(1);};
$('capNext').onclick=()=>{if(capMode===1){setCapture(2);}else{setCapture(0);stopDemo();}};
$('capReel').onclick=()=>{startDemo('reel');peek();};
$('capAuto').onclick=()=>{if(demo)stopDemo();else startDemo('auto');peek();};
$('mStop').onclick=()=>{closePanel();stopDemo();};
$('mSquare').onclick=()=>{closePanel();ensurePlay();setCapture(1);};
$('mStory').onclick=()=>{closePanel();ensurePlay();setCapture(2);};
$('mAuto').onclick=()=>{closePanel();startDemo('auto');};
$('mReel').onclick=()=>{closePanel();startDemo('reel');};
$('mShots').onclick=makeShots;
$('shotAll').onclick=saveAll;
function aimFrom(cx){const r=cv.getBoundingClientRect();const x=((cx-r.left)/viewScale-cxs)/unit;aimX=Math.max(-HW,Math.min(HW,x));}
let dragId=-1;
document.addEventListener('pointerdown',e=>{if(capMode)peek();},true);
cv.addEventListener('pointerdown',e=>{audioInit();if(mode!=='play'||ended||paused||demo||e.button>0)return;if(itemAim){tapPlanet(e.clientX,e.clientY);return;}dragId=e.pointerId;try{cv.setPointerCapture(e.pointerId);}catch(x){}aimFrom(e.clientX);});
cv.addEventListener('pointermove',e=>{if(mode!=='play'||demo||paused)return;if(e.pointerType==='mouse'||e.pointerId===dragId)aimFrom(e.clientX);});
cv.addEventListener('pointerup',e=>{if(e.pointerId!==dragId)return;dragId=-1;aimFrom(e.clientX);if(!demo){clampAim();drop();}});
cv.addEventListener('pointercancel',()=>dragId=-1);
document.addEventListener('contextmenu',e=>e.preventDefault());
let joyId=-1,joyV=0,joyCx=0;
const joy=$('joy'),knob=$('knob');
function joyMove(e){const dx=Math.max(-42,Math.min(42,e.clientX-joyCx)),r=joy.getBoundingClientRect(),dy=Math.max(-42,Math.min(42,e.clientY-r.top-r.height/2));knob.style.transform=`translate(${dx}px,${dy}px)`;joyV=Math.abs(dx)<6?0:dx/42;}
joy.addEventListener('pointerdown',e=>{audioInit();joyId=e.pointerId;const r=joy.getBoundingClientRect();joyCx=r.left+r.width/2;try{joy.setPointerCapture(e.pointerId);}catch(x){}joyMove(e);});
joy.addEventListener('pointermove',e=>{if(e.pointerId===joyId)joyMove(e);});
function joyEnd(){joyId=-1;joyV=0;knob.style.transform='';}
joy.addEventListener('pointerup',joyEnd);joy.addEventListener('pointercancel',joyEnd);joy.addEventListener('lostpointercapture',joyEnd);
$('dropBtn').addEventListener('pointerdown',e=>{e.preventDefault();audioInit();if(!demo)drop();});
$('shakeBtn').addEventListener('pointerdown',e=>{e.preventDefault();audioInit();if(!demo)doShake();});
const keys={};
addEventListener('keydown',e=>{
const k=e.code;
if(k==='Escape'&&mode==='slots'&&!$('page').classList.contains('hide')){$('pBack').click();return;}
if(k==='Escape'){if(capMode){setCapture(0);stopDemo();}else if(!$('settings').classList.contains('hide')||!$('insta').classList.contains('hide'))closePanel();else if(demo)stopDemo();else if(mode==='play'&&!ended)openSettings();return;}
if(e.target.tagName==='BUTTON'&&(k==='Space'||k==='Enter'))e.target.blur();
if(k==='Space'||k.startsWith('Arrow'))e.preventDefault();
keys[k]=true;
if(mode!=='play'){if((k==='Enter'||k==='Space')&&mode==='title'&&!paused){audioInit();toSlots();}else if(mode==='slots'&&/^Digit[123]$/.test(k))startSlot(+k[5]-1);return;}
audioInit();
if(ended){if(!e.repeat&&(k==='KeyR'||k==='Space'||k==='Enter'))retry();return;}
if(k==='KeyC'&&!e.repeat){setCapture((capMode+1)%3);return;}
if(k==='KeyV'&&!e.repeat){startDemo('reel');return;}
if(k==='KeyP'&&!e.repeat&&!MP.on){if(demo)stopDemo();else startDemo('auto');return;}
if(demo)return;
if(k==='Space'||k==='ArrowDown'||k==='KeyS'||k==='Enter')drop();
if(k==='KeyE'&&!e.repeat)doShake();
if(k==='KeyB'&&!e.repeat)itemTray($('tray').classList.contains('hide'));
if(/^Digit[1-8]$/.test(k)&&!e.repeat){const it=ITEMS[+k[5]-1];useItem(it[0]);}
});
addEventListener('keyup',e=>keys[e.code]=false);
addEventListener('blur',()=>{for(const k in keys)keys[k]=false;joyEnd();dragId=-1;});
document.addEventListener('visibilitychange',()=>{if(document.hidden){saveRun();if(AC)AC.suspend();}else if(AC)AC.resume();});
addEventListener('pagehide',saveRun);
function clampAim(){const r=curK&&KIND[curK]?KIND[curK][5]:RAD[cur];aimX=Math.max(-WW+r,Math.min(WW-r,aimX));}
