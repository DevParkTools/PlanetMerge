'use strict';
function fit(){
const sf=getComputedStyle($('safe'));
const st=parseFloat(sf.paddingTop)||0,sr=parseFloat(sf.paddingRight)||0,sb=parseFloat(sf.paddingBottom)||0,sl=parseFloat(sf.paddingLeft)||0;
const W=innerWidth,H=innerHeight;
if(capMode){
vw=1080;vh=capMode===1?1080:1920;const k=Math.min(W/vw,H/vh);viewScale=k;
cv.style.width=vw*k+'px';cv.style.height=vh*k+'px';cv.style.left=(W-vw*k)/2+'px';cv.style.top=(H-vh*k)/2+'px';
rect.x=20;rect.w=vw-40;rect.y=capMode===1?16:150;rect.h=capMode===1?vh-32:vh-330;
}else{
vw=W;vh=H;viewScale=1;cv.style.width=W+'px';cv.style.height=H+'px';cv.style.left=cv.style.top='0px';
const land=W>H;document.body.classList.toggle('land',land);
if(mode==='title'||mode==='slots'){rect.x=0;rect.y=0;rect.w=W;rect.h=H;}
else if(land){const side=touch?Math.min(150,W*.2):Math.min(120,W*.12);rect.x=sl+side;rect.w=W-sl-sr-side*2;rect.y=st+6;rect.h=H-st-sb-12;}
else{const top=st+170,bot=sb+(touch?152:44);rect.x=sl+4;rect.w=W-sl-sr-8;rect.y=top;rect.h=H-top-bot;}
}
unit=Math.min(rect.w/(HW*2+.5),rect.h/13.1);
cxs=rect.x+rect.w/2;cys=rect.y+rect.h/2;
camera.aspect=vw/vh;camera.fov=vh>vw?44:34;
camD=vh/unit/2/Math.tan(camera.fov*Math.PI/360);
camera.setViewOffset(vw,vh,vw/2-cxs,vh/2-cys,vw,vh);
resizeGL();layoutHud(st,sr,sb,sl);
}
function resizeGL(){
const dpr=capMode?1:Math.min(devicePixelRatio||1,2)*[1,.8,.67,.55][quality];
rw=Math.max(2,Math.round(vw*dpr));rh=Math.max(2,Math.round(vh*dpr));
renderer.setPixelRatio(1);renderer.setSize(rw,rh,false);
const samples=quality===0?4:0;
if(sceneRT.samples!==samples){sceneRT.samples=samples;sceneRT.dispose();}
sceneRT.setSize(rw,rh);trA.setSize(rw>>1,rh>>1);trB.setSize(rw>>1,rh>>1);
q1.setSize(Math.max(1,rw>>2),Math.max(1,rh>>2));q2.setSize(q1.width,q1.height);
e1.setSize(Math.max(1,rw>>3),Math.max(1,rh>>3));e2.setSize(e1.width,e1.height);
bgU.asp.value=vw/vh;
}
function layoutHud(st,sr,sb,sl){
const W=innerWidth,H=innerHeight,land=W>H;
const nb=$('nextBox'),fb=$('feverBox'),ev=$('evo');
if(land){
const colW=Math.max(100,rect.x-sl-22);
nb.style.left=sl+14+'px';nb.style.top=st+64+'px';
fb.style.left=sl+14+'px';fb.style.top=st+108+'px';fb.style.width=Math.min(colW,160)+'px';
ev.style.left=sl+14+'px';ev.style.top=st+126+'px';ev.style.width=Math.min(colW,160)+'px';ev.style.justifyContent='flex-start';
ev.classList.toggle('hide',touch&&H<430);
}else{
nb.style.left=sl+14+'px';nb.style.top=st+60+'px';
fb.style.left=sl+88+'px';fb.style.top=st+72+'px';fb.style.width=W-sl-sr-102+'px';
ev.style.left=sl+10+'px';ev.style.top=st+94+'px';ev.style.width=W-sl-sr-20+'px';ev.style.justifyContent='center';ev.classList.remove('hide');
}
const gl=$('goal'),hp=$('hpBox');gl.style.top=(land?st+8:st+132)+'px';hp.style.top=(land?st+42:st+168)+'px';
$('chip').style.left=land?sl+14+'px':sl+14+'px';$('chip').style.top=(land?st+(H>=900?200:170):st+132)+'px';
$('combo').style.top=rect.y+rect.h*.22+'px';
$('cap').style.top=(mode==='play'?rect.y+rect.h*.04:st+innerHeight*.03)+'px';
if(land&&H>=900){nb.style.top=st+88+'px';fb.style.top=st+132+'px';ev.style.top=st+150+'px';}
}
addEventListener('resize',fit);
addEventListener('orientationchange',()=>setTimeout(fit,250));
if(window.visualViewport)visualViewport.addEventListener('resize',fit);
