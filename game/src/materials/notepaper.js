import {paint,stroke,ink} from './canvas.js'
import {weather} from './weathering.js'
export function roughDraft(){
    return paint(400,300,(c,w,h)=>{
        c.fillStyle='#eed8a8'
        c.fillRect(0,0,w,h)
        for(let i=0;i<8;i++) stroke(c,10,20+i*36,390,20+i*36,'#59788b77')
        stroke(c,45,0,45,300,'#c44c3377')
        ink(c,'North Sea',162,54,42,'#193d4e','Hand')
        ink(c,'Sector 17',186,105,38,'#193d4e','Hand')
        ink(c,'No reply since 03.20',200,184,33,'#90291e','Hand')
        ink(c,'— try again —',240,234,31,'#193d4e','Hand')
        weather(c,w,h)
    })
}
