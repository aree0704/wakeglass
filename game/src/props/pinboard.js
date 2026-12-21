import {group,box,hot,panel} from '../engine/shapes.js'
import {paint,ink,stroke} from '../materials/canvas.js'
import {weather} from '../materials/weathering.js'
export function pinboard(p,x,y,id,title,lines,w=115,h=128){
    const o=hot(group(p,x,y,9),id,title,h*1.65)
    box(o,0,0,0,w+10,h+10,9,'wood',2)
    panel(o,0,0,5,w,h,paint(600,680,(c,a,b)=>{
        c.fillStyle='#ffebba'
        c.fillRect(0,0,a,b)
        ink(c,title.toUpperCase(),300,81,Math.min(60,850/title.length),'#932e1c')
        for(let i=0;i<8;i++)
            stroke(c,37,126+i*67,563,126+i*67,'#69553399')
        lines.forEach((t,i)=>ink(c,t,300,165+i*67,Math.min(48,828/t.length),'#182322','Mono'))
        if(id==='duty') stroke(c,79,171,521,155,'#96281d',7)
        weather(c,a,b)
    }))
    box(o,0,h/2,7,29,9,5,'tin',1)
    return o
}
