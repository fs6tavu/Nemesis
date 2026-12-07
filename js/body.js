const FRONT = {
  base: `
    <circle cx="60" cy="16" r="10"/>
    <rect x="55" y="25" width="10" height="8" rx="3"/>
    <path d="M36 34 Q60 28 84 34 L88 60 L82 108 L38 108 L32 60 Z"/>
    <path d="M30 36 Q22 40 22 56 L20 88 L16 118 L24 120 L30 90 L36 62 Z"/>
    <path d="M90 36 Q98 40 98 56 L100 88 L104 118 L96 120 L90 90 L84 62 Z"/>
    <path d="M40 106 L80 106 L82 126 L74 196 L64 196 L60 130 L56 196 L46 196 L38 126 Z"/>`,
  zones: {
    deltAnt: `<ellipse cx="40" cy="40" rx="6" ry="7"/><ellipse cx="80" cy="40" rx="6" ry="7"/>`,
    deltLat: `<ellipse cx="31" cy="44" rx="4.5" ry="8"/><ellipse cx="89" cy="44" rx="4.5" ry="8"/>`,
    pecsHaut: `<path d="M46 38 Q53 35 58 38 L58 46 Q51 46 44 46 Z"/><path d="M74 38 Q67 35 62 38 L62 46 Q69 46 76 46 Z"/>`,
    pecs: `<path d="M44 46 L58 46 L58 60 Q48 62 43 56 Z"/><path d="M76 46 L62 46 L62 60 Q72 62 77 56 Z"/>`,
    biceps: `<ellipse cx="29" cy="64" rx="4.5" ry="11"/><ellipse cx="91" cy="64" rx="4.5" ry="11"/>`,
    avantBras: `<ellipse cx="23" cy="96" rx="4" ry="13"/><ellipse cx="97" cy="96" rx="4" ry="13"/>`,
    abdos: `<rect x="51" y="64" width="18" height="38" rx="5"/>`,
    quadriceps: `<ellipse cx="50" cy="146" rx="8" ry="22"/><ellipse cx="70" cy="146" rx="8" ry="22"/>`
  }
};

const BACK = {
  base: FRONT.base,
  zones: {
    trapezes: `<path d="M52 30 L68 30 L78 36 L66 52 L60 56 L54 52 L42 36 Z"/>`,
    deltPost: `<ellipse cx="38" cy="42" rx="6" ry="7"/><ellipse cx="82" cy="42" rx="6" ry="7"/>`,
    deltLat: `<ellipse cx="31" cy="45" rx="4.5" ry="8"/><ellipse cx="89" cy="45" rx="4.5" ry="8"/>`,
    dosMilieu: `<rect x="52" y="52" width="16" height="26" rx="4"/>`,
    dorsaux: `<path d="M38 50 L52 56 L54 88 L44 92 L37 66 Z"/><path d="M82 50 L68 56 L66 88 L76 92 L83 66 Z"/>`,
    triceps: `<ellipse cx="29" cy="64" rx="4.5" ry="11"/><ellipse cx="91" cy="64" rx="4.5" ry="11"/>`,
    avantBras: `<ellipse cx="23" cy="96" rx="4" ry="13"/><ellipse cx="97" cy="96" rx="4" ry="13"/>`,
    fessiers: `<ellipse cx="51" cy="118" rx="10" ry="9"/><ellipse cx="69" cy="118" rx="10" ry="9"/>`,
    ischios: `<ellipse cx="50" cy="150" rx="7.5" ry="20"/><ellipse cx="70" cy="150" rx="7.5" ry="20"/>`
  }
};

function figure(def, primary, secondary, dx, label) {
  const z = Object.entries(def.zones).map(([k, svg]) => {
    const cls = primary.includes(k) ? 'z-main' : secondary.includes(k) ? 'z-sec' : 'z-off';
    return `<g class="${cls}">${svg}</g>`;
  }).join('');
  return `<g transform="translate(${dx},0)"><g class="z-body">${def.base}</g>${z}<text x="60" y="212" text-anchor="middle">${label}</text></g>`;
}

export function bodySvg(primary, secondary) {
  return `<svg class="body" viewBox="0 0 250 220" role="img" aria-label="Muscles travaillés">
    ${figure(FRONT, primary, secondary, 0, 'Face')}
    ${figure(BACK, primary, secondary, 130, 'Dos')}
  </svg>`;
}
