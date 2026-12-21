import {group,box,disc,sign,hot} from '../engine/shapes.js'
export function depthLevers(p){
    const o=hot(group(p,275,139,45),'depth','Depth interlock',212)
    box(o,0,-45,0,139,180,76,'green',4)
    box(o,0,0,38,140,140,14,'aged',5)
    for(let i=0;i<3;i++){
        const x=(i-1)*37
        box(o,x,-6,46,13,89,5,'black',2)
        for(let j=0;j<3;j++)
            disc(o,x+12,-35+j*29,46,2,2,'ivory')
    }
    sign(o,0,52,46,113,20,'02 / DEPTH')
    const handles=[0,1,2].map(i=>box(o,(i-1)*37,0,56,29,15,22,'red',3))
    return levels=>handles.forEach((h,i)=>h.position.y=levels[i]*29-64)
}
