import * as T from '../../vendor/three.module.min.js'
export function picker(canvas,camera){
    const ray=new T.Raycaster()
    return (event,scene)=>{
        const rect=canvas.getBoundingClientRect()
        const x=(event.clientX-rect.left)/rect.width
        const y=(event.clientY-rect.top)/rect.height
        ray.setFromCamera({x:x*2-1,y:1-y*2},camera)
        for(const hit of ray.intersectObjects(scene.children,true)){
            let o=hit.object
            let found=null,visible=true
            while(o){
                if(!o.visible) visible=false
                if(o.userData.target) found=o
                o=o.parent
            }
            if(visible) return found
        }
        return null
    }
}
