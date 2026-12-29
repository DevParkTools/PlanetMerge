'use strict';
const NOISE=`float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n3(p);p=p*2.03+1.7;a*=.5;}return v;}`;
const SKV=new THREE.Vector3(0,1,1);
const planetVS=`attribute vec4 tint;uniform float rot,seed,uTime;varying vec3 vN,vO,vR;varying vec4 vC;void main(){vC=tint;vO=position;float w=sin(uTime*.7+seed)*.28,cw=cos(w),sw=sin(w),c=cos(rot),s=sin(rot);mat3 Y=mat3(cw,0.,-sw,0.,1.,0.,sw,0.,cw),Z=mat3(c,s,0.,-s,c,0.,0.,0.,1.);mat3 M=Z*Y;vR=M*position;vN=normalize(normalMatrix*(M*normal));gl_Position=projectionMatrix*modelViewMatrix*vec4(vR,1.);}`;
const planetFS=`uniform vec3 sk;uniform float uTime,flash,warn,ice,face,blink,tier,gold;uniform vec2 look;varying vec3 vN,vO,vR;varying vec4 vC;${NOISE}
vec3 hsl(vec3 c){float M=max(c.r,max(c.g,c.b)),m=min(c.r,min(c.g,c.b)),d=M-m,l=(M+m)*.5,h=0.,s=0.;if(d>.001){s=d/(1.-abs(2.*l-1.));h=M==c.r?mod((c.g-c.b)/d,6.):M==c.g?(c.b-c.r)/d+2.:(c.r-c.g)/d+4.;h/=6.;}h=fract(h+sk.x);s=min(s*sk.y,1.);l=min(l*sk.z,.95);vec3 q=clamp(abs(mod(h*6.+vec3(0,4,2),6.)-3.)-1.,0.,1.);return l+s*(q-.5)*(1.-abs(2.*l-1.));}
vec3 food(vec3 p,out float gl){float an=atan(p.x,p.z),y=p.y;gl=.5;
if(tier<.5){gl=.95;return mix(vec3(.80,.07,.05),vec3(.98,.24,.13),smoothstep(-.9,.8,y))+vec3(.05,.03,0.)*n3(p*5.);}
if(tier<1.5){gl=.25;return mix(vec3(.90,.64,.43),vec3(.98,.80,.62),smoothstep(-1.,1.,y))-vec3(.10,.10,.09)*smoothstep(.72,.86,n3(p*13.));}
if(tier<2.5){gl=.4;float d=n3(p*24.);return mix(vec3(.97,.46,.03),vec3(1.,.63,.12),smoothstep(-1.,1.,y))-vec3(.10,.09,.02)*smoothstep(.6,.85,d);}
if(tier<3.5){gl=.7;float s=pow(abs(sin(an*9.+n3(p*3.)*1.6)),8.);vec3 c=mix(vec3(.74,.40,.13),vec3(.93,.64,.27),n3(vec3(an*3.,y*1.3,1.)));c=mix(c,vec3(.55,.26,.08),s*.45);return mix(c,vec3(.97,.90,.72),smoothstep(.72,.98,abs(y)));}
if(tier<4.5){gl=.12;float g=n3(p*vec3(15.,22.,15.));vec3 c=mix(vec3(.86,.85,.80),vec3(1.,.995,.97),smoothstep(.2,.62,g));float se=smoothstep(.86,.9,n3(p*9.+4.))*step(.05,y);c=mix(c,vec3(.12,.11,.1),se);float nori=step(y,-.34+.02*sin(an*7.));return mix(c,mix(vec3(.05,.12,.09),vec3(.13,.23,.17),n3(p*20.)),nori);}
if(tier<5.5){gl=.6;float s=smoothstep(.86,.97,abs(cos(an*5.)));vec3 c=mix(vec3(.98,.70,.03),vec3(1.,.86,.16),n3(p*4.));return mix(c,vec3(1.,.97,.83),s*smoothstep(1.,.75,abs(y)));}
if(tier<6.5){gl=.3;float w=n3(p*3.)*.8;float v=smoothstep(.10,.02,abs(sin(an*2.5+w)))*smoothstep(-1.,-.2,y)+smoothstep(.12,.02,abs(fract(y*3.+abs(sin(an*2.5+w))*1.3)-.5))*.45;vec3 c=mix(vec3(.45,.70,.25),vec3(.80,.93,.55),smoothstep(.15,.8,fbm(p*3.)));return mix(c,vec3(.96,1.,.84),clamp(v,0.,1.)*.8);}
if(tier<7.5){gl=.35;return vC.rgb;}
if(tier<8.5){gl=.45;float s=abs(cos(an*5.));return mix(vec3(.78,.32,.03),vec3(1.,.60,.12),smoothstep(0.,.7,s))-vec3(.05)*n3(p*9.);}
gl=.8;float z=sin(an*7.+(n3(vec3(an*4.,y*6.,2.))-.5)*3.4);vec3 c=mix(vec3(.30,.66,.24),vec3(.50,.80,.36),n3(p*5.));return mix(c,vec3(.05,.25,.11),smoothstep(-.05,.28,z));}
void main(){vec3 n=normalize(vN);float gl;vec3 col=food(normalize(vO),gl);if(vC.a<.5){col=vC.rgb;gl=.45;}
if(gold>.5){float g=dot(col,vec3(.3,.59,.11));col=mix(vec3(.72,.42,.02),vec3(1.,.90,.42),smoothstep(.1,.85,g));gl=1.;}else col=hsl(col);
vec3 Li=normalize(vec3(-.45,.65,.62));float d=max(dot(n,Li),0.),rim=pow(1.-max(n.z,0.),2.6);
col*=.60+.52*d;col*=1.-.24*smoothstep(.1,-.9,n.y);
col+=vec3(1.,.97,.9)*(pow(max(dot(reflect(-Li,n),vec3(0,0,1)),0.),34.)*gl*.75+rim*.13);
col=mix(col,vec3(.70,.90,1.)*(.70+.5*n3(vO*7.)),ice*.72);col+=ice*rim*vec3(.5,.6,.65);
if(face>.5&&vR.z>.12){vec2 q=vR.xy*.92;for(int i=0;i<2;i++){vec2 e=q-vec2(i==0?-.27:.27,.1);float ey=e.y/mix(1.,.12,blink);float w=length(vec2(e.x,ey));col=mix(col,vec3(1.),smoothstep(.155,.135,w));float pp=length(vec2(e.x,ey)-look*.055);col=mix(col,vec3(.06,.02,.1),smoothstep(.092,.072,pp)*smoothstep(.155,.13,w));col=mix(col,vec3(1.),smoothstep(.034,.02,length(vec2(e.x,ey)-look*.055-vec2(.03,.035)))*(1.-blink));}
vec2 m=q-vec2(0.,-.17);float mouth=warn>.5||look.y<-5.?smoothstep(.1,.08,length(m)):smoothstep(.03,.015,abs(length(m-vec2(0.,.08))-.13))*step(m.y,-.01);col=mix(col,vec3(.14,.03,.08),mouth);
col=mix(col,vec3(1.,.35,.5),.45*smoothstep(.12,.02,length(vec2(abs(q.x)-.45,q.y+.1))));}
col+=flash*vec3(.16,.14,.11);col=mix(col,vec3(1.,.1,.15),warn*(.3+.3*sin(uTime*14.)));gl_FragColor=vec4(col,1.);}`;
const quadVS=`varying vec2 vU;void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const haloFS=`uniform float power;varying vec2 vU;void main(){float d=length(vU);gl_FragColor=vec4(.28,.10,.02,smoothstep(1.,.62,d)*.42*min(power,1.));}`;
const waveFS=`uniform vec3 col;uniform float t;varying vec2 vU;void main(){float d=length(vU);float w=.03+.16*(1.-t);float a=smoothstep(w,0.,abs(d-.82))+.12*smoothstep(.82,.4,d)*step(d,.82)*(1.-t);gl_FragColor=vec4(col,clamp(a*(1.-t)*1.1,0.,1.));}`;
const addMat=(fs,u,vs=quadVS)=>new THREE.ShaderMaterial({vertexShader:vs,fragmentShader:fs,uniforms:u,transparent:true,depthWrite:false});
const sphere=new THREE.SphereGeometry(1,44,30),quad=new THREE.PlaneGeometry(2,2);
const ringGeo=new THREE.RingGeometry(1.25,1.95,64,1);
const ringMat=new THREE.ShaderMaterial({transparent:true,side:THREE.DoubleSide,depthWrite:false,vertexShader:`varying float r;void main(){r=length(position.xy);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying float r;void main(){float x=(r-1.25)/.7;float b=.55+.45*sin(x*40.)*sin(x*13.+1.);float a=smoothstep(0.,.08,x)*smoothstep(1.,.9,x)*b;gl_FragColor=vec4(mix(vec3(1.,.82,.55),vec3(.8,.6,1.),x),a*.9);}`});
