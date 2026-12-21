export function chain(s){
    const f=s.flags
    const have=id=>s.solved.includes(id)
    const readings=f.readTide&&f.time&&(f.watch||f.scrap&&f.log)
    const links=[
        [[f.time,'CLOCK 3:20','CLOCK ?'],[have('locker'),'LOCKER 01'],
         [f.watch&&readings,readings?'WATCH LOG 47·26':'WATCH LOG ?'],[have('cabinet'),'RELAY 02'],
         [f.dispatch,'2182 kHz','? kHz'],[have('radio'),'MAYDAY']],
        [[f.route,'UV ROUTE'],[f.aligned,'EAST','COMPASS ?'],[have('course'),'COURSE'],
         [have('depth'),'DEPTH 3·1·2','DEPTH ?'],[f.released,'BELL'],[have('hoist'),'SIGNALS']],
        [[f.steam,'WAYBILL'],[have('kennel'),'FOG','KENNEL ?'],[f.packed,'SEAL'],
         [have('pump'),'4 L','PUMP ?'],[f.scales,'68 kg','CREW ?'],[have('raft'),'LAUNCH']]
    ][s.room]
    return links.map(([done,text,unknown])=>'<span class="'+(done?'inked':'')+'">'+(done?text:unknown||text)+'</span>').join(' → ')
}
