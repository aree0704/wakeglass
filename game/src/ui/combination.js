import {key} from './buttons.js'
export function combination(s){
    return `
    <div class="shackle"></div>
    <div class="lockBody">
      <small>SHIP TIME • H : M M</small>
      <div class="wheels">
        ${[...s.code].map((n,i)=>`
        <div>${key('+'+i,'▲')}<strong>${n}</strong>${key('-'+i,'▼')}</div>`).join('')}
      </div>
      ${key('open','PULL SHACKLE','submit')}
    </div>`
}
