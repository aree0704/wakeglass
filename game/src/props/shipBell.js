import {group,cylinder,pipe,sign,hot,box} from '../engine/shapes.js'
export function shipBell(wall){
    const bell=hot(group(wall,-144,194,48),'bell','Signal bell',167)
    box(bell,0,40,-19,10,8,56,'iron')
    cylinder(bell,0,28,0,8,19,'aged')
    cylinder(bell,0,5,0,30,39,'brass',13)
    cylinder(bell,0,-16,0,35,6,'aged')
    pipe(bell,[[0,-14,0],[0,-31,0],[-5,-43,2],[2,-57,0]],3,'paper')
    sign(bell,0,53,0,85,16,'BELL BUOY')
}
