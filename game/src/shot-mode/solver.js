import {act} from '../progress/actions.js'
import {advanceTime} from '../progress/clock.js'
import {encode} from '../clues/morse.js'
export function replay(s,shot){
    const doIt=(action,value)=>act(s,action,value)
    const look=id=>doIt('look',id)
    const key=value=>doIt('key',value)
    function merge(a,b){
        doIt('item',a)
        doIt('combine')
        doIt('item',b)
        doIt('back')
    }
    look('clock')
    doIt('back')
    look('log')
    doIt('back')
    look('card')
    doIt('back')
    doIt('right')
    doIt('right')
    look('duty')
    doIt('station','vale')
    doIt('back')
    doIt('left')
    look('pressure')
    doIt('station','tap')
    doIt('back')
    look('tides')
    doIt('back')
    doIt('left')
    look('locker')
    advanceTime(s,351)
    key('open')
    for(const n of [0,0,0,1,1]) key('+'+n)
    key('open')
    advanceTime(s,49)
    if(shot==='radio') return
    merge('log','scrap')
    look('cabinet')
    for(const digit of '4726') key(digit)
    if(shot==='keypad') return doIt('item','watch')
    key('enter')
    merge('torch','cell')
    doIt('left')
    look('roster')
    doIt('uv')
    doIt('back')
    doIt('right')
    look('radio')
    for(let i=0;i<11;i++) key('up')
    for(const word of ['MAYDAY','MOTH']){
        for(const letter of encode(word).split(' ')){
            for(const signal of letter) key(signal)
            if(shot==='morse'&&s.message==='MAYDA'){
                s.held=true
                return
            }
            key('next')
        }
    }
    key('send')
    if(s.solved.length!==3) throw Error('Radio still locked')
}
