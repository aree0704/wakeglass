import {group,box,cylinder,pipe,sign,hot} from '../engine/shapes.js'
export function galleyKettle(wall){
    const kettle=hot(group(wall,143,164,48),'kettle','Galley kettle',164)
    box(kettle,0,-30,-8,105,8,72,'wood',2)
    cylinder(kettle,0,-22,0,31,9,'black')
    cylinder(kettle,0,0,0,28,38,'tin',23)
    cylinder(kettle,0,21,0,26,6,'aged')
    cylinder(kettle,0,27,0,7,8,'black')
    pipe(kettle,[[-25,0,0],[-38,7,0],[-45,26,0]],7,'tin')
    pipe(kettle,[[-20,16,0],[-20,49,0],[23,49,0],[23,16,0]],4,'black')
    sign(kettle,0,-31,29,94,14,'GALLEY  •  STEAM')
}
