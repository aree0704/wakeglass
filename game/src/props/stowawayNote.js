import {group,box,sign,hot} from '../engine/shapes.js'
export function stowawayNote(left){
    const note=hot(group(left,-188,78,118),'letter','Folded note',90)
    note.rotation.z=-.14
    box(note,0,0,0,46,31,1,'paper')
    sign(note,0,0,1,40,22,'To Buoy','#efd295','#443524','Hand')
}
