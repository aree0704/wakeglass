import {button} from '../ui/buttons.js'
import {catalog} from './catalog.js'
import {codeTable} from '../clues/morse.js'
export function inspector(s,spin){
    const el=document.querySelector('#inspect')
    if(!s.note){
        el.replaceChildren()
        return
    }
    const [title,...lines]=catalog[s.note]
    const card=s.note==='card'
    if(s.note==="watch"&&s.flags.readTide) lines.splice(-1,1,
        '<span class="tideCopy">03.20  <i>47</i> → <i>26</i></span>')
    el.innerHTML=`
      <section class="notepane ${s.note}">
        ${button('back','×','close')}
        <h2>${title}</h2>
        ${card?codeTable():'<div class="object"></div>'}
        ${lines.map(line=>'<p>'+line+'</p>').join('')}
        ${button('combine',s.pair?'Cancel pairing':'Combine +')}
        ${card?'':'<span style="font:15px Mono">Drag to rotate</span>'}
      </section>`
    if(!card) spin(el.querySelector('.object'),s.note)
}
