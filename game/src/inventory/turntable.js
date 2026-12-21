import * as T from '../../vendor/three.module.min.js'
import {model} from './model.js'
export function turntable(env){
    const scene=new T.Scene()
    scene.add(new T.HemisphereLight(0xffffff,0xffccaa,2))
    const key=new T.DirectionalLight('#ffecd2',3)
    key.position.set(4,5,8)
    scene.add(key)
    const camera=new T.PerspectiveCamera(39,2,1,180)
    camera.position.z=69
    const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
    renderer.setSize(440,220,false)
    const canvas=renderer.domElement
    const objects={}
    let active,drag=false
    const draw=()=>renderer.render(scene,camera)
    canvas.onpointerdown=e=>{
        drag=true
        canvas.setPointerCapture(e.pointerId)
    }
    canvas.onpointermove=e=>{
        if(!drag) return
        active.rotation.y+=e.movementX*.025
        active.rotation.x+=e.movementY*.025
        draw()
    }
    canvas.onlostpointercapture=()=>drag=false
    return (el,id)=>{
        active?.removeFromParent()
        active=objects[id]??=model(scene,id)
        scene.add(active)
        active.rotation.y=-.4
        active.rotation.x=.23
        el.append(canvas)
        draw()
    }
}
