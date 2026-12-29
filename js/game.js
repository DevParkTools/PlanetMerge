'use strict';
function addScore(v){score+=Math.round(v*(fever>0?3:1)*(dbl>0?2:1));}
function merge(a,b){
const gold=a.k===7||b.k===7,t=a.k===3?b.t:a.t,x=(a.x+b.x)/2,y=(a.y+b.y)/2,vx=(a.vx+b.vx)/2,vy=(a.vy+b.vy)/2;
removePlanet(a);removePlanet(b);
combo=comboT>0?combo+1:1;comboT=1.3+up('comboTime')*.2;
const gain=(t+1)*(t+2)*5*combo;
const col=HALO[Math.min(t+1,TOP)];
if(t===TOP){bigBang(x,y);onMerge(t,x,y,null,gold);return;}
const n=addPlanet(t+1,x,y,vx,vy+1.5);
if(n){n.pop=.55;n.sv=6+t*.4;n.hit=1;}
addScore(gain);bestTier=Math.max(bestTier,t+1);
popup(x,y,'+'+Math.round(gain*(fever>0?3:1)),18+t*3);
wave(x,y,RAD[t+1]*2.4,col,.35+t*.04);
burst(x,y,14+t*9,col,4+t*.9,.09+t*.012,3);
push(x,y,RAD[t+1]+1,3+t*.7);
tone(PENTA[Math.min(12,t+Math.min(combo,5)-1)],PENTA[Math.min(12,t+Math.min(combo,5)-1)]*1.5,.22,'triangle',.22);
tone(160-t*9,40,.2+t*.04,'sine',.3);noise(2500-t*150,.12+t*.04,.12+t*.025);
shakeAmp=Math.max(shakeAmp,.03+t*.035);punch=Math.max(punch,.008+t*.006);
if(t>=3)hitstop=Math.max(hitstop,.03+t*.008);
flashV=Math.max(flashV,t>=5?.12+t*.03:0);
vibr(10+t*5);
if(combo>=2)showCombo(combo+'연속 담기');
if(t+1>=7){slow=Math.max(slow,.5);punch=.08;}
if(t+1===TOP){sunBirth(x,y);}
if(fever<=0){gauge=Math.min(1,gauge+(.065+t*.012)*(1+up('feverGain')*.12));if(gauge>=1)startFever();}
onMerge(t,x,y,n,gold);
}
function sunBirth(x,y){
addScore(3000);popup(x,y+2,'🍉 +3000',40);showCombo('수박 입고!');
slow=1.3;hitstop=.16;flashV=.45;shakeAmp=.55;punch=.13;
wave(x,y,9,0xffa02a,1.1);wave(x,y,6,0xffd9a0,.7);wave(x,y,13,0xff5a1f,1.6);
burst(x,y,220,0xff8a1f,13,.15,1);
tone(98,49,1.6,'sawtooth',.18);tone(523,1046,1.1,'triangle',.2);tone(659,1318,1.2,'sine',.18);tone(784,1568,1.3,'sine',.16);noise(5000,1.4,.4);
}
function bigBang(x,y){
addScore(20000);popup(x,y,'💥 +20000',44);showCombo('수박 1+1 성사!');
slow=1.8;hitstop=.22;flashV=.7;shakeAmp=.8;punch=.18;
for(let i=0;i<4;i++)wave(x,y,7+i*5,[0xffffff,0xffc04a,0xff3d81,0x4df3ff][i],.8+i*.35);
burst(x,y,600,0xffd23a,18,.24,0);burst(x,y,300,0xff3d81,10,.2,0);
push(x,y,14,16);
tone(60,28,2.2,'sine',.5);tone(220,1760,1.4,'sawtooth',.12);noise(7000,2,.5);
}
function nova(maxTier){
let n=0;
for(let i=0;i<MAXP;i++){const p=planets[i];if(!p.on||(p.t>maxTier&&p.k!==1))continue;if(p.k===1)rockDown(p);burst(p.x,p.y,26,HALO[p.t],8,.14,2);wave(p.x,p.y,p.r*3,HALO[p.t],.6);addScore((p.t+1)*40);removePlanet(p);n++;}
wave(0,3,12,0xff5da2,1);wave(0,3,8,0x4df3ff,.7);burst(0,2,200,0xb45bff,14,.18,0);
push(0,-1,16,9);
flashV=.6;shakeAmp=.5;slow=.8;punch=.1;hitstop=.1;
tone(80,35,1,'sine',.45);noise(4000,.9,.4);
return n;
}
function startFever(){
fever=8+up('feverTime');gauge=1;stat('fevers');if(run.type==='fever'){run.prog++;checkGoal(0);}showCombo('타임세일 점수 3배');flashV=.35;punch=.09;shakeAmp=.25;
wave(0,5,11,0xff3d81,.9);burst(-HW,0,80,0xff5da2,12,.16,4);burst(HW,0,80,0x4df3ff,12,.16,4);
tone(220,1760,.8,'sawtooth',.14);noise(6000,.5,.2);
}
function endFever(){fever=0;gauge=0;nova(1);if(run.type==='fever')checkGoal(0);shakes=Math.min(3,shakes+1);refreshHud();showCombo('타임세일 종료');}
function rollNext(){
drops++;
const script=[0,0,1,2,1,0,2];
if(drops<script.length)return script[drops];
const r=rng();if(run.mode==='classic'&&!demo&&drops>100&&r>.93)return 4;return r<.34?0:r<.64?1:r<.86?2:3;
}
function drop(){
if(MP.hold||mode!=='play'||ended||paused||cool>0)return;
if(!demo&&(run.mode==='stage'||run.mode==='daily')&&run.moves<=0)return;
const x=aimX+(Math.random()-.5)*.02,p=curK&&curK!==7?addSpecial(curK,x,DROPY):addPlanet(cur,x,DROPY);
if(!p)return;
p.vy=-4;p.sv=3;
if(curK===7){p.k=7;styleKind(p.u,p.hu,7,p.t);}
if(!demo&&run.moves!=null){run.moves--;run.idle=0;}
cool=fever>0?.2:.45;
burst(p.x,DROPY,8,HALO[cur],2.5,.08,0);
tone(520-cur*60,180,.14,'sine',.18);
curK=nxtK;cur=nxt;nxt=rollNext();nxtK=rollKind();setNextIcon();
}
function rollKind(){
if(demo||drops<10)return 0;
const r=rng(),l=1+up('luck')*.35;
return r<.025*l?3:r<.045*l?2:r<.075*l?7:0;
}
function shakeAll(){
for(let i=0;i<MAXP;i++){const p=planets[i];if(!p.on)continue;p.vx+=(Math.random()-.5)*9;p.vy+=3+Math.random()*5;p.sv+=3;}
shakeAmp=.45;tone(70,140,.4,'square',.1);noise(900,.5,.3);vibr(80);
}
function doShake(){
if(mode!=='play'||ended||paused||shakes<=0)return;
shakes--;refreshHud();shakeAll();
}
const plain=p=>(p.k===0||p.k===7)&&!p.ice;
const canMerge=(p,q)=>plain(p)&&plain(q)&&p.t===q.t||p.k===3&&plain(q)||q.k===3&&plain(p);
const Q=new Int16Array(64),used=new Uint8Array(MAXP),live=[];
function physics(h){
live.length=0;
for(let i=0;i<MAXP;i++)if(planets[i].on){live.push(i);used[i]=0;}
const n=live.length;
const gr=G*(slowG>0||gimmick()==='low'?.45:heavyT>0||gimmick()==='heavy'?1.55:1),bo=gimmick()==='bounce'||gimmick()==='chaos'?.55:0;
for(let a=0;a<n;a++){const p=planets[live[a]];p.vy-=gr*h;p.vx+=windF*h/(.6+p.r);const sp=Math.hypot(p.vx,p.vy);if(sp>22){p.vx*=22/sp;p.vy*=22/sp;}p.vx*=.999;p.x+=p.vx*h;p.y+=p.vy*h;p.age+=h;}
let nq=0;
for(let it=0;it<3;it++){
for(let a=0;a<n;a++){
const i=live[a],p=planets[i];
for(let b=a+1;b<n;b++){
const j=live[b],q=planets[j];
const dx=q.x-p.x,dy=q.y-p.y,m=p.r+q.r,d2=dx*dx+dy*dy;
if(d2>=(m+.015)*(m+.015))continue;
if(p.k===2&&p.age>.12&&!p.fuse)p.fuse=.01;if(q.k===2&&q.age>.12&&!q.fuse)q.fuse=.01;
if(canMerge(p,q)&&!used[i]&&!used[j]&&nq<62){used[i]=used[j]=1;Q[nq++]=i;Q[nq++]=j;continue;}
const d=Math.sqrt(d2)||.001;if(d>=m)continue;
const nx=d2>1e-6?dx/d:0,ny=d2>1e-6?dy/d:1,ov=(m-d)*.7,ma=p.r*p.r,mb=q.r*q.r,wa=mb/(ma+mb),wb=ma/(ma+mb);
p.x-=nx*ov*wa;p.y-=ny*ov*wa;q.x+=nx*ov*wb;q.y+=ny*ov*wb;
const rvx=q.vx-p.vx,rvy=q.vy-p.vy,vn=rvx*nx+rvy*ny;
if(vn<0){const imp=-vn*(vn<-3?1.15+bo:1),tx=-ny,ty=nx,vtn=(rvx*tx+rvy*ty)*.04;p.vx-=nx*imp*wa-tx*vtn*wa;p.vy-=ny*imp*wa-ty*vtn*wa;q.vx+=nx*imp*wb-tx*vtn*wb;q.vy+=ny*imp*wb-ty*vtn*wb;
if(vn<-5){p.sv+=vn*.18*wa;q.sv+=vn*.18*wb;}}
}
}
for(let a=0;a<n;a++){
const p=planets[live[a]];
if(p.x<-WW+p.r){p.x=-WW+p.r;if(p.vx<0)p.vx*=-.25;}
if(p.x>WW-p.r){p.x=WW-p.r;if(p.vx>0)p.vx*=-.25;}
if(p.y<p.r){p.y=p.r;if(p.vy<-5){p.sv+=p.vy*.22;if(it===0&&p.t>3){shakeAmp=Math.max(shakeAmp,.02*p.t);burst(p.x,.05,p.t*2,HALO[p.t],3,.08,6);}}if(p.vy<0)p.vy*=p.vy<-3?-.18-bo:0;p.vx*=gimmick()==='ice'?.9995:.992;}
}
}
for(let k=0;k<nq;k+=2){const a=planets[Q[k]],b=planets[Q[k+1]];if(a.on&&b.on&&canMerge(a,b))merge(a,b);}
for(let i=0;i<MAXP;i++){const p=planets[i];if(p.on&&p.k===2&&p.fuse>0){p.fuse+=p.fuse<1?h*6:-h;if(p.fuse>1.6||(p.fuse>=1&&p.fuse<1.01)){const x=p.x,y=p.y;removePlanet(p);explode(x,y,2.1);}}}
}
let warnAmt=0,acc=0;
function checkOver(dt){
warnAmt=0;let maxO=0;
for(let i=0;i<MAXP;i++){
const p=planets[i];if(!p.on)continue;
if(p.age>1.3&&p.y+p.r>LINE&&Math.abs(p.vy)<3)p.over+=dt;else p.over=Math.max(0,p.over-dt*2);
if(p.over>.3)warnAmt=1;if(p.over>maxO)maxO=p.over;
}
if(maxO>2.5+up('grace')*.4&&!demo)finish(false);
}
function topY(){let m=0;for(let i=0;i<MAXP;i++){const p=planets[i];if(p.on&&p.age>1&&p.y+p.r>m)m=p.y+p.r;}return m;}
