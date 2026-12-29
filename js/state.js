'use strict';
let mode='title',slot=0,score=0,best=0,bestTier=0,fever=0,gauge=0,shakes=1,cur=0,nxt=0,drops=0,aimX=0,cool=0,combo=0,comboT=0,ended=false,paused=false;
let demo=null,demoT=0,demoStep=0,demoDrops=0,autoT=0,capMode=0,busy=false;
let hitstop=0,slow=0,shakeAmp=0,flashV=0,punch=0,feverV=0,saveT=0,endT=0;
let partScale=1,quality=0,ftSum=0,ftN=0;
let vw=1,vh=1,rw=1,rh=1,unit=40,cxs=0,cys=0,rect={x:0,y:0,w:1,h:1},viewScale=1,camD=30;
const touch=matchMedia('(pointer:coarse)').matches||'ontouchstart' in window;
const MIDY=6.1;
