import {button} from '../ui/buttons.js'
export function titleScreen(saved){
    return `
    <article>
      <small>17 OCT 1976   /   NORTH SEA   /   03:20</small>
      <h2>WAKEGLASS</h2>
      <p>${document.title}</p>
      <div>The ferry has struck a reef. The crew is gone.<br>Find out who needs you on the other end of the wire.</div>
      ${saved?button('continue','CONTINUE','primary'):''}
      ${button('start',saved?'NEW GAME':'BOARD THE FERRY →',saved?'':'primary')}
      ${button('board','CHAPTERS')}
      ${button('options','OPTIONS')}
      <small>A / D TURN   •   J JOURNAL   •   ESC BACK   •   M SOUND</small>
    </article>`
}
