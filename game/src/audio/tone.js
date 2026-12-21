export function tone(ctx,from,to,duration,volume,wave='sine',delay=0){
    const oscillator=ctx.createOscillator()
    const gain=ctx.createGain()
    const start=ctx.currentTime+delay
    oscillator.type=wave
    oscillator.frequency.setValueAtTime(from,start)
    oscillator.frequency.exponentialRampToValueAtTime(to,start+duration)
    gain.gain.setValueAtTime(.001,start)
    gain.gain.linearRampToValueAtTime(volume,start+.006)
    gain.gain.exponentialRampToValueAtTime(.0001,start+duration)
    oscillator.connect(gain).connect(ctx.destination)
    oscillator.start(start)
    oscillator.stop(start+duration+.02)
}
