import {group,box,sign,hot,cylinder} from '../engine/shapes.js'
export function signalFlags(p){
    const o=hot(group(p,0,57,116),'hoist','Signal hoist',210)
    box(o,0,-14,0,208,80,53,'blue',3)
    for(let i=0;i<4;i++){
        const x=(i-1.5)*42
        cylinder(o,x-17,42,0,2,64,'brass')
        box(o,x,53,0,34,28,3,['red','blue','#fda620','ivory'][i])
    }
    sign(o,0,2,27,126,20,'03 / SIGNALS')
}
