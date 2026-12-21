import {entry,pages} from '../journal/entries.js'
import {sketch} from '../journal/sketch.js'
import {button} from '../ui/buttons.js'
export function journalScreen(s,index){
    const ids=pages(s)
    const n=Math.ceil(ids.length/4)||1
    const notes=ids.slice(index*4,index*4+4).map(id=>{
        const [heading,...body]=entry(id)
        return '<section>'+sketch(id)+'<div><strong>'+heading+'</strong><p>'+body.join('  ')+'</p></div></section>'
    })
    return `<div class="journal">
      <div class="journalHeading">Operator’s journal <small>17 OCT 1976 • ${ids.length} ENTRIES</small></div>
      <div class="pages">${notes.join('')||'<p>Nothing yet. Start with the stopped clock.</p>'}</div>
      ${button('newer','← Newer','',index===0?'disabled':'')}
      ${index+1} / ${n}
      ${button('older','Older →','',index+1>=n?'disabled':'')}
      ${button('journal','Close [J]')}
    </div>`
}
