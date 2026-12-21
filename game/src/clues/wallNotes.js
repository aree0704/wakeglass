import {holdBoards} from "./cargo.js"
import {pilotBoards} from "./route.js"
export const readings={
    duty:['Night watch','J. Rook  02.10  OFF DUTY','M. Vale  03.20','K. Fenn  04.30','Take the tag for the hour of impact.'],
    pressure:['Barometer','982 mb • falling','A brass pin is wedged behind the glass. A slot matches the watch tag.'],
    bell:['Signal bell','Sound the pilot’s count. The striker trips a line from the port flare case.'],
    flare:['Flare pistol','RED STAR • single use','The gun is empty. A spare halyard is caught under the bell line.'],
    aid:['First aid','Kennel notice • injured dog. Take a sling and keep gauze for repairs.'],
    kettle:['Galley kettle','The kettle is still hot. Steam might separate the carbon copies on the waybill.'],
    letter:['For Buoy','“I hid in the aft air pocket. If you find this, tell them to check behind the blue hatch. I can hear the pump.”','— Kit, no ticket'],
    ...pilotBoards,
    ...holdBoards,
    clock:['Stopped at impact','Short hand just past 3. Long hand on 4.','The second hand is still trembling.'],
    tides:['Tide table','Station 17   /   Oct 1976','TIME     EAST   WEST','02.10      19      44','03.20      47      26','04.30      26      39'],
    roster:['Boat roster','01  /  TERN  •  condemned','02  /  MOTH  •  40 seats','03  /  GULL  •  12 seats','UV security watermark'],
}
