import {button} from '../ui/buttons.js'
import {clock} from '../progress/records.js'
export function ending(s){
    const [title,text,next]=s.room<2?stories[s.room]:endings[Number(!!s.flags.stowaway)]
    return `<article>
      <small>0${s.room+1}   /   LOCKS 3 OF 3     •     ${clock(s.elapsed)}     •     ${s.hints} HINTS</small>
      <h2>${title}</h2>
      <p>${text}</p>
      ${next?button('chapter',next+' →','primary','data-value="'+(s.room+1)+'"'):''}
      ${button('board','CHAPTERS')}
      ${button('journal','JOURNAL [J]')}
    </article>`
}
const stories=[
    ['MOTH','“Forty of us here. We’re circling back. Get to the chart room and mark a safe course through the reef.” You pocket the blacklight.','CHART ROOM'],
    ['SIGNAL SEEN','The launch drops anchor beyond the rocks. A key falls from the hoist. From the flooded hold comes a bark.','CARGO HOLD']
]
export const endings=[
    ['ONE LIGHT','Moth pulls you and Buoy aboard. The purser counts forty-one. As the ferry slips below the swell, a light blinks behind the blue hatch. Buoy won’t stop barking.'],
    ['ALL ABOARD','You pass Kit’s note to the captain. Moth doubles back to the blue hatch. A pair of cold hands grabs the line. Buoy licks the forty-second face on board.']
]
