import {entry,pages,entriesPerPage} from '../journal/entries.js'
import {sketch} from '../journal/sketch.js'
import {seaLog} from '../journal/seaLog.js'
import {deductions} from '../journal/deductions.js'
import {button} from '../ui/buttons.js'
export function journalScreen(s,index){
    const ids=pages(s)
    const n=Math.max(1,Math.ceil(ids.length/entriesPerPage))
    const notes=ids.slice(index*entriesPerPage,(index+1)*entriesPerPage).map(id=>{
        const [heading,...body]=entry(id)
        return '<section>'+sketch(id)+'<div><strong>'+heading+'</strong><p>'+body.join('  ')+'</p></div></section>'
    })
    const special=index===-1?seaLog(s):index===-2?deductions(s):''
    return `<div class="journal">
      <div class="journalHeading">Operator’s journal <small>17 OCT 1976 • ${ids.length} ENTRIES</small></div>
      <div class="pages">${special||notes.join('')||'<p>Nothing yet. Start with the stopped clock.</p>'}</div>
      ${button('newer','← Newer','',index<=0?'disabled':'')}
      ${index<0?'✎':index+1+' / '+n}
      ${button('older','Older →','',index+1>=n?'disabled':'')}
      ${button('sealog',index===-1?'Entries':'Sea log')}
      ${button('deduce',index===-2?'Entries':'Deductions')}
      ${button('journal','Close [J]')}
    </div>`
}
