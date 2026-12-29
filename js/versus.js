'use strict';
function versusSpill(){
let n=0;
for(let i=0;i<MAXP;i++){const p=planets[i];if(!p.on)continue;p.over=0;if(p.y+p.r<LINE*.55)continue;burst(p.x,p.y,8,HALO[p.t],6,.1,2);removePlanet(p);n++;}
score=Math.floor(score*.8);shakeAmp=.6;flashV=.3;tone(330,82,.7,'sawtooth',.18);noise(1200,.6,.25);
toast('바구니가 넘쳐서 '+n+'개 환불, 점수 20% 감소');
}
const versus=DPMulti.setup({
game:'PlanetMerge',title:'장바구니 대결',desc:'90초 동안 같은 순서로 나오는 과일을 담아 점수를 겨룹니다. 3,000점마다 상대 바구니에 반품 상자를 던집니다.',
rule:'score',time:90,aiScore:[1500,4500,13000],aiStep:10,attackEvery:3000,attackText:'상대가 반품 상자를 던졌습니다',
theme:{accent:'#e01b22',accentInk:'#ffffff',bg:'#ffffff',ink:'#2a1608',line:'#2a1608'},
onPrepare(m){versusOn(m);demo=null;setCapture(0);slot=3;store.slots[3]={best:0,tier:0,plays:0,run:null};metaOf();ext().tut=true;play({mode:'vs'});},
onStart(){MP.hold=false;},
getScore:()=>score,
onAttack(n){junk(Math.min(4,n));shakeAmp=.3;},
onEnd(r,m){aiTune.end(r,m);MP.hold=true;},
onExit(){toTitle();store.slots.length=3;slot=0;meta=null;versusOff();}
});
$('bVersus').onclick=()=>versus.open();
