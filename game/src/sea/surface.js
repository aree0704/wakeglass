// Reconstruct a view ray and intersect the free surface in hull coordinates.
// The hull lists around its long axis. At positive x the sea reaches higher.
export const seaSurface=`
uniform mat4 deckFromView;
uniform mat4 clipFromDeck;
uniform vec3 sea;
float waveNoise(vec2 p){
    vec2 cell=floor(p);
    vec2 f=fract(p);
    f=f*f*(3.-2.*f);
    float k=dot(cell,vec2(1.,113.));
    vec4 h=fract(sin(k+vec4(0.,1.,113.,114.))*43758.54);
    return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);
}
float swell(vec2 p){
    float t=sea.z;
    float wind=waveNoise(p*.054+vec2(t*.28,-t*.48));
    float chop=waveNoise(p*vec2(.038,.22)+vec2(-t*.23,t*.67)+wind*1.45);
    float broad=sin(p.y*.137+p.x*.03+t*1.7+2.4*wind);
    float crossing=sin(dot(p,vec2(.14,-.27))-t*2.1+chop*2.);
    return .47*broad+.21*crossing+chop*.88-.28;
}
float glitter(vec3 p,vec3 ray,vec3 lamp){
    vec3 direction=normalize(lamp-p);
    float spec=max(0.,dot(direction,ray));
    return pow(spec,38.)*.42+pow(spec,210.)*2.2;
}
float streak(vec3 p,vec3 eye,vec3 lamp,float width){
    vec2 delta=lamp.xz-eye.xz;
    float k=dot(p.xz-eye.xz,delta)/max(1.,dot(delta,delta));
    float miss=distance(p.xz,eye.xz+k*delta);
    return smoothstep(.15,.6,k)*(1.-smoothstep(1.05,1.35,k))*exp(-miss*miss/(width*width));
}
const vec2 viewSpan=vec2(1.5460,.86962);
vec3 hullRay(vec2 uv){
    return mat3(deckFromView)*vec3((uv-.5)*viewSpan,-1.);
}
float immersion(vec2 offset,float height){
    vec2 uv=uv0+offset*texel;
    vec3 ray=hullRay(uv);
    return (ray.x*sea.y-ray.y)*depthAt(uv)-height;
}
// Filter fractional coverage instead of averaging distances across drawers.
// One deep background tap can then contribute at most an eighth of a pixel.
float wetEdge(float depth,float height){
    float coverage=.5*smoothstep(0.,4.2,depth);
    for(int i=0;i<4;i++){
        vec2 stepUV=vec2(i==0?1.:i==1?-1.:0.,i==2?1.:i==3?-1.:0.);
        coverage+=.125*smoothstep(0.,4.2,immersion(stepUV,height));
    }
    return coverage;
}
vec3 flood(vec3 dry){
    if(sea.x<0.) return dry;
    vec3 eye=deckFromView[3].xyz;
    vec3 ray=hullRay(uv0);
    float descent=ray.x*sea.y-ray.y;
    if(descent<.001) return dry;
    float freeboard=eye.y-sea.x-eye.x*sea.y;
    float dist=freeboard/descent;
    float solid=depthAt(uv0);
    if(dist<0.||dist>solid+16.) return dry;
    vec3 p=eye+ray*dist;
    float wave=swell(p.xz);
    float depth=(solid-dist)*descent+wave*1.6;
    float wet=wetEdge(depth,freeboard-wave*1.6);
    if(wet<.001) return dry;
    vec2 slope=vec2(swell(p.xz+vec2(1.,0.)),swell(p.xz+vec2(0.,1.)))-wave;
    vec3 normal=normalize(vec3(-sea.y-slope.x*1.12,1.,-slope.y*.71));
    vec3 reflected=reflect(normalize(ray),normal);
    float range=clamp(p.z/max(.1,-reflected.z),45.,640.);
    vec4 projected=clipFromDeck*vec4(p+reflected*range,1.);
    vec2 uv=clamp(projected.xy/projected.w*.5+.5,.003,.997);
    vec3 mirror=min(vec3(1.4),colorAt(uv));
    vec3 glass=colorAt(clamp(uv0+slope*.029*wet,.0,1.));
    vec3 brine=mix(vec3(.004,.021,.036),vec3(.015,.154,.151),clamp(wave*.54+.38,0.,1.));
    vec3 result=mix(glass,brine,.28+.58*smoothstep(.1,24.,depth));
    result+=mirror*vec3(.21,.3,.34);
    vec3 bulb=vec3(-202.+sin(sea.z*1.5)*7.,291.,132.);
    vec3 west=vec3(-126.,272.,20.);
    vec3 east=vec3(126.,272.,20.);
    vec3 red=vec3(305.,261.,59.);
    float flicker=smoothstep(.02,.21,slope.y)*.8+.09;
    float light=glitter(p,reflected,bulb)+streak(p,eye,bulb,33.)*flicker;
    float windows=glitter(p,reflected,west)+glitter(p,reflected,east);
    windows+=(streak(p,eye,west,29.)+streak(p,eye,east,33.))*flicker*.51;
    result+=vec3(1.25,.59,.095)*light;
    result+=vec3(.22,.85,1.)*windows*.77;
    result+=vec3(1.,.09,.008)*(glitter(p,reflected,red)*.8+streak(p,eye,red,19.)*flicker*.44);
    float froth=waveNoise(p.xz*.54);
    float patches=waveNoise(p.xz*.085+vec2(sea.z*.21,wave*.45));
    float foam=smoothstep(.5,.78,patches)*froth*(1.-smoothstep(1.4,4.5,depth));
    result+=vec3(.6,.96,.95)*(.24*foam+smoothstep(.84,1.22,wave)*froth*.27);
    return mix(dry,result,wet);
}
`
