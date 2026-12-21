import {hot} from '../engine/shapes.js'
import {aneroid} from './gauge.js'
export function barometer(wall){
    const gauge=aneroid(wall,147,208,19)
    return hot(gauge,'pressure','Tap barometer',135)
}
