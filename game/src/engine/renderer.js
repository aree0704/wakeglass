import * as T from '../../vendor/three.module.min.js'
import {drawSilhouette} from '../lighting/outline.js'
import {grade} from '../lighting/film.js'
export function createRenderer(canvas){
    const renderer=new T.WebGLRenderer({canvas,preserveDrawingBuffer:true})
    renderer.shadowMap.enabled=true
    renderer.shadowMap.type=T.PCFShadowMap
    const target=new T.WebGLRenderTarget(1,1,{
        type:renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType,
        depthTexture:new T.DepthTexture(1,1)
    })
    // The silhouette is a union of white shapes. Only edge coverage matters.
    const mask=new T.WebGLRenderTarget(1,1,{samples:4,depthBuffer:false})
    const uniforms={
        deckFromView:{value:new T.Matrix4()},
        clipFromDeck:{value:new T.Matrix4()},
        sea:{value:new T.Vector3(-1,0,0)},
        highContrast:{value:0},
        hovered:{value:false},
        image:{value:target.texture},
        outlines:{value:mask.texture},
        depthMap:{value:target.depthTexture},
        texel:{value:new T.Vector2()}
    }
    const mat=new T.ShaderMaterial({
        uniforms,
        vertexShader:'varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}',
        fragmentShader:grade
    })
    const quad=new T.Mesh(new T.PlaneGeometry(2,2),mat)
    const screen=new T.OrthographicCamera(-1,1,1,-1,0,1)
    function resize(w,h){
        renderer.setSize(w,h,false)
        target.setSize(w,h)
        mask.setSize(w,h)
        uniforms.texel.value.set(1/w,1/h)
    }
    function draw(scene,camera,hover,contrast=false){
        uniforms.highContrast.value=contrast?1:0
        uniforms.hovered.value=!!hover
        renderer.setRenderTarget(target)
        renderer.render(scene,camera)
        uniforms.deckFromView.value.copy(camera.matrixWorld)
        uniforms.clipFromDeck.value.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
        uniforms.sea.value.copy(scene.userData.sea)
        if(hover) drawSilhouette(renderer,scene,camera,mask,hover)
        renderer.setRenderTarget(null)
        renderer.render(quad,screen)
    }
    return {draw,renderer,resize}
}
