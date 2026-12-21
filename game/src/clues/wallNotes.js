import {holdBoards} from "./cargo.js"
import {pilotBoards} from "./route.js"
export const readings={
    ...pilotBoards,
    ...holdBoards,
    clock:['Stopped at impact','Short hand just past 3. Long hand on 4.','The second hand is still trembling.'],
    tides:['Tide table','Station 17   /   Oct 1976','TIME     EAST   WEST','02.10      19      44','03.20      47      26','04.30      26      39'],
    roster:['Boat roster','01  /  TERN  •  condemned','02  /  MOTH  •  40 seats','03  /  GULL  •  12 seats','UV security watermark'],
    orders:['Standing orders','The ferry is sinking.','1. Open the ship-time locker.','2. Rebuild the log and power the relay.','3. Read the roster in UV, then key the missing boat’s name.']
}
