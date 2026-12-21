export function sketch(id){
    const shape=Object.entries(drawings).find(([keys])=>keys.split(' ').includes(id))?.[1]||paper
    return '<svg class="sketch" viewBox="0 0 80 76" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.3"><path d="'+shape+'"/></svg>'
}
const paper='M17 8L66 14L60 68L12 61Z M25 22L56 26M24 31L51 34M22 40L55 44M26 51L43 52'
const drawings={
    'clock':'M40 9A29 29 0 1 0 41 9Z M40 14v5M40 59v5M16 38h5M59 38h5M40 38l16 10M40 38l11 2',
    'pressure tuned depth':'M10 37a30 30 0 1 1 60 0a30 30 0 1 1-60 0M40 40L23 21M15 35l5 1M40 12v6M60 23l-4 4M28 52h24',
    'locker cabinet':'M13 32H66V68H13Z M22 31V22a17 17 0 1 1 34 0v9 M29 33v34M50 33v34M16 48H63',
    'badge brass pin':'M12 31a13 13 0 1 1 20 13a13 13 0 0 1-20-13M37 30h35v13h-7v-6h-8v8h-6v-9H37',
    'bell released':'M18 51Q26 44 26 29Q39 0 54 29Q54 44 63 51Z M14 56h52M34 56q5 16 12 0M40 14v-8',
    'route aligned course compassRose':'M11 38a29 29 0 1 1 58 0a29 29 0 1 1-58 0M40 6L46 32L73 38L46 43L40 70L34 43L7 38L34 32Z',
    'voice-cabinet voice-depth voice-pump radio':'M9 24H72V64H9ZM14 24L45 5M15 31H55V40H15ZM17 50h22M17 55h22M51 52a7 7 0 1 1 14 0a7 7 0 1 1-14 0',
    'aid sling packed':'M9 20H71V63H9ZM27 20v-9h26v9M34 28h12v9h10v10H46v9H34v-9H24V37h10Z',
    'dog kennel':'M16 27Q40 6 64 27L59 52Q38 79 21 52ZM18 27L5 47L15 49L26 22M61 26L74 46L65 49L54 21M30 37v3M50 37v3M35 48h10l-5 6Z',
    'flags hoist dictionary halyard':'M17 70V7M18 11Q29 5 41 11T68 10V43Q55 48 41 43T18 43ZM34 11v29M49 14v29',
    'torch uv cell':'M11 55L40 26L44 12L54 6L73 25L65 35L52 40L24 69ZM40 26L52 40M45 14L65 33M26 44L39 56',
    'kettle steam':'M14 41L21 27H57L66 58H15L14 41L4 29L19 34M24 26C26 3 53 3 54 26M34 21H44M60 39Q80 32 64 53',
    'pump handle':'M16 10h17v53H16ZM47 24h17v39H47ZM17 31h15M48 39h15M33 54h14M9 66h62',
    'raft tag roster':'M7 39H72L60 58H20ZM40 38V8L62 33H40M7 66q8-5 16 0t16 0t16 0t16 0',
    'flare':'M10 21H68V38H44L31 61H14L24 38H10ZM24 30h38M42 40v8h-6',
    'lens':'M9 32a22 22 0 1 1 44 0a22 22 0 1 1-44 0M47 48l19 20l6-6l-20-19M17 32q3-11 12-13'
}
