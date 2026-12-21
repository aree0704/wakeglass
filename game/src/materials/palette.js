import * as T from '../../vendor/three.module.min.js'
import {steelPaint} from './chippedSteel.js'
import {walnut} from './timber.js'
import {floorTiles} from './linoleum.js'
const cache=new Map()
export function finish(key){
    if(key.isMaterial) return key
    if(!cache.has(key)){
        const [tone,metalness=.2,roughness=.48]=swatches[key]||[key]
        const mat=new T.MeshStandardMaterial({metalness,roughness})
        if(tone.startsWith('!')){
            mat.map=steelPaint(tone.slice(1))
            mat.bumpMap=mat.map
            mat.bumpScale=.45
        }else if(tone==='grain') mat.map=walnut()
        else if(tone==='tiles') mat.map=floorTiles()
        else mat.color.set(tone)
        cache.set(key,mat)
    }
    return cache.get(key)
}
export function glow(color){
    return new T.MeshBasicMaterial({color})
}
export function printed(map,lit=false){
    return lit?new T.MeshBasicMaterial({map}):new T.MeshStandardMaterial({map,roughness:.8})
}
const swatches={
    brass:['#e6ac52',.72,.31],
    aged:['!#b08247',.6,.4],
    iron:['#4e5350',.76,.34],
    tin:['#acb3ad',.8,.27],
    rubber:['#121719',.03,.74],
    black:['#191f20',.32,.28],
    green:['!#357c73',.34],
    wall:['!#789387',.22,.66],
    ivory:['!#ded1a7',.27],
    red:['!#aa3421',.36],
    orange:['!#da6227',.19],
    blue:['!#264c54',.31],
    wood:['grain',.02,.42],
    deck:['tiles',.08,.39],
    paper:['#f6ddaa',.01,.8]
}
