import {group,box,disc,sign,hot,ring} from '../engine/shapes.js'
import {handwheel} from './conduits.js'
export function raftWinch(p){
    const o=hot(group(p,274,121,60),'raft','Liferaft winch',225)
    box(o,0,-16,0,147,212,105,'orange',6)
    disc(o,0,9,53,57,15,'black',64)
    ring(o,0,9,64,51,4,'brass')
    for(let i=0;i<8;i++){
        const a=group(o,0,9,66)
        a.rotation.z=i*Math.PI/4
        box(a,0,42,0,9,19,8,'tin')
    }
    handwheel(o,0,9,69,'ivory')
    sign(o,0,-69,54,121,25,'03 / RAFT')
}
