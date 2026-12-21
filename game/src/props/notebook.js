import {box,group,sign,hot} from '../engine/shapes.js'
export function notebook(p,x,y,z,id,title,color){
    const o=hot(group(p,x,y,z),id,title,95)
    o.rotation.y=-.15
    o.rotation.x=-1.17
    box(o,0,0,0,42,53,5,'paper',1)
    box(o,0,0,3,44,55,1.7,color)
    box(o,-19,0,4,5,56,3,'aged')
    sign(o,2,4,4,34,15,title.toUpperCase(),'#ffe4ad','#182121')
    return o
}
