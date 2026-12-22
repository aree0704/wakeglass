import {ambientContact} from './contact.js'
import {seaSurface} from '../sea/surface.js'
export const grade=`
uniform sampler2D image;
uniform sampler2D outlines;
uniform sampler2D depthMap;
uniform vec2 texel;
uniform float highContrast;
uniform bool hovered;
varying vec2 uv0;
`+ambientContact+`
float mask(vec2 offset){
    return texture2D(outlines,uv0+texel*offset).r;
}
// Resolve the inside and outside edges independently so the narrow gold
// stroke can run along shallow curves without snapping to a pixel grid.
float hoverLight(){
    float radius=3.3+3.*highContrast;
    float inner=.4*mask(vec2(0.));
    float stroke=0.;
    float halo=0.;
    for(int i=0;i<12;i++){
        float a=(float(i)+.25)*.5235988;
        vec2 dir=vec2(cos(a),sin(a));
        inner+=mask(dir*1.05)*.05;
        stroke+=mask(dir*radius)/12.;
        halo+=mask(dir*(radius+2.3))/12.;
    }
    float line=smoothstep(.018,.31,stroke);
    float glow=.22*smoothstep(.01,.36,halo);
    return mix(glow,1.,line)*(1.-smoothstep(.06,.9,inner));
}
vec3 colorAt(vec2 uv){
    return texture2D(image,uv).rgb;
}
`+seaSurface+`
void main(){
    vec3 center=colorAt(uv0);
    vec3 bloom=vec3(0.);
    vec3 mean=vec3(0.);
    for(int i=0;i<8;i++){
        float a=float(i)*.785398;
        vec2 dir=vec2(cos(a),sin(a));
        mean+=colorAt(uv0+dir*texel*.88)*.125;
        bloom+=max(vec3(0.),colorAt(uv0+dir*texel*5.)-.77)*.042;
        bloom+=max(vec3(0.),colorAt(uv0+dir*texel*12.)-.77)*.024;
    }
    vec3 col=flood(mix(center,mean,.25)*contact(uv0)+bloom);
    col*=1.0-.95*pow(length(uv0-.5),2.);
    col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14);
    col=pow(max(vec3(0.),col),vec3(.49));
    col+=.035*(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.54)-.5);
    if(hovered){
        vec3 highlight=mix(vec3(1.,.83,.39),vec3(.19,1.,1.),highContrast);
        col=mix(col,highlight,hoverLight());
    }
    gl_FragColor=vec4(col,1.);
}
`
