export const ambientContact=`
float depthAt(vec2 uv) {
    float z = texture2D(depthMap,uv).x;
    return 2.0 * 1600.0 / (1600.0 - z * 1598.0);
}
float contact(vec2 uv) {
    float z = depthAt(uv);
    float sum = 0.;
    vec2 stepUV = texel * clamp(5300.0 / z,4.,30.);
    for(int i=0;i<12;i++){
        float a=float(i)*2.4;
        vec2 delta=vec2(sin(a),cos(a))*stepUV*(.22+.075*float(i));
        float d=z-depthAt(uv+delta);
        sum+=smoothstep(.7,4.,d)*(1.-smoothstep(6.,40.,d));
    }
    return 1.-.047*sum;
}
`
