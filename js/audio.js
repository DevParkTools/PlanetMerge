'use strict';
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const set={sound:true,bloom:true,shake:!calm,flash:!calm,faces:true,vib:true,bgm:.8,sfx:1,q:0};
let store={slots:[null,null,null],set};
try{const s=JSON.parse(localStorage.getItem('planetmerge_v1'));if(s&&Array.isArray(s.slots)){store=s;Object.assign(set,s.set);store.set=set;}}catch(e){}
function persist(){if(MP.on)return;try{localStorage.setItem('planetmerge_v1',JSON.stringify(store));}catch(e){}}
let AC=null,master,bgmG,voices=[],vi=0,noiseG,noiseF,bgmNext=0,bgmStep=0;
function audioInit(){
if(AC){if(AC.state==='suspended')AC.resume();return;}
const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
AC=new C();master=AC.createGain();master.gain.value=set.sound?.55:0;const comp=AC.createDynamicsCompressor();master.connect(comp);comp.connect(AC.destination);
for(let i=0;i<20;i++){const o=AC.createOscillator(),g=AC.createGain();g.gain.value=0;o.connect(g);g.connect(master);o.start();voices.push({o,g});}
const buf=AC.createBuffer(1,AC.sampleRate,AC.sampleRate),d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
const src=AC.createBufferSource();src.buffer=buf;src.loop=true;noiseF=AC.createBiquadFilter();noiseF.type='lowpass';noiseG=AC.createGain();noiseG.gain.value=0;src.connect(noiseF);noiseF.connect(noiseG);noiseG.connect(master);src.start();
bgmNext=AC.currentTime+.1;setInterval(bgmTick,90);
}
function tone(f,f2,dur,type,vol,when){
if(!AC||!set.sound)return;
const v=voices[vi++%voices.length],t=when||AC.currentTime;
v.o.type=type;v.o.frequency.cancelScheduledValues(t);v.o.frequency.setValueAtTime(f,t);v.o.frequency.exponentialRampToValueAtTime(f2,t+dur);
v.g.gain.cancelScheduledValues(t);v.g.gain.setValueAtTime(0,t);v.g.gain.linearRampToValueAtTime(vol,t+.012);v.g.gain.exponentialRampToValueAtTime(.001,t+dur);v.g.gain.setValueAtTime(0,t+dur+.01);
}
function noise(freq,dur,vol){
if(!AC||!set.sound)return;const t=AC.currentTime;
noiseF.frequency.cancelScheduledValues(t);noiseF.frequency.setValueAtTime(freq,t);noiseF.frequency.exponentialRampToValueAtTime(60,t+dur);
noiseG.gain.cancelScheduledValues(t);noiseG.gain.setValueAtTime(vol,t);noiseG.gain.exponentialRampToValueAtTime(.001,t+dur);noiseG.gain.setValueAtTime(0,t+dur+.01);
}
const PENTA=[261.6,293.7,329.6,392,440,523.3,587.3,659.3,784,880,1046.5,1174.7,1318.5];
const BASS=[65.4,65.4,87.3,87.3,55,55,98,98],ARP=[0,2,4,5,4,2,3,1];
function bgmTick(){
if(!AC||!set.sound||document.hidden)return;
if(bgmNext<AC.currentTime)bgmNext=AC.currentTime+.05;
const sp=fever>0?.14:.24;
while(bgmNext<AC.currentTime+.25){
const s=bgmStep%64,b=BASS[(s>>3)%8];
if(s%8===0){tone(b,b,sp*7,'triangle',.16,bgmNext);tone(b*3,b*3,sp*7,'sine',.035,bgmNext);}
if(s%2===0||fever>0)tone(PENTA[(ARP[s%8]+(s>>4&1)*2+(s>>3)%3)%13]*(fever>0?2:1),PENTA[(ARP[s%8]+(s>>4&1)*2+(s>>3)%3)%13]*(fever>0?2:1),sp*1.6,'sine',.05,bgmNext);
if(fever>0&&s%2===0)tone(130,45,.12,'sine',.25,bgmNext);
bgmNext+=sp;bgmStep++;
}
}
