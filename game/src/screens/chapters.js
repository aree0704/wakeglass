import {clock} from '../progress/records.js'
import {button} from '../ui/buttons.js'
export function chapterBoard(list,photos,playing){
    return `
    <div class="board">
      <small>WAKEGLASS    /    3 ROOMS    /    9 LOCKS    /    2 ENDINGS</small>
      <h2>Night crossing</h2>
      <div class="chapters">
        ${photos.map((photo,index)=>chapter(index,list,photo)).join('')}
      </div>
      ${playing?button('resume','↙ RESUME WATCH'):button('menu','↙ TITLE')}
      ${button('options','OPTIONS','settings')}
      <span>★★★   Escape in 10 min without hints</span>
    </div>`
}
function chapter(index,list,photo){
    const score=list[index]
    const available=!index||list[index-1]
    const names=['Radio Room','Chart Room','Cargo Hold']
    const jobs=['Key the Mayday','Guide the lifeboat','Escape the flood']
    const stars=score?.stars||0
    return `
    <button class="chapter" data-action="chapter" data-value="${index}" ${available?'':'disabled'}>
        <img src="${photo}" alt="">
        <small>0${index+1}   /   ${jobs[index]}</small>
        <h3>${names[index]}</h3>
        <div class="stars">${'★'.repeat(stars)}<span>${'☆'.repeat(3-stars)}</span></div>
        <div class="result">
            <div><small>BEST</small>${score?clock(score.time):'--:--'}</div>
            <div><small>HINTS</small>${score?.hints??'–'}</div>
        </div>
        <strong>${score?'REPLAY':available?'ENTER →':'LOCKED'}</strong>
    </button>`
}
