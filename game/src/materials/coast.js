import {paint,ink,stroke} from './canvas.js'
import {random as r} from '../engine/random.js'
import {weather} from './weathering.js'
export function seaChart(uv=false){
    return paint(900,536,(c,w,h)=>{
        c.fillStyle=uv?'#0d3541':'#f2d59e'
        c.fillRect(0,0,w,h)
        for(let i=0;i<24;i++){
            const n=i*38+12
            stroke(c,0,n,w,n,uv?'#699796':'#4f756f65',1)
            stroke(c,n,0,n,h,uv?'#699796':'#4f756f65',1)
        }
        for(let i=0;i<230;i++){
            const x=r(0,w),y=r(0,h)
            ink(c,Math.floor(r(4,59)),x,y,14,uv?'#659492':'#746341','Mono')
        }
        for(const [x,y,rx,ry] of [[-60,228,174,194],[451,300,115,94],[900,466,135,219],[540,-20,353,73]]){
            for(let layer=4;layer>=0;layer--){
                c.beginPath()
                for(let i=0;i<161;i++){
                    const a=i*.03927
                    const bump=1+.14*Math.sin(5*a)+.045*Math.cos(23*a)+layer*.072
                    c.lineTo(x+rx*bump*Math.cos(a),y+ry*bump*Math.sin(a))
                }
                c.strokeStyle=uv?'#76a1a1':'#855326'
                c.lineWidth=layer?1:3
                if(!layer){
                    c.fillStyle=uv?'#132632':'#93a389'
                    c.fill()
                }
                c.stroke()
            }
        }
        const marks=[[212,422,'DOCK'],[212,126,'BELL'],[678,126,'REEF'],[678,422,'LIGHT']]
        if(uv){
            c.shadowColor='#56feee'
            c.shadowBlur=20
            c.setLineDash([18,10])
            for(let i=0;i<3;i++){
                const [x,y]=marks[i]
                const [xx,yy]=marks[i+1]
                stroke(c,x,y,xx,yy,'#93ffff',7)
                const a=Math.atan2(yy-y,xx-x)
                c.save()
                c.setLineDash([])
                for(const turn of [-.61,.61]){
                    const u=.5*(x+xx),v=.5*(y+yy)
                    stroke(c,u,v,u-36*Math.cos(a+turn),v-36*Math.sin(a+turn),'#ddffff',9)
                }
                const u=(x+xx)/2+41*Math.sin(a)
                const v=(y+yy)/2-41*Math.cos(a)
                c.beginPath()
                c.arc(u,v,23,0,2*Math.PI)
                c.fillStyle='#0b2931'
                c.fill()
                c.lineWidth=3
                c.strokeStyle='#b4ffff'
                c.stroke()
                ink(c,i+1,u,v+1,34,'#f4ffff','Mono')
                c.restore()
            }
            c.setLineDash([])
        }
        for(const [x,y,t] of marks){
            c.beginPath()
            c.arc(x,y,19,0,Math.PI*2)
            c.fillStyle=uv?'#bbffff':'#ad462d'
            c.fill()
            c.strokeStyle='#152827'
            c.lineWidth=5
            c.stroke()
            c.fillStyle=uv?'#102730':'#ffe9b4'
            c.fillRect(x-60,y+25,120,39)
            ink(c,t,x,y+46,30,uv?'#adfffc':'#472918')
        }
        c.shadowBlur=0
        const color=uv?'#c2fffd':'#522b1a'
        for(let i=0;i<16;i++){
            const a=i*Math.PI/8
            const d=i%4===0?69:i%2?31:45
            stroke(c,447,302,447+Math.sin(a)*d,302+Math.cos(a)*d,color,3)
        }
        ink(c,'N',447,217,30,color)
        ink(c,'NORTH PASS  •  17',450,506,26,color)
        weather(c,w,h)
    })
}
