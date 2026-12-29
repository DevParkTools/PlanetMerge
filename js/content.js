'use strict';
const SECTORS=[['🛒','입구 매대',''],['📦','반품 창고','rock'],['🌬️','선풍기 코너','wind'],['🎈','풍선 행사장','low'],['↔️','좁은 통로','narrow'],['🏀','완구 코너','bounce'],['🧊','냉동식품 코너','ice'],['🚚','하역장','rain'],['🍚','쌀 포대 코너','heavy'],['🌀','마감 5분 전','chaos']];
const TINT=[[1,1,1],[1.3,.9,.6],[.6,1.2,1],[.8,.9,1.4],[1.35,.7,.8],[1.1,1.2,.6],[.6,1.1,1.5],[1.5,.8,.5],[.9,.7,1.5],[1.4,.6,1.2]];
const BOSSES=[['새치기 카트',600,['rock'],0xc8ced4],['열린 냉장고',900,['freeze'],0x7fd6ff],['강풍 선풍기',1300,['wind'],0x5fffc0],['흔든 콜라 묶음',1800,['junk'],0xff5a3a],['느린 계산대',2400,['narrow'],0x7ae0a0],['쌀 20킬로',3000,['heavy','rock'],0xf6eeda],['얼음 포대',3800,['freeze','wind'],0xbfefff],['반품 산더미',4600,['rock','junk'],0xffa020],['거꾸로 무빙워크',5600,['narrow','freeze','heavy'],0xffd01a],['마감 세일 종',7500,['rock','freeze','wind','junk','narrow'],0xf0b820]];
const ITEMS=[['shake','🌀','바구니 흔들기',40],['hammer','🔨','환불',60],['bomb','🥤','흔든 콜라',70],['rainbow','🎟️','1+1 쿠폰',90],['hole','👄','시식왕',120],['up','⏫','사이즈 업',110],['clean','🧹','매대 정리',150],['slow','🎈','헬륨 풍선',50]];
const EVENTS=[['📦','반품 쏟아짐'],['🌟','황금 상품'],['🌬️','선풍기 강풍'],['🎈','헬륨 풍선'],['🎟️','쿠폰 두 장'],['🥤','콜라 시식'],['✖️','포인트 2배'],['👄','시식왕 등장'],['🔥','세일 게이지 충전'],['🐘','대용량 행사']];
const UPS=[['startShake','🌀','시작 흔들기'],['feverTime','🔥','세일 시간'],['feverGain','⚡','세일 충전'],['comboTime','⛓️','연속 유지'],['dust','🪙','포인트 적립'],['grace','🛡️','한계선 여유'],['score','💯','합체 점수'],['luck','🍀','특수 상품']];
const SKINS=[['기본 진열',0,1,1,0],['딸기맛',.92,.8,1.25,150],['소다맛',.55,1.1,.85,250],['형광 젤리',.33,1.6,1.1,400],['노을 절임',.05,1.2,.9,550],['민트초코맛',.42,.9,1.15,700],['김 맛',0,0,1,900],['꿀 절임',.11,1.3,1.05,1200],['자색고구마맛',.75,1.2,1,1500],['거꾸로 진열',.5,1.2,1,2000]];
const ACH=[['💥','합체','merges',[10,50,150,400,900,1800,3000,5000,8000,12000]],['🍉','수박','suns',[1,3,7,15,25,40,60,90,130,200]],['🎟️','수박 1+1','bangs',[1,2,4,7,11,16,22,30,40,55]],['👑','최고 점수','best',[1000,5000,15000,30000,60000,100000,200000,400000,700000,1000000]],['⛓️','연속 담기','maxCombo',[2,3,4,5,6,7,8,10,12,15]],['🔥','타임세일','fevers',[1,5,12,25,45,70,100,150,220,300]],['🗺️','스테이지','cleared',[1,5,10,20,30,40,55,70,85,100]],['⭐','별','starSum',[3,15,30,60,90,130,170,210,260,300]],['👹','보스 격파','bosses',[1,2,4,6,10,15,22,30,40,50]],['🎒','아이템 사용','used',[1,5,15,30,60,100,160,240,350,500]]];
const DGOALS=['wind','low','bounce','rock','ice','rain','heavy','narrow'];
let run={mode:'classic'},meta=null,itemAim=null,nxtK=0,curK=0,rng=Math.random,eventT=0,evName='',evT=0,dbl=0,slowG=0,windF=0,windT=0,narrowT=0,heavyT=0,holeList=[];
const fresh=()=>({dust:0,stars:new Array(100).fill(0),ups:{},inv:{shake:2,hammer:1,bomb:1,rainbow:1,hole:0,up:0,clean:0,slow:1},skin:0,own:[1],dex:{},ach:{},st:{merges:0,suns:0,bangs:0,maxCombo:0,fevers:0,bosses:0,used:0},daily:''});
function metaOf(){const s=store.slots[slot]||(store.slots[slot]={best:0,tier:0,plays:0,run:null});if(!s.meta)s.meta=fresh();return meta=s.meta;}
const up=k=>meta&&!demo&&meta.ups[k]||0;
function stat(k,v){if(demo||!meta)return;meta.st[k]+=v||1;}
function addDust(v){if(demo||!meta)return 0;const n=Math.round(v*(1+up('dust')*.15));meta.dust+=n;run.earned=(run.earned||0)+n;return n;}
function achValue(k){const s=store.slots[slot];if(k==='best')return s.best||0;if(k==='cleared')return meta.stars.filter(v=>v>0).length;if(k==='starSum')return meta.stars.reduce((a,b)=>a+b,0);return meta.st[k]||0;}
let toastT=0;
function toast(text){if(capMode)return;const e=$('toast');e.textContent=text;e.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('show'),1600);}
function checkAch(){
if(demo||!meta)return;
for(const a of ACH){const v=achValue(a[2]);for(let i=0;i<10;i++){const id=a[2]+i;if(!meta.ach[id]&&v>=a[3][i]){meta.ach[id]=1;const r=20+i*15;meta.dust+=r;toast('🏆 '+a[1]+' '+a[3][i].toLocaleString()+'  🪙+'+r);}}}
}
function stageDef(i){
const sec=i/10|0,k=i%10;
const type=['tier','merge','score','combo','clear','tier','merge','score','fever','boss'][k];
let v=0,moves=0;
if(type==='tier'){v=Math.min(9,4+(sec>>1)+(k===5?1:0));moves=Math.ceil((1<<v)/(v>7?1.2:1.6))+24;}
if(type==='merge'){v=15+sec*5+(k===6?6:0);moves=Math.round(v*1.35)+14;}
if(type==='score'){v=900+sec*700+k*120;moves=34+sec*5+k;}
if(type==='combo'){v=3+(sec/4|0);moves=55+sec*5;}
if(type==='clear'){v=4+sec;moves=40+sec*5;}
if(type==='fever'){v=1+(sec>4?1:0);moves=48*v+sec*2;}
if(type==='boss'){v=sec;moves=Math.round(BOSSES[sec][1]/22)+60;}
return{i,sec,type,v,moves,gim:SECTORS[sec][2]};
}
function goalText(){
if(run.mode==='time')return'⏱️ '+Math.ceil(run.time)+'초';
if(run.mode==='boss')return'👹 '+BOSSES[run.boss][0]+'  '+Math.max(0,Math.ceil(run.hp));
if(run.mode==='classic')return'';
if(run.mode==='daily')return'📅 '+score.toLocaleString()+' / '+run.v.toLocaleString()+'  ⬇'+run.moves;
const t=run.type,left='  ⬇'+run.moves;
if(t==='tier')return'🎯 '+NAMES[run.v]+' 구매'+left;
if(t==='merge')return'💥 '+Math.min(run.prog,run.v)+'/'+run.v+left;
if(t==='score')return'💯 '+score.toLocaleString()+'/'+run.v.toLocaleString()+left;
if(t==='combo')return'⛓️ '+run.v+'연속 담기'+left;
if(t==='clear')return'📦 '+rocks()+'개 남음'+left;
if(t==='fever')return'🔥 '+run.prog+'/'+run.v+left;
if(t==='boss')return'👹 '+Math.max(0,Math.ceil(run.hp))+left;
return'';
}
const rocks=()=>{let n=0;for(let i=0;i<MAXP;i++)if(planets[i].on&&planets[i].k===1)n++;return n;};
let goalCache='';
function goalHud(){
const g=demo?'':goalText();if(g!==goalCache){goalCache=g;$('goal').textContent=g;$('goal').classList.toggle('hide',!g);}
const b=(run.mode==='boss'||run.type==='boss')&&!demo;$('hpBox').classList.toggle('hide',!b);
if(b)$('hpBar').style.transform='scaleX('+Math.max(0,run.hp/run.max)+')';
}
const tmpHSL={h:0,s:0,l:0},BASEPAL=PAL.map(a=>a.slice()),BASEHALO=HALO.slice();
function skinColor(hex,sk){tmpC.setHex(hex);tmpC.getHSL(tmpHSL);tmpC.setHSL((tmpHSL.h+sk[1])%1,Math.min(1,tmpHSL.s*sk[2]),Math.min(.95,tmpHSL.l*sk[3]));return tmpC.getHex();}
function applySkin(n){
const sk=SKINS[n]||SKINS[0];
SKV.set(n?sk[1]:0,n?sk[2]:1,n?sk[3]:1);
for(let t=0;t<=TOP;t++){for(let j=0;j<3;j++)PAL[t][j]=n?skinColor(BASEPAL[t][j],sk):BASEPAL[t][j];HALO[t]=n?skinColor(BASEHALO[t],sk):BASEHALO[t];}
[...$('evo').children].forEach((e,t)=>{e.style.background=grad(t);e.style.filter=hue(n?sk:null);});
$('cutIcon').style.filter=hue(n?sk:null);
}
function setBg(sec){bgGen.uniforms.seed.value=3.7+sec*5.3;bgGen.uniforms.tint.value.fromArray(TINT[sec]);pass(bgGen,bgRT);renderer.setRenderTarget(null);}
