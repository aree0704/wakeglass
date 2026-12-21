import {inspectionTorch} from "../lighting/blacklight.js"
import {chartCase} from '../props/mapCase.js'
import {compass} from '../props/compass.js'
import {depthLevers} from '../props/levers.js'
import {signalFlags} from '../props/signalFlags.js'
import {notebook} from '../props/notebook.js'
import {shelf} from '../props/shelf.js'
import {pinboard} from '../props/pinboard.js'
import {writingDesk} from '../props/desk.js'
import {pilotBoards} from '../clues/route.js'
import {beacon} from '../props/lamp.js'
export function chartRoom([front,right,back,left]){
    writingDesk(front)
    const torch=inspectionTorch(front)
    const trace=chartCase(front)
    const steer=compass(front)
    const gauge=depthLevers(front)
    signalFlags(front)
    const paper=notebook(front,153,101,104,'sheet','Soundings','red')
    shelf(right,0,88,21)
    beacon(front,0,336,29)
    for(const [wall,key] of [[right,'bridge'],[back,'dictionary'],[left,'compassRose']]){
        const [title,...lines]=pilotBoards[key]
        pinboard(wall,0,201,key,title,lines,137,138)
    }
    return s=>{
        trace(s.flags.route)
        torch.visible=!!s.flags.route&&s.target==="chart"
        steer(s.flags.lens)
        gauge(s.levels)
        paper.visible=!s.flags.sheet
    }
}
