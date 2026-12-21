import {itemName} from "../inventory/catalog.js"
import {icon} from '../inventory/icons.js'
export function drawHud(s){
    const name=["RADIO ROOM","CHART ROOM","CARGO HOLD"][s.room]
    const line=["Send a <em>MAYDAY</em> in Morse before we sink.","Trace a <em>safe course</em> through the reef.","Get the <em>last soul</em> off the ferry."][s.room]
    document.querySelector('#hud').innerHTML=`
    <header>
      <button data-action="menu">☰ ${name}</button>
      <h1>${line}</h1>
      <button data-action="hint" ${s.stalled<90?"disabled":""}>✧ HINT</button>
    </header>
    <button class="arrow" style="left:14px" data-action="left">❮<small>A</small></button>
    <button class="arrow" style="right:14px" data-action="right">❯<small>D</small></button>
    <footer>
      <div class="lockStatus"><small>0${s.room+1} / ${name}</small>LOCKS <b>${s.solved.length} / 3</b></div>
      <div class="belt">${s.items.map(id=>`<button class="item ${s.note===id?"active":s.pair?"pair":""}" data-item="${id}">${icon(id)}${itemName(id)}</button>`).join('')}</div>
      <div class="quick"><small>INVENTORY [ I ]</small>Inspect + combine<br><button data-action="journal">✎ JOURNAL [J]</button></div>
    </footer>`
}
