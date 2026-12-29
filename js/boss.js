'use strict';
const bossObj=new THREE.Group();
const bu={flash:{value:0},warn:{value:0}};
const bossBody=new THREE.Mesh(MESH[0],meshMat({flash:bu.flash,warn:bu.warn,uTime}));
bossBody.material.transparent=true;bossBody.renderOrder=-4;bossObj.add(bossBody);bossObj.visible=false;scene.add(bossObj);
const boss={x:0,y:7.6,hit:0,get visible(){return bossObj.visible;},set visible(v){bossObj.visible=v;},set(n){bossBody.geometry=MESH[n];this.r=1.3+n*.05;bossObj.visible=true;},r:1.4};
function bossRender(dt){
if(!bossObj.visible)return;
boss.hit=Math.max(0,boss.hit-dt*5);boss.x=Math.sin(uTime.value*.6)*1.6;
bossObj.position.set(boss.x+(Math.random()-.5)*boss.hit*.3,boss.y+Math.sin(uTime.value*1.7)*.2,-2.4);
bossObj.scale.setScalar(boss.r*(1+boss.hit*.08));bu.flash.value=boss.hit*.5;bossBody.rotation.set(0,Math.sin(uTime.value*.9)*.35,Math.sin(uTime.value*1.3)*.06);
}
