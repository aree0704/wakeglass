import {group,box,sign,disc,ring,hot} from '../engine/shapes.js'
import {keypad} from './keypad.js'
import {glow} from '../materials/palette.js'
import {enamel} from '../materials/enameledPlate.js'
export function relayCabinet(p){
    const o=hot(group(p,285,119,40),'cabinet','Relay cabinet',252)
    box(o,0,0,0,151,185,80,'red',5)
    box(o,0,0,41,140,170,4,'black',4)
    const door=group(o,69,0,44)
    box(door,-69,0,0,136,166,8,'red',4)
    for(const s of [-1,1]){
        box(door,0,48*s,4,10,34,9,'tin',2)
        box(o,54*s,-105,0,22,30,62,'iron')
    }
    enamel(door,-69,62,4.3,94,20,'RELAY / 02')
    keypad(door,-88,-5,9)
    ring(door,-34,-4,16,16,3,'tin')
    disc(door,-34,-4,10,6,14,'brass')
    for(let i=0;i<3;i++){
        const a=group(door,-34,-4,16)
        a.rotation.z=i*Math.PI*2/3
        box(a,0,8,0,4,16,4,'iron')
    }
    for(let i=-1;i<=1;i++) box(door,-69+i*33,-69,5,28,4,3,'rubber')
    const light=disc(door,-34,29,6,5,4,glow('#ff371a'))
    return open=>{
        door.rotation.y=open?.76:0
        light.material.color.set(open?'#6eff96':'#ff371a')
    }
}
