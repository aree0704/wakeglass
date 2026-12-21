import * as T from '../../vendor/three.module.min.js'
import {RoundedBoxGeometry} from '../../vendor/three-addons/geometries/RoundedBoxGeometry.js'
import {finish,printed} from '../materials/palette.js'
import {paint,ink} from '../materials/canvas.js'
export function mount(p,obj,x,y,z){
    p.add(obj)
    obj.position.set(x,y,z)
    return obj
}
export function group(p,x=0,y=0,z=0){
    return mount(p,new T.Group(),x,y,z)
}
export function mesh(p,geometry,m,x,y,z){
    const o=new T.Mesh(geometry,finish(m))
    o.castShadow=o.receiveShadow=!o.material.isMeshBasicMaterial
    return mount(p,o,x,y,z)
}
const cube=new T.BoxGeometry()
const plane=new T.PlaneGeometry()
export function box(p,x,y,z,w,h,d,m,r=0){
    const shape=r?new RoundedBoxGeometry(w,h,d,1,r):cube
    const o=mesh(p,shape,m,x,y,z)
    if(!r) o.scale.set(w,h,d)
    return o
}
export function panel(p,x,y,z,w,h,map,lit=false){
    const o=mesh(p,plane,map.isTexture?printed(map,lit):map,x,y,z)
    o.scale.set(w,h,1)
    o.castShadow=false
    return o
}
export function cylinder(p,x,y,z,r,h,m,top=r,n=32){
    return mesh(p,new T.CylinderGeometry(top,r,h,n),m,x,y,z)
}
export function disc(p,x,y,z,r,d,m,n){
    const o=cylinder(p,x,y,z,r,d,m,r,n)
    o.rotation.x=Math.PI/2
    return o
}
export function ring(p,x,y,z,r,t,m){
    return mesh(p,new T.TorusGeometry(r,t,10,64),m,x,y,z)
}
export function pipe(p,points,r,m,segments=32){
    const curve=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)))
    return mesh(p,new T.TubeGeometry(curve,segments,r,8),m,0,0,0)
}
export function face(p,x,y,z,r,map,lit=false){
    return mesh(p,new T.CircleGeometry(r,80),printed(map,lit),x,y,z)
}
export function sign(p,x,y,z,w,h,t,bg='#172324',fg='#ffedbc',font='Type',lit=false){
    const map=paint(512,Math.ceil(512*h/w),(c,a,b)=>{
        c.fillStyle=bg
        c.fillRect(0,0,a,b)
        c.strokeStyle=fg
        c.lineWidth=3
        c.strokeRect(6,6,a-12,b-12)
        ink(c,t,a/2,b*.55,Math.min(b*.72,a*1.48/t.length),fg,font)
    })
    return panel(p,x,y,z,w,h,map,lit)
}
export function hot(o,id,label,distance=170){
    o.userData.target={id,label,distance}
    return o
}
export function bolts(p,x,y,z,w,h,r=1.3){
    for(const u of [-1,1])for(const v of [-1,1])
        disc(p,x+w*u/2,y+h*v/2,z,r,1.5,'tin',6)
}
