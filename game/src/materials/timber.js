import {paint} from './canvas.js'
import {random as r} from '../engine/random.js'
import {weather} from './weathering.js'
export function walnut(){
    return paint(768,256,(c,w,h)=>{
        c.fillStyle='#935335'
        c.fillRect(0,0,w,h)
        for(let i=0;i<1600;i++){
            c.fillStyle=i%2?'#ffd38427':'#24110026'
            c.fillRect(r(-100,w),r(0,h),r(20,490),r(.3,2))
        }
        weather(c,w,h)
    })
}
