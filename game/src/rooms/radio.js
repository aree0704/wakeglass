import {headset} from "../props/headset.js"
import {curledLead} from "../props/cable.js"
import {papers} from "../props/pencils.js"
import {signalLocker} from '../props/locker.js'
import {relayCabinet} from '../props/safe.js'
import {stoppedClock} from '../props/clock.js'
import {receiver} from '../props/receiver.js'
import {morseKey} from '../props/telegraph.js'
import {writingDesk} from '../props/desk.js'
import {deskLamp,beacon} from '../props/lamp.js'
import {notebook} from '../props/notebook.js'
import {mug} from '../props/coffee.js'
import {pinboard} from '../props/pinboard.js'
import {sign,box} from '../engine/shapes.js'
export function radioRoom([front,right,back,left]){
    const locker=signalLocker(front)
    const relay=relayCabinet(front)
    stoppedClock(front,0,279)
    writingDesk(front)
    papers(front)
    headset(front,156,164,64)
    curledLead(front)
    const tune=receiver(front)
    morseKey(front,42,95,109)
    deskLamp(front,-154,95,67)
    const log=notebook(front,-74,99,104,'log','Logbook','red')
    const card=notebook(front,155,100,109,'card','Morse','blue')
    const mugProp=mug(front,-134,95,108)
    beacon(front,303,263,24)
    sign(front,297,226,7,126,19,'EMERGENCY','#801f11')
    pinboard(right,0,188,'tides','Tide table',['WATCH   E    W','02.10   19   44','03.20   47   26','04.30   26   39'])
    pinboard(left,0,188,'roster','Boat roster',['01   TERN','02   MOTH','03   GULL','------------','PASSENGERS  36','CREW         4'])
    pinboard(back,0,184,"orders","Standing orders",["CLOCK  >  LOCKER","TIDE   >  RELAY","ROSTER >  RADIO"])
    return (s,t)=>{
        locker(s.solved.includes('locker'))
        relay(s.solved.includes('cabinet'))
        tune(s.freq)
        log.visible=!s.flags.log
        card.visible=!s.flags.card
        mugProp.position.x=-134+Math.sin(t)*1.5
    }
}
