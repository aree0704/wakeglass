import {courseLock} from '../locks/compass.js'
import {depthLock} from '../locks/depth.js'
import {flagLock} from '../locks/flags.js'
const actions={course:courseLock,depth:depthLock,hoist:flagLock}
export function chartAction(s,key){
    return actions[s.target]?.(s,key)
}
