import {group,box,sign,disc,bolts,hot,pipe} from '../engine/shapes.js'
import {glow} from '../materials/palette.js'
import {frequencyWheel} from './dial.js'
import {vuMeter} from './meter.js'
export function receiver(p){
    const o=hot(group(p,0,151,48),'radio','Tune & transmit',235)
    box(o,0,0,0,243,111,66,'wood',6)
    box(o,0,0,33,236,104,7,'black',4)
    box(o,0,0,37,226,96,4,'blue',4)
    bolts(o,0,0,40,216,87,2)
    const knob=frequencyWheel(o,0,0,42)
    for(const s of [-1,1]){
        vuMeter(o,s*72,22,40)
        for(let i=0;i<4;i++) box(o,s*72,1-i*3,40,56,1.8,2,'black')
        for(let i=-1;i<=1;i++){
            const x=s*72+i*21
            disc(o,x,-26,44,9,10,'black')
            disc(o,x,-26,50,6,2,'tin')
            box(o,x,-22,52,1.5,6,1,'black')
        }
        pipe(o,[[s*105,30,39],[s*105,27,51],[s*105,-27,51],[s*105,-30,39]],2.3,'tin')
        disc(o,s*44,36,40,3,4,glow(s>0?'#ff4723':'#ffed93'))
    }
    sign(o,0,51,39,86,12,'MAYDAY • 03','#242b2a','#ffd98b','Mono',true)
    return frequency=>knob.rotation.z=(2182-frequency)*.1
}
