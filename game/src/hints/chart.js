export function chartHint(s){
    if(!s.flags.route) return 'Your blacklight still works. Sweep the big chart.'
    if(!s.flags.lens) return 'From DOCK follow the arrows up, right, then down. Use the compass on the left.'
    if(!s.flags.sheet) return 'Pick up the red sounding book beside the flags.'
    if(!s.flags.depths) return 'Pair the amber filter with the soundings.'
    if(!s.flags.flags) return 'Set depths for Bell, Reef, Light. Tap each lever to cycle.'
    return 'The dictionary behind you translates the order. Hoist danger, stop, pilot.'
}
