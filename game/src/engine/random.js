export function random(low=0,high=1){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    return low+(high-low)*seed/4294967296
}
export function resetSeed(value){
    seed=Number(value)||1976
}
let seed=1976
