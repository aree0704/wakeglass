import {button} from '../ui/buttons.js'
import {clock} from '../progress/records.js'
export function ending(s){
    const [title,text,next]=stories[s.room]
    return `<article>
      <small>0${s.room+1}   /   LOCKS 3 OF 3     •     ${clock(s.elapsed)}     •     ${s.hints} HINTS</small>
      <h2>${title}</h2>
      <p>${text}</p>
      ${next?button('chapter',next+' →','primary','data-value="'+(s.room+1)+'"'):''}
      ${button('board','CHAPTERS')}
    </article>`
}
const stories=[
    ['MOTH','“Forty of us here. We’re circling back. Get to the chart room and mark a safe course through the reef.” You pocket the blacklight.','CHART ROOM'],
    ['SIGNAL SEEN','The launch drops anchor beyond the rocks. A key falls from the hoist. From the flooded hold comes a bark.','CARGO HOLD'],
    ['ALL ABOARD','Moth hauls you out of the swell. Buoy shakes half the North Sea over the captain. Forty passengers and crew, one radio operator, one very wet dog. No one left behind.']
]
