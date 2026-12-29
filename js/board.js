'use strict';
const wallMat=addMat(`uniform float t,warn,hw;varying vec2 vW;void main(){float x=abs(vW.x),y=vW.y;vec2 g=abs(fract(vec2(vW.x/.8,(y+.1)/.9))-.5);float hole=smoothstep(.40,.36,g.x)*smoothstep(.41,.37,g.y);float rail=max(step(hw,x),step(y,0.));float rim=step(9.45,y);vec3 red=mix(vec3(.80,.09,.09),vec3(.95,.20,.15),smoothstep(0.,10.,y));vec3 c=red;float a=mix(.92,.22,hole);if(hole>.5)c=vec3(1.,.93,.82);c=mix(c,vec3(.90,.13,.11),rail);a=max(a,rail);c=mix(c,vec3(.98,.26,.19),rim*(1.-rail));a=max(a,rim*.95);c+=.12*smoothstep(.06,0.,abs(x-hw-.1))*rail;gl_FragColor=vec4(c,a);}`,{t:uTime,warn:{value:0},hw:{value:HW}},`varying vec2 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xy;gl_Position=projectionMatrix*viewMatrix*w;}`);
const wall=new THREE.Mesh(quad,wallMat);wall.scale.set(HW+.24,(LINE+.24)/2,1);wall.position.set(0,(LINE-.24)/2,-.3);wall.renderOrder=-5;scene.add(wall);
const lineU={t:uTime,warn:{value:0}};
const dline=new THREE.Mesh(quad,addMat(`uniform float t,warn;varying vec2 vU;void main(){float a=step(.4,fract(vU.x*9.-t*.4));vec3 c=mix(vec3(1.,.88,.1),vec3(1.,1.,1.),warn*(.5+.5*sin(t*16.)));gl_FragColor=vec4(c,a);}`,lineU));
dline.scale.set(HW,.07,1);dline.position.set(0,LINE-.38,-.1);scene.add(dline);
const guideU={t:uTime,col:{value:new THREE.Color()}};
const guide=new THREE.Mesh(quad,addMat(`uniform float t;uniform vec3 col;varying vec2 vU;void main(){float a=step(.5,fract(vU.y*16.+t*2.))*smoothstep(1.,0.,abs(vU.x))*.75;gl_FragColor=vec4(col,a);}`,guideU));
scene.add(guide);
const bgC=document.createElement('canvas');bgC.width=bgC.height=1024;
{const c=bgC.getContext('2d'),R=(n=>()=>(n=(n*16807)%2147483647)/2147483647)(77),cols=['#e8604a','#f2a83a','#f6d34a','#7abf5a','#4aa6c8','#8a78c8','#ec8aa4','#c88a54','#f4efe2'];
c.fillStyle='#f7e6c4';c.fillRect(0,0,1024,1024);
for(let y=0;y<5;y++){const top=y*205,b=top+168;c.fillStyle='#e2cba0';c.fillRect(0,top,1024,168);
for(let x=6;x<1010;){const kind=R()*4|0,n=2+(R()*3|0),w=36+R()*34,h=78+R()*62,col=cols[R()*9|0];
for(let i=0;i<n&&x<1010;i++){c.fillStyle=col;
if(kind===0){c.fillRect(x,b-h,w,h);c.fillStyle='#fffaeccc';c.fillRect(x+w*.14,b-h*.72,w*.72,h*.32);}
else if(kind===1){c.beginPath();c.roundRect(x+3,b-h*.7,w-6,h*.7,8);c.fill();c.fillRect(x+w*.34,b-h,w*.32,h*.4);c.fillStyle='#fffaeccc';c.fillRect(x+3,b-h*.46,w-6,h*.2);}
else if(kind===2){c.beginPath();c.roundRect(x+2,b-h*.62,w-4,h*.62,6);c.fill();c.fillStyle='#ffffff88';c.fillRect(x+2,b-h*.62,w-4,6);c.fillRect(x+2,b-10,w-4,6);}
else{c.beginPath();c.ellipse(x+w/2,b-w*.42,w*.46,w*.42,0,0,7);c.fill();c.beginPath();c.ellipse(x+w/2,b-w*1.1,w*.42,w*.38,0,0,7);c.fill();}
x+=w+3;}x+=10;}
c.fillStyle='#fff8e8';c.fillRect(0,b,1024,37);c.fillStyle='#d8bd8c';c.fillRect(0,b+33,1024,4);
for(let x=20;x<1000;x+=112){c.fillStyle=(x/112|0)%3?'#ffe34a':'#ee4a3a';c.fillRect(x,b+5,70,24);c.fillStyle=(x/112|0)%3?'#c8321e':'#fff';c.fillRect(x+8,b+12,34,10);c.fillRect(x+48,b+14,14,6);}}
c.fillStyle='#fdf0d480';c.fillRect(0,0,1024,1024);}
const bgTex=new THREE.CanvasTexture(bgC);bgTex.wrapS=bgTex.wrapT=THREE.MirroredRepeatWrapping;
const bgFS=`uniform float seed;uniform vec3 tint;uniform sampler2D img;varying vec2 vU;
void main(){vec2 uv=vU*.5+.5+vec2(seed*.137,0.);gl_FragColor=vec4(texture2D(img,uv).rgb*mix(vec3(1.),tint,.22),1.);}`;
const bgRT=new THREE.WebGLRenderTarget(2048,2048,{depthBuffer:false});
bgRT.texture.wrapS=bgRT.texture.wrapT=THREE.MirroredRepeatWrapping;
const fsCam=new THREE.OrthographicCamera(-1,1,1,-1,0,1),fsScene=new THREE.Scene(),fsMesh=new THREE.Mesh(quad);fsMesh.frustumCulled=false;fsScene.add(fsMesh);
