import assert from 'node:assert/strict'
import {startChapter} from '../game/src/progress/state.js'
import {requestHint,routes} from '../game/src/hints/nudge.js'
import {advanceTime} from '../game/src/progress/clock.js'
import {replay} from '../game/src/shot-mode/solver.js'
import {steer} from '../game/src/shot-mode/pilot.js'
import {rescue} from '../game/src/shot-mode/rescue.js'
import {entry,pages} from '../game/src/journal/entries.js'
import {act} from '../game/src/progress/actions.js'

let previous=null
for(const [room,steps] of routes.entries()){
    const state=startChapter(room,previous)
    const guide=startChapter(room,previous)
    const play=[replay,steer,rescue][room]
    assert.ok(steps.length>=12)
    play(state)
    assert.equal(state.solved.length,3)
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
console.log('Distinct journal pages',pages(previous).length)
