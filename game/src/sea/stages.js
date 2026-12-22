export const levels=['DRY','ANKLE','SHIN','KNEE']
export const interval=240
export const changes=[
    [
        {
            label:'Page floats → Vale’s log',
            note:'A page floats out from under the locker. Fit it to Vale’s log.'
        },
        {
            label:'Lit chart → E then W',
            note:'The lamp swings onto the starboard chart. Read EAST first, then WEST.'
        },
        {
            label:'Short → upper circuit',
            note:'The lower relay shorts out. Switch to the upper circuit at the relay or radio.'
        }
    ],
    [
        {
            label:'Salt clears → steer east',
            note:'The sea washes salt from a plate. North Pass uses the EAST correction.'
        },
        {
            label:'Wet plate → Bell 3 fm',
            note:'A number shows through the damp depth plate. Bell buoy marks three fathoms.'
        },
        {
            label:'Flood → port flare case',
            note:'The flag locker floods. The dry halyard is in the port flare case.'
        }
    ],
    [
        {
            label:'Oil left → mail right',
            note:'Oil beads on the left crate. Mail must be to the right of the dog.'
        },
        {
            label:'Tracks → letter to port',
            note:'Wet footprints point to a folded letter on the port crates.'
        },
        {
            label:'Red line → 4 litres',
            note:'A red mark appears on the large primer cylinder. Stop at four litres.'
        }
    ]
]
export function stageOf(s){
    return s.seas?.[s.room]||0
}
export function surge(s){
    s.seas??=[0,0,0]
    const old=stageOf(s)
    if(old>=levels.length-1) return ''
    s.seas[s.room]++
    const id='sea'+s.room+'-'+old
    if(!s.journal.includes(id)) s.journal.push(id)
    if(!s.room&&old===0&&!s.flags.scrap){
        s.flags.scrap=true
        s.items.push('scrap')
        s.journal.push('scrap')
    }
    return changes[s.room][old].note
}
export function shorted(s){
    return s.room===0&&stageOf(s)===3&&!s.flags.upper
}
export function seaAction(s,cmd){
    if(cmd==='flush'&&s.room===0&&!stageOf(s)&&s.flags.torch) return surge(s)
    if(cmd==='upper'&&shorted(s)){
        s.flags.upper=true
        s.stalled=0
        if(s.solved.includes(s.target)) s.target=''
        return 'Upper circuit live. The emergency lamp steadies.'
    }
}
export function remaining(s){
    return interval-Math.floor(s.elapsed%interval)
}
