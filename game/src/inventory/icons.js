export function icon(id){
    return '<svg viewBox="0 0 100 60"><g transform="rotate(-12 50 30)" stroke="#291b11" stroke-width="2">'+shapes[id]+'</g></svg>'
}
const shapes={
    watch:"",cell:"",uv:"",dispatch:"",
    log:'<rect x="29" y="5" width="42" height="52" rx="4" fill="#eed39c"/><rect x="28" y="2" width="43" height="50" rx="3" fill="#b33e27"/><path d="M35 3V52M40 14H65V30H40Z" fill="#ecd598"/><path d="M44 20H61M48 24H57"/>',
    card:'<path d="M19 9H81V52H19Z" fill="#ded19e"/><path stroke-width="4" d="M28 20h4m5 0h12m5 0h5m5 0h8M28 30h12m6 0h5m6 0h12M29 40h4m4 0h4m4 0h4m6 0h14"/>',
    torch:'<path fill="#d0953b" d="M12 22H56L70 13H83V48H70L56 39H12Z"/><path d="M24 22V39M32 22V39M56 22V39M71 14V48" stroke-width="5"/><ellipse cx="83" cy="30" rx="7" ry="17" fill="#9ba699"/>',
    scrap:'<path d="M24 6H77L72 12L79 18L73 26L78 34L68 45L56 41L43 50L24 52Z" fill="#efd59e"/><path d="M31 16H64M31 23H69M31 30H64M31 37H53"/>'
}
shapes.watch=shapes.log+ '<path fill="#c19b52" d="M25 30h52v9H25Z"/>'
shapes.uv=shapes.torch+'<ellipse cx="84" cy="30" rx="7" ry="17" fill="#6cf7ff"/>'
shapes.dispatch=shapes.scrap+'<circle cx="70" cy="40" r="9" fill="#bd3920"/>'
shapes.cell='<path fill="#48807e" d="M20 16H76V44H20Z"/><path fill="#e8a34a" d="M57 16H76V44H57ZM77 24H82V36H77Z"/>'
shapes.lens='<circle cx="46" cy="26" r="20" fill="#dd9b36" stroke="#e9c27d" stroke-width="5"/><path d="M61 39L78 54" stroke="#debb78" stroke-width="9"/>'
shapes.sheet=shapes.log
shapes.depths=shapes.card
shapes.flags=shapes.dispatch
shapes.brass='<circle cx="26" cy="30" r="15" fill="none" stroke-width="7" stroke="#e9bb60"/><path fill="#e9bb60" d="M40 26H87V47H79V36H73V42H65V34H40Z"/>'
shapes.dog='<path fill="#d6914c" d="M20 17L34 4L48 11L72 6L85 27L73 39L66 51L43 56L31 41L15 40Z"/><path fill="#483122" d="M34 5L26 39L11 34ZM70 8L75 37L88 26Z"/><circle cx="44" cy="25" r="3"/><circle cx="62" cy="24" r="3"/><ellipse cx="54" cy="39" rx="6" ry="4"/>'
shapes.handle='<path fill="#c6b488" d="M17 27H75V34H17Z"/><circle cx="75" cy="30" r="14" fill="#d4402b"/>'
shapes.tag=shapes.card
