'use strict';
const fitBoxes=[...document.querySelectorAll('.screen:not(#title),.modal')].map(box=>({box,inner:box.firstElementChild}));
const FIT_W=[440,720,1000,1280];
let fitQueued=false;
function fitCols(f,n,w){
const t=f.box.id==='page'?$('pBody'):f.inner;
if(n>1){t.dataset.cols=n;t.style.setProperty('--n',n);}else delete t.dataset.cols;
f.inner.style.width=w+'px';
}
function fitScreens(){
fitQueued=false;
for(const f of fitBoxes){
if(f.box.classList.contains('hide'))continue;
const cs=getComputedStyle(f.box);
const aw=f.box.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),ah=f.box.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
let bestS=0,bestN=1,bestW=440;
for(let i=0;i<FIT_W.length;i++){
const w=i?FIT_W[i]:Math.min(FIT_W[0],aw);
fitCols(f,i+1,w);
const k=Math.min(1,aw/w,ah/f.inner.offsetHeight);
if(k>bestS+.01){bestS=k;bestN=i+1;bestW=w;}
}
fitCols(f,bestN,bestW);
f.inner.style.setProperty('--s',bestS);
}
}
function queueFit(){if(fitQueued)return;fitQueued=true;requestAnimationFrame(fitScreens);}
const fitWatch=new MutationObserver(queueFit);
for(const f of fitBoxes){fitWatch.observe(f.box,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class']});f.box.addEventListener('load',queueFit,true);}
addEventListener('resize',queueFit);
if(window.visualViewport)visualViewport.addEventListener('resize',queueFit);
queueFit();
function show(id){for(const s of ['title','slots','settings','insta','page'])$(s).classList.toggle('hide',s!==id);}
function toTitle(){
saveRun();demo=null;setCapture(0);mode='title';resetState();setWidth(HW);boss.visible=false;$('result').classList.add('hide');show('title');$('hud').classList.add('hide');
titleT=-1;for(let i=0;i<3;i++)addPlanet(i?0:1,0,0);for(let i=0;i<6;i++)addPlanet([8,6,9,7,5,3][i],0,0);
for(let i=0;i<MAXP;i++)if(planets[i].on)planets[i].pop=1;
fit();
}
function toSlots(){
fit();mode='slots';show('slots');
const L=$('slotList');L.textContent='';
store.slots.forEach((s,i)=>{
const w=document.createElement('div');w.className='row';
const b=document.createElement('button');b.className='slot';b.dataset.i=i;
const ic=document.createElement('i');ic.style.background=s?grad(s.tier||0):'#ffffff1a';
const tx=document.createElement('b');tx.textContent='슬롯 '+(i+1);
const sm2=document.createElement('small');sm2.textContent=s?'👑 '+(s.best||0).toLocaleString()+' · '+NAMES[s.tier||0]+(s.run?' · 이어하기':''):'＋ 새로 시작';tx.appendChild(sm2);
b.append(ic,tx);b.onclick=()=>startSlot(i);w.appendChild(b);
if(s){const d=document.createElement('button');d.textContent='🗑';d.style.flex='0 0 54px';d.onclick=()=>{if(d.dataset.sure){store.slots[i]=null;persist();toSlots();}else{d.dataset.sure=1;d.textContent='❗';}};w.appendChild(d);}
L.appendChild(w);
});
}
function startSlot(i){
audioInit();slot=i;if(!store.slots[i])store.slots[i]={best:0,tier:0,plays:0,run:null};metaOf();applySkin(meta.skin);persist();
toHub();
}
function setCapture(m){
capMode=m;document.body.classList.toggle('capture',!!m);
$('hud').classList.toggle('hide',!!m||mode!=='play');$('exitCap').classList.toggle('hide',!m);
if(m){$('cap').style.opacity=0;$('combo').style.opacity=0;for(const q of pops){q.t=1;q.e.style.opacity=0;}peek();}
fit();
}
let peekT=0;
function peek(){$('exitCap').classList.add('show');clearTimeout(peekT);peekT=setTimeout(()=>$('exitCap').classList.remove('show'),1800);}
function ensurePlay(){if(mode!=='play'){metaOf();play({mode:'classic'});}}
function startDemo(kind){
audioInit();ensurePlay();saveRun();show(null);paused=false;demo=kind;$('tut').classList.add('hide');resetState();setWidth(HW);boss.visible=false;itemTray(false);run={mode:'classic'};nxtK=curK=0;windF=slowG=dbl=0;demoT=0;demoStep=0;demoDrops=0;autoT=.2;nxt=2;cur=1;refreshHud();
if(kind==='auto')seed();
else reelSetup();
}
function stopDemo(){if(!demo)return;demo=null;loadRun();}
