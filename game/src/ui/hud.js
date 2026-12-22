import {itemName} from '../inventory/catalog.js'
import {icon} from '../inventory/icons.js'
import {totals,lockList} from './manifest.js'
import {chain} from './chain.js'
import {levels,changes,stageOf,remaining,shorted} from '../sea/stages.js'
import {observed} from '../journal/seaLog.js'
import {button} from './buttons.js'
const titles=['RADIO ROOM','CHART ROOM','CARGO HOLD']
const hooks=['Send a <em>MAYDAY</em> in Morse before we sink.','Trace a <em>safe course</em> through the reef.','Get the <em>last soul</em> off the ferry.']
const start=['The clock stopped on impact. Who had the watch?','The ink is still there. Try your blacklight.','A bark comes from one of the three crates.']
function countdown(seconds){
    return Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')
}
export function refreshClocks(s){
    const hint=document.querySelector('[data-action="hint"]')
    hint.disabled=s.stalled<90
    hint.textContent=hint.disabled?
        '✧ HINT wakes after\n90 s stalled · '+countdown(Math.ceil(90-s.stalled)):
        '✧ HINT [H] ·\nstalled '+countdown(Math.floor(s.stalled))
    document.querySelector('#rise').textContent=stageOf(s)===3?'high water':'next rise '+countdown(remaining(s))
}
function seaGauge(s){
    const stage=stageOf(s)
    const history=observed(s)
    const flush=s.room===0&&!stage&&s.flags.torch&&!s.flags.scrap
    const rows=changes[s.room].map(({label},index)=>{
        const seen=index<history
        const state=seen?'revealed':index===stage?'coming':'later'
        return `<div class="riseRow ${state}"><i>${seen?'✓':index===stage?'›':'·'}</i>${label}</div>`
    })
    return `<aside class="seaGauge">
        <small>WHAT EACH RISE REVEALS</small>
        <div class="seaLine">
          ${levels[stage]}
          <div class="bars">${levels.map((_,i)=>'<i class="'+(i<=stage?'wet':'')+'"></i>').join('')}</div>
          <span id="rise"></span>
        </div>
        ${rows.join('')}
        <div class="price">${shorted(s)?'RELAY SHORTED':stage===3?'No time limit':'a wrong code lets more in'}</div>
        ${flush?button('sea','Open scupper','flush','data-value="flush"'):''}
      </aside>`
}
export function drawHud(s){
    const root=document.querySelector('#hud')
    root.className=s.target||s.note?'near':''
    root.innerHTML=`
      <header>
        <div class="watch">
          ${button('menu','☰ '+titles[s.room])}
          ${button('hint','✧ HINT')}
        </div>
        <div class="objective">
          <h1>${hooks[s.room]}</h1>
          <div class="chain">${chain(s)}</div>
        </div>
        <div class="lockList">${lockList(s)}</div>
      </header>
      ${seaGauge(s)}
      <button class="arrow" style="left:14px" data-action="left">❮<small>A</small></button>
      <button class="arrow" style="right:14px" data-action="right">❯<small>D</small></button>
      <footer>
        <div class="reply" role="status">${s.response||start[s.room]}</div>
        <div class="inventoryLabel"><small>INVENTORY [ I ]</small>Inspect + combine</div>
        <div class="belt">${s.items.map(id=>`<button class="item ${s.note===id?'active':s.pair?'pair':''}" data-item="${id}">${icon(id)}${itemName(id)}</button>`).join('')}</div>
        <div class="quick">${button('journal','✎ JOURNAL [J]')}<small>Sea log ${observed(s)}/3</small></div>
        <div class="totals">${totals}</div>
      </footer>`
    refreshClocks(s)
}
