import {enableDialDrag} from "./input/dialDrag.js"
import {feedback,recoil} from "./ui/feedback.js"
import {requestHint} from "./hints/nudge.js"
import {advanceTime} from "./progress/clock.js"
import {resolutionGovernor} from "./engine/resolution.js"
import {straightKey} from "./input/telegraph.js"
import {startChapter} from './progress/state.js'
import {act} from './progress/actions.js'
import {record,records,save} from './progress/records.js'
import {buildRoom} from './rooms/build.js'
import {createRenderer} from './engine/renderer.js'
import {helm} from './camera/motion.js'
import {environment} from './lighting/fixtures.js'
import {drawHud} from './ui/hud.js'
import {focusPanel} from './ui/panel.js'
import {notify,tooltip} from './ui/notifications.js'
import {inspector} from './inventory/inspector.js'
import {turntable} from './inventory/turntable.js'
import {titleScreen} from './screens/title.js'
import {ending} from './screens/ending.js'
import {picker} from './input/picking.js'
import {shortcut} from './input/shortcuts.js'
import {sound,ambience} from './audio/mixer.js'
import {stageShot} from "./progress/voyage.js"
import {chapterBoard} from "./screens/chapters.js"
import {thumbnails} from "./screens/thumbnails.js"
import {resetSeed} from './engine/random.js'
async function boot(){
    await Promise.all(['16px Mono','16px Type','16px Hand','bold 16px Hand'].map(font=>document.fonts.load(font)))
    const params=new URLSearchParams(location.search)
    const shot=params.get('shot')
    const test=params.has("playtest")
    resetSeed(params.get('seed'))
    const canvas=document.querySelector('#deck')
    const menu=document.querySelector('#menu')
    const display=createRenderer(canvas)
    const resolution=resolutionGovernor(display)
    const view=helm()
    const env=environment(display.renderer)
    const spin=turntable(env)
    const pick=picker(canvas,view.camera)
    const list=shot||test?[]:records()
    let s=startChapter()
    const rooms=[]
    const getRoom=i=>rooms[i]??=buildRoom(i,env)
    let photos=null,playing=false
    let room=getRoom(0)
    let hover=null,scale=1,screen=shot?'':'title'
    let time=1,last=performance.now()
    function resize(){
        scale=resolution.fit()
    }
    function ui(){
        drawHud(s)
        inspector(s,spin)
        document.querySelector('#focus').innerHTML=focusPanel(s)
        if(screen==="board"&&!photos){
            photos=thumbnails(display,getRoom,3)
            resize()
            frame(1)
        }
        menu.innerHTML=screen==="board"?chapterBoard(list,photos,playing):screen==='title'?titleScreen():screen==='end'?ending(s):''
    }
    function clearHover(){
        hover=null
        tooltip(null)
    }
    function run(action,value){
        if(action==='mute') return sound(action)
        if(action==='menu'||action==='board'){
            screen=action==="board"||playing?"board":"title"
            ui()
            return
        }
        if(action==="chapter"||action==="start"||action==="resume"){
            if(action!=="resume"){
                s=startChapter(Number(value)||0)
                room=getRoom(s.room)
                view.move(0,null,true)
            }
            playing=true
            screen=''
            ui()
            sound(action)
            return
        }
        if(screen) return
        if(action==='hint'){
            if(s.stalled<90) return
            notify(requestHint(s))
            sound(action)
            ui()
            return
        }
        const old=s.items.length
        const wall=s.wall,focus=s.target,count=s.solved.length
        const message=act(s,action,value)
        clearHover()
        if(focus!==s.target||wall!==s.wall)
            view.move(s.wall,room.targets[s.target],!!shot)
        if(count!==s.solved.length) room.lamp.shadow.needsUpdate=true
        sound(action,value,count!==s.solved.length,s.solved.length===3?s.room:-1)
        notify(message)
        if(s.solved.length===3){
            record(s,list)
            if(!shot&&!test) save(list)
            playing=false
            screen="end"
            notify()
        }
        ui()
        feedback(old,s)
        if(action==="key"&&count===s.solved.length&&message&&!message.startsWith("Carrier")) recoil()
    }
    enableDialDrag(document.querySelector("#focus"),run)
    function frame(dt){
        const flash=time%11<.23||time%11>.32&&time%11<.48
        room.update(s,time,flash||!!shot)
        view.step(dt,time)
        display.draw(room.scene,view.camera,hover)
    }
    function tick(now){
        const dt=Math.max(0,(now-last)/1000)
        last=now
        if(!screen&&!document.hidden){
            resolution.sample(dt)
            if(advanceTime(s,dt)) drawHud(s)
            ambience(time+dt,time)
            time+=dt
            frame(dt)
        }
        requestAnimationFrame(tick)
    }
    resize()
    window.onresize=()=>{resize();frame(1)}
    document.onvisibilitychange=()=>last=performance.now()
    straightKey(()=>screen?null:s,run)
    canvas.onpointermove=e=>{
        if(s.target==="chart"&&s.flags.route){
            const r=canvas.getBoundingClientRect()
            const layer=document.querySelector("#focus").style
            layer.setProperty("--uvx",(e.clientX-r.left)/scale+"px")
            layer.setProperty("--uvy",(e.clientY-r.top)/scale+"px")
        }
        if(screen||s.target||s.note||view.busy()) return
        hover=pick(e,room.scene)
        tooltip(e,hover,scale)
    }
    canvas.onpointerleave=clearHover
    document.onclick=e=>{
        const button=e.target.closest('button')
        if(button){
            const {action,value,item}=button.dataset
            run(item?'item':action,item||value)
            return
        }
        if(e.target!==canvas||view.busy()) return
        if(s.target||s.note) return run('back')
        const hit=pick(e,room.scene)
        if(hit) run('look',hit.userData.target.id)
    }
    window.onkeydown=e=>{
        if(e.key.toLowerCase()==='m') return run('mute')
        if(e.key==='Enter'&&screen==='title') return run('start')
        if(!screen) shortcut(e,s,run)
    }
    if(shot){
        s=stageShot(shot,list)
        room=getRoom(s.room)
        if(shot==="board") screen="board"
        if(shot==="ending") screen="end"
        if(shot==="opening") screen="title"
        view.move(s.wall,room.targets[s.target],true)
        if(shot==='radio') hover=room.targets.cabinet
    }
    ui()
    frame(1)
    requestAnimationFrame(()=>requestAnimationFrame(()=>window.ready=location.search))
    if(test){
        window.testDeck={
            state:()=>s,
            list,
            room:()=>room,
            camera:view.camera,
            skip:dt=>{
                if(advanceTime(s,dt)) drawHud(s)
                view.step(1,time)
                room.update(s,time,false)
                room.scene.updateMatrixWorld(true)
            },
            draw:()=>frame(1)
        }
    }else if(!shot) requestAnimationFrame(tick)
}
boot()
