export function stationAction(s,value){
    const f=s.flags
    switch(s.target){
        case 'duty':
            if(value!=='vale') return 'Wrong watch. Compare the stopped clock and log signature.'
            f.badge=true
            return 'Vale’s tag points to the starboard barometer.'
        case 'pressure':
            if(!f.badge) return 'Get the watch tag from the aft crew board.'
            f.pin=true
            return 'The retaining pin falls free. Return to the locker.'
        case 'compassRose':
            if(!f.bridge) return 'Read the correction on the starboard pilot board first.'
            if(value!=='east') return 'That correction was for South Pass.'
            f.aligned=true
            return 'North Pass selected. Return to the course recorder.'
        case 'bell':
            if(!f.flags) return 'Wait for the pilot order from the depth panel.'
            if(value==='reset'){
                s.rings=0
                return 'Count reset.'
            }
            if(value==='ring'){
                s.rings=Math.min(6,s.rings+1)
                return 'Bell strokes • '+s.rings
            }
            if(s.rings!==3) return 'Wrong count. Reset and check the BELL depth.'
            f.released=true
            return 'A line snaps loose on the port wall.'
        case 'flare':
            if(value==='gun') return 'An empty barrel. No cartridges aboard.'
            if(!f.released) return 'The bell line is taut. Check the pilot order.'
            f.halyard=true
            return 'Spare line rigged to the signal hoist.'
        case 'kettle':
            if(!f.manifest) return 'Take the damp waybill from the aft wall.'
            f.steam=true
            return 'Oil lies left of Buoy. Mail lies right.'
        case 'aid':
            if(value==='sling'){
                f.sling=true
                return 'Sling ready. Spare gauze stays in the box.'
            }
            if(!f.handle) return 'Find the broken pump lever before packing its seal.'
            f.packed=true
            return 'Lever sealed. The pump should hold pressure.'
    }
}
