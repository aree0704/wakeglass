import {find} from '../progress/state.js'
export function exposeInk(s){
    if(!s.flags.uv) return 'Security ink needs a working UV torch.'
    if(s.target==="chart"){
        s.flags.route=true
        s.stalled=0
        return "The safe course glows through the reef."
    }
    if(s.target==='roster'){
        find(s,'dispatch')
        s.reveal=true
        return 'Pressure marks appear. Last order saved.'
    }
}
