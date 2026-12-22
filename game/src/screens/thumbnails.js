import {helm} from '../camera/motion.js'
import {startChapter} from '../progress/state.js'
export function thumbnails(display,getRoom,count){
    const view=helm(480/270)
    view.step(1,0)
    display.resize(480,270)
    return Array.from({length:count},(_,i)=>{
        const room=getRoom(i)
        view.move(0,null,true,i)
        view.step(1,0)
        room.update(startChapter(i),0,true)
        room.lamp.shadow.needsUpdate=true
        display.draw(room.scene,view.camera,null)
        return display.renderer.domElement.toDataURL('image/jpeg',.89)
    })
}
