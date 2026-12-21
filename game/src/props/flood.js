import {group,box,panel} from '../engine/shapes.js'
import {random as r} from '../engine/random.js'
import {paint,stroke} from '../materials/canvas.js'
import {printed} from '../materials/palette.js'
export function risingWater(p){
    const surface=paint(720,720,(c,w,h)=>{
        c.fillStyle='#284640'
        c.fillRect(0,0,w,h)
        for(let i=0;i<2500;i++){
            const x=r(0,w),y=r(0,h)
            stroke(c,x,y,x+r(2,50),y+r(-4,4),i%2?'#def9da61':'#00141e88',r(.3,2))
        }
    })
    const mat=printed(surface)
    mat.roughness=.13
    mat.metalness=.56
    const water=panel(p,0,20,475,820,950,mat)
    water.rotation.x=-Math.PI/2
    return (open,t)=>{
        water.visible=!open
        water.position.y=19+Math.sin(t*2.25)*2
        water.rotation.y=.016*Math.sin(t)
    }
}
