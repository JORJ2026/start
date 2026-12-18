'use strict';
/* ===== GLSL sources ===== */
const SH = {};
SH.vert = `
precision highp float;
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aNrm;
layout(location=2) in vec2 aUv;
layout(location=3) in vec4 aCol;
#if defined(GRASS) || defined(INST)
layout(location=4) in vec4 aInst;
#endif
uniform mat4 uModel; uniform mat4 uViewProj; uniform mat3 uNrmMat; uniform float uTime;
uniform float uFurLen; uniform float uFurShells; uniform float uFurDroop;
uniform vec4 uWave; uniform float uWavePhase; uniform float uWind; uniform vec3 uFurMotion;
out vec3 vWPos; out vec3 vNrm; out vec2 vUv; out vec4 vCol; out float vShell;
void main(){
  vec3 p=aPos; vec3 n=aNrm; vShell=0.0; vCol=aCol;
#ifdef WAVE
  float wt=clamp((uWave.w-p.x)/(uWave.w*2.0),0.0,1.0); wt=wt*wt*0.85+0.15*wt;
  p.z+=sin(p.x*uWave.y+uWavePhase)*uWave.x*wt;
#endif
#ifdef FUR
  float h=(float(gl_InstanceID)+1.0)/uFurShells; vShell=h;
  p+=n*uFurLen*h*aCol.a;
#endif
#ifdef GRASS
  float c=cos(aInst.z), s=sin(aInst.z); float bh=aInst.w;
  vec3 q=vec3(p.x*(0.6+bh*0.8), p.y*bh, p.z); q=vec3(q.x*c-q.z*s, q.y, q.x*s+q.z*c);
  float bend=aPos.y*aPos.y;
  q.x+=(sin(uTime*1.6+aInst.x*0.8+aInst.y*0.5)*0.6+0.35)*bend*bh*0.35*uWind;
  q.z+=cos(uTime*1.2+aInst.y*0.7+aInst.x*0.3)*bend*bh*0.2*uWind;
  q.x+=aInst.x; q.z+=aInst.y; p=q;
  float hv=fract(sin(dot(aInst.xy,vec2(12.9898,78.233)))*43758.5453);
  vCol.rgb*=mix(vec3(0.7,0.8,0.55),vec3(1.15,1.1,0.85),hv);
  n=normalize(vec3(-s*0.4,0.8,c*0.4));
#endif
#ifdef INST
  p=p*aInst.w+aInst.xyz;
#endif
  vec4 wp=uModel*vec4(p,1.0);
#ifdef FUR
  wp.y-=uFurDroop*h*h*uFurLen*aCol.a;
  float hh=h*h*uFurLen*aCol.a;
  wp.xz+=vec2(sin(uTime*1.9+wp.x*37.+wp.y*23.),cos(uTime*1.4+wp.z*31.))*hh*0.18;
  wp.xyz-=uFurMotion*hh*0.6;
#endif
  vWPos=wp.xyz; vNrm=normalize(uNrmMat*n); vUv=aUv;
  gl_Position=uViewProj*wp;
#ifdef SKY
  gl_Position=gl_Position.xyww;
#endif
}`;

SH.frag = `
precision highp float; precision highp sampler2DShadow;
in vec3 vWPos; in vec3 vNrm; in vec2 vUv; in vec4 vCol; in float vShell;
uniform vec3 uColor; uniform sampler2D uMap; uniform float uUseMap; uniform vec2 uMapRep;
uniform float uRough,uMetal,uClear,uOpacity,uSSS,uUnlit,uXray,uCaustic,uAlphaTest;
uniform vec3 uEmissive;
uniform int uBump; uniform vec2 uBumpScale; uniform float uBumpStr;
uniform vec3 uCamPos,uSunDir,uSunCol,uSky,uGround; uniform float uEnvInt;
uniform sampler2DShadow uShadow; uniform mat4 uShadowMat; uniform float uShadowOn; uniform float uShadowTexel; uniform float uShadowSoft; uniform float uShadowNB;
uniform vec4 uPL0p,uPL0c,uPL1p,uPL1c;
uniform vec3 uFogCol; uniform float uFogDen; uniform float uTime; uniform float uExposure;
uniform vec2 uFurDensity; uniform float uFurThick,uFurRoot,uFurCurl,uFurTipMix,uFurCut; uniform vec3 uFurTip;
uniform vec3 uSkyTop,uSkyHor; uniform float uCloud; uniform float uNight; uniform vec3 uMoonDir; uniform vec4 uGrade;
out vec4 oCol;
vec3 grade(vec3 c){ float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,uGrade.x); c*=vec3(1.+uGrade.y*.08,1.,1.-uGrade.y*.08); return c; }
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vnoise(p);p*=2.03;a*=.5;}return s;}
vec3 toLin(vec3 c){return pow(c,vec3(2.2));}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
float heightAt(vec2 uv){
  if(uBump==1){ vec2 s=uv*uBumpScale; s.x+=mod(floor(s.y),2.)*.5; vec2 f=fract(s)-.5; return 1.-smoothstep(.2,.6,length(f*vec2(1.,1.3))); }
  if(uBump==2){ vec2 s=uv*uBumpScale; s.x+=mod(floor(s.y),2.)*.5; vec2 f=fract(s); return smoothstep(0.,.9,f.y)*(1.-smoothstep(.3,.5,abs(f.x-.5))); }
  if(uBump==3){ return fbm(uv*uBumpScale); }
  if(uBump==4){ vec3 c=texture(uMap,uv*uMapRep).rgb; return dot(c,vec3(.33)); }
  if(uBump==5){ return fbm(uv*uBumpScale)*.6+vnoise(uv*uBumpScale*5.)*.4; }
  return 0.;
}
vec3 perturb(vec3 N, vec3 P, float h){
  vec3 dpdx=dFdx(P), dpdy=dFdy(P); float dhx=dFdx(h), dhy=dFdy(h);
  vec3 r1=cross(dpdy,N), r2=cross(N,dpdx); float det=dot(dpdx,r1);
  vec3 gr=sign(det)*(dhx*r1+dhy*r2);
  vec3 nn=abs(det)*N-uBumpStr*0.0022*gr; float l=length(nn); return l>1e-12? nn/l : N;
}
const vec2 PD[16]=vec2[](vec2(-0.942,-0.399),vec2(0.946,-0.769),vec2(-0.094,-0.929),vec2(0.345,0.294),vec2(-0.916,0.458),vec2(-0.815,-0.879),vec2(-0.383,0.277),vec2(0.975,0.756),vec2(0.443,-0.975),vec2(0.537,-0.474),vec2(-0.265,-0.419),vec2(0.792,0.191),vec2(-0.242,0.997),vec2(-0.814,0.914),vec2(0.200,0.786),vec2(0.144,-0.141));
float shadowF(vec3 N){
  if(uShadowOn<.5) return 1.;
  vec4 sp=uShadowMat*vec4(vWPos+N*uShadowNB,1.); vec3 c=sp.xyz/sp.w*.5+.5;
  if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z>1.) return 1.;
  float z=c.z-0.0008;
#if SHADOW_TAPS<=1
  return texture(uShadow,vec3(c.xy,z));
#else
  float s=0.; float ang=hash(gl_FragCoord.xy)*6.2831; float ca=cos(ang), sa=sin(ang); mat2 R=mat2(ca,sa,-sa,ca);
  for(int i=0;i<SHADOW_TAPS;i++){ s+=texture(uShadow,vec3(c.xy+R*PD[i]*uShadowTexel*uShadowSoft,z)); }
  return s/float(SHADOW_TAPS);
#endif
}
float caust(vec2 p, float t){
  vec2 i=p; float c=1.; float inten=.005;
  for(int n=0;n<4;n++){ float tt=t*(1.-(3.5/float(n+1))); i=p+vec2(cos(tt-i.x)+sin(tt+i.y),sin(tt-i.y)+cos(tt+i.x));
    c+=1./length(vec2(p.x/(sin(i.x+tt)/inten),p.y/(cos(i.y+tt)/inten))); }
  c/=4.; c=1.17-pow(c,1.4); return clamp(pow(abs(c),8.),0.,3.);
}
vec3 brdf(vec3 N,vec3 V,vec3 L,vec3 lc,vec3 dc,vec3 F0,float rough,float wrap){
  vec3 H=normalize(L+V); float NdLr=dot(N,L); float NdL=max(NdLr,0.); float NdLw=clamp((NdLr+wrap)/(1.+wrap),0.,1.);
  float NdV=max(dot(N,V),1e-3), NdH=max(dot(N,H),0.), VdH=max(dot(V,H),0.);
  float a=rough*rough, a2=a*a; float dd=NdH*NdH*(a2-1.)+1.; float D=a2/(3.14159*dd*dd);
  float k=(rough+1.)*(rough+1.)/8.; float G=(NdL/(NdL*(1.-k)+k))*(NdV/(NdV*(1.-k)+k));
  vec3 F=F0+(1.-F0)*pow(1.-VdH,5.);
  vec3 spec=D*G*F/(4.*NdL*NdV+1e-4);
  return ((1.-F)*dc/3.14159*NdLw + spec*NdL)*lc;
}
vec3 pointL(vec4 pp, vec4 pc, vec3 N, vec3 V, vec3 dc, vec3 F0, float rough, float wrap){
  if(pc.w<=0.) return vec3(0.);
  vec3 d=pp.xyz-vWPos; float dist=length(d); float att=clamp(1.-dist/pp.w,0.,1.); att*=att;
  return brdf(N,V,d/dist,pc.rgb*pc.w*att,dc,F0,rough,wrap);
}
void main(){
#ifdef SKY
  vec3 d=normalize(vWPos-uCamPos);
  float t=clamp(d.y,0.,1.);
  vec3 col=mix(uSkyHor,uSkyTop,pow(t,.5));
  col=mix(col,uGround*.7,smoothstep(0.,-.3,d.y));
  float sd=max(dot(d,uSunDir),0.);
  col+=uSunCol*(pow(sd,800.)*20.+pow(sd,10.)*.12);
  if(uNight>0.01&&d.y>0.){ vec3 sp=floor(d*260.); float st=hash(sp.xy+sp.z*7.13); float tw=.6+.4*sin(uTime*3.+st*60.);
    col+=vec3(.9,.95,1.)*step(.9975,st)*tw*uNight*smoothstep(0.,.25,d.y)*2.5*(1.-uCloud*.8);
    float md=max(dot(d,uMoonDir),0.); col+=vec3(.85,.9,1.)*(smoothstep(.9994,.9996,md)*3.+pow(md,60.)*.15)*uNight; }
  if(uCloud>0.&&d.y>0.){ vec2 cp=d.xz/(d.y+.12)*1.3+vec2(uTime*.004,0.); float cl=smoothstep(.48,.85,fbm(cp*1.4)+fbm(cp*5.)*.15);
    col=mix(col,mix(vec3(1.),uSkyHor,.3)*(.75+.45*sd)*(length(uSunCol)*.35+.2),cl*uCloud*smoothstep(0.,.2,d.y)); }
  #ifdef TONEMAP_INLINE
  col=pow(aces(grade(col)*uExposure),vec3(1./2.2));
  #endif
  oCol=vec4(col,1.); return;
#else
  vec4 tex=vec4(1.);
  if(uUseMap>.5){ tex=texture(uMap,vUv*uMapRep); tex.rgb=toLin(tex.rgb); }
  if(tex.a<uAlphaTest) discard;
  vec3 base=uColor*vCol.rgb*tex.rgb;
  float ao=1.; float wrap=0.;
#ifdef FUR
  vec2 st=vUv*uFurDensity;
  st+=vec2(sin(vShell*uFurCurl*10.+st.y*.37),cos(vShell*uFurCurl*10.+st.x*.37))*uFurCurl*.3*vShell;
  vec2 cell=floor(st); vec2 f=fract(st)-.5;
  float r=hash(cell); vec2 off=vec2(hash(cell+17.3),hash(cell+3.7))-.5;
  float sl=mix(.4,1.,r);
  if(vShell>sl) discard;
  float rad=uFurThick*(1.-vShell/sl)+.03;
  float fa=1.-smoothstep(rad*.55,rad,length(f-off*.45));
  if(fa<uFurCut) discard;
  ao=mix(uFurRoot,1.,vShell/sl);
  base=mix(base,uFurTip,smoothstep(.45,1.,vShell/sl)*uFurTipMix);
  base*=.9+.2*hash(cell+1.7);
  base=mix(base,min(base*1.35+.02,vec3(1.)),smoothstep(.55,1.,vShell/sl)*.35);
  wrap=.45;
#endif
  vec3 N=normalize(vNrm); if(!gl_FrontFacing) N=-N;
  vec3 V=normalize(uCamPos-vWPos);
  float alpha=uOpacity*tex.a;
#ifdef WATER
  vec2 q=vWPos.xz*uBumpScale.x; float tw=uTime;
  N=normalize(vec3(sin(q.x*1.3+tw*1.1)*.12+sin(q.y*2.1+q.x*.6+tw*1.7)*.08+sin((q.x+q.y)*4.+tw*2.3)*.04,1.,cos(q.y*1.5-tw*1.3)*.12+cos(q.x*2.7-tw*.9)*.07));
  if(dot(N,V)<0.) N=-N;
  float fres=.02+.98*pow(1.-max(dot(N,V),0.),5.);
  alpha=clamp(mix(uOpacity,1.,fres),0.,1.);
#else
  if(uBump>0){ float hh=heightAt(vUv); N=perturb(N,vWPos,hh); }
#endif
  vec3 col;
  if(uUnlit>.5){ col=base; }
  else{
    float rough=clamp(uRough,.045,1.);
    vec3 F0=mix(vec3(.04),base,uMetal); vec3 dc=base*(1.-uMetal);
    float NdV=max(dot(N,V),1e-3);
    float sh=shadowF(normalize(vNrm));
    col=brdf(N,V,uSunDir,uSunCol*sh,dc,F0,rough,wrap);
    col+=pointL(uPL0p,uPL0c,N,V,dc,F0,rough,wrap);
    col+=pointL(uPL1p,uPL1c,N,V,dc,F0,rough,wrap);
    vec3 hemi=mix(uGround,uSky,N.y*.5+.5);
    vec3 R=reflect(-V,N); vec3 env=mix(uGround,uSky,smoothstep(-.25,.65,R.y));
    vec3 Fr=F0+(max(vec3(1.-rough),F0)-F0)*pow(1.-NdV,5.);
    col+=hemi*dc*ao*(1.-Fr*.5)+env*Fr*uEnvInt*ao*(1.-rough*.7);
    if(uClear>0.){ float Fc=.04+.96*pow(1.-NdV,5.); col+=env*Fc*uClear*uEnvInt*1.2; col+=brdf(N,V,uSunDir,uSunCol*sh,vec3(0.),vec3(.04),.09,0.)*uClear*2.; }
    if(uSSS>0.){ col+=base*uSunCol*sh*pow(clamp(dot(V,-uSunDir),0.,1.),3.)*uSSS*.5+base*hemi*uSSS*.12; }
    if(uCaustic>0.){ col+=base*uSunCol*caust(vWPos.xz*uCaustic,uTime*.7)*.3*sh; }
#ifdef FUR
    col+=base*pow(1.-NdV,3.)*hemi*.7*vShell;
#endif
    col*=ao;
  }
  col+=uEmissive;
  if(uXray>0.){ float fr=pow(1.-max(dot(normalize(vNrm),V),0.),1.5); col=mix(col,vec3(.25,.65,1.)*(fr*2.4+.1),uXray); alpha=mix(alpha,clamp(fr*.85+.07,0.,1.),uXray); }
  float fd=length(vWPos-uCamPos); col=mix(col,uFogCol,1.-exp(-uFogDen*fd));
  #ifdef TONEMAP_INLINE
  col=pow(aces(grade(col)*uExposure),vec3(1./2.2));
  #endif
#ifdef FUR
  alpha=fa;
#endif
  oCol=vec4(col,alpha);
#endif
}`;

SH.depthFrag = `precision highp float; out vec4 oCol; void main(){ oCol=vec4(1.); }`;

SH.fsVert = `
out vec2 vUv; void main(){ vec2 p=vec2(float((gl_VertexID<<1)&2), float(gl_VertexID&2)); vUv=p; gl_Position=vec4(p*2.-1.,0.,1.); }`;

SH.bright = `precision highp float; in vec2 vUv; uniform sampler2D uTex; uniform float uThresh; uniform vec2 uTexel; out vec4 o;
void main(){ vec3 c=vec3(0.); for(int y=-1;y<=1;y+=2)for(int x=-1;x<=1;x+=2) c+=texture(uTex,vUv+vec2(x,y)*uTexel).rgb; c*=.25;
 float l=max(c.r,max(c.g,c.b)); float k=max(l-uThresh,0.)/(l+1e-4); o=vec4(min(c*k,vec3(40.)),1.); }`;

SH.blur = `precision highp float; in vec2 vUv; uniform sampler2D uTex; uniform vec2 uDir; out vec4 o;
void main(){ vec3 c=texture(uTex,vUv).rgb*.227027;
 c+=(texture(uTex,vUv+uDir*1.3846).rgb+texture(uTex,vUv-uDir*1.3846).rgb)*.3162162;
 c+=(texture(uTex,vUv+uDir*3.2307).rgb+texture(uTex,vUv-uDir*3.2307).rgb)*.0702702; o=vec4(c,1.); }`;

SH.ssao = `precision highp float; in vec2 vUv; uniform sampler2D uDepth; uniform mat4 uProj; uniform mat4 uInvProj; uniform vec2 uTexel; uniform float uRadius; uniform vec3 uKernel[24]; out vec4 o;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec3 vpos(vec2 uv){ float d=texture(uDepth,uv).r; vec4 p=uInvProj*vec4(uv*2.-1.,d*2.-1.,1.); return p.xyz/p.w; }
void main(){
  float d=texture(uDepth,vUv).r; if(d>=.99999){ o=vec4(1.); return; }
  vec3 P=vpos(vUv);
  vec3 px=vpos(vUv+vec2(uTexel.x,0.))-P, nx=P-vpos(vUv-vec2(uTexel.x,0.));
  vec3 py=vpos(vUv+vec2(0.,uTexel.y))-P, ny=P-vpos(vUv-vec2(0.,uTexel.y));
  vec3 dx=abs(px.z)<abs(nx.z)?px:nx, dy=abs(py.z)<abs(ny.z)?py:ny;
  vec3 N=normalize(cross(dx,dy));
  float a=hash(vUv*1789.)*6.2831; vec3 rv=vec3(cos(a),sin(a),0.);
  vec3 T=normalize(rv-N*dot(rv,N)); vec3 B=cross(N,T); mat3 TBN=mat3(T,B,N);
  float occ=0.; float rad=uRadius;
  for(int i=0;i<SAMPLES;i++){
    vec3 S=P+TBN*uKernel[i]*rad; vec4 pr=uProj*vec4(S,1.); vec2 suv=pr.xy/pr.w*.5+.5;
    if(suv.x<0.||suv.x>1.||suv.y<0.||suv.y>1.) continue;
    float sz=vpos(suv).z; float rc=smoothstep(0.,1.,rad/abs(P.z-sz));
    occ+=(sz>=S.z+rad*.03?1.:0.)*rc;
  }
  float ao=1.-occ/float(SAMPLES); o=vec4(vec3(pow(clamp(ao,0.,1.),1.6)),1.);
}`;

SH.composite = `precision highp float; in vec2 vUv; uniform sampler2D uScene; uniform sampler2D uAO; uniform sampler2D uB0,uB1,uB2,uB3;
uniform float uAOOn,uBloom,uExposure,uVignette,uTime,uGrain; uniform vec2 uAOTexel; uniform vec4 uGrade; out vec4 o;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){
  vec3 c=texture(uScene,vUv).rgb;
  if(uAOOn>.5){ float a=0.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++) a+=texture(uAO,vUv+vec2(x,y)*uAOTexel).r; a/=9.; c*=mix(1.,a,.85); }
  if(uBloom>0.){ vec3 b=texture(uB0,vUv).rgb*.6+texture(uB1,vUv).rgb*.7+texture(uB2,vUv).rgb*.8+texture(uB3,vUv).rgb*.9; c+=b*uBloom; }
  { float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,uGrade.x); c*=vec3(1.+uGrade.y*.08,1.,1.-uGrade.y*.08); }
  c=aces(c*uExposure);
  vec2 q=vUv-.5; c*=1.-dot(q,q)*uVignette;
  c=pow(c,vec3(1./2.2));
  c+=(fract(sin(dot(vUv*vec2(1920.,1080.)+uTime,vec2(12.9898,78.233)))*43758.5453)-.5)*(1./255.+uGrain*.06);
  o=vec4(c,1.);
}`;

SH.fxaa = `precision highp float; in vec2 vUv; uniform sampler2D uTex; uniform vec2 uRcp; out vec4 o;
void main(){
  vec3 nw=texture(uTex,vUv+vec2(-1.,-1.)*uRcp).rgb, ne=texture(uTex,vUv+vec2(1.,-1.)*uRcp).rgb, sw=texture(uTex,vUv+vec2(-1.,1.)*uRcp).rgb, se=texture(uTex,vUv+vec2(1.,1.)*uRcp).rgb, m=texture(uTex,vUv).rgb;
  vec3 L=vec3(.299,.587,.114); float lnw=dot(nw,L),lne=dot(ne,L),lsw=dot(sw,L),lse=dot(se,L),lm=dot(m,L);
  float lmin=min(lm,min(min(lnw,lne),min(lsw,lse))), lmax=max(lm,max(max(lnw,lne),max(lsw,lse)));
  vec2 dir=vec2(-((lnw+lne)-(lsw+lse)),((lnw+lsw)-(lne+lse)));
  float red=max((lnw+lne+lsw+lse)*(.25/8.),1./128.); float rmin=1./(min(abs(dir.x),abs(dir.y))+red);
  dir=clamp(dir*rmin,vec2(-8.),vec2(8.))*uRcp;
  vec3 a=.5*(texture(uTex,vUv+dir*(1./3.-.5)).rgb+texture(uTex,vUv+dir*(2./3.-.5)).rgb);
  vec3 b=a*.5+.25*(texture(uTex,vUv+dir*-.5).rgb+texture(uTex,vUv+dir*.5).rgb);
  float lb=dot(b,L); o=vec4((lb<lmin||lb>lmax)?a:b,1.);
}`;
SH.copy = `precision highp float; in vec2 vUv; uniform sampler2D uTex; out vec4 o; void main(){ o=texture(uTex,vUv); }`;
