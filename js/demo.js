'use strict';
function seed(){
const base=[[7,-2.5,1.5],[6,1.2,1.3],[5,3,1.1],[4,-.2,3],[4,2.4,3.3],[3,-3.2,3.6],[2,.9,4.3],[1,3.4,4.5]];
for(const a of base){const p=addPlanet(a[0],a[1],a[2]);if(p)p.age=.5;}
}
function reelSetup(){
const base=[[7,-2.55,1.46],[6,.2,1.25],[5,2.9,1.06],[4,1.7,2.9],[3,-.4,3],[2,3.2,2.8],[3,-3.2,3.4],[1,.9,3.8]];
for(const a of base){const p=addPlanet(a[0],a[1],a[2]);if(p)p.age=.5;}
addPlanet(8,-1.9,6.4,5,-2);addPlanet(8,1.9,6.4,-5,-2);
burst(0,6.4,120,0xffb02e,9,.15,0);wave(0,6.4,7,0xff5da2,.9);
}
function pairDrop(t,y){const off=RAD[t]+.18;addPlanet(t,-off,y,3.5,-3);addPlanet(t,off,y,-3.5,-3);}
function aiPick(){
let bx=0,bs=-1e9;const r=RAD[cur];
for(let k=0;k<=16;k++){
const x=-HW+r+(HW*2-r*2)*k/16;let land=r,hit=-1;
for(let i=0;i<MAXP;i++){const p=planets[i];if(!p.on)continue;const dx=Math.abs(p.x-x),m=p.r+r;if(dx<m){const y=p.y+Math.sqrt(m*m-dx*dx);if(y>land){land=y;hit=p.t;}}}
const sc=-land+(hit===cur?14:0)-(hit>=0?Math.abs(hit-cur)*.25:0)+Math.random()*.4;
if(sc>bs){bs=sc;bx=x;}
}
return bx;
}
function demoUpdate(dt){
demoT+=dt;autoT-=dt;
if(demo==='reel'){
if(demoStep===0&&demoT>1.8){pairDrop(5,9);demoStep=1;}
if(demoStep===1&&demoT>3){pairDrop(4,9.5);demoStep=2;}
if(demoStep===2&&demoT>4){pairDrop(6,9);demoStep=3;}
if(demoStep===3&&demoT>5.5){startFever();demoStep=4;}
if(demoStep===4&&demoT>7.5){pairDrop(7,9);demoStep=5;}
if(demoStep===5&&demoT>10){pairDrop(8,8.5);demoStep=6;}
if(demoStep===6&&demoT>13){bigBang(0,5);nova(6);demoStep=7;}
if(demoStep===7&&demoT>16){seed();demo='auto';autoT=.5;}
}
if(autoT<=0){
autoT=fever>0?.16:.32;
aimX=aiPick();cool=0;drop();
demoDrops++;
if(demo==='auto'&&demoDrops%14===0)pairDrop(5+(demoDrops/14)%4,8.8);
}
if(topY()>LINE-1.4){nova(3);if(topY()>LINE-1.4){let h=null;for(let i=0;i<MAXP;i++){const p=planets[i];if(p.on&&(!h||p.y+p.r>h.y+h.r))h=p;}if(h){burst(h.x,h.y,80,HALO[h.t],10,.18,0);wave(h.x,h.y,h.r*4,HALO[h.t],.7);removePlanet(h);}}}
}
function scene8(k){
resetState();
const put=(a)=>{for(const v of a){const p=addPlanet(v[0],v[1],v[2]);if(p)p.age=2;}};
let steps=14;
if(k===0){put([[9,0,4.6],[5,-2.8,1.1],[6,2.6,1.3],[3,-.3,.8]]);burst(0,4.6,120,0xffb02e,6,.16,0);}
if(k===1){put([[5,-2.7,1.1],[4,2.9,.9],[3,.4,.8]]);addPlanet(7,-1.7,6.2,4,0);addPlanet(6,1.6,6.6,-4,0);steps=10;burst(0,6.4,90,0xffcf7a,7,.13,1);}
if(k===2){put([[7,-2.5,1.5],[6,2.6,1.3]]);pairDrop(5,5.6);steps=26;}
if(k===3){put([[8,-2.3,1.7],[7,2.5,1.5],[6,.3,3.6],[5,-2.9,4.5],[4,3,3.9],[3,.2,.75],[2,-1.2,5],[1,2,5.2],[0,1.1,5],[9,.9,7]]);steps=30;}
if(k===4){seed();startFever();pairDrop(4,7);steps=34;}
if(k===5){seed();put([[2,-2,6],[3,1,6.5],[1,3,6],[2,0,5]]);nova(4);steps=40;}
if(k===6){put([[5,0,5]]);const p=planets.find(q=>q.on);p.r=3.2;p.y=5.4;burst(0,5.4,160,0x4db8ff,9,.12,0);wave(0,5.4,7,0x4db8ff,.8);steps=22;}
if(k===7){put([[9,-1.9,5],[9,1.9,5],[5,-3,1.1],[6,2.8,1.3],[4,0,.9]]);steps=75;}
const freeze=k===0||k===6;
for(let i=0;i<steps;i++){if(freeze){uTime.value+=1/60;updateFx(1/60);}else update(1/60,true);if(i>=steps-6)render(1/60);}
flashV=Math.min(flashV,.06);
shakeAmp=0;punch=k===6?0:.04;
render(0);
}
let shots=[];
async function makeShots(){
if(busy)return;busy=true;
audioInit();ensurePlay();saveRun();run={mode:'classic'};nxtK=curK=0;windF=slowG=dbl=0;setWidth(HW);boss.visible=false;
const was=set.sound;set.sound=false;
demo='shot';show(null);setCapture(1);$('exitCap').classList.add('hide');shots=[];
for(let k=0;k<8;k++){scene8(k);shots.push(cv.toDataURL('image/png'));await new Promise(r=>setTimeout(r,30));}
set.sound=was;busy=false;demo=null;setCapture(0);loadRun();openInsta();
const G2=$('shotGrid');G2.textContent='';
shots.forEach((u,i)=>{const im=new Image();im.src=u;im.alt=String(i+1);im.onclick=()=>download(u,'cart_post_'+(i+1)+'.png');G2.appendChild(im);});
$('shotAll').classList.remove('hide');
}
async function saveAll(){
const files=shots.map((u,i)=>toFile(u,'cart_post_'+(i+1)+'.png'));
if(touch&&navigator.canShare&&navigator.canShare({files})){try{await navigator.share({files});return;}catch(e){if(e.name==='AbortError')return;}}
for(let i=0;i<shots.length;i++){download(shots[i],'cart_post_'+(i+1)+'.png');await new Promise(r=>setTimeout(r,350));}
}
function openInsta(){paused=true;$('mStop').classList.toggle('hide',!demo);$('insta').classList.remove('hide');}
