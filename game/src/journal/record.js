import {readings} from '../clues/wallNotes.js'
import {voices} from './voices.js'
export function logAction(s,action,value){
    if(action==='look'&&readings[value]) remember(s,value)
    if(action==='item'&&s.note===value) remember(s,'read-'+value)
    for(const item of s.items) remember(s,item)
    for(const id of milestones) if(s.flags[id]) remember(s,id)
    for(const id of s.solved){
        remember(s,id)
        if(voices[id]) remember(s,'voice-'+id)
    }
}
function remember(s,id){
    if(s.journal.includes(id)) return
    s.journal.push(id)
    s.stalled=0
}
const milestones=['badge','pin','tuned','mayday','route','aligned','released','halyard','steam','sling','packed']
