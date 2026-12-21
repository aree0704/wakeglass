export function advanceTime(s,dt){
    const pending=s.stalled<90
    s.elapsed+=dt
    s.stalled+=dt
    return pending&&s.stalled>=90
}
