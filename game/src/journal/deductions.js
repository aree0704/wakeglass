import {alphabet} from '../clues/morse.js'
import {sketch} from './sketch.js'
function evidence(s){
    const seen=id=>s.journal.includes(id)
    return [
        ['clock','Ship time',seen('clock')?'03:20 at impact → Locker 320':'Read the ship’s clock.'],
        ['watch','Relay 02',seen('watch')&&seen('tides')?'East 47 + West 26 → 4726':'Fit the torn page and read the tides.'],
        ['roster','Who got out?',seen('dispatch')?'40 souls → Boat 02 → '+(seen('roster')?'MOTH':'Check the roster.'):'Try UV on the boat roster.'],
        ['radio','Distress call',seen('dispatch')?'2182 kHz → MAYDAY → '+(seen('roster')?'MOTH':'Boat name'):'Find the last order.']
    ]
}
export function deductions(s){
    return evidence(s).map(([id,title,note])=>'<section>'+sketch(id)+'<div><strong>'+title+'</strong><p>'+note+'</p></div></section>').join('')
}
function letters(word){
    return [...word].map(ch=>`<span>${ch}<br>${alphabet[ch].split('.').join('•').split('-').join('–')}</span>`).join('')
}
export function radioNotes(s){
    if(s.note||!s.flags.dispatch) return ''
    return `<aside class="deduction paper">
        <small>OPERATOR’S JOURNAL &nbsp; / &nbsp; 17 OCT 1976</small>
        <h2>Deductions</h2>
        ${deductions(s)}
        ${s.flags.card?'<div class="copyCode">'+letters('MAYDAY')+'</div><div class="copyCode">'+letters('MOTH')+'</div>':'Find the Morse card on the desk.'}
    </aside>`
}
