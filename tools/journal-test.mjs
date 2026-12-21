import assert from 'node:assert/strict'
import {startChapter} from '../game/src/progress/state.js'
import {requestHint,routes} from '../game/src/hints/nudge.js'
import {advanceTime} from '../game/src/progress/clock.js'
import {replay} from '../game/src/shot-mode/solver.js'
import {steer} from '../game/src/shot-mode/pilot.js'
import {rescue} from '../game/src/shot-mode/rescue.js'
import {entry,pages,entryCapacity,pageCapacity} from '../game/src/journal/entries.js'
import {act} from '../game/src/progress/actions.js'
import {shorted,stageOf,remaining} from '../game/src/sea/stages.js'
import {wrongSetting} from '../game/src/sea/mistakes.js'
import {locks} from '../game/src/ui/manifest.js'
import {stageShot} from '../game/src/progress/voyage.js'

let previous=null
for(const [room,steps] of routes.entries()){
    const state=startChapter(room,previous)
    const guide=startChapter(room,previous)
    const play=[replay,steer,rescue][room]
    assert.ok(steps.length>=12)
    play(state)
    assert.equal(state.solved.length,3)
    assert.deepEqual(state.solved,locks[room].map(([id])=>id))
    for(const [id,...tips] of steps){
        assert.ok(state.journal.includes(id),'Unrecorded route step '+id)
        assert.equal(new Set(tips).size,3)
        for(const tip of tips){
            advanceTime(guide,89)
            assert.equal(requestHint(guide),undefined)
            advanceTime(guide,1)
            assert.ok(requestHint(guide).endsWith(tip),id)
            assert.equal(requestHint(guide),undefined)
        }
        guide.journal.push(id)
    }
    for(const id of pages(state)){
        const [title,...lines]=entry(id)
        assert.ok(title&&lines.join('').length>5,'Empty field note '+id)
    }
    console.log('Room',room+1,steps.length,'steps',guide.hints,'hint tiers')
    previous=state
}
assert.equal(previous.journal.filter(id=>id.startsWith('voice-')).length,3)
assert.equal(new Set(previous.journal).size,previous.journal.length)
const fresh=startChapter(2)
act(fresh,'look','kennel')
act(fresh,'key','FOG')
assert.equal(fresh.solved.length,0)
act(fresh,'back')
act(fresh,'look','aid')
act(fresh,'station','sling')
advanceTime(fresh,57)
act(fresh,'station','sling')
assert.equal(fresh.stalled,57)

const quick=startChapter()
function quickLook(id,choice){
    act(quick,'look',id)
    if(choice) act(quick,'station',choice)
    act(quick,'back')
}
quickLook('log')
quickLook('duty','vale')
quickLook('pressure','tap')
act(quick,'look','locker')
for(const d of ['+0','+0','+0','+1','+1','open']) act(quick,'key',d)
assert.equal(stageOf(quick),0)
assert.ok(quick.flags.torch&&!quick.flags.scrap)
act(quick,'sea','flush')
act(quick,'sea','flush')
assert.equal(stageOf(quick),1)
assert.equal(quick.items.filter(id=>id==='scrap').length,1)
act(quick,'item','scrap')
act(quick,'combine')
act(quick,'item','log')
assert.ok(quick.flags.watch)
assert.equal(quick.elapsed,0)
console.log('Dry locker and manual scupper allow immediate play')

const collected=new Set(pages(previous))
for(let room=0;room<3;room++){
    const s=startChapter(room)
    advanceTime(s,239.99)
    assert.equal(stageOf(s),0)
    assert.equal(remaining(s),1)
    advanceTime(s,.01)
    assert.equal(stageOf(s),1)
    assert.equal(remaining(s),240)
    const wrong=[['locker','open'],['depth','set'],['pump','prime']][room]
    act(s,'look',wrong[0])
    act(s,'key',wrong[1])
    assert.equal(stageOf(s),2)
    advanceTime(s,239)
    assert.equal(stageOf(s),2)
    advanceTime(s,1)
    assert.equal(stageOf(s),3)
    advanceTime(s,3600)
    assert.equal(stageOf(s),3)
    assert.equal(s.journal.filter(id=>id.startsWith('sea')).length,3)
    for(const id of pages(s)) collected.add(id)
    if(!room){
        assert.ok(shorted(s))
        act(s,'sea','upper')
        assert.ok(!shorted(s))
    }
}
assert.equal(collected.size,entryCapacity)
console.log('All',entryCapacity,'possible journal entries plus sea log and deductions,',pageCapacity,'pages')
const attempts=['open','enter','send','set','set','set','SUN','prime','launch']
for(const [i,[id]] of locks.flat().entries()){
    const s=startChapter(Math.floor(i/3))
    act(s,'look',id)
    if(id==='radio') s.flags.dispatch=true
    assert.ok(wrongSetting(s,'key',attempts[i]),id)
    act(s,'key',attempts[i])
    assert.equal(stageOf(s),1,id)
}
const cover=stageShot('radio',[])
assert.equal(stageOf(cover),2)
assert.equal(remaining(cover),80)
assert.equal(90-cover.stalled,41)
assert.deepEqual(cover.solved,['locker'])
const keyed=stageShot('morse',[])
assert.equal(keyed.freq,2182)
assert.ok(keyed.held&&keyed.message==='MAYDA'&&keyed.letter==='-.--')
console.log('Nine wrong settings, time boundaries and capture states passed')
