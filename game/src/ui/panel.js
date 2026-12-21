import {cratePanel,pumpPanel,launchPanel} from './hold.js'
import {coursePanel,leverPanel,flagsPanel,chartPanel} from './pilot.js'
import {combination} from './combination.js'
import {numericPad} from './keypad.js'
import {transmitter} from './tuner.js'
import {readings} from '../clues/wallNotes.js'
import {button,sweep} from './buttons.js'
import {catalog} from '../inventory/catalog.js'
import {stationPanel} from './stations.js'
import {shorted} from '../sea/stages.js'
import {radioNotes} from '../journal/deductions.js'
const locks={kennel:cratePanel,pump:pumpPanel,raft:launchPanel,course:coursePanel,depth:leverPanel,hoist:flagsPanel,chart:chartPanel,locker:combination,cabinet:numericPad,radio:transmitter}
export function focusPanel(s){
    const id=s.target
    if(!id) return ''
    const clue=readings[id]
    const fault=shorted(s)&&(id==='cabinet'||id==='radio')
    let content=''
    if(fault){
        content=`<small>RELAY 02 • FAULT</small><h2>Lower circuit shorted</h2>
           <p>The sea reached the contacts. Move the supply to the dry bus above the door.</p>
           ${button('sea','Switch to upper circuit','submit','data-value="upper"')}`
    }else if(locks[id]) content=locks[id](s)
    else if(clue){
        const [title,...lines]=clue
        content='<h2>'+title+'</h2>'+lines.map(t=>'<p>'+t+'</p>').join('')
        content+=stationPanel(s)
        if(id==='roster'){
            if(s.reveal) content+='<div class="hiddenInk">'+catalog.dispatch.slice(1).join(' ')+'</div>'
            else content+=sweep(s)
        }
    }
    return `
    ${id==='chart'&&s.flags.route?'<div class="sweepLight"></div>':''}
    <section class="work ${clue?'paper':''} ${fault?'fault':id}">${content}</section>
    ${id==='radio'&&!fault?radioNotes(s):''}
    ${button('back','↙ ESC','back')}`
}
