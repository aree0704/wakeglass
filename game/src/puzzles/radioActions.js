import {tryClock} from '../locks/combination.js'
import {tryRelay} from '../locks/keypad.js'
import {keySignal} from '../locks/morseKey.js'
import {turnDial} from '../locks/radioDial.js'
export function radioAction(s,key){
    if(s.target==='locker'){
        if(key==='open') return tryClock(s)
        const index=Number(key.slice(1))
        const delta=key[0]==='+'?1:9
        const digits=[...s.code]
        digits[index]=(Number(digits[index])+delta)%10
        s.code=digits.join('')
        return 'The wheel clicks into place. Pull the shackle to test the time.'
    }
    if(s.target==='cabinet'){
        if(key==='enter'){
            const msg=tryRelay(s)
            s.code=''
            return msg
        }
        if(key==='clear') s.code=''
        else if(s.code.length<4) s.code+=key
        return s.code.length===4?'Four digits lit. Check the watch log, then press ↵.':'Two tide readings. Which comes first?'
    }
    if(s.target==='radio'){
        if(key==='up'||key==='down') return turnDial(s,key==='up'?1:-1)
        return keySignal(s,key)
    }
}
