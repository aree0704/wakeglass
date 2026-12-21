export async function smoke(request,evaluate,visit){
    await visit('?live=1')
    async function mouse(type,x,y){
        await request('Input.dispatchMouseEvent',{type,x,y,button:'left',clickCount:1})
    }
    async function click(x,y){
        await mouse('mouseMoved',x,y)
        await mouse('mousePressed',x,y)
        await mouse('mouseReleased',x,y)
    }
    async function press(key){
        await request('Input.dispatchKeyEvent',{type:'keyDown',key})
        await request('Input.dispatchKeyEvent',{type:'keyUp',key})
    }
    async function check(selector,needle){
        const text=await evaluate('document.querySelector('+JSON.stringify(selector)+')?.innerText')
        if(!text?.includes(needle)) throw Error('Missing '+needle+' in '+text)
        console.log('Confirmed',needle)
    }
    async function frames(){
        await evaluate('new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done(true))))')
    }
    await check('article','WAKEGLASS')
    await press('Enter')
    await frames()
    await check('footer','locks')
    await check('header','RELAY 02')
    await check('.seaGauge','DRY')
    await click(528,463)
    await check('#inspect','Radio log')
    await press('Escape')
    await press('d')
    await frames()
    await frames()
    await click(640,360)
    await check('#focus','Tide table')
    await press('Escape')
    await click(107,36)
    await check('#menu','RESUME WATCH')
    await evaluate("document.querySelector('[data-action=resume]').click()")
    await check('footer','Radio log')
    await press('m')
    await press('m')
    await press('j')
    await check('#menu','Tide table')
    await press('j')
    await visit('?live=reload')
    await check('#menu','CONTINUE')
    await press('Enter')
    await check('footer','Radio log')
    await press('j')
    await check('#menu','Tide table')
    console.log('Normal loop, keyboard, pointer, pause and reload passed')
    await visit('?playtest=mechanisms')
    await press('Enter')
    async function center(id){
        return evaluate(`(()=>{
            const t=window.testDeck
            t.skip(1)
            const o=t.room().targets['${id}']
            const p=o.getWorldPosition(o.position.clone()).project(t.camera)
            return [(p.x+1)*640,(1-p.y)*360]
        })()`)
    }
    await click(...await center('locker'))
    await evaluate("document.querySelector('[data-value=\"+1\"]').click()")
    if(!await evaluate("testDeck.state().code==='010'")) throw Error('Wheel skipped a digit')
    await press('Escape')
    await click(...await center('radio'))
    await check('.tune','2171')
    const detent=await evaluate(`(()=>{
        document.querySelector('[data-value=up]').click()
        const frames=document.querySelector('.needle').getAnimations()[0].effect.getKeyframes()
        return [testDeck.state().freq,frames.map(f=>f.transform)]
    })()`)
    if(detent[0]!==2172||detent[1].length!==4) throw Error('No dial settling')
    console.log('Detent and settling',detent)
    const point=await evaluate(`(()=>{
        const r=document.querySelector('.lever').getBoundingClientRect()
        return [r.x+r.width*.75,r.y+r.height*.55]
    })()`)
    await mouse('mousePressed',...point)
    await evaluate('new Promise(done=>setTimeout(()=>done(true),330))')
    if(!await evaluate("testDeck.state().held&&testDeck.state().letter==='-'&&!!document.querySelector('.pressed')"))
        throw Error('Long contact')
    await mouse('mouseReleased',...point)
    if(!await evaluate("!testDeck.state().held&&testDeck.state().letter==='-'"))
        throw Error('Key bounce or stuck key')
    console.log('One wheel click and sustained pointer contact passed')
}
