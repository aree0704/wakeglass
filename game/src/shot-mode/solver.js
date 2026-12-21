import {act} from '../progress/actions.js'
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
    look("clock")
    doIt("back")
    look('log')
    doIt('back')
    look('card')
    doIt('back')
    look('locker')
    for(const n of [0,0,0,1,1]) key('+'+n)
    key('open')
    if(shot==='radio') return
    merge('log','scrap')
    doIt('right')
    look('tides')
    doIt('back')
    doIt('left')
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
    for(const letter of encode('MOTH').split(' ')){
        for(const signal of letter) key(signal)
        key('next')
    }
    if(shot==="morse") return doIt('item','card')
    key('send')
    if(s.solved.length!==3) throw Error('Radio still locked')
}
