'use strict';
function fcook(parts){
const P=[],N=[],C=[],o3=new THREE.Object3D(),cl=new THREE.Color();
for(const [geo,color,pos,rot,scl,a] of parts){
const g=geo.index?geo.toNonIndexed():geo.clone();
o3.position.set(...(pos||[0,0,0]));o3.rotation.set(...(rot||[0,0,0]));
if(typeof scl==='number')o3.scale.setScalar(scl);else o3.scale.set(...(scl||[1,1,1]));
o3.updateMatrix();g.applyMatrix4(o3.matrix);
const p=g.attributes.position.array,n=g.attributes.normal.array;cl.set(color);
for(let i=0;i<p.length;i+=3){P.push(p[i],p[i+1],p[i+2]);N.push(n[i],n[i+1],n[i+2]);C.push(cl.r,cl.g,cl.b,a||0);}
}
const o=new THREE.BufferGeometry();
o.setAttribute('position',new THREE.Float32BufferAttribute(P,3));o.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));o.setAttribute('tint',new THREE.Float32BufferAttribute(C,4));
return o;
}
const gBox=(x,y,z)=>new THREE.BoxGeometry(x,y,z),gBall=(q,a=18,b=12)=>new THREE.SphereGeometry(q,a,b),gCyl=(a,b,h,n=24,o=false)=>new THREE.CylinderGeometry(a,b,h,n,1,o),gRing=(q,t,n=32)=>new THREE.TorusGeometry(q,t,10,n);
function morph(fn){const g=new THREE.SphereGeometry(1,60,40),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),v=fn(x,y,z,Math.atan2(x,z));p.setXYZ(i,v[0],v[1],v[2]);}g.computeVertexNormals();
const n=g.attributes.normal,W=61;for(let k=0;k<=40;k++){const a=k*W,b=a+60,x=n.getX(a)+n.getX(b),y=n.getY(a)+n.getY(b),z=n.getZ(a)+n.getZ(b),l=Math.hypot(x,y,z)||1;n.setXYZ(a,x/l,y/l,z/l);n.setXYZ(b,x/l,y/l,z/l);}return g;}
const leaf=(c,x,y,z,ry,rx,s)=>[gBall(1,10,8),c,[x,y,z],[rx,ry,0],[.13*s,.035*s,.34*s]];
const star=(c,y,n,s)=>Array.from({length:n},(_,i)=>{const a=i/n*TAU;return[gBall(1,8,6),c,[Math.sin(a)*.24*s,y-.03,Math.cos(a)*.24*s],[.35,a,0],[.09*s,.035*s,.27*s]];});
const stem=(c,y,a,h)=>[gCyl(a*.8,a,h,10),c,[0,y,0]];
const pep=(x,y)=>[gCyl(.155,.155,.06,20),0xd8301c,[x,y,.27],[Math.PI/2,0,0]];
const FOOD=[
fcook([[sphere,0,,,[1,.97,1],1],...star(0x3f9a34,.95,5,1.25),stem(0x4fae3e,1.05,.05,.22)]),
fcook([[morph((x,y,z)=>{const k=1-.13*y;return[x*.93*k,y*1.02,z*.93*k];}),0,,,,1]]),
fcook([[morph((x,y,z)=>[x*1.02,y*.9-.08*Math.exp(-(x*x+z*z)*14)*Math.sign(y),z*1.02]),0,,,,1],...star(0x4a9a3a,.86,5,.55),stem(0x7a5a2a,.9,.045,.14),leaf(0x3f9a34,.24,.96,.05,1.3,-.25,1.1)]),
fcook([[morph((x,y,z)=>{const q=Math.max(0,y-.62);return[x*(1.02-q*1.1),y*.94+q*.5,z*(1.02-q*1.1)];}),0,,,,1],...[0,1,2,3,4].map(i=>[gCyl(.012,.02,.2,6),0xe8d8a8,[Math.sin(i*1.25)*.07,-.97,Math.cos(i*1.25)*.07],[Math.cos(i*1.25)*.4,0,-Math.sin(i*1.25)*.4]])]),
fcook([[morph((x,y,z)=>{const p=.86,l=Math.pow(Math.pow(Math.abs(x),2.6)+Math.pow(Math.abs(y),2.6)+Math.pow(Math.abs(z),2.6),1/2.6);return[x/l*.98,y/l*.95,z/l*p];}),0,,,,1]]),
fcook([[morph((x,y,z,a)=>{const k=.95-.05*Math.pow(Math.abs(Math.cos(a*5)),6);return[x*k,y*1.02,z*k];}),0,,,,1],stem(0x8aa83a,1.05,.07,.16)]),
fcook([[morph((x,y,z,a)=>{const k=1+.035*Math.sin(a*5+y*4)+.02*Math.sin(a*11-y*7);return[x*k,y*.95*k,z*k];}),0,,,,1],...[0,1,2,3,4].map(i=>{const a=i*1.256+.6;return[new THREE.SphereGeometry(1.05,16,12,0,1.5,.55,1.25),i%2?0x8cc84e:0x74b440,[0,-.03,0],[.05,a,.04]];})]),
fcook([[gRing(.84,.16,48),0xd88a38],[gRing(.84,.12,48),0xeaa850,[0,0,.07]],[gCyl(.86,.8,.26,44),0xc87830,[0,0,-.03],[Math.PI/2,0,0]],[gCyl(.8,.8,.1,44),0xe04a20,[0,0,.15],[Math.PI/2,0,0]],[gCyl(.75,.77,.08,30),0xffd45a,[0,0,.2],[Math.PI/2,0,0]],
...[[.5,.38],[-.52,.4],[.05,.6],[-.58,-.2],[.58,-.18],[.3,-.56],[-.28,-.58]].map(a=>pep(a[0],a[1])),
...[[.27,.5],[-.24,.62],[.68,.12],[-.7,.12],[0,-.62],[.5,-.42]].map((a,i)=>[gRing(.055,.028,12),i%2?0x2c2430:0x4a9a3a,[a[0],a[1],.27]])]),
fcook([[morph((x,y,z,a)=>{const k=1-.09*Math.pow(1-Math.abs(Math.cos(a*5)),2.2),d=Math.exp(-(x*x+z*z)*7)*.2;return[x*k*1.02,(y*.88-d*Math.sign(y)),z*k*1.02];}),0,,,,1],[gCyl(.06,.13,.36,8),0x6a7a2a,[.03,.84,0],[0,0,-.25]],leaf(0x5a9a34,.3,.82,.12,1.2,-.1,1.3)]),
fcook([[sphere,0,,,,1],[gCyl(.035,.05,.24,8),0x6a8a34,[.03,1.03,0],[0,0,-.4]],[gRing(.09,.022,14),0x7a9a3a,[.14,1.1,0]]])
];
const tooth=(x,y)=>[gBox(.2,.2,.1),0xffffff,[x,y,.8]];
const one=(x)=>[[gBox(.1,.42,.08),0xffffff,[x,0,.24]],[gBox(.1,.08,.08),0xffffff,[x-.07,.14,.24],[0,0,.6]]];
const KGEO={2:fcook([[gCyl(.62,.62,1.5,30),0xd81c24],[gCyl(.55,.62,.16,30),0xd8dce0,[0,.83,0]],[gCyl(.62,.55,.12,30),0xc8ccd0,[0,-.8,0]],[gCyl(.63,.63,.34,30,true),0xffffff],[gCyl(.5,.5,.04,24),0xb0b6bc,[0,.92,0]],[gRing(.13,.035,14),0x8a9096,[0,.95,.1],[1.57,0,0]],[gBox(.5,.13,.06),0xd81c24,[0,0,.62],[0,0,.5]],[gBox(.5,.13,.06),0xd81c24,[0,0,.62],[0,0,-.5]]]),
3:fcook([...Array.from({length:6},(_,i)=>[gBox(1.42,1.42,.24),0xe81c24,,[0,0,i*Math.PI/12]]),[gCyl(.8,.8,.1,40),0xffe11a,[0,0,.12],[Math.PI/2,0,0]],[gCyl(.7,.7,.1,40),0xe81c24,[0,0,.14],[Math.PI/2,0,0]],...one(-.36),...one(.4),[gBox(.28,.09,.08),0xffe11a,[0,0,.24]],[gBox(.09,.28,.08),0xffe11a,[0,0,.24]]]),
4:fcook([[sphere,0xf2b48c],[gBall(.74),0x5a0c18,[0,-.1,.42],,[1,.86,.8]],[gRing(.7,.12,40),0xe0304a,[0,-.1,.72],,[1,.86,1]],[gBall(.36),0xff6a80,[0,-.4,.82],,[1.1,.6,.5]],tooth(-.33,.32),tooth(-.11,.37),tooth(.11,.37),tooth(.33,.32),[gBall(.16),0xffffff,[-.36,.72,.62]],[gBall(.16),0xffffff,[.36,.72,.62]],[gBall(.08),0x201008,[-.33,.7,.76]],[gBall(.08),0x201008,[.33,.7,.76]]])};
const eyes=(y,z,s=1,g=.3)=>[[gBall(.17*s),0xffffff,[-g,y,z]],[gBall(.17*s),0xffffff,[g,y,z]],[gBall(.09*s),0x1c100c,[-g+.02,y-.02,z+.12*s]],[gBall(.09*s),0x1c100c,[g-.02,y-.02,z+.12*s]],[gBox(.36*s,.08*s,.1),0x1c100c,[-g,y+.2*s,z+.06],[0,0,-.35]],[gBox(.36*s,.08*s,.1),0x1c100c,[g,y+.2*s,z+.06],[0,0,.35]]];
const grin=(y,z)=>[[gBox(.5,.16,.08),0x3a0c10,[0,y,z]],[gBox(.4,.06,.1),0xffffff,[0,y+.03,z]]];
const wheel=(x)=>[gCyl(.15,.15,.12,16),0x2c2c34,[x,-.9,.3],[1.57,0,0]];
const sack=(c,b)=>[[morph((x,y,z)=>{const k=Math.pow(Math.max(Math.abs(x),Math.abs(y)*.9,Math.abs(z)),.45);return[x/k*.8,y/k*.95,z/k*.5];}),c],[gBox(1.02,.52,.06),b,[0,-.42,.5]],[gBox(.9,.1,.3),b,[0,.93,0]]];
const MESH=[
[...[-.6,-.2,.2,.6].flatMap(x=>[[gBox(.06,.95,.06),0xc8ced4,[x,.1,.42]]]),...[-.35,-.1,.15,.4,.58].map(y=>[gBox(1.5,.06,.06),0xc8ced4,[0,y,.42]]),[gBox(1.5,.95,.7),0x8a949c,[0,.1,0]],[gBox(1.7,.14,.14),0xe81c24,[0,.72,.42]],[gBox(1.4,.08,.7),0x6a7078,[0,-.62,.05]],wheel(-.55),wheel(.55),[FOOD[9],0x3aa844,[-.3,.75,0],,.4],[gBox(.4,.6,.3),0xffc81a,[.35,.85,0],[0,0,-.2]],...eyes(.25,.5),...grin(-.18,.5)],
[[gBox(1.5,1.9,.8),0xe8f4fa],[gBox(1.3,1.0,.06),0x4aa8d8,[0,.32,.41]],[gBox(1.3,.55,.06),0xc4dce8,[0,-.6,.41]],[gBox(.5,.07,.1),0x7a96a4,[0,-.42,.46]],[gBox(1.6,.18,.86),0x2a78c0,[0,1,0]],...[-.5,-.2,.15,.45].map((x,i)=>[new THREE.ConeGeometry(.09,.3+i%2*.15,8),0xffffff,[x,.72,.46],[3.14,0,0]]),...eyes(.3,.46),...grin(-.08,.46)],
[[gRing(.85,.08,40),0xf4f4ec,[0,.2,.1]],[gCyl(.86,.86,.1,40),0xbfe6dc,[0,.2,-.05],[1.57,0,0]],...[0,1,2,3].map(i=>[gBall(1,14,10),0x3ac0a0,[Math.cos(i*1.57+.4)*.42,.2+Math.sin(i*1.57+.4)*.42,.04],[0,0,i*1.57+.4],[.4,.22,.05]]),[gBall(.4),0xf4f4ec,[0,.2,.12],,[1,1,.5]],[gCyl(.08,.1,.5,12),0xd8d8d0,[0,-.8,0]],[gCyl(.55,.62,.16,24),0xf4f4ec,[0,-1,0]],...eyes(.28,.34,.7,.17),...grin(.02,.34)],
[...[-.5,0,.5].map(x=>[KGEO[2],0xd81c24,[x,.05,0],,[.44,.95,.44]]),[gBox(1.66,.7,.62),0xb8141c,[0,-.35,.03]],[gBox(1.66,.1,.64),0xffffff,[0,-.02,.03]],...eyes(-.25,.36),...grin(-.55,.36)],
[[gBox(1.7,.5,.8),0xd8d0c0,[0,-.6,0]],[gBox(1.7,.1,.7),0x30343a,[0,-.32,0]],[gBox(.9,.8,.3),0x3a4048,[0,.35,0]],[gBox(.76,.62,.06),0x7ae0a0,[0,.36,.16]],[gCyl(.05,.05,.6,10),0x8a8a8a,[.7,.2,0]],[gBall(.2),0xff3a20,[.7,.6,0]],[gBox(1.5,.2,.06),0xe81c24,[0,-.62,.42]],...eyes(.42,.2,.8,.2),...grin(.16,.2)],
[...sack(0xf6eeda,0x2f8f4a),...eyes(.3,.48),...grin(-.02,.52)],
[...sack(0xd4ecf8,0x2a78c0),...[[-.5,.95],[-.1,1.1],[.35,1]].map(a=>[gBox(.32,.32,.32),0xffffff,[a[0],a[1],.1],[.4,.5,a[0]]]),...eyes(.3,.48),...grin(-.02,.52)],
[[gBox(1.3,.7,.8),0xc89458,[0,-.6,0]],[gBox(1,.65,.75),0xd8a468,[-.12,.08,0],[0,.08,0]],[gBox(.7,.5,.65),0xc08c50,[.1,.66,0],[0,-.1,.05]],[gBox(.16,.72,.82),0xe8d8a8,[0,-.6,0]],[gBox(.14,.67,.77),0xe8d8a8,[-.12,.08,0]],[gBox(.4,.2,.03),0xffffff,[.38,-.72,.41]],...eyes(.12,.4),...grin(-.22,.42)],
[[gBox(1.1,.16,1),0x5a6068,[-.55,-.75,0]],...[0,1,2,3,4].map(i=>[gBox(.42,.2,.95),i%2?0xffd01a:0x3a4048,[-.75+i*.37,-.6+i*.28,0]]),[gBox(1.9,.12,.12),0x20242a,[0,.45,.45],[0,0,.64]],[gBox(1.9,.12,.12),0x20242a,[0,.45,-.45],[0,0,.64]],[gBall(.5),0xff6a3a,[-.35,.35,.2]],...eyes(.42,.62,.9,.2).map(a=>{a[2][0]-=.35;return a;})],
[[new THREE.SphereGeometry(.8,30,16,0,TAU,0,1.6),0xf0b820,[0,-.2,0]],[gCyl(.8,1,.45,34),0xf0b820,[0,-.42,0]],[gCyl(1.02,1.02,.12,34),0xc88a10,[0,-.68,0]],[gBall(.2),0x8a5a10,[0,-.82,0]],[gRing(.2,.07,18),0xc88a10,[0,.75,0]],[gBox(1.2,.24,.06),0xe81c24,[0,-.5,.92],[-.3,0,0]],...eyes(.18,.72),...grin(-.16,.84)],
[[gBox(1.5,1.3,1.1),0xc8955a],[gBox(.26,1.32,1.12),0xe6d2a0],[gBox(.75,.05,1.1),0xb07e44,[-.8,.72,0],[0,0,.5]],[gBox(.75,.05,1.1),0xb07e44,[.8,.72,0],[0,0,-.5]],[gBox(.5,.34,.04),0xffffff,[.42,-.3,.56]],[gBox(.36,.06,.05),0xe81c24,[.42,-.24,.57]],[gBox(.3,.04,.05),0x555555,[.42,-.36,.57]]]
].map(a=>fcook(a));
const OWN=new Map();
const geoOf=(k,t)=>KGEO[k]||FOOD[t];
const meshMat=u=>new THREE.ShaderMaterial({uniforms:u,vertexShader:`attribute vec4 tint;varying vec3 vN;varying vec4 vC;void main(){vC=tint;vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float flash,warn,uTime;varying vec3 vN;varying vec4 vC;void main(){vec3 n=normalize(vN);vec3 L=normalize(vec3(-.45,.65,.62));float d=max(dot(n,L),0.);vec3 col=vC.rgb*(.62+.5*d)+vec3(pow(max(dot(reflect(-L,n),vec3(0,0,1)),0.),30.))*.18;col+=flash*vec3(.16,.14,.11);col=mix(col,vec3(1.,.1,.15),warn*(.3+.3*sin(uTime*14.)));gl_FragColor=vec4(col,1.);}`});
