import {itemName} from '../inventory/catalog.js'
import {icon} from '../inventory/icons.js'
import {totals,lockList} from './manifest.js'
import {chain} from './chain.js'
import {levels,stageOf,remaining,shorted} from '../sea/stages.js'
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
    hint.textContent=hint.disabled?'✧ HINT in '+countdown(Math.ceil(90-s.stalled)):'✧ HINT  [H]'
    document.querySelector('#rise').textContent=stageOf(s)===3?'At high water':'Next rise '+countdown(remaining(s))
}
export function drawHud(s){
    const stage=stageOf(s)
    const root=document.querySelector('#hud')
    root.className=s.target||s.note?'near':''
    const flush=s.room===0&&!stage&&s.flags.torch&&!s.flags.scrap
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
      <aside class="seaGauge">
        <small>THE SEA IN THE ROOM</small>
        <div class="seaLine">
          <svg viewBox="0 0 48 26" width="43" height="24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M1 5q6 -5 12 0t12 0t12 0t11 0M1 13q6 -5 12 0t12 0t12 0t11 0M1 21q6 -5 12 0t12 0t12 0t11 0"/>
          </svg>
          ${levels[stage]}
          <div class="bars">${levels.map((_,i)=>'<i class="'+(i<=stage?'wet':'')+'"></i>').join('')}</div>
        </div>
        <div id="rise"></div>
        <div class="price">${stage===3?'No time limit':'Wrong code = +1 rise'}</div>
        ${flush?button('sea','Open scupper','flush','data-value="flush"'):''}
        ${shorted(s)?'<small>RELAY SHORTED</small>':''}
      </aside>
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
