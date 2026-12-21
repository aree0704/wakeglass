import {key} from './buttons.js'
export function numericPad(s){
    return `
    <small>RELAY 02  /  TIDE INTERLOCK</small>
    <div class="display">${s.code.padEnd(4,'_')}</div>
    <div class="digits">
    ${['1','2','3','4','5','6','7','8','9','clear','0','enter']
        .map(v=>key(v,v==='clear'?'C':v==='enter'?'↵':v,v.length>1?'red':'')).join('')}
    </div>`
}
