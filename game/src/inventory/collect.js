import {find} from '../progress/state.js'
import {itemName} from './catalog.js'
export function collect(s,id){
    find(s,id)
    s.note=id
    s.target=''
    return itemName(id)+' added to inventory.'
}
