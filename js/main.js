'use strict';
const QN=['자동','최고','절전'];
function qualityApply(){
$('qBtn').lastElementChild.textContent=QN[set.q];
quality=set.q===2?3:0;partScale=[1,.75,.55,.4][quality];ftSum=ftN=0;resizeGL();
}
const _adapt=adapt;adapt=function(raw){if(set.q===0)_adapt(raw);};
$('qBtn').onclick=()=>{set.q=(set.q+1)%3;persist();qualityApply();};
$('expBtn').onclick=async()=>{persist();const code=btoa(unescape(encodeURIComponent(JSON.stringify(store))));try{await navigator.clipboard.writeText(code);toast('💾 저장 코드를 복사했어요');}catch(e){prompt('저장 코드',code);}};
$('impBtn').onclick=()=>{const code=prompt('저장 코드를 붙여넣어 주세요');if(!code)return;let d;try{d=JSON.parse(decodeURIComponent(escape(atob(code.trim()))));}catch(e){toast('코드를 읽을 수 없어요');return;}if(!d||!Array.isArray(d.slots)){toast('코드를 읽을 수 없어요');return;}try{localStorage.setItem('planetmerge_v1',JSON.stringify(d));}catch(e){toast('저장할 수 없어요');return;}demo='import';location.reload();};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='play'&&!ended&&!demo&&!paused)openSettings();});
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();saveRun();persist();});
cv.addEventListener('webglcontextrestored',()=>location.reload());
qualityApply();
syncSet();toTitle();
requestAnimationFrame(frame);
if(location.hash==='#test')window.T={step(n,draw){manual=true;for(let i=0;i<n;i++){update(1/60);if(draw||i>=n-3)render(1/60);}},get s(){return{mode,score,ended,demo,capMode,fever,gauge,shakes,cur,aimX,bestTier,quality,np,n:planets.filter(p=>p.on).length,unit,vw,vh,rect,top:topY(),sun:planets.some(p=>p.on&&p.t===TOP)}},add:addPlanet,drop,planets,startDemo,scene8,makeShots,play,toHub,useItem,startEvent,stageDef,get run(){return run},openChest,giveGift,get runT(){return runT},get meta(){return meta},sim(n){manual=true;for(let i=0;i<n;i++)update(1/60,true);},bot(){if(!ended&&cool<=0){aimX=aiPick();drop();}}};
