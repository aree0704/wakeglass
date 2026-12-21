export function discover(s,id){
    const flag=milestones[id]
    if(!flag||s.flags[flag]) return
    s.flags[flag]=true
    s.stalled=0
}
const milestones={
    bridge:'bridge',
    letter:'stowaway',
    clock:'time',
    tides:'readTide',
    roster:'crew',
    dictionary:'readFlags',
    weights:'scales',
    waybill:'manifest'
}
