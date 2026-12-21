import {key} from './buttons.js'
import {counterweight,weights} from '../locks/launch.js'
export function cratePanel(s){
    return `
    <small>01 / LIVE CARGO</small>
    <h2>One brass key</h2>
    <p>Which crate is the kennel?</p>
    <div class="crates">
      ${['SUN','FOG','SALT'].map(n=>key(n)).join('')}
    </div>
    <p>${s.flags.steam?'Oil lies left of Buoy. Mail lies right.':'Consult the waybill aft.'}</p>`
}
export function pumpPanel(s){
    return `
    <small>02 / BILGE PUMP</small>
    <p>Measure 4 L in the 5 L tank.</p>
    <div class="tanks">
        ${[5,3].map((n,i)=>`
        <div>
            ${key('fill'+n,'Fill')}
            <div class="glass">
              <div style="height:${s.water[i]*100/n}%"></div>
              <span>${s.water[i]} / ${n} L</span>
            </div>
            ${key('drain'+n,'Drain')}
        </div>`).join('')}
    </div>
    ${key('to3','Pour →')}${key('to5','← Pour')}
    ${key('prime','PRIME PUMP','submit')}`
}
export function launchPanel(s){
    return `
    <small>03 / DAVIT BRAKE</small>
    <p>Match the full launch weight.</p>
    <div class="display">${counterweight(s)} kg</div>
    <div class="masses">
      ${weights.map(n=>key(n,n+' kg',s.mass.includes(n)?'selected':'')).join('')}
    </div>
    <p>Operator + dog + raft</p>
    ${key('launch','RELEASE RAFT','submit')}`
}
