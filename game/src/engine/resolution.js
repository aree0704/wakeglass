export function stageHeight(){
    return Math.min(800,Math.max(720,1280*innerHeight/innerWidth))
}
export function resolutionGovernor(display){
    let quality=1
    let slow=0,fast=0
    function fit(){
        const tall=stageHeight()
        const scale=Math.min(innerWidth/1280,innerHeight/tall)
        document.body.style.setProperty('--tall',tall+'px')
        document.body.style.setProperty('--scale',scale)
        const height=Math.round(tall*scale*quality)
        display.resize(Math.round(height*1280/tall),height)
        return scale
    }
    function sample(dt){
        if(dt>.056){
            slow+=dt>.24?3:1
            fast=0
        }else if(dt<.023){
            fast++
            slow=Math.max(0,slow-1)
        }else{
            slow=Math.max(0,slow-1)
            fast=0
        }
        if(slow>=6&&quality>.55){
            quality=Math.max(.55,quality-.15)
        }else if(fast>160&&quality<1){
            quality=Math.min(1,quality+.1)
        }else return
        slow=fast=0
        fit()
    }
    return {sample,fit}
}
