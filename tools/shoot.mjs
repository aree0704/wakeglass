import {smoke} from "./live.mjs"
import {navigateFerry} from "./playtest.mjs"
import {spawn} from 'node:child_process'
import {readFileSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs'
import {setTimeout as pause} from 'node:timers/promises'
const browserPath='/home/aree/.cache/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-linux64/chrome-headless-shell'
const profile=mkdtempSync('/tmp/wakeglass-')
const server=spawn(process.execPath,['serve.ts','--port','8080'])
const chrome=spawn(browserPath,[
    '--user-data-dir='+profile,'--no-sandbox','--enable-unsafe-swiftshader',
    '--remote-debugging-port=9266','--window-size=1280,800','--disable-background-networking',
    '--disable-dev-shm-usage','--no-first-run','about:blank'
])
chrome.stderr.on('data',b=>{
    if(/ERROR.*shader/i.test(b)) console.error(b.toString().slice(0,400))
})
const shots=JSON.parse(readFileSync('shots.json'))
let socket,id=0
const pending=new Map()
const errors=[]
function request(method,params={}){
    return new Promise((resolve,reject)=>{
        pending.set(++id,{resolve,reject})
        socket.send(JSON.stringify({id,method,params}))
    })
}
function receive(event){
    const data=JSON.parse(event.data)
    const {method,params}=data
    if(data.id){
        const promise=pending.get(data.id)
        pending.delete(data.id)
        if(data.error) promise.reject(Error(data.error.message))
        else promise.resolve(data.result)
    }
    if(method==='Runtime.exceptionThrown'){
        const e=params.exceptionDetails
        errors.push(e.exception?.description||e.text)
        console.log(errors.at(-1))
    }
    if(method==='Runtime.consoleAPICalled'){
        const msg=params.args.map(a=>a.value||a.description).join(' ')
        console.log(params.type,msg.slice(0,850))
        if(params.type==='error') errors.push(msg)
    }
    if(method==='Network.requestWillBeSent'&&!/^(http:\/\/127.0.0.1:8080\/|data:)/.test(params.request.url))
        errors.push('external resource')
    if(method==='Network.responseReceived'&&params.response.status>=400){
        errors.push(params.response.url)
        console.log(errors.at(-1))
    }
}
async function connect(){
    for(let i=0;i<80;i++){
        await pause(120)
        const pages=await fetch('http://127.0.0.1:9266/json').then(r=>r.json()).catch(()=>[])
        const page=pages.find(p=>p.type==='page')
        if(!page) continue
        socket=new WebSocket(page.webSocketDebuggerUrl)
        socket.onmessage=receive
        await new Promise(resolve=>socket.onopen=resolve)
        for(const ns of ['Runtime','Network','Page']) await request(ns+'.enable')
        return
    }
    throw Error('Headless shell unavailable')
}
async function evaluate(expression){
    const response=await request('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true})
    if(response.exceptionDetails) throw Error(response.exceptionDetails.exception.description)
    return response.result.value
}
async function visit(query){
    await request('Page.navigate',{url:'http://127.0.0.1:8080/'+query})
    for(let i=0;i<400;i++){
        await pause(220)
        if(errors.length) throw Error(errors[0])
        if(await evaluate('window.ready===location.search && location.search==='+JSON.stringify(query))) return
    }
    throw Error('Timed out '+query)
}
async function photograph(shot){
    await visit(shot.query)
    for(let quality=94;quality>60;quality-=3){
        const {data}=await request('Page.captureScreenshot',{format:'jpeg',quality})
        const bytes=Buffer.from(data,'base64')
        if(bytes.length>262144) continue
        console.log(shot.name,bytes.length,quality)
        writeFileSync('screenshots/'+shot.name,bytes)
        const preview=await evaluate(`(async()=>{
            const img=new Image()
            img.src="data:image/jpeg;base64,${data}"
            await img.decode()
            if(img.width!==1280||img.height!==800) throw Error('Unexpected capture size')
            const c=document.createElement('canvas')
            c.width=768
            c.height=480
            c.getContext('2d').drawImage(img,0,0,768,480)
            return c.toDataURL().split(',')[1]
        })()`)
        writeFileSync('/tmp/wake-'+shot.name[0]+'.png',Buffer.from(preview,'base64'))
        return
    }
    throw Error('JPEG too large')
}
try{
    await connect()
    if(process.argv.includes('compare')){
        for(const shot of shots){
            const first=readFileSync('/tmp/v4-'+shot.name).toString('base64')
            const second=readFileSync('screenshots/'+shot.name).toString('base64')
            const data=await evaluate(`(async()=>{
                const c=document.createElement("canvas")
                c.width=1536
                c.height=480
                const ctx=c.getContext("2d")
                ctx.imageSmoothingQuality="high"
                let x=0
                for(const source of ["${first}","${second}"]){
                    const image=new Image()
                    image.src="data:image/jpeg;base64,"+source
                    await image.decode()
                    const height=image.height*768/image.width
                    ctx.drawImage(image,x,(480-height)/2,768,height)
                    x+=768
                }
                return c.toDataURL().split(",")[1]
            })()`)
            writeFileSync('/tmp/wake-pair-'+shot.name[0]+'.png',Buffer.from(data,'base64'))
        }
    }
    if(process.argv.includes("live")){
        await request("Emulation.setDeviceMetricsOverride",{width:1280,height:720,deviceScaleFactor:1,mobile:false})
        await smoke(request,evaluate,visit)
        await request("Emulation.clearDeviceMetricsOverride")
    }
    if(process.argv.includes("preview")){
        for(const name of process.argv.slice(3)){
            await visit("?shot="+name+"&seed=1976")
            const {data}=await request("Page.captureScreenshot",{format:"jpeg",quality:88,clip:{x:0,y:0,width:1280,height:800,scale:.6}})
            writeFileSync("/tmp/wake-"+name+".png",Buffer.from(data,"base64"))
        }
    }
    if(process.argv.includes("test")){
        for(const [width,height] of [[1600,900],[1280,720],[1280,800],[1920,1080]]){
            const size=width+'x'+height
            await request("Emulation.setDeviceMetricsOverride",{width,height,deviceScaleFactor:1,mobile:false})
            await visit("?playtest="+size)
            const fills=await evaluate(`(()=>{
                const canvas=document.querySelector('#deck')
                const box=canvas.getBoundingClientRect()
                const camera=testDeck.camera
                return box.width===innerWidth&&box.height===innerHeight&&
                    canvas.width===innerWidth&&canvas.height===innerHeight&&
                    camera.fov===47&&camera.aspect===innerWidth/innerHeight
            })()`)
            if(!fills) throw Error('Stage or camera mismatch at '+size)
            console.log(size,await evaluate("("+navigateFerry.toString()+")(true)"))
            await evaluate('localStorage.removeItem("wakeglass.test.options")')
            if(width===1280){
                await visit("?playtest=without-note")
                console.log(size,await evaluate("("+navigateFerry.toString()+")(false)"))
                await evaluate('localStorage.removeItem("wakeglass.test.options")')
            }
        }
        await request("Emulation.clearDeviceMetricsOverride")
    }
    for(const shot of shots){
        if(process.argv.length>2&&!process.argv.includes(shot.name[0])) continue
        await photograph(shot)
    }
    if(errors.length) throw Error(errors.join('\n'))
}finally{
    socket?.close()
    server.kill()
    chrome.kill()
    await pause(300)
    rmSync(profile,{recursive:true,force:true,maxRetries:3})
}
