export function noise(ctx,seconds,freq,volume,loop=false){
    const length=Math.floor(seconds*ctx.sampleRate)
    const buffer=ctx.createBuffer(1,length,ctx.sampleRate)
    const data=buffer.getChannelData(0)
    for(let i=0;i<length;i++) data[i]=Math.random()*2-1
    const source=ctx.createBufferSource()
    source.buffer=buffer
    source.loop=loop
    const band=ctx.createBiquadFilter()
    band.type='lowpass'
    band.frequency.value=freq
    const gain=ctx.createGain()
    gain.gain.setValueAtTime(volume,ctx.currentTime)
    if(!loop) gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+seconds)
    source.connect(band).connect(gain).connect(ctx.destination)
    source.start()
    return band
}
