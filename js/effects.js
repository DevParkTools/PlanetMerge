'use strict';
const planets=[];
for(let i=0;i<MAXP;i++){
const g=new THREE.Group();
const u={cA:{value:new THREE.Color()},cB:{value:new THREE.Color()},cC:{value:new THREE.Color()},cH:{value:new THREE.Color()},type:{value:0},uTime,rot:{value:0},seed:{value:0},flash:{value:0},warn:{value:0},ice:{value:0},face:{value:0},blink:{value:0},look:{value:new THREE.Vector2()},useTex:{value:1},tier:{value:0},gold:{value:0},sk:{value:SKV}};
const body=new THREE.Mesh(FOOD[0],new THREE.ShaderMaterial({vertexShader:planetVS,fragmentShader:planetFS,uniforms:u}));OWN.set(u,body);
const hu={col:{value:new THREE.Color()},ray:{value:0},uTime,power:{value:1}};
const halo=new THREE.Mesh(quad,addMat(haloFS,hu));
const ring=new THREE.Mesh(ringGeo,ringMat);ring.rotation.set(-1.2,.35,0);
const rock=new THREE.Mesh(MESH[10],meshMat({flash:u.flash,warn:u.warn,uTime}));rock.visible=false;g.add(halo,body,ring,rock);g.visible=false;scene.add(g);
planets.push({g,rock,body,halo,ring,u,hu,on:false,t:0,x:0,y:0,vx:0,vy:0,r:1,age:0,over:0,s:0,sv:0,rot:0,av:0,pop:1,hit:0});
}
const waves=[];
for(let i=0;i<16;i++){const u={col:{value:new THREE.Color()},t:{value:0}};const m=new THREE.Mesh(quad,addMat(waveFS,u));m.visible=false;m.renderOrder=3;scene.add(m);waves.push({m,u,life:0,dur:1,size:1});}
let waveI=0;
function wave(x,y,size,color,dur){const w=waves[waveI++%16];w.life=0;w.dur=dur;w.size=size;w.u.col.value.setHex(color);w.m.position.set(x,y,1.2);w.m.visible=true;}
const dotC=document.createElement('canvas');dotC.width=dotC.height=64;
{const c=dotC.getContext('2d'),gr=c.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'#fff');gr.addColorStop(.72,'#fff');gr.addColorStop(.9,'#ffffff00');c.fillStyle=gr;c.fillRect(0,0,64,64);}
const NPART=1600;
const pm=new THREE.InstancedMesh(quad,new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(dotC),transparent:true,depthWrite:false}),NPART);
pm.frustumCulled=false;pm.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(NPART*3),3);pm.renderOrder=4;pm.count=0;scene.add(pm);
const P=new Float32Array(NPART*11);
let np=0;
const tmpC=new THREE.Color();
function spark(x,y,vx,vy,life,size,color,grav,bright){
if(np>=NPART*partScale)return;
const o=np++*11;tmpC.setHex(color);
P[o]=x;P[o+1]=y;P[o+2]=vx;P[o+3]=vy;P[o+4]=life;P[o+5]=life;P[o+6]=size;P[o+7]=tmpC.r;P[o+8]=tmpC.g;P[o+9]=tmpC.b;P[o+10]=grav;
}
function burst(x,y,n,color,speed,size,grav){
n=Math.round(n*partScale*.45); for(let i=0;i<n;i++){const a=Math.random()*TAU,v=speed*(.25+Math.random());spark(x+Math.cos(a)*.2,y+Math.sin(a)*.2,Math.cos(a)*v,Math.sin(a)*v,.45+Math.random()*.8,size*(.5+Math.random()),Math.random()<.2?0xffffff:color,grav,.85);}
}
function updateParticles(dt){
const M=pm.instanceMatrix.array,C=pm.instanceColor.array;
for(let i=0;i<np;i++){
let o=i*11;
P[o+4]-=dt;
if(P[o+4]<=0){np--;if(i<np){P.copyWithin(o,np*11,np*11+11);i--;}continue;}
P[o+3]-=P[o+10]*dt;const k=1-1.6*dt;P[o+2]*=k;P[o+3]*=k;P[o]+=P[o+2]*dt;P[o+1]+=P[o+3]*dt;
const f=P[o+4]/P[o+5],s=P[o+6]*Math.min(1,f*1.8)*.8,sp=Math.hypot(P[o+2],P[o+3]),st=1+Math.min(sp*.14,2.2),cx=sp>.01?P[o+2]/sp:1,cy=sp>.01?P[o+3]/sp:0,m=i*16;
M[m]=cx*s*st;M[m+1]=cy*s*st;M[m+2]=0;M[m+3]=0;M[m+4]=-cy*s;M[m+5]=cx*s;M[m+6]=0;M[m+7]=0;M[m+8]=0;M[m+9]=0;M[m+10]=1;M[m+11]=0;M[m+12]=P[o];M[m+13]=P[o+1];M[m+14]=1.4;M[m+15]=1;
C[i*3]=P[o+7];C[i*3+1]=P[o+8];C[i*3+2]=P[o+9];
}
pm.count=np;pm.instanceMatrix.needsUpdate=true;pm.instanceColor.needsUpdate=true;
}
