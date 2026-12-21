export function encode(word){
    return [...word].map(ch=>alphabet[ch]).join(' ')
}
export function readLetter(signal){
    return Object.keys(alphabet).find(ch=>alphabet[ch]===signal)
}
export const alphabet={
    A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',F:'..-.',
    G:'--.',H:'....',I:'..',J:'.---',K:'-.-',L:'.-..',
    M:'--',N:'-.',O:'---',P:'.--.',Q:'--.-',R:'.-.',
    S:'...',T:'-',U:'..-',V:'...-',W:'.--',X:'-..-',Y:'-.--',Z:'--..'
}
export function dots(signal){
    return [...signal].map(mark=>mark==='.'?'•':'–').join(' ')
}
export function codeTable(){
    return '<div class="alphabet">'+Object.entries(alphabet).map(([k,v])=>
        '<span>'+k+' '+dots(v)+'</span>').join('')+'</div>'
}
