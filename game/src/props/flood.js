import * as T from '../../vendor/three.module.min.js'
import {stageOf,shorted} from '../sea/stages.js'
import {tideMarks} from '../sea/tideMarks.js'
import {group,box,panel,disc,hot,mount} from '../engine/shapes.js'
import {paint,ink,stroke} from '../materials/canvas.js'
import {glow} from '../materials/palette.js'
export function risingWater(scene,front,index){
    const plane=scene.userData.sea=new T.Vector3(-1,0,0)
    const change=index===0?radioEffects(front):null
    const clues=index?tideMarks(front,index):[]
    return (s,t,swing)=>{
        const stage=stageOf(s)
        const extra=index===2?13:index===1?6:0
        const level=[0,19,42,63][stage]
        const height=stage?level+extra:-1
        const list=[0,.033,.086,.1][stage]
        plane.set(height,list+Math.sin(t*.75)*.014,t)
        if(change) change(s,t,plane,swing)
        clues.forEach((mark,i)=>mark.visible=s.journal.includes('sea'+index+'-'+i))
    }
}
function radioEffects(front){
    const page=group(front,-282,0,110)
    const leaf=panel(page,0,0,0,61,45,paint(240,180,(c,w,h)=>{
        c.fillStyle='#ffe3a4'
        c.fillRect(0,0,w,h)
        for(let i=1;i<7;i++) stroke(c,10,i*23,226,i*23,'#867c6e')
        ink(c,'East first',118,75,48,'#522618','Hand')
        ink(c,'M. Vale',110,132,32,'#603825','Hand')
    }),true)
    leaf.rotation.x=-1.25
    const map=hot(group(front,237,271,21),'bearing','Lamp chart')
    map.rotation.z=-.09
    box(map,0,0,0,61,65,4,'aged',2)
    panel(map,0,0,3,58,62,paint(240,320,(c,w,h)=>{
        c.fillStyle='#cfba86'
        c.fillRect(0,0,w,h)
        for(let i=0;i<15;i++){
            stroke(c,i*20,0,i*20,h,'#7a684786')
            stroke(c,0,i*22,w,i*22,'#7a684786')
        }
        for(let i=0;i<16;i++) stroke(c,0,i*20,43+20*Math.cos(i),i*20,'#64827d',20)
        ink(c,'TIDE',130,56,45)
        ink(c,'03.20',138,261,41)
    }))
    const mark=panel(map,0,0,4,56,22,paint(240,90,c=>{
        c.fillStyle='#ffdd80'
        c.fillRect(0,0,240,90)
        ink(c,'E → W',120,47,68,'#ad3218','Hand')
    }),true)
    disc(map,0,29,6,3,4,'red')
    const beam=mount(front,new T.SpotLight(0xffbb59,510000,620,.127,.74),-202,306,130)
    mount(front,beam.target,237,271,15)
    const bulb=disc(front,263,94,98,6,4,glow('#f4431b'))
    const spark=mount(front,new T.PointLight(0xff2201,0,185),282,93,134)
    return (s,t,plane,swing)=>{
        page.visible=!!s.flags.scrap&&!s.flags.watch
        page.position.x=-292+Math.sin(t)*8
        page.position.y=plane.x+page.position.x*plane.y+5+Math.sin(2*t)
        page.rotation.y=.32+.13*Math.sin(t)
        page.rotation.z=plane.y
        mark.visible=beam.visible=stageOf(s)>=2
        beam.position.x=swing.position.x+Math.sin(swing.rotation.z)*69
        beam.target.position.y=271+Math.sin(t*1.5)*17
        bulb.visible=shorted(s)
        const lit=Math.sin(t*23)+Math.sin(t*43)>-.3
        bulb.material.color.set(lit?'#ff4211':'#76110a')
        spark.intensity=bulb.visible&&lit?22000:0
    }
}
