import {button} from './buttons.js'
function choose(value,label){
    return button('station',label,'','data-value="'+value+'"')
}
export function stationPanel(s){
    const f=s.flags
    switch(s.target){
        case 'duty':
            return f.badge?'<p>Vale’s tag • Slot under the starboard barometer.</p>':
                choose('rook','Rook')+choose('vale','Vale')+choose('fenn','Fenn')
        case 'pressure':
            return f.pin?'<p>Locker pin released.</p>':choose('tap','Insert tag & tap')
        case 'compassRose':
            return f.aligned?'<p>Corrected east.</p>':choose('west','West')+choose('east','East')
        case 'bell':
            return f.released?'<p>Port line released.</p>':
                '<p>Strokes • '+s.rings+'/6</p>'+choose('ring','Ring')+choose('reset','Reset')+choose('pull','Pull')
        case 'flare':
            return f.halyard?'<p>Line rigged.</p>':choose('gun','Inspect gun')+choose('rig','Rig line')
        case 'kettle':
            return f.steam?'<p>Oil left of dog. Mail right of dog. One crate of each.</p>':choose('steam','Steam waybill')
        case 'aid':
            if(!f.sling) return choose('sling','Take sling')
            return f.packed?'<p>Lever packed.</p>':choose('pack','Pack lever seal')
        case 'waybill':
            return f.steam?'<p>Oil left of dog. Mail right of dog.</p>':''
        default:
            return ''
    }
}
