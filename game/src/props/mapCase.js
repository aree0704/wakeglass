import {group,box,panel,hot,sign,bolts} from '../engine/shapes.js'
import {seaChart} from '../materials/coast.js'
export function chartCase(p){
    const o=hot(group(p,0,200,24),'chart','Sweep harbour chart',319)
    box(o,0,0,0,366,236,26,'wood',5)
    box(o,0,0,13,350,216,4,'aged')
    const day=seaChart()
    const night=seaChart(true)
    const map=panel(o,0,0,16,334,199,day,true)
    bolts(o,0,0,17,340,208,3)
    sign(o,0,112,16,129,19,'NORTH PASS')
    return exposed=>map.material.map=exposed?night:day
}
