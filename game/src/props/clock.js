import {group,disc,ring,box,face,hot} from '../engine/shapes.js'
import {paint,ink,stroke} from '../materials/canvas.js'
import {weather} from '../materials/weathering.js'
export function stoppedClock(p,x,y){
    const o=hot(group(p,x,y,12),'clock','Stopped clock',124)
    disc(o,0,0,0,44,20,'black',64)
    ring(o,0,0,11,40,4,'brass')
    face(o,0,0,12,37,paint(512,512,(c,w,h)=>{
        c.fillStyle='#fff4ce'
        c.fillRect(0,0,w,h)
        for(let i=1;i<=60;i++){
            c.save()
            c.translate(256,256)
            c.rotate(i*Math.PI/30)
            stroke(c,0,-250,0,i%5?-235:-218,'#152228',i%5?3:8)
            c.restore()
            const a=i*Math.PI/30
            if(!(i%5)) ink(c,i/5,256+181*Math.sin(a),257-181*Math.cos(a),60,'#101921','Mono')
        }
        ink(c,'QUARTZ',256,350,22)
        weather(c,w,h)
    }),true)
    for(const [angle,length,width,m] of [[3.333*Math.PI/6,21,4.7,'black'],[Math.PI*2/3,30,2.3,'black'],[5.2,32,1,'red']]){
        const hand=group(o,0,0,14)
        hand.rotation.z=-angle
        box(hand,0,length/2,0,width,length,.8,m)
    }
    disc(o,0,0,15,3,2,'brass')
    return o
}
