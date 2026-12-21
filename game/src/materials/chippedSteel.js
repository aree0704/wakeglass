import {paint} from './canvas.js'
import {random as r} from '../engine/random.js'
import {weather} from './weathering.js'
export function steelPaint(color){
    return paint(512,512,(c,w,h)=>{
        c.fillStyle=color
        c.fillRect(0,0,w,h)
        for(let i=0;i<240;i++){
            const x=r(0,w),y=r(0,h)
            const radius=r(10,170)
            const g=c.createRadialGradient(x,y,0,x,y,radius)
            g.addColorStop(0,i%4?'#0d191724':'#f7ebd330')
            g.addColorStop(1,'transparent')
            c.fillStyle=g
            c.fillRect(0,0,w,h)
        }
        for(let j=0;j<290;j++){
            const x=r(0,w),y=j<140?r(0,h):j%2?r(0,12):r(495,512)
            const a=r(1,12)
            c.fillStyle='#5b230e45'
            c.fillRect(x,y,r(1,4),r(1,90))
            for(let i=0;i<a*2;i++){
                c.fillStyle=['#53291ac0','#ab5629a0','#230f0780','#ecdda95a'][i%4]
                c.fillRect(x+r(-a,a),y+r(-a/2,a/2),r(.4,4),r(1,4))
            }
        }
        weather(c,w,h,1.6)
    })
}
