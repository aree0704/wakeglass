import {paint} from './canvas.js'
import {weather} from './weathering.js'
export function floorTiles(){
    const map=paint(512,512,(c,w,h)=>{
        c.fillStyle='#343733'
        c.fillRect(0,0,w,h)
        for(let i=0;i<4;i++){
            c.fillStyle=i===0||i===3?'#595745':'#818475'
            c.fillRect(i%2*256+2,Math.floor(i/2)*256+2,252,252)
        }
        weather(c,w,h,2)
    })
    map.wrapS=map.wrapT=1000
    map.repeat.set(8,10)
    return map
}
