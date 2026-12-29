'use strict';
const cardC=document.createElement('canvas');cardC.width=cardC.height=1080;
function makeCard(){
const c=cardC.getContext('2d');
c.fillStyle='#ffe11a';c.fillRect(0,0,1080,1080);c.fillStyle='#ffd000';for(let i=0;i<18;i++){c.beginPath();c.moveTo(790,600);c.arc(790,600,1400,i*TAU/18,(i+.5)*TAU/18);c.fill();}
c.fillStyle='#e01b22';c.fillRect(0,0,1080,150);c.beginPath();for(let i=0;i<=18;i++){c.lineTo(i*60,i%2?182:148);}c.lineTo(1080,140);c.lineTo(0,140);c.fill();
const sw=Math.min(cv.width,(HW*2+.5)*unit*cv.width/vw),sh=Math.min(cv.height,13.1*unit*cv.height/vh);
const sx=Math.max(0,cxs*cv.width/vw-sw/2),sy=Math.max(0,cys*cv.height/vh-sh/2);
const k=Math.min(500/sw,780/sh),iw=sw*k,ih=sh*k,ix=50+(500-iw)/2,iy=220+(780-ih)/2;c.fillStyle='#fff';c.fillRect(ix-14,iy-14,iw+28,ih+28);c.drawImage(cv,sx,sy,sw,sh,ix,iy,iw,ih);
const font='"Pretendard","Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif';
c.textAlign='center';c.fillStyle='#ffe11a';c.font='900 88px '+font;c.fillText('1+1 장바구니',540,112);
c.fillStyle='#fff';c.fillRect(600,230,400,200);c.strokeStyle='#e01b22';c.lineWidth=8;c.strokeRect(600,230,400,200);
c.font='800 34px '+font;c.fillStyle='#2a1608';c.fillText('오늘의 합계',800,285);
c.font='900 88px '+font;c.fillStyle='#e01b22';c.fillText(score.toLocaleString(),800,390,370);
const t=bestTier;c.drawImage(ICO[t],630,470,340,340);
c.fillStyle='#2a1608';c.font='900 56px '+font;c.fillText(NAMES[t]+' 구매 완료',800,880,430);
c.font='800 34px '+font;c.fillText('방울토마토 하나 사러 갔다가',800,945,430);
$('card').src=cardC.toDataURL('image/png');
}
function toFile(url,name){const b=atob(url.split(',')[1]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return new File([a],name,{type:'image/png'});}
function download(url,name){const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();}
async function share(){
const url=cardC.toDataURL('image/png'),file=toFile(url,'cart_score.png');
if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],text:'1+1 장바구니 합계 '+score.toLocaleString()+'점, '+NAMES[bestTier]+' 구매 완료'});return;}catch(e){if(e.name==='AbortError')return;}}
download(url,'cart_score.png');
}
function saveRun(){
if(mode!=='play'||demo||ended||run.mode!=='classic')return;
const s=store.slots[slot];if(!s)return;
const b=[];for(let i=0;i<MAXP;i++){const p=planets[i];if(p.on)b.push([p.t,+p.x.toFixed(2),+p.y.toFixed(2),p.k,p.ice]);}
s.run={b,score,gauge,shakes,cur,nxt,drops,bestTier};s.best=Math.max(s.best||0,score);s.tier=Math.max(s.tier||0,bestTier);persist();
}
function resetState(){clearAll();for(const q of pops){q.t=1;q.e.style.opacity=0;}score=0;gauge=0;fever=0;shakes=1;drops=0;cur=0;nxt=0;bestTier=0;combo=0;comboT=0;cool=.15;aimX=0;ended=false;paused=false;warnAmt=0;$('result').classList.add('hide');$('combo').style.opacity=0;}
function newRun(){play({mode:'classic'});}
function restore(r){
if(!r.b)return;
for(const a of r.b){if(a[3]===4)continue;const p=a[3]&&a[3]!==7?addSpecial(a[3],a[1],a[2]):addPlanet(a[0],a[1],a[2]);if(!p)continue;p.age=.5;if(a[3]===7){p.k=7;styleKind(p.u,p.hu,7,p.t);}if(a[4])freeze(p,true);}
score=r.score;gauge=Math.min(r.gauge,.95);shakes=r.shakes;cur=r.cur;nxt=r.nxt;drops=r.drops;bestTier=r.bestTier;
}
function loadRun(){play(meta&&meta.lastRun||{mode:'classic'});}
