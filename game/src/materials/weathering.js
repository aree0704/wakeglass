import {random as r} from '../engine/random.js'
export function weather(c,w,h,intensity=1){
    const pixels=c.getImageData(0,0,w,h)
    const a=pixels.data
    for(let i=0;i<a.length;i+=4){
        const v=r(-15,15)*intensity
        a[i]+=v
        a[i+1]+=v
        a[i+2]+=v
    }
    c.putImageData(pixels,0,0)
    for(let i=0;i<w*h/160;i++){
        c.fillStyle=i%2?'#22100025':'#fffcd724'
        c.fillRect(r(0,w),r(0,h),r(.3,1.6),r(1,12))
    }
}
