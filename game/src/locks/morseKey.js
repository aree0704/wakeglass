import {readLetter} from '../clues/morse.js'
import {solve} from '../progress/state.js'
export function keySignal(s,key){
    if(key==='clear'){
        s.letter=''
        s.message=''
        return s.flags.mayday?'Call sign cleared. Key the boat name.':'Tape cleared. Key MAYDAY.'
    }
    if(key==='send'){
        if(!s.flags.cell) return 'No power. Open the relay cabinet.'
        if(!s.flags.dispatch) return 'Missing last order. Check the roster under UV.'
        if(s.freq!==2182) return 'Only static. Check the frequency in the last order.'
        if(s.letter) return 'Press NEXT to seal the last letter.'
        if(!s.flags.mayday) return 'Send MAYDAY first. Seal each letter with NEXT.'
        if(s.message!=='MOTH') return 'No reply. Check the name assigned to boat 02.'
        solve(s,'radio')
        return 'MOTH heard us!'
    }
    if(s.message.length>=(s.flags.mayday?4:6)) return s.flags.mayday?'Call sign ready. Send or clear.':'Preamble rejected. Clear and retry MAYDAY.'
    if(key==='next'){
        const letter=readLetter(s.letter)
        if(!letter) return 'Unclear signal. Clear and try again.'
        s.message+=letter
        s.letter=''
        if(s.message==='MAYDAY'){
            s.flags.mayday=true
            s.message=''
            return 'MAYDAY printed. Now key the name of boat 02.'
        }
        if(!s.flags.mayday&&s.message.length===6) return 'Preamble rejected. Clear and retry MAYDAY.'
        return letter+' printed. '+(s.message.length===4&&s.flags.mayday?'Ready to send.':'Start the next letter.')
    }
    if(s.letter.length>=4) return 'Press NEXT between letters.'
    s.letter+=key
    return s.flags.mayday?'Key the call sign of boat 02. NEXT seals each letter.':'Key MAYDAY. Press NEXT after each letter, then key the boat name.'
}
