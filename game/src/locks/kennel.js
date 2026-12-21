import {solve} from '../progress/state.js'
export function kennelLock(s,key){
    if(!s.flags.manifest) return 'Only one key. Check the waybill aft before using it.'
    if(!s.flags.steam) return 'Steam the carbon copy at the port kettle.'
    if(!s.flags.sling) return 'An injured animal needs the sling from starboard first aid.'
    if(key!=='FOG') return 'No bark. Check the positions of the oil and mail.'
    solve(s,'kennel','dog','handle')
    return 'Buoy is safe. You find a pump lever under his blanket.'
}
