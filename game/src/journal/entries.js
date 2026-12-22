import {catalog} from '../inventory/catalog.js'
import {readings} from '../clues/wallNotes.js'
import {voices} from './voices.js'
import {changes,levels} from '../sea/stages.js'
export function entry(id){
    if(id.startsWith('voice-')) return voices[id.slice(6)]
    if(id.startsWith('sea')){
        const [room,i]=id.slice(3).split('-').map(Number)
        return [levels[i+1]+' • '+['Radio','Chart','Hold'][room],changes[room][i].note]
    }
    return observations[id]||catalog[id]||readings[id]||[id,'']
}
export function pages(s){
    return s.journal.filter(id=>!id.startsWith('read-')).reverse()
}
const observations={
    badge:['Watch tag','Vale signed the log and took the 03.20 watch. The tag fits under the starboard barometer.'],
    pin:['Retaining pin','The pressure is 982 mb. That is weather. The locker takes time.'],
    locker:['Locker 01','Ship time 3:20. The torch is inside. Water lifts a loose page from underneath.'],
    cabinet:['Relay 02','47 east, 26 west. Found a dry cell beside the relay.'],
    tuned:['Carrier','2182 kHz. A voice between bursts of static.'],
    mayday:['Distress tape','MAYDAY printed. The roster assigns a call sign to each boat. Which one took all forty?'],
    radio:['Contact','MOTH answered. All forty made it into the same boat.'],
    route:['UV course','Dock ↑ Bell → Reef ↓ Light. Three headings. Read depths on arrival.'],
    aligned:['Compass rose','Corrected EAST for North Pass. The west card is obsolete.'],
    course:['Course recorder','North, East, South. An amber filter in the tray.'],
    depth:['Depths set','Bell 3, Reef 1, Light 2. Pilot order received.'],
    released:['Bell line','Three strokes released the spare line in the port flare case.'],
    halyard:['Halyard','Gun empty. Rigged the spare line for the signals.'],
    hoist:['Signal sent','Red, gold, blue. A brass key dropped out. Live cargo?'],
    steam:['Recovered waybill','Oil left of the dog, mail right. The MAIL stencil on the side wall marks a spare case.'],
    sling:['Sling','Ready to lift the dog. There’s gauze left at first aid.'],
    kennel:['FOG','Found Buoy under a blanket with a leaking pump lever.'],
    packed:['Pump seal','The spare gauze sealed the piston. Ready for primer.'],
    pump:['Bilge dry','Four litres in the five-litre tank. Found a raft plate.'],
    raft:['Launched','103 kg. The launch takes our line.']
}
export const entriesPerPage=4
const possible=new Set([...Object.keys(catalog),...Object.keys(readings),...Object.keys(observations)])
export const entryCapacity=possible.size+Object.keys(voices).length+changes.flat().length
export const pageCapacity=Math.ceil(entryCapacity/entriesPerPage)+2
