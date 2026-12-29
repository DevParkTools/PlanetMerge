'use strict';
DPQuality.seed(['auto','high','low'][set.q]);
const setRange=(label,k)=>({tab:'sound',type:'range',label,min:0,max:1,step:.05,get:()=>set[k],set:v=>{set[k]=v;persist();},done(){audioInit();tone(660,880,.15,'triangle',.2);}});
CTRL.attach('joy','acts','tray');
DPSettings.setup({
theme:{bg:'#ffffff',text:'#2a1608',accent:'#e01b22',accentText:'#ffffff',line:'#2a1608',off:'#d8d0c4'},
onOpen(){paused=true;joyEnd();dragId=-1;for(const k in keys)keys[k]=false;},
onClose(){paused=false;},
rows:[
setRange('배경음','bgm'),setRange('효과음','sfx'),
{tab:'sound',type:'toggle',label:'소리 끄기',get:()=>!set.sound,set:v=>{set.sound=!v;persist();audioInit();if(master)master.gain.value=v?0:.55;}},
optFlag('screen','화면 흔들림',set,'shake',persist),
optFlag('screen','번쩍임',set,'flash',persist),
optFlag('screen','빛 번짐',set,'bloom',persist),
optFlag('screen','특수 효과',GX,'on',GX.save,'그림자, 구름, 속도감 효과입니다. 화면이 끊기면 꺼 주세요'),
optFlag('screen','식재료 표정',set,'faces',persist),
...CTRL.rows({sens:'조이스틱 속도'}),
optFlag('control','진동',set,'vib',persist),
{tab:'control',type:'note',label:'조작 방법',hint:'좌우로 끌어 자리를 잡고 손을 떼면 떨어집니다. 조이스틱과 ⬇ 버튼으로도 됩니다. PC는 마우스 또는 ←→와 Space, 흔들기는 E입니다.'},
optGo('마트 입구로 돌아가기','나가기',toHub,()=>mode==='play'),
optGo('저장 백업','코드 복사',()=>backupSave(),null,{close:false}),
optGo('저장 불러오기','붙여넣기',()=>restoreSave())
]
});
