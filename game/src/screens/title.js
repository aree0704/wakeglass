import {button} from '../ui/buttons.js'
export function titleScreen(){
    return `
    <article>
      <small>17 OCT 1976   /   NORTH SEA   /   03:20</small>
      <h2>WAKEGLASS</h2>
      <p>${document.title}</p>
      <div>The ferry has struck a reef. The crew is gone.<br>Find out who needs you on the other end of the wire.</div>
      ${button('start','BOARD THE FERRY →','primary')}
      ${button('board','CHAPTERS')}
      <small>CLICK TO INSPECT   •   A / D TURN   •   ESC BACK   •   M SOUND</small>
    </article>`
}
