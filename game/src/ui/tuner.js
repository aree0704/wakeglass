import {key} from './buttons.js'
import {dots} from '../clues/morse.js'
export function transmitter(s){
    return `
    <small>MF • DISTRESS TRANSMITTER</small>
    <div class="tune">
      ${key('down','−')}
      <div class="knob" style="transform:rotate(${(s.freq-2182)*5.73}deg)"></div>
      ${key('up','+')}
      <strong>${s.freq} kHz</strong>
    </div>
    <div class="display signal">${s.message.padEnd(4,'_')} <span>${dots(s.letter)}</span></div>
    <div class="keys">
      ${key('.','• DOT')}${key('-','━ DASH')}${key('next','NEXT')}
    </div>
    ${key('clear','CLEAR','red')}${key('send','SEND  ↗','submit')}
    <p>Space tap or hold • NEXT seals a letter.</p>`
}
