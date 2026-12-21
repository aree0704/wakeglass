import {kennelLock} from '../locks/kennel.js'
import {measurePrimer} from '../locks/pump.js'
import {launch} from '../locks/launch.js'
export function cargoAction(s,key){
    if(s.target==='kennel') return kennelLock(s,key)
    if(s.target==='pump') return measurePrimer(s,key)
    if(s.target==='raft') return launch(s,key)
}
