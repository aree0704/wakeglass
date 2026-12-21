export function feedback(old,s){
    if(s.items.length>old){
        const tray=document.querySelector('.belt')
        const slots=Array.from(tray.children)
        for(const slot of slots.slice(old)){
            slot.animate([
                {opacity:0,transform:'translateY(-36px) rotate(7deg)'},
                {opacity:1,transform:'translateY(3px)'},
                {opacity:1,transform:'translateY(0)'}
            ],{duration:360,easing:'ease-out'})
        }
    }
}
export function recoil(){
    const panel=document.querySelector('.work')
    panel?.animate([
        {translate:'0 0'},
        {translate:'-7px 0'},
        {translate:'6px 0'},
        {translate:'-3px 0'},
        {translate:'0 0'}
    ],{duration:220})
}
