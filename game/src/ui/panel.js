import {cratePanel,pumpPanel,launchPanel} from "./hold.js"
import {coursePanel,leverPanel,flagsPanel,chartPanel} from "./pilot.js"
import {combination} from './combination.js'
import {numericPad} from './keypad.js'
import {transmitter} from './tuner.js'
import {readings} from '../clues/wallNotes.js'
import {button,sweep} from './buttons.js'
import {catalog} from '../inventory/catalog.js'
import {stationPanel} from './stations.js'
export function focusPanel(s){
    const id=s.target
    if(!id) return ''
    const clue=readings[id]
    const lock=locks[id]
    let content=''
    if(lock) content=lock(s)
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
    ${id==="chart"&&s.flags.route?'<div class="sweepLight"></div>':""}
    <section class="work ${clue?'paper':''} ${id}">${content}</section>
    ${button('back','↙ ESC','back')}`
}
const locks={kennel:cratePanel,pump:pumpPanel,raft:launchPanel,course:coursePanel,depth:leverPanel,hoist:flagsPanel,chart:chartPanel,locker:combination,cabinet:numericPad,radio:transmitter}
