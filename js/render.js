'use strict';
const fsVS=`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const sm=(fs,u)=>new THREE.ShaderMaterial({vertexShader:fsVS,fragmentShader:fs,uniforms:u,depthTest:false,depthWrite:false});
function pass(m,rt){fsMesh.material=m;renderer.setRenderTarget(rt);renderer.render(fsScene,fsCam);}
const bgGen=new THREE.ShaderMaterial({vertexShader:quadVS.replace('projectionMatrix*modelViewMatrix*vec4(position,1.)','vec4(position.xy,0.,1.)'),fragmentShader:bgFS,uniforms:{img:{value:bgTex},seed:{value:3.7},tint:{value:new THREE.Vector3(1,1,1)}},depthTest:false});
const bgU={tex:{value:bgRT.texture},t:uTime,asp:{value:1},fever:uFever};
const bg=new THREE.Mesh(quad,new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:bgU,vertexShader:fsVS,fragmentShader:`uniform sampler2D tex;uniform float t,asp,fever;varying vec2 v;
void main(){vec2 q=vec2((v.x-.5)*asp,v.y-.5);vec2 uv=q*.78+.5+vec2(sin(t*.05)*.05,0.);vec3 c=texture2D(tex,uv).rgb;float a=atan(q.y,q.x);c=mix(c,vec3(1.,.86,.12),fever*(.35+.3*step(.5,fract(a*2.546+t*.12))));gl_FragColor=vec4(c,1.);}`}));
bg.frustumCulled=false;bg.renderOrder=-10;scene.add(bg);
const rtOpt={type:THREE.HalfFloatType,depthBuffer:false};
const sceneRT=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:4});
const mk=()=>new THREE.WebGLRenderTarget(4,4,rtOpt);
let trA=mk(),trB=mk();
const q1=mk(),q2=mk(),e1=mk(),e2=mk();
const brightM=sm(`uniform sampler2D tex,prev;uniform float decay;varying vec2 v;void main(){vec3 c=texture2D(tex,v).rgb;float l=max(c.r,max(c.g,c.b));vec3 b=c*smoothstep(.82,1.45,l);gl_FragColor=vec4(max(min(b,vec3(1.)),texture2D(prev,v).rgb*decay-.004),1.);}`,{tex:{value:null},prev:{value:null},decay:{value:.8}});
const blurM=sm(`uniform sampler2D tex;uniform vec2 d;varying vec2 v;void main(){vec3 c=texture2D(tex,v).rgb*.227;c+=(texture2D(tex,v+d*1.385).rgb+texture2D(tex,v-d*1.385).rgb)*.316;c+=(texture2D(tex,v+d*3.23).rgb+texture2D(tex,v-d*3.23).rgb)*.0703;gl_FragColor=vec4(c,1.);}`,{tex:{value:null},d:{value:new THREE.Vector2()}});
const compM=sm(`uniform sampler2D tex,tr,b1,b2;uniform float bloom,flash,ab,asp;uniform vec3 fc;uniform vec4 rp[3];varying vec2 v;
void main(){vec2 u=v;for(int i=0;i<3;i++){vec2 d=v-rp[i].xy;d.x*=asp;float l=length(d);float w=exp(-pow((l-rp[i].z)*16.,2.))*rp[i].w;u-=d/max(l,.001)*w;}vec2 o=(u-.5)*ab;vec3 c=vec3(texture2D(tex,u+o).r,texture2D(tex,u).g,texture2D(tex,u-o).b);c+=(texture2D(b1,u).rgb*.55+texture2D(b2,u).rgb*.65+texture2D(tr,u).rgb*.1)*bloom*.04;c+=fc*flash;vec2 q=v-.5;c*=1.-dot(q,q)*.16;gl_FragColor=vec4(c,1.);}`,{tex:{value:sceneRT.texture},tr:{value:null},b1:{value:q1.texture},b2:{value:e1.texture},bloom:{value:1},flash:{value:0},ab:{value:0},fc:{value:new THREE.Color(1,.85,.7)},asp:{value:1},rp:{value:[new THREE.Vector4(0,0,0,0),new THREE.Vector4(0,0,0,0),new THREE.Vector4(0,0,0,0)]}});
const gfx=GX.attach({renderer,camera,comp:compM,src:'tex',uv:'v',ao:.7,aoRadius:.55,aoFar:90,aoColor:0x3a1408});
const fallLine=GX.ribbons({scene,count:MAXP,length:12,width:.3,alpha:.55,step:.14,order:-2}),dropC=new THREE.Color();
function dropLines(){
for(let i=0;i<MAXP;i++){
const p=planets[i];
if(!p.on){fallLine.clear(i);continue;}
if(mode==='play'&&p.vx*p.vx+p.vy*p.vy>30){dropC.setHex(HALO[p.t]);fallLine.color(i,dropC.r,dropC.g,dropC.b);fallLine.size(i,p.r*.7);fallLine.push(i,p.x,p.y,-.15);}else fallLine.fade(i);
}
fallLine.flush(camera);
}
