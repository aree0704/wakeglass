import * as T from '../../vendor/three.module.min.js'
export function drawSilhouette(renderer,scene,camera,target,hover){
    renderer.setRenderTarget(target)
    renderer.clear()
    if(!hover) return
    hover.traverse(child=>child.layers.enable(1))
    camera.layers.set(1)
    scene.overrideMaterial=white
    renderer.render(scene,camera)
    scene.overrideMaterial=null
    camera.layers.set(0)
    hover.traverse(child=>child.layers.disable(1))
}
const white=new T.MeshBasicMaterial({color:0xffffff})
