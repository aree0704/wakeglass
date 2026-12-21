import {solve} from '../progress/state.js'
export function courseLock(s,key){
    if(key==='clear') s.code=''
    else if(key==='set'){
        if(!s.flags.route) return 'Find the invisible route across the chart first.'
        if(!s.flags.aligned) return 'Apply the North Pass correction on the port compass rose.'
        if(s.code!=='NES') return 'Reef alarm. Follow the three arrows from DOCK.'
        solve(s,'course','lens')
        return 'Course set. Amber filter released.'
    }else if(s.code.length<3) s.code+=key
}
