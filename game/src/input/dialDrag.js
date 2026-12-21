export function enableDialDrag(area,run){
    let drag=null
    area.addEventListener('pointerdown',e=>{
        if(!e.target.closest('.knob')) return
        e.preventDefault()
        drag={x:e.clientX,y:e.clientY}
        area.setPointerCapture(e.pointerId)
    })
    area.addEventListener('pointermove',e=>{
        if(!drag) return
        const delta=e.clientX-drag.x+drag.y-e.clientY
        const steps=Math.trunc(delta/9)
        if(!steps) return
        drag.x=e.clientX
        drag.y=e.clientY
        for(let i=0;i<Math.min(5,Math.abs(steps));i++)
            run('key',steps>0?'up':'down')
    })
    area.addEventListener('lostpointercapture',()=>drag=null)
    area.addEventListener('wheel',e=>{
        if(!e.target.closest('.tune')) return
        e.preventDefault()
        run('key',e.deltaY<0?'up':'down')
    },{passive:false})
}
