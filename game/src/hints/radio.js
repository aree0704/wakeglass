export function radioHint(s){
    if(!s.flags.log) return 'Take the red logbook on the desk.'
    if(!s.flags.card) return 'Pick up the Morse card at the right end of the desk.'
    if(!s.solved.includes('locker')) return 'Locker wheels read hour, tens of minutes, minutes. Look between the portholes.'
    if(!s.flags.watch) return 'Inspect the torn page. Combine it with the logbook.'
    if(!s.flags.cell) return 'Turn right from the radio. At 03.20 take East, then West, to the relay keypad.'
    if(!s.flags.uv) return 'Combine the dry cell with the UV torch.'
    if(!s.flags.dispatch) return 'Turn left from the radio. Sweep the boat roster with UV.'
    if(s.freq!==2182) return 'The last order in your inventory gives the carrier frequency.'
    if(!s.message) return 'Boat 02 is MOTH. Use the card. Start with two dashes and NEXT.'
    return 'Key M O T H as separate letters. NEXT after each, then SEND.'
}
