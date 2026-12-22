import {levels,changes} from '../sea/stages.js'
import {sketch} from './sketch.js'
export function observed(s){
    return s.journal.filter(id=>id.startsWith('sea'+s.room+'-')).length
}
export function seaLog(s){
    const now=observed(s)
    return `<section><div>
        <strong>WHAT THE SEA CHANGED ${now}/${changes[s.room].length}</strong>
        <p>Every four minutes and each rejected code let more sea in. At knee height it stops rising. There’s still time.</p>
    </div></section>`+changes[s.room].map(({note},i)=>`
        <section>${sketch(['paper','pressure','radio'][i])}
            <div><strong>${levels[i+1]}</strong><p>${now>i?note:'Still above water.'}</p></div>
        </section>`).join('')
}
