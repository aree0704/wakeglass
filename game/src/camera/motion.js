import * as T from '../../vendor/three.module.min.js'
import {viewpoint} from './position.js'
import {stageHeight} from '../engine/resolution.js'
export function helm(fixedAspect){
    const aspect=()=>fixedAspect??1280/stageHeight()
    const camera=new T.PerspectiveCamera(47,aspect(),2,1600)
    let last=viewpoint(0),next=last,time=1
    let yaw=last.yaw,pitch=last.pitch
    function move(wall,target,instant,room){
        last={position:camera.position.clone(),yaw,pitch}
        next=viewpoint(wall,target,room)
        time=instant?1:0
    }
    function step(dt,t){
        const ratio=aspect()
        if(camera.aspect!==ratio){
            camera.aspect=ratio
            camera.updateProjectionMatrix()
        }
        time=Math.min(1,time+dt*1.55)
        const k=1+(time-1)**2*(1.53*time-1)
        camera.position.lerpVectors(last.position,next.position,k)
        yaw=last.yaw+(next.yaw-last.yaw)*k
        pitch=last.pitch+(next.pitch-last.pitch)*k
        camera.rotation.set(
            pitch+.002*Math.sin(t),
            yaw,
            Math.sin(t*.75)*.013,'YXZ')
        camera.updateMatrixWorld()
    }
    return {camera,move,step,busy:()=>time<1}
}
