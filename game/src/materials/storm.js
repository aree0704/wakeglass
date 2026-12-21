import {paint,stroke} from './canvas.js'
import {random as r} from '../engine/random.js'
export function squall(index,flash){
    return paint(600,600,(c,w,h)=>{
        const g=c.createRadialGradient(300,245,12,330,210,355)
        g.addColorStop(0,flash?'#e3ffff':'#9bc9bf')
        g.addColorStop(.48,flash?'#58d1ce':'#358b90')
        g.addColorStop(1,'#07303f')
        c.fillStyle=g
        c.fillRect(0,0,w,h)
        for(let i=0;i<95;i++){
            c.fillStyle='#09364d1a'
            c.beginPath()
            c.ellipse(r(0,w),r(0,190),r(30,180),r(5,55),-.1,0,Math.PI*2)
            c.fill()
        }
        if(index%2===0&&flash){
            c.shadowBlur=20
            c.shadowColor='white'
            for(const [start,x0,y0,dx] of [[12,304,-5,0],[6,330,150,1],[4,235,244,-1]]){
                let x=x0,y=y0
                for(let i=0;y<420;i++){
                    const u=x+r(-48,48)+dx*23
                    const v=y+r(12,52)
                    stroke(c,x,y,u,v,'white',start/(1+i*.12))
                    x=u
                    y=v
                }
            }
            c.shadowBlur=0
        }
        if(index%2){
            c.fillStyle='#133645'
            c.beginPath()
            c.moveTo(342,400)
            c.lineTo(368,194)
            c.lineTo(403,194)
            c.lineTo(431,400)
            c.fill()
            c.fillRect(355,174,60,16)
            c.fillStyle='#fff5b6'
            c.shadowColor='#fffcb6'
            c.shadowBlur=30
            c.fillRect(367,190,37,25)
            c.shadowBlur=0
        }
        for(let j=0;j<36;j++){
            const y=325+j*9
            const offset=r(0,9)
            for(let x=0;x<w;x+=2){
                const top=y+Math.sin(x/55+offset)*19+Math.sin(x/19)*8+r(-5,5)
                c.fillStyle=['#0e4c5a','#092f42','#13626b'][j%3]
                c.fillRect(x,top,3,70)
                c.fillStyle='#d2ffff9b'
                c.fillRect(x,top,2,r(0,9))
            }
        }
        for(let i=0;i<480;i++){
            const x=r(0,w),y=r(0,h)
            stroke(c,x,y,x-19,y+52,'#d2fffb4a',r(1,3))
            if(i%3) continue
            c.fillStyle='#16333b72'
            c.beginPath()
            c.ellipse(x,y,4,7,.25,0,Math.PI*2)
            c.fill()
            stroke(c,x-2,y+2,x+1,y+4,'#ffffffbb',2)
        }
    })
}
