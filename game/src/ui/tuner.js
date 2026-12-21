import {key} from './buttons.js'
import {alphabet,readLetter} from '../clues/morse.js'
function scale(freq){
    const ticks=[]
    for(let i=-24;i<=24;i++){
        const angle=i*2.5
        const major=i%6===0
        const label=i%12===0&&Math.abs(i)<24
        ticks.push(`<g transform="rotate(${angle} 164 161)">
            <path d="M164 5v${major?19:10}" stroke="#482810" stroke-width="${major?3:1.6}"/>
            ${label?'<text x="164" y="42" text-anchor="middle">'+(2182+i)+'</text>':''}
        </g>`)
    }
    return `<svg class="band" viewBox="0 0 328 145">
        ${ticks.join('')}
        <g class="needle" style="transform:rotate(${(freq-2182)*2.5}deg)">
           <path fill="#b3240c" d="M163 0h2l3 164h-8z"/>
        </g>
    </svg>`
}
function tape(s){
    const pending=readLetter(s.letter)
    const word=s.message+(s.letter?pending||'?':'')
    return [...word.padEnd(s.flags.mayday?4:6,' ')].map((letter,i)=>{
        const live=i===s.message.length
        const code=live?s.letter:alphabet[letter]||''
        const marks=[...code].map(mark=>'<i class="'+(mark==='-'?'dash':'')+'"></i>').join('')
        return `<div class="punch ${live?'printing':''}">${letter}<div>${marks}</div></div>`
    }).join('')
}
export function transmitter(s){
    const live=s.flags.dispatch&&s.freq===2182
    return `<small>III &nbsp;•&nbsp; DISTRESS TRANSMITTER <i class="pilot ${live?'lit':''}"></i></small>
      <div class="tune">
        ${key('down','−')}
        ${scale(s.freq)}
        <div class="knob" style="transform:rotate(${(s.freq-2182)*5.73}deg)"></div>
        ${key('up','+')}
        <strong>${s.freq} <span>kHz</span></strong>
      </div>
      <div class="signal ${s.held?'keyed':''}">${tape(s)}</div>
      <div class="keybed">
        <button type="button" class="lever ${s.held?'pressed':''}" aria-label="Straight key. Tap for dot, hold for dash.">
           <span class="foot"></span><span class="pivot"></span><span class="arm"></span>
        </button>
        <div class="keyGuide">${s.flags.mayday?'02 / CALL SIGN':'01 / MAYDAY'}<br>Tap or hold SPACE<br>NEXT seals a letter</div>
      </div>
      <div class="controls">
          ${key('.','• DOT')}${key('-','━ DASH')}${key('next','NEXT')}${key('clear','CLEAR','red')}${key('send','SEND ↗','submit')}
      </div>`
}
