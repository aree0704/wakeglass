import {cargoItems} from "../clues/cargo.js"
import {pilotNotes} from "../clues/route.js"
import {watchLog} from '../clues/watchLog.js'
export const catalog={...watchLog,...pilotNotes,...cargoItems}
export function itemName(id){
    return catalog[id]?.[0]||id
}
