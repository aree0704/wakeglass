import {find} from '../progress/state.js'
import {itemName} from './catalog.js'
const recipes=[
    ["lens","sheet","depths","The amber lens cancels the red ink."],
    ['log','scrap','watch','The pages match. You seat the fuse in the relay.'],
    ['torch','cell','uv','Blue light. Try it on the boat roster.']
]
export function combine(s,a,b){
    if(!s.items.includes(a)||!s.items.includes(b)) return 'Check your inventory.'
    for(const [left,right,result,text] of recipes){
        if(!(a===left&&b===right||b===left&&a===right)) continue
        s.items=s.items.filter(id=>id!==a&&id!==b)
        find(s,result)
        s.note=result
        s.pair=false
        return text
    }
    return itemName(a)+' and '+itemName(b)+' don’t fit.'
}
