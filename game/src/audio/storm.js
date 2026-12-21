import {noise} from './noise.js'
import {tone} from './tone.js'
export function rain(ctx){
    const filter=noise(ctx,4,1600,.082,true)
    const lfo=ctx.createOscillator()
    lfo.frequency.value=.12
    const amount=ctx.createGain()
    amount.gain.value=560
    lfo.connect(amount).connect(filter.frequency)
    lfo.start()
}
export function thunder(ctx){
    noise(ctx,3,128,1.5)
    tone(ctx,90,26,2.9,.15,'triangle',.26)
}
export function hull(ctx){
    tone(ctx,112,83,1.1,.027,'sawtooth')
    tone(ctx,120,115,.85,.028,'triangle',.16)
}
