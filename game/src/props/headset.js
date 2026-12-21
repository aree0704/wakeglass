import {group,pipe,disc,ring,box} from '../engine/shapes.js'
export function headset(p,x,y,z){
    const o=group(p,x,y,z)
    box(p,x+9,y+51,z/2,5,5,z,"aged")
    o.rotation.z=-.18
    for(let s of [-1,1]){
        pipe(o,[
            [-22,0,s*3],[-27,25,s*3],[-18,46,s*3],[0,51,s*3],
            [20,43,s*3],[28,27,s*3],[22,0,s*3]
        ],2,'tin')
        const ear=group(o,s*19,0,0)
        ear.rotation.y=s*1.12
        ear.rotation.z=s*.21
        disc(ear,0,0,0,15,13,'black')
        ring(ear,0,0,-7,11,5,'rubber')
        disc(ear,0,0,7,11,5,'aged')
        box(ear,0,10,11,4,26,3,'iron')
    }
    pipe(o,[[17,-12,2],[27,-32,5],[31,-82,2],[12,-108,-4],[-8,-95,4],[0,-12,-9]],1.2,'rubber')
    box(o,0,50,-2,12,4,17,'brass',2)
}
