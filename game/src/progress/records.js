export function records(){
    try{
        return JSON.parse(localStorage.getItem('wakeglass76'))||[]
    }catch{
        return []
    }
}
export function record(s,list){
    const time=Math.max(1,Math.round(s.elapsed))
    const stars=s.hints===0&&time<=600?3:s.hints<2?2:1
    const old=list[s.room]
    list[s.room]={
        time:Math.min(time,old?.time??Infinity),
        stars:Math.max(stars,old?.stars||0),
        hints:s.hints
    }
    return stars
}
export function save(list){
    try{
        localStorage.setItem('wakeglass76',JSON.stringify(list))
    }catch{}
}
export function clock(seconds){
    return String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(Math.floor(seconds%60)).padStart(2,'0')
}
