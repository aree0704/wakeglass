import * as T from '../../vendor/three.module.min.js'
export function paint(w,h,draw){
    const canvas=document.createElement('canvas')
    canvas.width=w
    canvas.height=h
    const c=canvas.getContext('2d')
    c.textAlign='center'
    c.textBaseline='middle'
    draw(c,w,h)
    const map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace
    map.anisotropy=4
    return map
}
export function ink(c,t,x,y,size,color='#192428',font='Type'){
    c.fillStyle=color
    c.font=size+'px '+font
    c.fillText(t,x,y)
}
export function stroke(c,x,y,u,v,color,width=2){
    c.strokeStyle=color
    c.lineWidth=width
    c.beginPath()
    c.moveTo(x,y)
    c.lineTo(u,v)
    c.stroke()
}
