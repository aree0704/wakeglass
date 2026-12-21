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
    await check('footer','LOCKS')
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
}
