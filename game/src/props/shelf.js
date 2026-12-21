import {group,box} from '../engine/shapes.js'
export function shelf(p,x,y,z){
    const o=group(p,x,y,z)
    for(let i=-1;i<=1;i++){
        box(o,0,i*53,0,148,6,38,'wood',1)
        if(i===1) break
        for(let j=0;j<10;j++){
            const h=30+Math.sin(j*3.5+i)*9
            const x=-57+j*12
            box(o,x,3+i*53+h/2,0,11,h,32,['blue','red','green','aged'][j%4])
            box(o,x,9+i*53,16,10,3,1,'brass')
        }
    }
    for(let s of [-1,1]) box(o,s*72,0,0,6,112,38,'wood')
}
