'use strict';
function page(title,back){
mode='slots';show('page');$('hud').classList.add('hide');$('result').classList.add('hide');boss.visible=false;fit();
$('pTitle').textContent=title;$('pDust').textContent='🪙 '+meta.dust.toLocaleString();
const L=$('pBody');L.textContent='';L.className='';$('pBack').onclick=back;$('page').scrollTop=0;return L;
}
function el(tag,cls,text,parent){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;if(parent)parent.appendChild(e);return e;}
function icon(parent,src){if(src.length<9)return el('span','icon em',src,parent);const im=el('img','icon',null,parent);im.src=src;im.alt='';return im;}
function card2(parent,icon,title,sub,fn,off){const b=el('button','tile',null,parent);el('span','ic',icon,b);el('b','',title,b);if(sub)el('small','',sub,b);if(off)b.classList.add('off');if(fn)b.onclick=fn;return b;}
function toHub(){
if(mode==='play'){saveRun();clearAll();resetState();}
demo=null;setCapture(0);metaOf();checkAch();persist();
const L=page('오늘의 장보기',()=>{toTitle();toSlots();});L.className='grid2';
const s=store.slots[slot],cleared=achValue('cleared');
card2(L,'🛒','무한 장보기',s.run?'이어하기':'👑 '+(s.best||0).toLocaleString(),()=>play({mode:'classic'}));
card2(L,'🗺️','스테이지',cleared+'/100 · ⭐'+achValue('starSum'),()=>toMap());
card2(L,'👹','진상 처리',meta.st.bosses+'명 처리',toBoss);
card2(L,'⏱️','90초 장보기','영업 종료 직전',()=>play({mode:'time'}));
card2(L,'📅','오늘의 도전',meta.daily===today()?'✔ 완료':'🪙200 + 아이템',()=>play({mode:'daily'}));
card2(L,'🛒','상점','아이템·강화·스킨',()=>toShop(0));
card2(L,'📖','도감',Object.keys(meta.dex).length+'/100',toDex);
card2(L,'🏆','업적',Object.keys(meta.ach).length+'/100',toAch);
{const e=L.children[L.children.length-8].firstChild;e.textContent='';icon(e,ICO[6].url);const b=L.children[L.children.length-6].firstChild;b.textContent='';icon(b,BICO[0].url);}
}
function toMap(sec){
let last=0;for(let i=0;i<100;i++)if(meta.stars[i]>0)last=Math.min(99,i+1);
if(sec==null)sec=last/10|0;
const L=page(SECTORS[sec][0]+' '+SECTORS[sec][1],toHub);
const nav=el('div','row',null,L);
const a=el('button','','◀',nav);a.onclick=()=>toMap((sec+9)%10);el('button','',(sec+1)+' / 10',nav);const b=el('button','','▶',nav);b.onclick=()=>toMap((sec+1)%10);
const G5=el('div','grid5',null,L);
for(let k=0;k<10;k++){const i=sec*10+k,open=i<=last,d=stageDef(i);const icon={tier:'🎯',merge:'💥',score:'💯',combo:'⛓️',clear:'📦',fever:'🔥',boss:'👹'}[d.type];const t=card2(G5,open?icon:'🔒',String(i+1),'⭐'.repeat(meta.stars[i])||'·',open?()=>play({mode:'stage',i}):null,!open);t.dataset.stage=i;}
}
function toBoss(){
const L=page('👹 진상 처리',toHub);L.className='grid2';
const openN=Math.max(1,meta.stars.filter((v,i)=>i%10===9&&v>0).length+1,(meta.bossMax||0)+1);
BOSSES.forEach((b,n)=>{const c=card2(L,'',b[0],'❤ '+b[1],n<openN?()=>play({mode:'boss',boss:n}):null,n>=openN);icon(c.firstChild,BICO[n].url);});
}
function toShop(tab){
const L=page('🛒 상점',toHub);
const nav=el('div','row',null,L);['🎒 아이템','⬆ 강화','🎨 스킨'].forEach((t,i)=>{const b=el('button',i===tab?'sel':'',t,nav);b.onclick=()=>toShop(i);});
const G2=el('div','grid2',null,L);
const buy=(cost,fn)=>()=>{if(meta.dust<cost){toast('🪙 부족');return;}meta.dust-=cost;fn();persist();tone(880,1320,.2,'triangle',.2);toShop(tab);};
if(tab===0)ITEMS.forEach(it=>{const b=card2(G2,'',it[2]+' ×'+meta.inv[it[0]],'🪙'+it[3],buy(it[3],()=>meta.inv[it[0]]++),meta.dust<it[3]);icon(b.firstChild,ITEMI[it[0]]);});
if(tab===1)UPS.forEach(u=>{const lv=meta.ups[u[0]]||0,cost=(lv+1)*(lv+1)*80;card2(G2,u[1],u[2],'●'.repeat(lv)+'○'.repeat(5-lv)+(lv<5?' 🪙'+cost:''),lv<5?buy(cost,()=>meta.ups[u[0]]=lv+1):null,lv<5&&meta.dust<cost);});
if(tab===2)SKINS.forEach((s,i)=>{const own=meta.own[i];const b=card2(G2,meta.skin===i?'✅':'🪐',s[0],own?(meta.skin===i?'사용 중':'선택'):'🪙'+s[4],own?()=>{meta.skin=i;applySkin(i);persist();toShop(2);}:buy(s[4],()=>{meta.own[i]=1;meta.skin=i;applySkin(i);}),!own&&meta.dust<s[4]);const dot=b.firstChild;dot.textContent=meta.skin===i?'✔':'';dot.className='dot';dot.style.background=`linear-gradient(135deg,${css(skinColor(BASEHALO[5],s))},${css(skinColor(BASEHALO[9],s))})`;});
}
function toDex(){
const L=page('📖 도감 '+Object.keys(meta.dex).length+'/100',toHub);
SKINS.forEach((s,i)=>{const g=el('div','',null,L);el('small','',s[0],g);const row=el('div','dex',null,g);for(let t=0;t<=TOP;t++){const d=el('i','',null,row);if(meta.dex[i+'_'+t]){d.style.background=grad(t);d.style.filter=hue(i?s:null);d.title=NAMES[t];}}});
}
function toAch(){
const L=page('🏆 업적 '+Object.keys(meta.ach).length+'/100',toHub);
for(const a of ACH){let n=0;while(n<10&&meta.ach[a[2]+n])n++;const v=achValue(a[2]),goal=a[3][Math.min(n,9)];const r=el('div','ach',null,L);el('span','ic',a[0],r);const m=el('div','',null,r);el('b','',a[1]+' '+n+'/10',m);el('small','',Math.min(v,goal).toLocaleString()+' / '+goal.toLocaleString(),m);const bar=el('u','',null,m);el('s','',null,bar).style.width=Math.min(100,v/goal*100)+'%';}
}
function play(cfg){
audioInit();metaOf();
mode='play';show(null);$('result').classList.add('hide');$('hud').classList.remove('hide');$('joy').classList.toggle('hide',!touch);$('dropBtn').classList.toggle('hide',!touch);
applySkin(meta.skin);resetState();setupRun(cfg);itemTray(false);fit();
const s=store.slots[slot];best=s.best||0;
if(run.mode==='classic'&&s.run)restore(s.run);else{shakes=1+up('startShake');if(run.mode!=='classic')fillStage();}
meta.lastRun=cfg;goalCache=' ';refreshHud();goalHud();
if(run.mode==='stage')toast(SECTORS[run.sec][0]+' '+(run.i+1)+' 스테이지');
if(run.mode==='boss')toast('👹 '+BOSSES[run.boss][0]+' 등장!');
}
function retry(){const c=meta.lastRun||{mode:'classic'};play(c);}
function nextRun(){if(run.mode==='stage')play({mode:'stage',i:run.i+1});else if(run.mode==='boss'){meta.bossMax=Math.max(meta.bossMax||0,run.boss+1);play({mode:'boss',boss:run.boss+1});}}
