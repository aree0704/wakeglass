export function startChapter(room=0,previous=null){
    return {
        journal:previous?.journal.slice()||[],
        seas:previous?.seas?.slice()||[0,0,0],
        response:'',
        hintsByStep:{},
        rings:0,
        levels:[1,1,1],
        water:[0,0],
        mass:[],
        room,
        solved:[],
        flags:room===1?{uv:true}:room===2?{brass:true}:{},
        items:room===1?["uv"]:room===2?["brass"]:[],
        freq:2171,
        wall:0,
        target:'',
        note:'',
        code:'',
        message:'',
        letter:'',
        pair:false,
        elapsed:0,
        stalled:0,
        hints:0
    }
}
export function find(s,id){
    if(s.flags[id]) return
    s.flags[id]=true
    s.items.push(id)
    s.stalled=0
}
export function solve(s,id,...items){
    if(s.solved.includes(id)) return
    s.solved.push(id)
    for(const item of items) find(s,item)
    s.stalled=0
    s.target=''
    s.code=''
}
