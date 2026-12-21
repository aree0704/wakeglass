import {routes} from '../hints/nudge.js'
import {pageCapacity} from '../journal/entries.js'
import {levels} from '../sea/stages.js'
import {endings} from '../screens/ending.js'
export const locks=[
    [['locker','LOCKER 01','padlock'],['cabinet','RELAY 02','keypad'],['radio','RADIO','dial + Morse']],
    [['course','COURSE','compass'],['depth','DEPTH','levers'],['hoist','HOIST','signal flags']],
    [['kennel','KENNEL','brass key'],['pump','PUMP','primer'],['raft','RAFT','balance']]
]
const steps=routes.flat()
export const totals=[
    [locks.length,'rooms'],
    [locks.flat().length,'locks'],
    [steps.length,'steps'],
    [pageCapacity,'journal pages'],
    [steps.reduce((n,step)=>n+step.length-1,0),'tiered hints'],
    [levels.length,'sea stages'],
    [endings.length,'endings']
].map(([n,name])=>'<b>'+n+'</b> '+name).join('   ·   ')
export function lockList(s){
    return locks[s.room].map(([id,name,type],i)=>{
        const done=s.solved.includes(id)
        const icon=done?'M16 11V7a4.5 4.5 0 0 1 9 0v1':'M6 11V7a5 5 0 0 1 10 0v4'
        return `<div class="lockline ${done?'opened':''}">
            <svg viewBox="0 0 27 25" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="11" width="16" height="12" rx="2"/>
              <path d="${icon}M11 15v4"/>
            </svg>
            <span>${['I','II','III'][i]}</span>${name}
            <i>${type}</i>
            ${done?'<strong>OPEN</strong>':''}
        </div>`
    }).join('')
}
