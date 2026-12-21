import {button} from '../ui/buttons.js'
export function optionsScreen(settings,playing){
    function toggle(key,label,on='ON',off='OFF'){
        const value=settings[key]?on:off
        return button('toggle',label+'<b>'+value+'</b>','toggle','data-value="'+key+'" aria-pressed="'+!!settings[key]+'"')
    }
    return `<article class="options">
      <small>WAKEGLASS • ACCESSIBILITY</small>
      <h2>Options</h2>
      ${toggle('large','Reading size','LARGE','STANDARD')}
      ${toggle('still','Reduce motion')}
      ${toggle('contrast','High contrast outlines')}
      ${playing?button('save','SAVE & EXIT'):''}
      ${button('return','↙ BACK','primary')}
    </article>`
}
