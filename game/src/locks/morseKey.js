import {readLetter} from '../clues/morse.js'
import {solve} from '../progress/state.js'
export function keySignal(s,key){
    if(key==='clear'){
        s.letter=''
        s.message=''
        return
    }
    if(key==='send'){
        if(!s.flags.cell) return 'No power. Open the relay cabinet.'
        if(!s.flags.dispatch) return 'Missing last order. Check the roster under UV.'
        if(s.freq!==2182) return 'Only static. Check the frequency in the last order.'
        if(s.letter) return 'Press NEXT to seal the last letter.'
        if(s.message!=='MOTH') return 'No reply. Check the name assigned to boat 02.'
        solve(s,'radio')
        return 'MOTH heard us!'
    }
    if(s.message.length>=4) return 'Four letters ready. Send or clear.'
    if(key==='next'){
        const letter=readLetter(s.letter)
        if(!letter) return 'Unclear signal. Clear and try again.'
        s.message+=letter
        s.letter=''
    }else if(s.letter.length<4) s.letter+=key
    else return 'Press NEXT between letters.'
}
