import * as T from '../../vendor/three.module.min.js'
import {RoomEnvironment} from '../../vendor/three-addons/environments/RoomEnvironment.js'
import {mount} from '../engine/shapes.js'
export function environment(renderer){
    const pmrem=new T.PMREMGenerator(renderer)
    const room=new RoomEnvironment()
    const map=pmrem.fromScene(room,.04)
    room.dispose()
    pmrem.dispose()
    return map.texture
}
export function point(p,x,y,z,color,power,distance){
    return mount(p,new T.PointLight(color,power,distance,2),x,y,z)
}
export function hangLights(scene,env,accent){
    scene.environment=env
    scene.environmentIntensity=.4
    scene.add(new T.HemisphereLight(0xc5f6ff,0x796353,.67))
    const lamp=point(scene,-96,295,192,0xffae50,74000,650)
    lamp.castShadow=true
    lamp.shadow.mapSize.set(1024,1024)
    lamp.shadow.camera.near=8
    lamp.shadow.camera.far=650
    lamp.shadow.bias=-.00035
    lamp.shadow.normalBias=1.1
    lamp.shadow.autoUpdate=false
    lamp.shadow.needsUpdate=true
    const storm=point(scene,113,263,76,accent,38000,450)
    point(scene,-135,255,75,0x5affff,26000,340)
    point(scene,305,270,55,0xff1b05,34000,260)
    point(scene,-145,148,104,0xffab3c,12800,260)
    if(accent===0x47ffff){
        const desk=mount(scene,new T.SpotLight(0xffaa36,42000,215,.94,.65),-132,150,97)
        mount(scene,desk.target,-103,95,114)
        point(scene,2,295,80,0xffda88,5500,164)
        point(scene,0,95,312,0x63a9bc,42000,530)
    }
    point(scene,0,235,715,accent,125000,600)
    return {lamp,storm}
}
