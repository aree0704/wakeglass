import {group,sign,box,disc} from '../engine/shapes.js'
import {glow} from '../materials/palette.js'
export function tideMarks(front,room){
    if(room===1){
        const east=sign(front,-274,242,19,134,25,'PASS → EAST','#153330','#ace9ce','Mono',true)
        const bell=sign(front,275,240,18,126,25,'BELL • 3 fm','#13424b','#a9f5ef','Mono',true)
        const line=sign(front,0,85,146,133,18,'← PORT FLARES','#6d3018','#ffe6ae','Mono',true)
        return [east,bell,line]
    }
    const oil=group(front,-112,91,124)
    for(let i=0;i<11;i++){
        const bead=disc(oil,Math.sin(i*18)*32,Math.cos(i)*8,0,2+i%4,2,'black')
        bead.scale.z=1.65
    }
    const prints=group(front,-178,102,72)
    for(let i=0;i<4;i++){
        const boot=group(prints,75-i*19,0,i%2?13:-3)
        box(boot,0,0,0,12,1.5,9,'rubber',.7)
        box(boot,11,0,0,5,1.5,8,'rubber',.7)
        boot.rotation.y=i%2?.15:-.18
    }
    const stripe=group(front,-311,185,135)
    box(stripe,0,0,0,49,5,3,glow('#ff2709'))
    sign(stripe,0,14,0,47,17,'4 L','#912317','#ffeac6','Mono',true)
    return [oil,prints,stripe]
}
