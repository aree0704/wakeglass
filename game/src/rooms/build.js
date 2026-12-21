import {fitSides} from './sideWalls.js'
import {cargoHold} from './cargo.js'
import {chartRoom} from './chart.js'
import * as T from '../../vendor/three.module.min.js'
import {ferryHull} from './hull.js'
import {radioRoom} from './radio.js'
import {pendant} from '../props/lamp.js'
import {porthole} from '../props/porthole.js'
import {hangLights} from '../lighting/fixtures.js'
import {handwheel} from '../props/conduits.js'
import {risingWater} from '../props/flood.js'
export function buildRoom(index,env){
    const scene=new T.Scene()
    const walls=ferryHull(scene)
    const skies=index===0?[
        porthole(walls[0],-126,272,0),
        porthole(walls[0],126,272,1)
    ]:[porthole(walls[0],-275,279,0,.76),porthole(walls[0],275,279,1,.76)]
    for(let i=1;i<=3;i++){
        for(let s of [-1,1]){
            skies.push(porthole(walls[i],238*s,236,i,.82))
            handwheel(walls[i],s*355,131,29)
        }
    }
    fitSides(walls,index)
    const swing=pendant(walls[0],-202,367,132)
    const {lamp,storm}=hangLights(scene,env,index===1?0x4485ff:index===2?0xff6120:0x47ffff)
    if(index===1) lamp.color.set(0xabc6ff)
    if(index===2) lamp.color.set(0xff8938)
    const animate=[radioRoom,chartRoom,cargoHold][index](walls)
    const flood=risingWater(scene,walls[0],index)
    const targets={}
    scene.traverse(o=>{
        if(o.userData.target) targets[o.userData.target.id]??=o
    })
    function update(s,t,flash){
        animate(s,t)
        swing.rotation.z=Math.sin(t*1.5)*.105
        flood(s,t,swing)
        for(const sky of skies) sky(flash)
        storm.intensity=flash?85000:22000
    }
    return {scene,targets,update,lamp}
}
