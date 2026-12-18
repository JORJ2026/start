/* WebGL2 renderer: shaders (lit / animal fur shells / eyes / grass / blocks / sky), shadows, MSAA, bloom, FXAA. */
(function (PS) {
  'use strict';
  const M4 = PS.M4;

  const NOISE_GLSL = `
float hash11(float p){ p = fract(p*0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hash21(vec2 p){ vec3 p3 = fract(vec3(p.xyx)*0.1031); p3 += dot(p3, p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
float hash31(vec3 p3){ p3 = fract(p3*0.1031); p3 += dot(p3, p3.zyx+31.32); return fract((p3.x+p3.y)*p3.z); }
vec3 hash33(vec3 p3){ p3 = fract(p3*vec3(.1031,.1030,.0973)); p3 += dot(p3, p3.yxz+33.33); return fract((p3.xxy+p3.yxx)*p3.zyx); }
float vnoise(vec3 p){ vec3 i=floor(p); vec3 f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm(vec3 p){ float a=0.5, s=0.0; for(int i=0;i<4;i++){ s+=a*vnoise(p); p*=2.03; a*=0.5; } return s; }
float worley(vec3 p){ vec3 i=floor(p); vec3 f=fract(p); float d=8.0;
  for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++) for(int z=-1;z<=1;z++){ vec3 g=vec3(x,y,z); vec3 o=hash33(i+g); vec3 r=g+o-f; d=min(d,dot(r,r)); }
  return sqrt(d); }
`;

  const VS = `#version 300 es
precision highp float;
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aNormal;
layout(location=2) in vec2 aUV;
layout(location=3) in vec3 aRest;
layout(location=4) in float aPart;
layout(location=5) in float aFur;
layout(location=6) in vec3 aColor;
layout(location=7) in vec4 aInst;
uniform mat4 uProj, uView, uModel; uniform mat3 uNormalMat;
uniform mat4 uShadowMat; uniform float uTime;
uniform float uShells, uFurLen; uniform vec4 uWiggle; uniform float uLen;
uniform vec4 uGrassArea; uniform vec4 uGrassHole; uniform vec4 uGrassHole2; uniform vec3 uWind; uniform float uGrassH;
out vec3 vWorld; out vec3 vNormal; out vec2 vUV; out vec3 vRest; out float vPart; out float vShell; out float vFur;
out vec3 vColor; out vec4 vShadow; out vec3 vLocal; out vec4 vInst;
${NOISE_GLSL}
void main(){
  vec3 p = aPos; vec3 n = aNormal; vShell = 0.0; vColor = aColor; vInst = aInst; vLocal = aPos; vRest = aRest; vPart = aPart; vFur = aFur; vUV = aUV;
#ifdef ANIMAL
  float sh = float(gl_InstanceID) / max(uShells, 1.0);
  vShell = sh;
  float fl = uFurLen * aFur;
  p += n * sh * fl;
  vec3 flow = aPart > 3.5 && aPart < 5.5 ? vec3(0.0, -1.0, -0.15) : aPart > 2.5 && aPart < 3.5 ? vec3(0.0, 1.0, 0.0) : vec3(0.0, -0.35, -1.0);
  p += normalize(flow) * sh * sh * fl * 0.85;
  p.y -= sh * sh * fl * 0.25;
  if (uWiggle.x > 0.0) {
    float z = aRest.z / uLen;
    float env = uWiggle.w < 1.5 ? pow(clamp(0.38 - z, 0.0, 1.5), 1.6) : 1.0;
    p.x += uWiggle.x * env * sin(aRest.z * uWiggle.y - uWiggle.z);
  }
  vec4 wp = uModel * vec4(p, 1.0);
  vec3 wn = normalize(uNormalMat * n);
#elif defined(GRASS)
  float id = float(gl_InstanceID);
  vec2 r = vec2(hash11(id*1.37+0.13), hash11(id*7.91+3.1));
  vec2 xz = uGrassArea.xy + (r*2.0-1.0)*uGrassArea.zw;
  vec2 dh = abs(xz - uGrassHole.xy) - uGrassHole.zw;
  vec2 dh2 = abs(xz - uGrassHole2.xy) - uGrassHole2.zw;
  float ang = hash11(id*3.3)*6.2831;
  float h = (0.55 + hash11(id*5.7)*0.9) * uGrassH;
  float t = aUV.y;
  float cs = cos(ang), sn = sin(ang);
  vec3 bp = vec3(p.x*cs, p.y*h, p.x*sn);
  float gust = sin(uTime*1.3 + xz.x*0.35 + xz.y*0.21) * 0.5 + sin(uTime*2.7 + xz.x*1.1) * 0.25;
  float bend = t*t*(gust*uWind.x + uWind.y + (hash11(id*9.1)-0.5)*0.6);
  bp.x += bend * 0.22 * h * uWind.z; bp.z += bend * 0.1 * h;
  if (max(dh.x, dh.y) < 0.0 || max(dh2.x, dh2.y) < 0.0) bp *= 0.0;
  // flatten blades right in front of a low close-up camera so they don't wall off the view
  vec3 camW = -transpose(mat3(uView)) * uView[3].xyz;
  bp *= smoothstep(0.35, 1.25, length(vec3(xz.x, 0.0, xz.y) - camW));
  vec4 wp = vec4(xz.x + bp.x, bp.y, xz.y + bp.z, 1.0);
  vec3 wn = normalize(vec3(cs*0.6, 1.0, sn*0.6));
  vColor = vec3(hash11(id*2.2), hash11(id*4.4), t);
#elif defined(BLOCK)
  vec4 wp = uModel * vec4(p + vec3(aInst.x, aInst.y, 0.0), 1.0);
  vec3 wn = normalize(uNormalMat * n);
#else
  vec4 wp = uModel * vec4(p, 1.0);
  vec3 wn = normalize(uNormalMat * n);
#endif
  vWorld = wp.xyz; vNormal = wn;
  vShadow = uShadowMat * wp;
  gl_Position = uProj * uView * wp;
}`;

  const FS = `#version 300 es
precision highp float;
precision highp sampler2DShadow;
in vec3 vWorld; in vec3 vNormal; in vec2 vUV; in vec3 vRest; in float vPart; in float vShell; in float vFur;
in vec3 vColor; in vec4 vShadow; in vec3 vLocal; in vec4 vInst;
out vec4 outColor;
uniform vec3 uCamPos, uSunDir, uSunCol, uSkyCol, uGroundCol, uFogCol; uniform float uFogDensity, uExposure, uTime;
uniform sampler2DShadow uShadowMap; uniform float uShadowOn, uShadowTexel; uniform int uPCF;
uniform vec3 uColor; uniform float uRough, uMetal, uAlpha, uSheen, uWrap; uniform vec3 uEmissive;
uniform sampler2D uTex; uniform float uUseTex, uUseVColor; uniform vec2 uUVScale;
// animal
uniform vec3 uColA, uColB, uColC, uColP, uColBelly; uniform float uPat, uPatScale, uWhite, uPoint, uBellyAmt, uSeed, uLen, uBodyY, uBodyR;
uniform float uShells, uFurDensity, uFurThick, uWet, uCurl; uniform vec4 uHead; uniform vec3 uSkin, uHoof;
// eye
uniform vec3 uIris; uniform float uPupil, uPupilType;
${NOISE_GLSL}
vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14),0.0,1.0); }
float getShadow(){
  if (uShadowOn < 0.5) return 1.0;
  vec3 p = vShadow.xyz / vShadow.w * 0.5 + 0.5;
  if (p.x <= 0.0 || p.x >= 1.0 || p.y <= 0.0 || p.y >= 1.0 || p.z >= 1.0) return 1.0;
  float bias = 0.0012;
  p.z -= bias;
  float s = 0.0; float c = 0.0;
  for (int x = -3; x <= 3; x++) { if (x < -uPCF || x > uPCF) continue;
    for (int y = -3; y <= 3; y++) { if (y < -uPCF || y > uPCF) continue;
      s += texture(uShadowMap, vec3(p.xy + vec2(float(x), float(y)) * uShadowTexel, p.z)); c += 1.0; } }
  return s / c;
}
vec3 shade(vec3 albedo, vec3 N, vec3 V, float rough, float metal, float shadow, float sheen, float wrap){
  vec3 L = uSunDir; float NdL = dot(N, L);
  float diff = clamp((NdL + wrap) / (1.0 + wrap), 0.0, 1.0);
  vec3 H = normalize(L + V); float NdH = max(dot(N, H), 0.0);
  float a = max(rough * rough, 0.002); float a2 = a * a; float d = NdH * NdH * (a2 - 1.0) + 1.0; float D = a2 / (3.14159 * d * d);
  float NdV = max(dot(N, V), 0.0);
  float fres = pow(1.0 - NdV, 5.0);
  vec3 F0 = mix(vec3(0.04), albedo, metal);
  vec3 F = F0 + (1.0 - F0) * fres;
  vec3 hemi = mix(uGroundCol, uSkyCol, N.y * 0.5 + 0.5);
  vec3 col = albedo * (1.0 - metal) * (diff * uSunCol * shadow + hemi);
  col += F * min(D, 60.0) * 0.25 * uSunCol * shadow * max(NdL, 0.0);
  col += F * hemi * 0.35 * (1.0 - rough);
  col += sheen * pow(1.0 - NdV, 3.0) * (hemi + uSunCol * shadow * 0.3) * albedo * 1.5;
  return col;
}
vec3 finish(vec3 col){
  float dist = length(vWorld - uCamPos);
  float f = 1.0 - exp(-pow(dist * uFogDensity, 1.5));
  col = mix(col, uFogCol, clamp(f, 0.0, 1.0));
  col = aces(col * uExposure);
  return pow(col, vec3(1.0/2.2));
}
float inBox(float v, float a, float b, float s){ return smoothstep(a - s, a + s, v) * (1.0 - smoothstep(b - s, b + s, v)); }
vec3 patternColor(vec3 p, float part){
  vec3 q = p / uLen;
  float n = fbm(q * 7.0 + uSeed);
  int pat = int(uPat + 0.5);
  float ps = uPatScale;
  float up = clamp((q.y - uBodyY) / max(uBodyR, 0.01), -1.5, 1.5);
  bool isLeg = part > 3.5 && part < 5.5; bool isTail = part > 5.5 && part < 6.5; bool isHead = part > 0.5 && part < 3.5;
  if (part > 7.5 && part < 8.5) return uSkin;
  if (part > 10.5 && part < 11.5) return uHoof;
  if (part > 12.5 && part < 13.5) return length(uColP) > 0.01 ? uColP : uColA * 0.7;
  bool isWing = part > 8.5 && part < 9.5;
  vec3 c = uColA;
  if (pat == 1) { // tabby/mackerel stripes
    float axis = isLeg ? q.y * 22.0 : isTail ? (q.z + q.y) * 20.0 : isHead ? (q.y * 30.0 + abs(q.x) * 10.0) : q.z * 17.0;
    float s = sin(axis * ps + n * 3.5 + (isLeg ? 0.0 : abs(q.x) * 4.0));
    float m = smoothstep(0.15, 0.55, s) * clamp(0.45 + up * 0.7 + (isLeg || isTail ? 0.5 : 0.0), 0.0, 1.0);
    c = mix(uColA, uColB, m);
  } else if (pat == 2 || pat == 3 || pat == 14) { // spots / rosettes / fawn spots
    float w = worley(q * 14.0 * ps + uSeed);
    float spot = 1.0 - smoothstep(0.26, 0.34, w + (n - 0.5) * 0.25);
    if (pat == 3) { float ring = inBox(w + (n - 0.5) * 0.2, 0.22, 0.38, 0.03); c = mix(uColA, uColC * 0.85 + uColA * 0.15, spot * 0.6); c = mix(c, uColB, ring); }
    else if (pat == 14) { c = mix(uColA, uColC, spot * smoothstep(0.1, 0.5, up) * (isLeg || isHead ? 0.0 : 1.0)); }
    else c = mix(uColA, uColB, spot * (isHead ? 0.6 : 1.0));
  } else if (pat == 4) { // patches (tortie/calico/piebald)
    float a = fbm(q * 4.0 * ps + uSeed * 1.7);
    float b = fbm(q * 5.0 * ps + uSeed * 3.1 + 10.0);
    c = mix(uColA, uColB, smoothstep(0.47, 0.53, a));
    c = mix(c, uColP, smoothstep(0.55, 0.6, b) * step(0.01, length(uColP)));
  } else if (pat == 5) { // merle
    float a = fbm(q * 9.0 * ps + uSeed);
    c = mix(uColA, uColB, smoothstep(0.52, 0.56, a));
  } else if (pat == 6) { // brindle
    float s = sin(q.z * 70.0 * ps + n * 9.0 + q.y * 20.0);
    c = mix(uColA, uColB, smoothstep(0.1, 0.7, s) * 0.85);
  } else if (pat == 7 || pat == 8) { // saddle / tricolor
    float back = smoothstep(0.05, 0.3, up + (n - 0.5) * 0.4) * (isLeg ? 0.0 : 1.0);
    if (isHead) back = smoothstep(0.0, 0.3, q.y - uHead.x + 0.03 + (n - 0.5) * 0.1) * (part > 1.5 && part < 2.5 ? 0.0 : 1.0);
    if (part > 2.5 && part < 3.5) back = 1.0;
    if (isTail) back = 1.0;
    c = mix(uColA, uColB, back);
  } else if (pat == 9) { // raccoon rings + mask
    if (isTail) { float s = sin((q.z - q.y) * 55.0 * ps); c = mix(uColA, uColB, smoothstep(0.0, 0.3, s)); }
    if (isHead) { float mask = inBox(q.y, uHead.x - 0.05, uHead.x + 0.025, 0.01) * step(uHead.y - 0.12, q.z) * (part > 1.5 && part < 2.5 ? 0.6 : 1.0);
      c = mix(c, uColB, mask); }
  } else if (pat == 10) { // snake bands (tri-colour)
    float f = fract(q.z * 9.0 * ps + n * 0.15);
    c = mix(uColA, uColB, inBox(f, 0.0, 0.33, 0.01));
    c = mix(c, uColC, inBox(f, 0.33, 0.45, 0.01) + inBox(f, 0.88, 1.0, 0.01));
  } else if (pat == 11) { // snake blotches/diamonds
    float f = fract(q.z * 7.0 * ps) - 0.5;
    float dm = abs(f) * 2.0 + abs(q.x) * 18.0;
    c = mix(uColA, uColB, (1.0 - smoothstep(0.75, 0.85, dm)) * smoothstep(-0.3, 0.2, up));
    c = mix(c, uColC, inBox(dm, 0.85, 1.0, 0.03) * smoothstep(-0.3, 0.2, up));
  } else if (pat == 12) { // fish vertical bands (clownfish)
    float b1 = inBox(q.z, 0.18, 0.28, 0.004), b2 = inBox(q.z, -0.06, 0.06, 0.004), b3 = inBox(q.z, -0.36, -0.30, 0.004);
    float band = max(max(b1, b2), b3);
    float edge = max(max(inBox(q.z, 0.165, 0.295, 0.004), inBox(q.z, -0.075, 0.075, 0.004)), inBox(q.z, -0.375, -0.285, 0.004));
    c = mix(uColA, uColB, edge); c = mix(c, uColC, band);
  } else if (pat == 13) { // koi
    float a = fbm(q * 6.0 * ps + uSeed);
    c = mix(uColA, uColB, smoothstep(0.5, 0.54, a) * smoothstep(-0.2, 0.2, up));
    c = mix(c, uColP, smoothstep(0.62, 0.65, fbm(q * 9.0 + uSeed + 4.0)) * step(0.01, length(uColP)));
  } else if (pat == 15) { // ticked (agouti) handled per-strand
    c = mix(uColB, uColA, smoothstep(0.1, 0.7, vShell) - smoothstep(0.85, 1.0, vShell) * 0.6);
  } else if (pat == 16) { // horizontal stripes (fish / chipmunk-like)
    float s = sin(q.y * 60.0 * ps + n * 2.0);
    c = mix(uColA, uColB, smoothstep(0.3, 0.6, s) * (isTail ? 0.0 : 1.0));
  } else if (pat == 17) { // dalmatian / small dense spots
    float w = worley(q * 26.0 * ps + uSeed);
    c = mix(uColA, uColB, 1.0 - smoothstep(0.22, 0.3, w));
  } else if (pat == 18) { // bird zones
    if (isHead) { c = uColB; c = mix(c, uColA, smoothstep(0.0, -0.04, q.y - uHead.x) * 0.0); }
    if (isWing) { float sc = sin(vUV.y * 260.0 + sin(vUV.x * 200.0) * 0.8); c = mix(uColC, uColC * 0.55, smoothstep(0.6, 0.95, sc) * 0.7); }
    if (isTail) c = uColP;
    if (part > 9.5 && part < 10.5) c = uColA;
  } else if (pat == 19) { // opossum
    c = mix(uColA * 0.75, uColC, smoothstep(0.5, 0.68, n + hash21(floor(vUV * uFurDensity)) * 0.25));
    if (isHead) c = uColC;
    if (part > 2.5 && part < 3.5) c = uColB;
    if (isLeg) c = mix(c, uColB, smoothstep(uBodyY * 0.9, uBodyY * 0.4, q.y));
  } else if (pat == 21) { // scutes (turtle shell / lizard plates)
    float w = worley(q * 9.0 * ps + uSeed); float e = smoothstep(0.62, 0.82, w);
    c = mix(uColA, uColB, smoothstep(0.2, 0.75, fbm(q * 12.0 + uSeed)) * 0.6); c = mix(c, uColC, e * 0.8);
    if (!(part > 11.5 && part < 12.5)) c = mix(uColA * 0.85, uColA * 1.1, n);
  } else if (pat == 22) { // skunk stripes
    c = uColA; float stripe = smoothstep(0.06, 0.03, abs(abs(q.x) - 0.06 - (q.z + 0.5) * 0.05)) * smoothstep(-0.1, 0.25, up);
    if (isHead) stripe = smoothstep(0.02, 0.008, abs(q.x)) * step(uHead.y - 0.08, q.z);
    if (isTail) stripe = smoothstep(0.5, 0.6, n + 0.2);
    c = mix(c, uColC, stripe);
  } else if (pat == 20) { // ferret / mask
    if (isHead) { float mask = inBox(q.y, uHead.x - 0.06, uHead.x + 0.04, 0.02) * step(uHead.y - 0.1, q.z) * (part > 1.5 && part < 2.5 ? 0.0 : 1.0);
      c = mix(c, uColB, mask * 0.85); }
  }
  // belly / countershading
  if (!isTail) c = mix(c, uColBelly, uBellyAmt * smoothstep(-0.12, -0.75, up + (n - 0.5) * 0.3) * (isHead ? 0.5 : 1.0));
  // colorpoint
  float pf = part > 1.5 && part < 3.5 ? 1.0 : part > 4.5 && part < 5.5 ? 0.95 : isTail ? 0.95 : part > 3.5 && part < 4.5 ? 0.45 : isHead ? 0.55 : 0.0;
  c = mix(c, uColP, uPoint * pf * smoothstep(0.2, 0.6, n + 0.3));
  // white spotting
  if (uWhite > 0.001) {
    float w = 0.0; float e = (n - 0.5) * 0.35;
    float bellyT = mix(-1.3, 0.9, uWhite);
    if (!isHead && !isTail) w = max(w, smoothstep(bellyT + 0.05, bellyT - 0.05, up + e));
    if (part > 4.5 && part < 5.5) w = max(w, step(0.12, uWhite));
    if (part > 3.5 && part < 4.5) w = max(w, smoothstep(0.45, 0.6, uWhite + e * 0.5) * smoothstep(uBodyY, uBodyY - 0.3, q.y + 0.25 - uWhite * 0.3));
    if (part > 6.5 && part < 7.5) w = max(w, smoothstep(0.0, -0.4, up + e - uWhite * 0.8));
    if (part > 1.5 && part < 2.5) w = max(w, smoothstep(0.2, 0.35, uWhite + e) * smoothstep(uHead.x + 0.02, uHead.x - 0.03, q.y + abs(q.x) * 1.5 - uWhite * 0.06));
    if (part > 0.5 && part < 1.5) w = max(w, smoothstep(0.3, 0.45, uWhite) * (1.0 - smoothstep(0.01, 0.035 + uWhite * 0.03, abs(q.x) + e * 0.05)) * step(uHead.y - 0.05, q.z));
    if (isTail) w = max(w, smoothstep(0.7, 0.85, uWhite + e));
    if (uWhite > 0.7) w = max(w, smoothstep(0.5, 0.55, fbm(q * 3.0 + uSeed + 20.0) + (uWhite - 0.7) * 1.5));
    c = mix(c, uColC, clamp(w, 0.0, 1.0));
  }
  return c;
}
void main(){
#ifdef DEPTH
  outColor = vec4(1.0);
#else
  vec3 N = normalize(vNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(uCamPos - vWorld);
  float shadow = getShadow();
#ifdef ANIMAL
  float ao = 1.0;
  vec2 g = vUV * uFurDensity;
  vec2 cell = floor(g);
  float hs = hash21(cell + uSeed);
  if (vShell > 0.0) {
    if (vFur < 0.02) discard;
    vec2 gg = g + uCurl * vec2(sin(vShell * 9.0 + hs * 6.28), cos(vShell * 9.0 + hs * 6.28)) * 0.35;
    vec2 f = fract(gg) * 2.0 - 1.0;
    float hh = mix(0.45, 1.0, hs);
    if (vShell > hh) discard;
    float rad = uFurThick * (1.0 - vShell / hh);
    if (length(f) > rad) discard;
  }
  vec3 albedo = patternColor(vRest, vPart);
  if (uShells > 0.5) { albedo *= mix(0.85, 1.12, hs) * mix(1.0, 1.16, vShell * vShell); ao = mix(1.0, mix(0.26, 1.0, pow(vShell, 0.7)), clamp(vFur * 3.0, 0.0, 1.0)); }
  else { albedo *= mix(0.94, 1.04, hash21(floor(vUV * 220.0))); }
  float rough = mix(0.75, 0.55, vShell) * (1.0 - uWet * 0.7);
  vec3 col = shade(albedo, N, V, rough, 0.0, shadow, uSheen, uWrap) * ao;
  outColor = vec4(finish(col), 1.0);
#elif defined(EYE)
  vec3 d = normalize(vLocal);
  float r = length(d.xy);
  vec3 albedo = vec3(0.92, 0.88, 0.82) * 0.4;
  if (d.z > 0.0) {
    float ang = atan(d.y, d.x);
    vec3 iris = uIris * (0.75 + 0.5 * vnoise(vec3(ang * 6.0, r * 20.0, 1.0))) * mix(1.25, 0.65, smoothstep(0.2, 0.85, r));
    albedo = mix(iris, albedo, smoothstep(0.86, 0.92, r));
    albedo = mix(albedo, vec3(0.02), smoothstep(0.80, 0.88, r) * (1.0 - smoothstep(0.88, 0.95, r)) * 0.8);
    float pm;
    if (uPupilType < 0.5) pm = r / uPupil;
    else if (uPupilType < 1.5) pm = length(vec2(d.x / (uPupil * 0.35), d.y / 0.75));
    else pm = length(vec2(d.x / 0.7, d.y / (uPupil * 0.4)));
    albedo = mix(vec3(0.005), albedo, smoothstep(0.92, 1.0, pm));
  } else albedo = vec3(0.01);
  vec3 col = shade(albedo, N, V, 0.06, 0.0, shadow, 0.0, 0.0);
  vec3 R = reflect(-V, N);
  col += pow(max(dot(R, uSunDir), 0.0), 200.0) * uSunCol * 2.0 * shadow;
  vec3 catchDir = normalize(vec3(0.35, 0.6, 0.0) + normalize(uCamPos - vWorld));
  col += pow(max(dot(N, catchDir), 0.0), 120.0) * vec3(1.6);
  col += mix(uGroundCol, uSkyCol, R.y * 0.5 + 0.5) * 0.15;
  outColor = vec4(finish(col), 1.0);
#elif defined(GRASS)
  float t = vColor.z;
  vec3 base = mix(vec3(0.05, 0.12, 0.02), vec3(0.18, 0.35, 0.06), vColor.x);
  base = mix(base, vec3(0.32, 0.36, 0.1), vColor.y * 0.4);
  vec3 albedo = base * mix(0.25, 1.15, t);
  vec3 col = shade(albedo, normalize(vec3(N.x, abs(N.y) + 0.4, N.z)), V, 0.6, 0.0, shadow, 0.3, 0.5);
  col += uSunCol * albedo * 0.35 * pow(max(dot(-V, uSunDir), 0.0), 4.0) * t * shadow;
  outColor = vec4(finish(col), 1.0);
#elif defined(BLOCK)
  float ty = vInst.z;
  vec3 wp = vWorld * 4.0;
  float nn = vnoise(wp * 2.0) * 0.6 + vnoise(wp * 7.0) * 0.4;
  vec3 albedo;
  if (ty < 0.5) albedo = mix(vec3(0.17, 0.09, 0.04), vec3(0.28, 0.16, 0.07), nn);
  else if (ty < 1.5) { albedo = mix(vec3(0.16, 0.17, 0.19), vec3(0.26, 0.27, 0.3), nn); vec2 rv = fract(vec2(vLocal.x, vLocal.y) + 0.5) - 0.5; float rivet = smoothstep(0.06, 0.03, length(abs(rv) - 0.36)); albedo += rivet * 0.25; }
  else if (ty < 2.5) albedo = mix(vec3(0.75, 0.5, 0.22), vec3(0.9, 0.65, 0.3), nn);
  else albedo = mix(vec3(0.5, 0.3, 0.6), vec3(0.7, 0.4, 0.8), nn);
  float topf = vInst.w * smoothstep(0.3, 0.45, fract(vLocal.y + 0.5) ) * step(0.5, N.y + 0.6);
  if (vInst.w > 0.5 && ty < 0.5) { float gr = smoothstep(0.32, 0.5, vLocal.y + nn * 0.08); albedo = mix(albedo, mix(vec3(0.12, 0.3, 0.05), vec3(0.25, 0.45, 0.1), nn), gr); }
  vec2 lp = abs(vec2(vLocal.x, vLocal.y)); float edge = smoothstep(0.42, 0.5, max(lp.x, lp.y));
  albedo *= 1.0 - edge * 0.35;
  vec3 col = shade(albedo, N, V, 0.85, 0.0, shadow, 0.0, 0.1);
  outColor = vec4(finish(col), 1.0);
#else
  vec3 albedo = uColor;
  if (uUseTex > 0.5) albedo *= texture(uTex, vUV * uUVScale).rgb;
  if (uUseVColor > 0.5) albedo *= vColor;
  vec3 col = shade(albedo, N, V, uRough, uMetal, shadow, uSheen, uWrap) + uEmissive;
  float a = uAlpha;
  if (a < 0.999) { float fr = pow(1.0 - max(dot(N, V), 0.0), 3.0); a = mix(a, 1.0, fr * 0.6); }
  outColor = vec4(finish(col), a);
#endif
#endif
}`;

  const SKY_VS = `#version 300 es
layout(location=0) in vec3 aPos; out vec2 vP;
void main(){ vP = aPos.xy; gl_Position = vec4(aPos.xy, 0.9999, 1.0); }`;
  const SKY_FS = `#version 300 es
precision highp float; in vec2 vP; out vec4 outColor;
uniform mat4 uInvVP; uniform vec3 uSunDir, uSunCol, uSkyCol, uHorizon, uCamPos; uniform float uTime, uClouds, uExposure, uNight;
${NOISE_GLSL}
vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14),0.0,1.0); }
void main(){
  vec4 a = uInvVP * vec4(vP, -1.0, 1.0); vec4 b = uInvVP * vec4(vP, 1.0, 1.0);
  vec3 d = normalize(b.xyz / b.w - a.xyz / a.w);
  float h = max(d.y, 0.0);
  vec3 col = mix(uHorizon, uSkyCol, pow(h, 0.45));
  if (d.y < 0.0) col = mix(uHorizon, uHorizon * 0.6, min(-d.y * 3.0, 1.0));
  float sd = max(dot(d, uSunDir), 0.0);
  col += uSunCol * (pow(sd, 900.0) * 18.0 + pow(sd, 12.0) * 0.25 + pow(sd, 3.0) * 0.08);
  if (uClouds > 0.5 && d.y > 0.01) {
    vec2 uv = d.xz / d.y * 0.6 + vec2(uTime * 0.004, uTime * 0.002);
    float c = fbm(vec3(uv * 1.6, uTime * 0.01));
    c = smoothstep(0.48, 0.75, c) * smoothstep(0.0, 0.15, d.y);
    vec3 cc = mix(uHorizon * 1.1, vec3(1.0) * (uSunCol * 0.35 + uSkyCol * 0.6), 0.7);
    col = mix(col, cc, c * 0.85);
  }
  if (uNight > 0.3) { vec3 md = normalize(vec3(-0.4, 0.7, 0.3)); float mdot = dot(d, md); col += vec3(0.9, 0.92, 1.0) * smoothstep(0.9993, 0.9996, mdot) * uNight * 1.5 + vec3(0.2,0.25,0.4) * pow(max(mdot,0.0), 60.0) * uNight * 0.4; }
  if (uNight > 0.0 && d.y > 0.0) { vec3 sp = floor(d * 300.0); float st = step(0.9975, hash31(sp)); col += vec3(st) * uNight * h; }
  col = aces(col * uExposure);
  outColor = vec4(pow(col, vec3(1.0/2.2)), 1.0);
}`;

  const QUAD_VS = `#version 300 es
layout(location=0) in vec3 aPos; out vec2 vUV; void main(){ vUV = aPos.xy * 0.5 + 0.5; gl_Position = vec4(aPos.xy, 0.0, 1.0); }`;
  const BRIGHT_FS = `#version 300 es
precision highp float; in vec2 vUV; out vec4 o; uniform sampler2D uTex; uniform float uThresh;
void main(){ vec3 c = texture(uTex, vUV).rgb; float l = dot(c, vec3(0.299,0.587,0.114)); o = vec4(c * smoothstep(uThresh, 1.0, l), 1.0); }`;
  const BLUR_FS = `#version 300 es
precision highp float; in vec2 vUV; out vec4 o; uniform sampler2D uTex; uniform vec2 uDir;
void main(){ vec3 c = texture(uTex, vUV).rgb * 0.227027;
  c += texture(uTex, vUV + uDir * 1.3846).rgb * 0.3162162; c += texture(uTex, vUV - uDir * 1.3846).rgb * 0.3162162;
  c += texture(uTex, vUV + uDir * 3.2307).rgb * 0.0702702; c += texture(uTex, vUV - uDir * 3.2307).rgb * 0.0702702; o = vec4(c, 1.0); }`;
  const FINAL_FS = `#version 300 es
precision highp float; in vec2 vUV; out vec4 o; uniform sampler2D uTex, uBloom; uniform float uBloomAmt, uFXAA, uVignette; uniform vec2 uTexel;
vec3 fxaa(vec2 uv){
  vec3 rgbNW = texture(uTex, uv + vec2(-1.0,-1.0)*uTexel).rgb, rgbNE = texture(uTex, uv + vec2(1.0,-1.0)*uTexel).rgb;
  vec3 rgbSW = texture(uTex, uv + vec2(-1.0,1.0)*uTexel).rgb, rgbSE = texture(uTex, uv + vec2(1.0,1.0)*uTexel).rgb, rgbM = texture(uTex, uv).rgb;
  vec3 luma = vec3(0.299,0.587,0.114);
  float lNW = dot(rgbNW,luma), lNE = dot(rgbNE,luma), lSW = dot(rgbSW,luma), lSE = dot(rgbSE,luma), lM = dot(rgbM,luma);
  float lMin = min(lM, min(min(lNW,lNE),min(lSW,lSE))), lMax = max(lM, max(max(lNW,lNE),max(lSW,lSE)));
  vec2 dir = vec2(-((lNW+lNE)-(lSW+lSE)), ((lNW+lSW)-(lNE+lSE)));
  float red = max((lNW+lNE+lSW+lSE)*0.03125, 0.0078125);
  float rcp = 1.0/(min(abs(dir.x),abs(dir.y))+red);
  dir = clamp(dir*rcp, -8.0, 8.0) * uTexel;
  vec3 A = 0.5*(texture(uTex, uv + dir*(1.0/3.0-0.5)).rgb + texture(uTex, uv + dir*(2.0/3.0-0.5)).rgb);
  vec3 B = A*0.5 + 0.25*(texture(uTex, uv + dir*-0.5).rgb + texture(uTex, uv + dir*0.5).rgb);
  float lB = dot(B,luma); return (lB < lMin || lB > lMax) ? A : B; }
void main(){
  vec3 c = uFXAA > 0.5 ? fxaa(vUV) : texture(uTex, vUV).rgb;
  if (uBloomAmt > 0.0) c += texture(uBloom, vUV).rgb * uBloomAmt;
  vec2 q = vUV - 0.5; c *= 1.0 - dot(q, q) * uVignette;
  o = vec4(c, 1.0); }`;

  class Renderer {
    constructor(canvas) {
      this.canvas = canvas;
      const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, depth: true, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: false });
      if (!gl) throw new Error('WebGL2 is not supported by this browser.');
      this.gl = gl;
      this.programs = {}; this.texCache = new Map();
      this.q = { scale: 1, msaa: 4, shadowSize: 2048, pcf: 1, bloom: true, fxaa: false, clouds: true, vignette: 0.35 };
      this.stats = { calls: 0, tris: 0 };
      this.maxSamples = gl.getParameter(gl.MAX_SAMPLES) || 0;
      this._quad = this._mkQuad();
      this._dummyDepth = this._mkDepthTex(1);
      this._white = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this._white);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([255, 255, 255, 255]));
      this._shadow = null; this._fbo = null; this._w = 0; this._h = 0;
      this.shadowMat = M4.create();
      this.sky = this._compile(SKY_VS, SKY_FS);
      this.pBright = this._compile(QUAD_VS, BRIGHT_FS); this.pBlur = this._compile(QUAD_VS, BLUR_FS); this.pFinal = this._compile(QUAD_VS, FINAL_FS);
      this._nm = new Float32Array(9);
      this._planes = [];
    }
    setQuality(q) { Object.assign(this.q, q); this._w = 0; if (this._shadow && this._shadow.size !== this.q.shadowSize) { this._freeShadow(); } }
    _compile(vs, fs) {
      const gl = this.gl;
      const mk = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { const log = gl.getShaderInfoLog(s); console.error(log, src.split('\n').map((l, i) => (i + 1) + ': ' + l).join('\n')); throw new Error('Shader compile failed: ' + log); } return s; };
      const p = gl.createProgram(); gl.attachShader(p, mk(gl.VERTEX_SHADER, vs)); gl.attachShader(p, mk(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('Link failed: ' + gl.getProgramInfoLog(p));
      const prog = { p, u: {} };
      const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < n; i++) { const info = gl.getActiveUniform(p, i); const name = info.name.replace(/\[0\]$/, ''); prog.u[name] = gl.getUniformLocation(p, info.name); }
      return prog;
    }
    program(type, depth) {
      const key = type + (depth ? ':d' : '');
      if (this.programs[key]) return this.programs[key];
      let defs = '';
      if (type === 'animal') defs += '#define ANIMAL\n'; else if (type === 'eye') defs += '#define EYE\n'; else if (type === 'grass') defs += '#define GRASS\n'; else if (type === 'block') defs += '#define BLOCK\n';
      if (depth) defs += '#define DEPTH\n';
      const inject = (src) => src.replace('#version 300 es\n', '#version 300 es\n' + defs);
      return (this.programs[key] = this._compile(inject(VS), inject(FS)));
    }
    _mkQuad() {
      const gl = this.gl; const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
      const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0); gl.bindVertexArray(null); return vao;
    }
    _mkDepthTex(size) {
      const gl = this.gl; const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, size, size, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
      return t;
    }
    _freeShadow() { const gl = this.gl; if (!this._shadow) return; gl.deleteTexture(this._shadow.tex); gl.deleteFramebuffer(this._shadow.fb); this._shadow = null; }
    _ensureShadow() {
      if (this._shadow) return this._shadow;
      const gl = this.gl, size = this.q.shadowSize; const tex = this._mkDepthTex(size);
      const fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, tex, 0);
      gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      return (this._shadow = { tex, fb, size });
    }
    _colorTex(w, h) {
      const gl = this.gl; const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
      return { tex: t, fb, w, h };
    }
    _freeTargets() {
      const gl = this.gl; const f = this._fbo; if (!f) return;
      for (const k of ['scene', 'b1', 'b2']) if (f[k]) { gl.deleteTexture(f[k].tex); gl.deleteFramebuffer(f[k].fb); }
      if (f.msFb) { gl.deleteFramebuffer(f.msFb); gl.deleteRenderbuffer(f.msColor); gl.deleteRenderbuffer(f.msDepth); }
      if (f.depthRb) gl.deleteRenderbuffer(f.depthRb);
      this._fbo = null;
    }
    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      const cw = Math.max(1, Math.floor(this.canvas.clientWidth * dpr)), ch = Math.max(1, Math.floor(this.canvas.clientHeight * dpr));
      let sc = this.q.scale; const px = this.canvas.clientWidth * dpr * this.canvas.clientHeight * dpr * sc * sc; if (px > 14e6) sc *= Math.sqrt(14e6 / px);
      const w = Math.max(1, Math.floor(this.canvas.clientWidth * dpr * sc)), h = Math.max(1, Math.floor(this.canvas.clientHeight * dpr * sc));
      if (this.canvas.width !== cw || this.canvas.height !== ch) { this.canvas.width = cw; this.canvas.height = ch; }
      if (w === this._w && h === this._h && this._fbo) return;
      this._w = w; this._h = h; this._freeTargets();
      const gl = this.gl; const f = {};
      f.scene = this._colorTex(w, h);
      f.depthRb = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, f.depthRb); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h);
      gl.bindFramebuffer(gl.FRAMEBUFFER, f.scene.fb); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, f.depthRb);
      const samples = Math.min(this.q.msaa, this.maxSamples);
      if (samples > 1) {
        f.samples = samples;
        f.msFb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f.msFb);
        f.msColor = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, f.msColor); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, gl.RGBA8, w, h);
        gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, f.msColor);
        f.msDepth = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, f.msDepth); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, gl.DEPTH_COMPONENT24, w, h);
        gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, f.msDepth);
      }
      const bw = Math.max(1, w >> 2), bh = Math.max(1, h >> 2);
      f.b1 = this._colorTex(bw, bh); f.b2 = this._colorTex(bw, bh);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      this._fbo = f;
    }
    createMesh(geo) {
      const gl = this.gl; const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
      const bufs = [];
      const attr = (loc, data, size) => { if (!data) return; const b = gl.createBuffer(); bufs.push(b); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data instanceof Float32Array ? data : new Float32Array(data), gl.STATIC_DRAW); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0); };
      attr(0, geo.pos, 3); attr(1, geo.normal, 3); attr(2, geo.uv, 2);
      if (geo.rest) attr(3, geo.rest, 3); else gl.vertexAttrib3f(3, 0, 0, 0);
      if (geo.part) attr(4, geo.part, 1);
      if (geo.fur) attr(5, geo.fur, 1);
      if (geo.color) attr(6, geo.color, 3);
      const vc = geo.pos.length / 3;
      const ib = gl.createBuffer(); bufs.push(ib); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
      const big = vc > 65535; const idx = big ? new Uint32Array(geo.index) : new Uint16Array(geo.index);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
      gl.bindVertexArray(null);
      // bounds
      let cx = 0, cy = 0, cz = 0; const p = geo.pos;
      let mnx = 1e9, mny = 1e9, mnz = 1e9, mxx = -1e9, mxy = -1e9, mxz = -1e9;
      for (let i = 0; i < p.length; i += 3) { mnx = Math.min(mnx, p[i]); mny = Math.min(mny, p[i + 1]); mnz = Math.min(mnz, p[i + 2]); mxx = Math.max(mxx, p[i]); mxy = Math.max(mxy, p[i + 1]); mxz = Math.max(mxz, p[i + 2]); }
      cx = (mnx + mxx) / 2; cy = (mny + mxy) / 2; cz = (mnz + mxz) / 2;
      const r = Math.hypot(mxx - cx, mxy - cy, mxz - cz);
      return { vao, bufs, count: geo.index.length, type: big ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT, center: [cx, cy, cz], radius: r, instBuf: null, tris: geo.index.length / 3 };
    }
    setInstanceData(mesh, data) { // vec4 per-instance (blocks)
      const gl = this.gl; gl.bindVertexArray(mesh.vao);
      if (!mesh.instBuf) mesh.instBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, mesh.instBuf); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(7); gl.vertexAttribPointer(7, 4, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(7, 1);
      gl.bindVertexArray(null); mesh.instCount = data.length / 4;
    }
    freeMesh(m) { if (!m) return; const gl = this.gl; gl.deleteVertexArray(m.vao); for (const b of m.bufs) gl.deleteBuffer(b); if (m.instBuf) gl.deleteBuffer(m.instBuf); }
    texture(canvas) {
      if (this.texCache.has(canvas)) return this.texCache.get(canvas);
      const gl = this.gl; const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.SRGB8_ALPHA8, gl.RGBA, gl.UNSIGNED_BYTE, canvas);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
      const ext = gl.getExtension('EXT_texture_filter_anisotropic'); if (ext) gl.texParameterf(gl.TEXTURE_2D, ext.TEXTURE_MAX_ANISOTROPY_EXT, 8);
      this.texCache.set(canvas, t); return t;
    }
    _collect(root, list) {
      const stack = [root];
      while (stack.length) { const n = stack.pop(); if (!n.visible) continue; if (n.mesh && n.mat) list.push(n); for (let i = 0; i < n.children.length; i++) stack.push(n.children[i]); }
    }
    _frustum(vp) {
      const m = vp; const P = this._planes; P.length = 0;
      const add = (a, b, c, d) => { const l = Math.hypot(a, b, c); P.push([a / l, b / l, c / l, d / l]); };
      add(m[3] + m[0], m[7] + m[4], m[11] + m[8], m[15] + m[12]); add(m[3] - m[0], m[7] - m[4], m[11] - m[8], m[15] - m[12]);
      add(m[3] + m[1], m[7] + m[5], m[11] + m[9], m[15] + m[13]); add(m[3] - m[1], m[7] - m[5], m[11] - m[9], m[15] - m[13]);
      add(m[3] + m[2], m[7] + m[6], m[11] + m[10], m[15] + m[14]); add(m[3] - m[2], m[7] - m[6], m[11] - m[10], m[15] - m[14]);
    }
    _visible(n) {
      const m = n.mesh; if (m.noCull) return true; const w = n.world; const c = M4.transformPoint(w, m.center);
      const s = Math.max(Math.hypot(w[0], w[1], w[2]), Math.hypot(w[4], w[5], w[6]), Math.hypot(w[8], w[9], w[10]));
      const r = m.radius * s + 0.1;
      for (const p of this._planes) if (p[0] * c[0] + p[1] * c[1] + p[2] * c[2] + p[3] < -r) return false;
      return true;
    }
    _setCommon(prog, env, view, proj, depth) {
      const gl = this.gl, u = prog.u;
      gl.uniformMatrix4fv(u.uView, false, view); gl.uniformMatrix4fv(u.uProj, false, proj);
      if (u.uShadowMat) gl.uniformMatrix4fv(u.uShadowMat, false, this.shadowMat);
      if (u.uTime) gl.uniform1f(u.uTime, env.time);
      if (depth) return;
      gl.uniform3fv(u.uCamPos, env.camPos); gl.uniform3fv(u.uSunDir, env.sunDir); gl.uniform3fv(u.uSunCol, env.sunCol);
      gl.uniform3fv(u.uSkyCol, env.skyCol); gl.uniform3fv(u.uGroundCol, env.groundCol); gl.uniform3fv(u.uFogCol, env.fogCol);
      gl.uniform1f(u.uFogDensity, env.fogDensity); gl.uniform1f(u.uExposure, env.exposure);
      const sh = env.shadows && this._shadow;
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, sh ? this._shadow.tex : this._dummyDepth); gl.uniform1i(u.uShadowMap, 1);
      gl.uniform1f(u.uShadowOn, sh ? 1 : 0); gl.uniform1f(u.uShadowTexel, sh ? 1 / this._shadow.size : 0); gl.uniform1i(u.uPCF, this.q.pcf);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this._white);
      if (u.uTex) gl.uniform1i(u.uTex, 0);
    }
    _setMaterial(prog, mat, node, env) {
      const gl = this.gl, u = prog.u;
      const set3 = (k, v) => { if (u[k] && v) gl.uniform3fv(u[k], v); };
      const set1 = (k, v) => { if (u[k] !== undefined && u[k] !== null && v !== undefined) gl.uniform1f(u[k], v); };
      if (mat.type === 'animal') {
        const a = mat.anim;
        set3('uColA', a.colA); set3('uColB', a.colB); set3('uColC', a.colC); set3('uColP', a.colP); set3('uColBelly', a.colBelly);
        set1('uPat', a.pat); set1('uPatScale', a.patScale); set1('uWhite', a.white); set1('uPoint', a.point); set1('uBellyAmt', a.belly);
        set1('uSeed', a.seed); set1('uLen', a.len); set1('uBodyY', a.bodyY); set1('uBodyR', a.bodyR);
        set1('uShells', node.instances - 1); set1('uFurLen', a.furLen); set1('uFurDensity', a.furDensity); set1('uFurThick', a.furThick);
        set1('uSheen', a.sheen); set1('uWrap', a.wrap); set1('uWet', a.wet || 0); set1('uCurl', a.curl || 0);
        set3('uSkin', a.skin); set3('uHoof', a.hoof);
        if (u.uWiggle) gl.uniform4fv(u.uWiggle, a.wiggle || [0, 0, 0, 0]);
        if (u.uHead) gl.uniform4fv(u.uHead, a.head || [0, 0, 0, 0]);
      } else if (mat.type === 'eye') {
        set3('uIris', mat.iris); set1('uPupil', mat.pupil); set1('uPupilType', mat.pupilType);
      } else if (mat.type === 'grass') {
        gl.uniform4fv(u.uGrassArea, env.grassArea); gl.uniform4fv(u.uGrassHole, env.grassHole || [999, 999, 0, 0]); gl.uniform4fv(u.uGrassHole2, env.grassHole2 || [999, 999, 0, 0]);
        gl.uniform3fv(u.uWind, env.wind || [1, 0.2, 1]); set1('uGrassH', env.grassH || 0.12);
      } else if (mat.type !== 'block') {
        set3('uColor', mat.color || [1, 1, 1]); set1('uRough', mat.rough ?? 0.6); set1('uMetal', mat.metal || 0); set1('uAlpha', mat.alpha ?? 1);
        set1('uSheen', mat.sheen || 0); set1('uWrap', mat.wrap || 0); set3('uEmissive', mat.emissive || [0, 0, 0]);
        set1('uUseVColor', mat.vcolor ? 1 : 0);
        if (mat.tex) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.texture(mat.tex)); set1('uUseTex', 1); if (u.uUVScale) gl.uniform2fv(u.uUVScale, mat.uvScale || [1, 1]); }
        else { set1('uUseTex', 0); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this._white); }
      }
    }
    _draw(list, env, view, proj, depth) {
      const gl = this.gl; let cur = null; let calls = 0, tris = 0;
      for (const n of list) {
        const mat = n.mat; const prog = this.program(mat.type, depth);
        if (prog !== cur) { gl.useProgram(prog.p); this._setCommon(prog, env, view, proj, depth); cur = prog; }
        if (!depth) this._setMaterial(prog, mat, n, env);
        else if (mat.type === 'animal') { const a = mat.anim; const u = prog.u; if (u.uWiggle) gl.uniform4fv(u.uWiggle, a.wiggle || [0, 0, 0, 0]); if (u.uLen) gl.uniform1f(u.uLen, a.len); if (u.uShells) gl.uniform1f(u.uShells, 1); }
        gl.uniformMatrix4fv(prog.u.uModel, false, n.world);
        if (prog.u.uNormalMat) gl.uniformMatrix3fv(prog.u.uNormalMat, false, M4.normalMat3(this._nm, n.world));
        if (mat.doubleSided || mat.type === 'grass') gl.disable(gl.CULL_FACE); else gl.enable(gl.CULL_FACE);
        gl.bindVertexArray(n.mesh.vao);
        let inst = mat.type === 'grass' ? env.grassCount : mat.type === 'block' ? (n.mesh.instCount || 0) : n.instances;
        if (depth && mat.type === 'animal') inst = 1;
        if (inst > 1 || mat.type === 'grass' || mat.type === 'block') { if (inst > 0) gl.drawElementsInstanced(gl.TRIANGLES, n.mesh.count, n.mesh.type, 0, inst); }
        else gl.drawElements(gl.TRIANGLES, n.mesh.count, n.mesh.type, 0);
        calls++; tris += n.mesh.tris * Math.max(inst, 1);
      }
      this.stats.calls += calls; this.stats.tris += tris;
    }
    render(scene, cam, env) {
      const gl = this.gl; this.resize();
      this.stats.calls = 0; this.stats.tris = 0;
      cam.update(this._w / this._h);
      scene.update(null);
      const list = []; this._collect(scene, list);
      if (env.grassCount > 0 && env.grassNode) list.push(env.grassNode);
      // shadow pass
      if (env.shadows) {
        const sh = this._ensureShadow();
        const c = env.shadowCenter || cam.target; const R = env.shadowRadius || 12;
        const sd = env.sunDir; const eye = [c[0] + sd[0] * 60, c[1] + sd[1] * 60, c[2] + sd[2] * 60];
        const v = M4.lookAt(M4.create(), eye, c, Math.abs(sd[1]) > 0.99 ? [0, 0, 1] : [0, 1, 0]);
        const p = M4.ortho(M4.create(), -R, R, -R, R, 1, 140);
        // texel snapping to reduce shimmer
        const vp = M4.multiply(M4.create(), p, v);
        const o = M4.transformPoint(vp, [0, 0, 0]); const ts = 2 / sh.size;
        const dx = Math.round(o[0] / ts) * ts - o[0], dy = Math.round(o[1] / ts) * ts - o[1];
        vp[12] += dx; vp[13] += dy;
        const bias = M4.create(); bias[0] = bias[5] = bias[10] = 0.5; bias[12] = bias[13] = bias[14] = 0.5;
        M4.copy(this.shadowMat, vp);
        // shader does *0.5+0.5 itself, so keep raw vp
        gl.bindFramebuffer(gl.FRAMEBUFFER, sh.fb); gl.viewport(0, 0, sh.size, sh.size);
        gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND);
        gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 3);
        this._frustum(vp);
        const casters = list.filter(n => n.castShadow && n.mat.type !== 'grass' && (n.mat.alpha ?? 1) > 0.9 && this._visible(n));
        const I = M4.create();
        this._draw(casters, env, vp, I, true);
        gl.disable(gl.POLYGON_OFFSET_FILL);
      }
      // main pass
      const f = this._fbo;
      gl.bindFramebuffer(gl.FRAMEBUFFER, f.msFb || f.scene.fb); gl.viewport(0, 0, this._w, this._h);
      gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      // sky
      gl.disable(gl.DEPTH_TEST); gl.depthMask(false); gl.disable(gl.CULL_FACE);
      gl.useProgram(this.sky.p); const su = this.sky.u;
      gl.uniformMatrix4fv(su.uInvVP, false, M4.invert(M4.create(), cam.viewProj));
      gl.uniform3fv(su.uSunDir, env.sunDir); gl.uniform3fv(su.uSunCol, env.sunCol); gl.uniform3fv(su.uSkyCol, env.skyTop); gl.uniform3fv(su.uHorizon, env.horizon);
      gl.uniform1f(su.uTime, env.time); gl.uniform1f(su.uClouds, this.q.clouds ? 1 : 0); gl.uniform1f(su.uExposure, env.exposure); gl.uniform1f(su.uNight, env.night || 0);
      gl.bindVertexArray(this._quad); gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.depthFunc(gl.LEQUAL);
      this._frustum(cam.viewProj);
      const vis = list.filter(n => n.mat.type === 'grass' || this._visible(n));
      const opaque = [], trans = [];
      for (const n of vis) ((n.mat.alpha ?? 1) < 1 ? trans : opaque).push(n);
      opaque.sort((a, b) => (a.mat.type < b.mat.type ? -1 : a.mat.type > b.mat.type ? 1 : 0));
      env.camPos = cam.pos;
      this._draw(opaque, env, cam.view, cam.proj, false);
      if (trans.length) {
        const cp = cam.pos; trans.sort((a, b) => { const pa = a.worldPos(), pb = b.worldPos(); return PS.V3.dist(pb, cp) - PS.V3.dist(pa, cp); });
        gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
        this._draw(trans, env, cam.view, cam.proj, false);
        gl.depthMask(true); gl.disable(gl.BLEND);
      }
      // resolve
      if (f.msFb) {
        gl.bindFramebuffer(gl.READ_FRAMEBUFFER, f.msFb); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, f.scene.fb);
        gl.blitFramebuffer(0, 0, this._w, this._h, 0, 0, this._w, this._h, gl.COLOR_BUFFER_BIT, gl.NEAREST);
      }
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.bindVertexArray(this._quad);
      const bloom = this.q.bloom;
      if (bloom) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, f.b1.fb); gl.viewport(0, 0, f.b1.w, f.b1.h);
        gl.useProgram(this.pBright.p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, f.scene.tex); gl.uniform1i(this.pBright.u.uTex, 0); gl.uniform1f(this.pBright.u.uThresh, 0.72);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.useProgram(this.pBlur.p); gl.uniform1i(this.pBlur.u.uTex, 0);
        for (let i = 0; i < 2; i++) {
          gl.bindFramebuffer(gl.FRAMEBUFFER, f.b2.fb); gl.bindTexture(gl.TEXTURE_2D, f.b1.tex); gl.uniform2f(this.pBlur.u.uDir, (1 + i) / f.b1.w, 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
          gl.bindFramebuffer(gl.FRAMEBUFFER, f.b1.fb); gl.bindTexture(gl.TEXTURE_2D, f.b2.tex); gl.uniform2f(this.pBlur.u.uDir, 0, (1 + i) / f.b1.h); gl.drawArrays(gl.TRIANGLES, 0, 3);
        }
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.canvas.width, this.canvas.height);
      const pf = this.pFinal; gl.useProgram(pf.p);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, f.scene.tex); gl.uniform1i(pf.u.uTex, 0);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, f.b1.tex); gl.uniform1i(pf.u.uBloom, 1);
      gl.uniform1f(pf.u.uBloomAmt, bloom ? 0.55 : 0); gl.uniform1f(pf.u.uFXAA, this.q.fxaa ? 1 : 0); gl.uniform1f(pf.u.uVignette, this.q.vignette);
      gl.uniform2f(pf.u.uTexel, 1 / this._w, 1 / this._h);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.bindVertexArray(null);
    }
  }
  PS.Renderer = Renderer;
})(window.PS);
