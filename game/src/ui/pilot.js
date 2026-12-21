import {button,key,sweep} from './buttons.js'
export function chartPanel(s){
    return `
    <small>HARBOUR SURVEY   /   1976</small>
    <h2>North Pass</h2>
    ${s.flags.route?`
        <div class="trace">UV  •  ROUTE FOUND</div>
        <p>Start at DOCK. Follow the arrows in order.</p>
        <p>Check the pilot’s correction to starboard before steering.</p>
        ${button('back','PLOT COURSE →','submit')}`
        :'<p>Security ink. Use the purser’s torch to trace a passage through the reef.</p>'+sweep(s)}`
}
export function coursePanel(s){
    return `
    <small>01 / COURSE RECORDER</small>
    <div class="display">${s.code.padEnd(3,'_')}</div>
    <div class="rose">
        ${key('N')}${key('W')}${key('E')}${key('S')}
    </div>
    ${key('clear','RESET')}${key('set','SET COURSE','submit')}`
}
export function leverPanel(s){
    return `
    <small>02 / ARRIVAL DEPTHS</small>
    <div class="tracks">
      ${s.levels.map((level,index)=>key(index,
        '<i style="bottom:'+((level-1)*38+5)+'%">'+level+'</i>','track')).join('')}
    </div>
    <p>Tap to cycle • fathoms</p>
    ${key('set','CHECK DEPTHS','submit')}`
}
export function flagsPanel(s){
    const colors={R:'Red',B:'Blue',G:'Gold',W:'White'}
    return `
    <small>03 / SIGNAL HOIST</small>
    <div class="display">${s.code.padEnd(3,'_')}</div>
    <div class="flags">
        ${Object.entries(colors).map(([id,name])=>key(id,name,'flag '+name)).join('')}
    </div>
    ${key('clear','LOWER')}${key('set','HOIST','submit')}`
}
