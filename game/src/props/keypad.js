import {group,box,sign,bolts} from '../engine/shapes.js'
import {glow} from '../materials/palette.js'
export function keypad(p,x,y,z){
    const o=group(p,x,y,z)
    box(o,0,0,0,65,97,12,'black',5)
    box(o,0,0,6,61,93,4,'aged',4)
    box(o,0,-2,9,54,85,3,'rubber',3)
    bolts(o,0,0,9,54,85)
    for(let i=0;i<12;i++){
        const u=(i%3-1)*16,v=10-Math.floor(i/3)*14
        const accent=i===9||i===11
        box(o,u,v,12,14,12,6,accent?'red':'ivory',1.6)
        sign(o,u,v,15.1,12,10,'123456789C0↵'[i],accent?'#b73919':'#eddfb6',accent?'white':'#131618','Mono',true)
    }
    box(o,0,29,11,50,17,2,glow('#bc501f'))
    sign(o,0,29,13,48,15,'_ _ _ _','#360f05','#ff9955','Mono',true)
}
