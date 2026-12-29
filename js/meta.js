'use strict';
const TITLES=['시식 코너 손님','장바구니 초보','전단지 수집가','쿠폰 사냥꾼','카트 운전사','특가 감별사','대용량 애호가','마감 세일 고수','포인트 부자','동네마트의 전설'];
const GIFTS=[[10,'🎟️','1+1 쿠폰'],[30,'🔥','깜짝 타임세일'],[60,'🎁','사은품 상자'],[100,'🌟','황금 상품 세 개'],[150,'🥤','콜라와 점수 2배'],[210,'👄','시식왕 등장'],[240,'🍉','수박 특가']];
const MISSIONS=[['merges','💥 합체',[60,120,200]],['tier','🍕 단계 도달',[6,7,8]],['combo','⛓️ 연속 담기',[4,5,6]],['games','🎮 플레이',[3,5,7]],['fevers','🔥 타임세일',[2,4,6]],['items','🎒 아이템 사용',[2,4,6]],['score','💯 한 판 점수',[5000,15000,40000]]];
const LOGIN=[['dust',60],['shake',2],['dust',150],['bomb',2],['rainbow',2],['hole',1],['dust',600]];
const itemOf=k=>ITEMS.find(a=>a[0]===k);
function ext(){
if(!meta)return null;
if(!meta.v3)meta.v3={xp:0,lv:1,login:'',streak:0,mdate:'',ms:[],chest:0,records:[],tut:false,playSec:0};
return meta.v3;
}
const needXp=lv=>120+lv*60;
function addXp(v){
const x=ext();if(!x||demo)return;x.xp+=Math.round(v);
while(x.xp>=needXp(x.lv)){x.xp-=needXp(x.lv);x.lv++;meta.dust+=40+x.lv*5;if(x.lv%5===0){const it=ITEMS[x.lv/5%8|0];meta.inv[it[0]]+=2;toast('⬆ Lv.'+x.lv+'  '+it[1]+'+2');}else toast('⬆ Lv.'+x.lv+'  🪙+'+(40+x.lv*5));confetti(60);tone(523,1568,.5,'triangle',.2);}
}
function missions(){
const x=ext(),d=today();if(x.mdate===d)return x.ms;
const r=mulberry(d.split('-').reduce((a,b)=>a*31+ +b,7)),pool=MISSIONS.slice();x.ms=[];
for(let i=0;i<3;i++){const m=pool.splice(r()*pool.length|0,1)[0],g=r()*3|0;x.ms.push({k:m[0],g:m[2][g],p:0,done:false,r:80+g*70});}
x.mdate=d;return x.ms;
}
const PEAK={tier:1,combo:1,score:1};
function mission(k,v){
if(demo||!meta)return;const l=missions();
for(let i=0;i<l.length;i++){const m=l[i];if(m.k!==k||m.done)continue;m.p=PEAK[k]?Math.max(m.p,v):m.p+v;if(m.p>=m.g){m.done=true;meta.dust+=m.r;toast('📋 미션 완료  🪙+'+m.r);confetti(50);tone(784,1568,.4,'triangle',.2);}}
}
const mLabel=m=>MISSIONS.find(a=>a[0]===m.k)[1]+' '+m.g.toLocaleString();
const CONF=[0xff5da2,0xffd24a,0x4df3ff,0x8cff6a,0xb45bff,0xffffff];
function confetti(n){n=Math.round(n*partScale*.35);for(let i=0;i<n;i++)spark((Math.random()-.5)*HW*2.4,DROPY+Math.random()*1.5,(Math.random()-.5)*7,Math.random()*5,1.4+Math.random(),.1+Math.random()*.08,CONF[i%6],7,1);}
function bolt(x1,y1,x2,y2,color){
const n=Math.round(22*partScale),dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;let off=0;
for(let i=0;i<=n;i++){const f=i/n;off=off*.6+(Math.random()-.5)*.5;const k=off*Math.sin(f*Math.PI);spark(x1+dx*f+nx*k,y1+dy*f+ny*k,0,0,.12+Math.random()*.12,.11,i%3?color:0xffffff,0,1.7);}
}
const rays=[];
const rayFS=`uniform vec3 col;uniform float t,uTime;varying vec2 vU;void main(){float d=length(vU);if(d>1.)discard;float a=atan(vU.y,vU.x);float r=pow(.5+.5*sin(a*11.+uTime*2.),6.)+pow(.5+.5*sin(a*7.-uTime*3.),10.);float f=(1.-d)*(1.-d)*(1.-t)*smoothstep(0.,.12,t);gl_FragColor=vec4(mix(col,vec3(1.,.95,.5),.55),clamp(r*f*.9,0.,.85));}`;
for(let i=0;i<3;i++){const u={col:{value:new THREE.Color()},t:{value:0},uTime};const m=new THREE.Mesh(quad,addMat(rayFS,u));m.visible=false;m.position.z=-1.5;scene.add(m);rays.push({m,u,life:0,dur:1,size:1});}
let rayI=0;
function beam(x,y,size,color,dur){const r=rays[rayI++%3];r.life=0;r.dur=dur;r.size=size;r.u.col.value.setHex(color);r.m.position.x=x;r.m.position.y=y;r.m.scale.set(size,size,1);r.m.visible=true;}
const ghosts=[];
for(let i=0;i<12;i++){const u={cA:{value:new THREE.Color()},cB:{value:new THREE.Color()},cC:{value:new THREE.Color()},cH:{value:new THREE.Color()},type:{value:0},uTime,rot:{value:0},seed:{value:i},flash:{value:.6},warn:{value:0},ice:{value:0},face:{value:0},blink:{value:0},look:{value:new THREE.Vector2()},useTex:{value:1},tier:{value:0},gold:{value:0},sk:{value:SKV}};const m=new THREE.Mesh(FOOD[0],new THREE.ShaderMaterial({vertexShader:planetVS,fragmentShader:planetFS,uniforms:u}));OWN.set(u,m);m.visible=false;scene.add(m);ghosts.push({m,u,life:1,x:0,y:0,tx:0,ty:0,r:1});}
let ghostI=0;
function ghost(t,x,y,tx,ty,r){const g=ghosts[ghostI++%12];g.life=0;g.x=x;g.y=y;g.tx=tx;g.ty=ty;g.r=r;styleKind(g.u,null,0,t);g.m.visible=true;}
const ripples=compM.uniforms.rp.value;
let ripI=0;
function ripple(x,y,power){
if(!set.shake)return;const v=ripples[ripI++%3];
v.set((cxs+x*unit)/vw,1-(cys-(y-MIDY)*unit)/vh,0,power*.4);
}
const WORDS=[[10,'연속 싹쓸이'],[8,'연속 폭풍 구매'],[6,'연속 충동구매'],[4,'연속 과소비'],[3,'연속 담기']];
const seen=new Uint8Array(10);
let cutT=0;
function cutIn(t){
if(capMode||demo)return;const c=$('cut');$('cutIcon').style.background=grad(t);$('cutName').textContent=NAMES[t];c.classList.remove('show');void c.offsetWidth;c.classList.add('show');clearTimeout(cutT);cutT=setTimeout(()=>c.classList.remove('show'),1300);
}
const _merge=merge;
merge=function(a,b){
const ax=a.x,ay=a.y,bx=b.x,by=b.y,t=a.k===3?b.t:a.t,ar=a.r,br=b.r,mx=(ax+bx)/2,my=(ay+by)/2;
_merge(a,b);
ghost(t,ax,ay,mx,my,ar);ghost(t,bx,by,mx,my,br);
const col=HALO[Math.min(TOP,t+1)];
if(combo>=3){let k=Math.min(3,combo-2);for(let i=0;i<MAXP&&k>0;i++){const p=planets[(i*7+combo*13)%MAXP];if(p.on&&Math.hypot(p.x-mx,p.y-my)>1){bolt(mx,my,p.x,p.y,col);p.hit=.5;k--;}}for(let i=0;i<WORDS.length;i++)if(combo>=WORDS[i][0]){showCombo(combo+WORDS[i][1]);break;}}
if(t>=3)ripple(mx,my,.006+t*.0025);
if(t>=5)beam(mx,my,4+t*.7,col,.9);
if(!demo){
mission('merges',1);mission('tier',Math.min(TOP,t+1));mission('combo',combo);addXp(t+1);
if(t+1>=6&&t<TOP&&!seen[t+1]){seen[t+1]=1;cutIn(t+1);confetti(40+t*10);slow=Math.max(slow,.45);}
}
};
const _sunBirth=sunBirth;sunBirth=function(x,y){_sunBirth(x,y);beam(x,y,14,0xffb02e,2.2);ripple(x,y,.05);confetti(160);};
const _bigBang=bigBang;bigBang=function(x,y){_bigBang(x,y);beam(x,y,18,0xff5da2,2.6);ripple(x,y,.07);ripple(x,y,.035);confetti(260);};
const _startFever=startFever;startFever=function(){_startFever();beam(0,5,13,0xff3d81,1.6);ripple(0,5,.035);confetti(90);mission('fevers',1);};
const _explode=explode;explode=function(x,y,r){_explode(x,y,r);ripple(x,y,.04);beam(x,y,6,0xff8a2a,.7);};
const _nova=nova;nova=function(m){const n=_nova(m);ripple(0,3,.045);beam(0,4,14,0xb45bff,1.2);return n;};
const _spend=spend;spend=function(k){_spend(k);mission('items',1);beam(0,5,9,0x4df3ff,.8);};
