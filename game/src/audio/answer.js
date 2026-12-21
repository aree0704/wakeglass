import {tone} from './tone.js'
export function answer(ctx,chapter){
    const notes=[
        [659,659,523,659],
        [329,392,493,587],
        [261,329,392,493,523,659]
    ][chapter]
    notes.forEach((pitch,i)=>{
        const delay=i*.19
        tone(ctx,pitch,pitch,.58,.08,'sine',delay)
        if(chapter===2) tone(ctx,pitch/2,pitch/2,1.85,.095,'triangle',delay)
    })
}
