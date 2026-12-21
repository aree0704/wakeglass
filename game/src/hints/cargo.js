export function cargoHint(s){
    if(!s.flags.manifest) return 'The brass key refers to live cargo. Turn around and read the waybill.'
    if(!s.flags.handle) return 'The dog is between oil and mail. Try the middle crate.'
    if(!s.flags.tag){
        const [a,b]=s.water
        if(a===4) return 'Four litres ready. Prime the pump.'
        if(b===3) return 'Drain the small tank. Keep anything left in the large one.'
        if(a===0) return 'Fill the large tank. Preserve the small tank’s contents.'
        return 'Pour large into small until one runs dry or the other is full.'
    }
    if(!s.flags.scales) return 'Turn left. Sign in at the crew scales.'
    return 'Balance the operator, the dog and the empty raft. Switch on the largest weight that still fits, then repeat.'
}
