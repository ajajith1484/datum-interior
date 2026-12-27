/**
 * A small modernist house described with distance functions and ray marched per pixel.
 * One scroll value drives it through four states: pencil sketch, white card model,
 * real materials, evening light.
 */
export const vertex = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';

export const fragment = `precision highp float;
uniform vec2 uRes;
uniform float uSketch, uSolid, uMat, uSun, uGlow, uCam, uShift, uShiftY, uZoom;

const vec3 BG = vec3(.871,.843,.800);
const vec3 GROUND = vec3(.839,.808,.757);
const vec3 CONCRETE = vec3(.929,.910,.878);
const vec3 TIMBER = vec3(.545,.420,.306);
const vec3 GLASS = vec3(.137,.161,.173);
const vec3 WATER = vec3(.337,.404,.412);
const vec3 LEAF = vec3(.416,.439,.322);
const vec3 INK = vec3(.227,.208,.188);
const vec3 SHADE = vec3(.169,.122,.094);
const vec3 SUN = vec3(1.,.827,.631);
const vec3 GLOW = vec3(.949,.639,.369);

// Material ids
#define GRASS 0.
#define PLASTER 1.
#define STONE 2.
#define WOOD 3.
#define PANE 4.
#define POOL 5.
#define PLANT 6.
#define FRAME 7.

float D, M, E;      // nearest distance, its material, distance to its closest edge
float houseOnly;    // distance to the house alone, used for the silhouette line

float box(vec3 p, vec3 b){ vec3 q = abs(p)-b; return length(max(q,0.)) + min(max(q.x,max(q.y,q.z)),0.); }
float edgeOf(vec3 p, vec3 b){
  vec3 q = abs(abs(p)-b);
  float lo = min(q.x,min(q.y,q.z)), hi = max(q.x,max(q.y,q.z));
  return q.x+q.y+q.z-lo-hi;
}
float blob(vec3 p, vec3 c, vec3 r){ p -= c; float k = length(p/r); return k*(k-1.)/length(p/(r*r)); }
float ripple(vec3 p, float f){ return sin(p.x*f)*sin(p.y*f*.93+1.)*sin(p.z*f*1.07); }
float rnd(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*45758.55); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); f *= f*(3.-2.*f);
  return mix(mix(rnd(i),rnd(i+vec2(1,0)),f.x), mix(rnd(i+vec2(0,1)),rnd(i+vec2(1,1)),f.x), f.y);
}
float cloud(vec2 p){ return .57*noise(p)+.29*noise(p*2.1+5.3)+.14*noise(p*4.3+9.7); }

void put(float d, float m, float e){ if(d < D){ D = d; M = m; E = e; } }
void part(vec3 p, vec3 c, vec3 b, float m){ p -= c; put(box(p,b), m, edgeOf(p,b)); }

void house(vec3 p){
  M = STONE; E = 1.;
  float bound = box(p-vec3(0.,.6,.25), vec3(2.95,.75,1.95));
  if(bound > .25){ D = bound; return; }
  D = 1e3;
  // terrace with a pool cut into it, coping, steps
  vec3 t = p-vec3(0.,.04,.15), pool = p-vec3(1.,.08,1.05);
  vec3 tb = vec3(2.3,.04,1.45), pb = vec3(.95,.03,.27);
  put(max(box(t,tb), -box(pool,pb)), STONE, min(edgeOf(t,tb), edgeOf(pool,pb)));
  put(box(pool+vec3(0.,.024,0.), vec3(.95,.004,.27)), POOL, 1.);
  vec3 rim = pool-vec3(0.,.006,0.), rb = vec3(1.,.006,.32), ri = vec3(.95,.02,.27);
  put(max(box(rim,rb), -box(rim,ri)), STONE, min(edgeOf(rim,rb), edgeOf(rim,ri)));
  part(p, vec3(-.95,.054,1.66), vec3(.34,.027,.06), STONE);
  part(p, vec3(-.95,.027,1.78), vec3(.34,.027,.06), STONE);
  part(p, vec3(-.3,.088,.62), vec3(1.24,.008,.16), WOOD);
  // glazed ground floor between two end walls
  part(p, vec3(-.3,.36,-.05), vec3(1.24,.28,.5), PANE);
  vec3 mull = p-vec3(-.3,.36,.455); mull.x -= .31*clamp(floor(mull.x/.31+.5),-4.,4.);
  part(mull, vec3(0.), vec3(.011,.28,.012), FRAME);
  part(p, vec3(-1.58,.36,-.05), vec3(.045,.28,.6), STONE);
  part(p, vec3(.98,.36,-.05), vec3(.045,.28,.6), STONE);
  part(p, vec3(-.3,.67,-.05), vec3(1.42,.03,.66), STONE);
  // cantilevered upper floor: a box with a long window recess and a side window
  vec3 u = p-vec3(.5,.97,-.3), ub = vec3(1.,.27,.45);
  vec3 a = u-vec3(.05,-.01,.45), ab = vec3(.86,.16,.08);
  vec3 s = u-vec3(1.,0.,0.), sb = vec3(.08,.19,.17);
  put(max(box(u,ub), max(-box(a,ab), -box(s,sb))), PLASTER, min(edgeOf(u,ub), min(edgeOf(a,ab), edgeOf(s,sb))));
  part(u, vec3(.05,-.01,.39), vec3(.86,.16,.006), PANE);
  part(u, vec3(.95,0.,0.), vec3(.006,.19,.17), PANE);
  vec3 fin = u-vec3(.05,-.01,.47); fin.x -= .082*clamp(floor(fin.x/.082+.5),-10.,10.);
  part(fin, vec3(0.), vec3(.011,.175,.022), WOOD);
  part(u, vec3(0.,.285,0.), vec3(1.03,.014,.48), STONE);
  // loungers and planter
  part(p, vec3(-.32,.115,1.12), vec3(.09,.02,.2), WOOD);
  part(p, vec3(-.06,.115,1.12), vec3(.09,.02,.2), WOOD);
  part(p, vec3(-1.95,.14,-.75), vec3(.28,.06,.14), STONE);
  put(blob(p, vec3(-1.95,.23,-.75), vec3(.27,.07,.13)), PLANT, 1.);
  // olive tree by the terrace
  vec3 o = p-vec3(-1.9,.08,.95);
  put(box(o-vec3(0.,.32,0.), vec3(.02,.32,.02)), WOOD, 1.);
  put(box(o-vec3(.1,.62,.04), vec3(.11,.012,.012)), WOOD, 1.);
  float c = min(blob(o,vec3(0.,.82,0.),vec3(.44,.16,.4)), blob(o,vec3(.27,.72,.12),vec3(.3,.12,.26)));
  c = min(c, min(blob(o,vec3(-.25,.74,-.1),vec3(.28,.12,.26)), blob(o,vec3(.05,.92,-.18),vec3(.24,.1,.22))));
  c = min(c, blob(o,vec3(-.1,.68,.24),vec3(.22,.09,.2)));
  put(c + .022*ripple(o,38.) + .009*ripple(o.zxy,85.), PLANT, 1.);
  // two smaller trees
  o = p-vec3(1.95,.08,-.85);
  put(box(o-vec3(0.,.2,0.), vec3(.016,.2,.016)), WOOD, 1.);
  c = min(blob(o,vec3(0.,.5,0.),vec3(.24,.16,.24)), min(blob(o,vec3(.12,.42,.06),vec3(.16,.1,.16)), blob(o,vec3(-.1,.58,-.08),vec3(.15,.09,.15))));
  put(c + .018*ripple(o,42.), PLANT, 1.);
  o = p-vec3(-2.5,0.,-1.2);
  put(box(o-vec3(0.,.3,0.), vec3(.018,.3,.018)), WOOD, 1.);
  c = min(blob(o,vec3(0.,.74,0.),vec3(.3,.2,.28)), blob(o,vec3(.12,.62,.1),vec3(.2,.12,.18)));
  put(c + .02*ripple(o,40.), PLANT, 1.);
  // shrubs along the front
  o = p-vec3(0.,0.,1.86);
  c = min(min(blob(o,vec3(.35,.05,0.),vec3(.2,.1,.12)), blob(o,vec3(.8,.045,.03),vec3(.17,.09,.11))),
          min(blob(o,vec3(1.3,.05,-.01),vec3(.22,.1,.12)), blob(o,vec3(1.85,.04,.02),vec3(.16,.08,.1))));
  put(c + .012*ripple(p,72.), PLANT, 1.);
}

float scene(vec3 p){
  house(p); houseOnly = D;
  if(p.y < D){ D = p.y; M = GRASS; E = 1.; }
  return D;
}
vec3 normalAt(vec3 p){
  vec2 h = vec2(.0012,-.0012);
  return normalize(h.xyy*scene(p+h.xyy)+h.yyx*scene(p+h.yyx)+h.yxy*scene(p+h.yxy)+h.xxx*scene(p+h.xxx));
}
float shadow(vec3 p, vec3 l){
  float r = 1., t = .02;
  for(int i=0;i<44;i++){
    house(p+l*t);
    r = min(r, 9.*D/t);
    t += clamp(D,.012,.2);
    if(r < .002 || t > 7.) break;
  }
  return clamp(r,0.,1.);
}
float occlusion(vec3 p, vec3 n){
  float o = 0., w = 1.;
  for(int i=1;i<5;i++){ float h = .05*float(i); o += (h-scene(p+n*h))*w; w *= .6; }
  return clamp(1.-1.8*o,0.,1.);
}
// The drawing sweeps diagonally across the building
float drawn(vec3 p){
  float front = mix(-1.6,2.2,uSketch);
  return 1.-smoothstep(front-.12, front+.02, dot(p,vec3(.42,.9,-.32)));
}

vec3 lawn(vec3 p, vec3 warm, float sh, float ao){
  float far = smoothstep(1.9,6.5,length(p.xz));
  vec3 g = mix(BG*mix(vec3(1.),warm,.6), GROUND, (1.-far)*.35);
  vec2 q = abs(p.xz-vec2(0.,.25))-vec2(2.85,2.05);
  float r = length(max(q,0.))+min(max(q.x,q.y),0.)-.35;
  float n = cloud(p.xz*2.6);
  vec3 grass = LEAF*mix(1.2,.92,cloud(p.xz*11.));
  grass = mix(grass,GROUND,.3)*mix(vec3(1.),warm,.5);
  g = mix(g, grass, uMat*(1.-smoothstep(-.02,.07,r+(n-.5)*.16)));
  float slabs = (1.-smoothstep(.17,.2,abs(p.x+.95)))*step(1.82,p.z)*(1.-smoothstep(2.55,2.9,p.z+(n-.5)*.25))*step(.14,fract(p.z*3.3));
  g = mix(g, CONCRETE*.92*mix(vec3(1.),warm,.5), slabs*uMat);
  g *= mix(vec3(1.), mix(vec3(1.),SHADE*2.4,.55), (1.-sh)*(1.-far)*.55);
  return mix(BG, g*mix(1.,ao,1.-far), uSolid);
}

vec3 finish(vec3 p){
  if(M == PLASTER) return CONCRETE*1.02;
  if(M == STONE) return CONCRETE*.86*(.97+.03*smoothstep(.3,.7,fract(p.y*16.)));
  if(M == WOOD) return TIMBER*(.9+.1*step(.5,fract(p.x*22.)));
  if(M == PANE) return GLASS;
  if(M == POOL) return WATER;
  if(M == PLANT) return LEAF*(.82+.18*ripple(p,40.));
  return SHADE*1.5;
}

void main(){
  vec2 uv = (gl_FragCoord.xy*2.-uRes)/uRes.y - vec2(uShift,-uShiftY);
  float turn = mix(.62,.98,uCam), away = 5.4/uZoom;
  vec3 eye = vec3(sin(turn)*away, 2.35/uZoom+.25, cos(turn)*away);
  vec3 fw = normalize(vec3(.15,.48,.15)-eye), rt = normalize(cross(fw,vec3(0.,1.,0.))), up = cross(rt,fw);
  vec3 ray = normalize(uv.x*rt+uv.y*up+2.*fw);
  float px = 2./uRes.y, t = .3, close = 1e3, closeT = 0.;
  bool hit = false;
  for(int i=0;i<130;i++){
    float d = scene(eye+ray*t);
    if(houseOnly < close){ close = houseOnly; closeT = t; }
    if(d < .0008){ hit = true; break; }
    t += d;
    if(t > 18.) break;
  }
  vec3 col = BG; float line = 0.; float mat = GRASS;
  if(hit){
    vec3 p = eye+ray*t; mat = M; float edge = E;
    vec3 surface = finish(p);
    vec3 n = normalAt(p);
    if(mat == POOL) n = normalize(n+uMat*vec3(.035*sin(p.x*31.+p.z*11.),0.,.035*sin(p.z*37.-p.x*9.)));
    float az = mix(-1.15,1.2,uSun), el = mix(.85,.36,uSun);
    vec3 L = vec3(cos(el)*sin(az), sin(el), cos(el)*cos(az));
    vec3 light = mix(vec3(1.,.98,.94), SUN, smoothstep(.35,1.,uSun));
    vec3 warm = mix(vec3(1.),light,.35*uSun);
    float dif = max(dot(n,L),0.);
    float sh = (dif > 0. && uSolid > .001) ? shadow(p+n*.004,L) : 1.;
    float ao = occlusion(p,n);
    vec3 c;
    if(mat == GRASS) c = lawn(p,warm,sh,ao);
    else {
      vec3 base = mix(vec3(.94,.925,.9), surface, uMat);
      c = base*(.62*(.6+.4*n.y)*ao*mix(BG,vec3(1.),.5)+.62*dif*sh*light);
      c *= mix(vec3(1.), mix(vec3(1.),SHADE*2.2,.5), (1.-sh*dif)*.22);
      float fres = pow(1.-clamp(-dot(n,ray),0.,1.),4.);
      if(mat == PANE || mat == POOL){
        c = mix(c, mix(BG*1.08,light,.25*uSun), mix(.18,.75,fres)*uMat);
        c += light*pow(max(dot(n,normalize(L-ray)),0.),90.)*sh*.8*uMat;
      }
      if(mat == PANE){
        float room = (.75+.25*sin(p.x*7.+1.3))*(.86+.14*smoothstep(.35,.65,fract(p.x*9.)))*clamp(1.32-p.y*.9,.7,1.3);
        c = mix(c, GLOW*1.35*room, uGlow*.85*uMat);
      }
      if(mat == POOL){
        c = mix(c, mix(WATER*1.25,light*.95,.18), .35*uMat*(.6+.4*fres));
        c += GLOW*.125*uGlow*uMat;
      }
      c = mix(BG,c,uSolid);
      float w = px*t*.9;
      line = (1.-smoothstep(w*.5,w*1.3,edge))*drawn(p);
    }
    col = mix(c, BG, smoothstep(9.,17.,t));
  }
  if(!hit || mat == GRASS){
    float w = px*closeT*1.1;
    line = max(line, (1.-smoothstep(w*.4,w*1.4,close))*drawn(eye+ray*closeT));
  }
  float grain = .78+.22*rnd(floor(gl_FragCoord.xy*.5));
  col = mix(col, INK, line*grain*.85*mix(1.,.12,uSolid)*(1.-uMat));
  col = mix(col, col*col*(3.-2.*col), .22*uMat);
  gl_FragColor = vec4(pow(col,vec3(.96)),1.);
}`;
