import * as T from '../../vendor/three.module.min.js'
import {mesh,box,group} from '../engine/shapes.js'
export function buoy(p){
    const head=group(p)
    head.rotation.z=-.16
    const ball=(x,y,z,w,h,d,m)=>{
        const shape=mesh(head,new T.SphereGeometry(1,28,18),m,x,y,z)
        shape.scale.set(w,h,d)
        return shape
    }
    ball(0,0,0,18,17,16,'#b4713b')
    for(let s of [-1,1]){
        ball(16*s,3,1,7,15,8,'#532f20').rotation.z=.39*s
        ball(7*s,2,13,3,3,3,'black')
        ball(7*s+1,3,15,.9,.9,.9,'#ffffff')
        ball(s*4,-6,14,7,6,6,'#e6c09a')
    }
    ball(0,-3,19,4,3,3,'black')
    ball(0,-14,0,13,4,11,'red')
    box(head,0,-17,11,6,6,2,'brass',1)
}
