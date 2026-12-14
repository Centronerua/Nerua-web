// Ilustraciones vectoriales de cada semana (360 × 360). Reciben la paleta [c1, c2, c3, c4].
(function () {
  const ink = '#2B2233';
  const base = (inner) => `
  <svg viewBox="0 0 360 360" width="360" height="360" xmlns="http://www.w3.org/2000/svg">
    <circle cx="186" cy="190" r="160" fill="#000" opacity=".12"/>
    <circle cx="180" cy="180" r="160" fill="#fff"/>
    ${inner}
  </svg>`;
  const S = `stroke="${ink}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"`;

  window.ICONOS = {
    breath: ([a, b, c, d]) => base(`
      <path d="M180 95 V 170" ${S} fill="none"/>
      <path d="M172 150 C 120 120 85 160 90 220 C 94 262 130 270 160 250 C 176 238 178 210 178 180 Z" fill="${a}" ${S}/>
      <path d="M188 150 C 240 120 275 160 270 220 C 266 262 230 270 200 250 C 184 238 182 210 182 180 Z" fill="${b}" ${S}/>
      <path d="M60 110 q 20 -14 40 0 t 40 0" ${S} fill="none" stroke="${d}"/>
      <path d="M230 92 q 20 -14 40 0 t 40 0" ${S} fill="none" stroke="${c}"/>
      <circle cx="120" cy="208" r="10" fill="#fff" opacity=".6"/><circle cx="240" cy="208" r="10" fill="#fff" opacity=".6"/>`),

    clock: ([a, b, c, d]) => base(`
      <circle cx="180" cy="185" r="105" fill="${b}" ${S}/>
      <circle cx="180" cy="185" r="78" fill="#fff" ${S}/>
      <path d="M180 135 V 185 L 215 205" ${S} fill="none"/>
      <circle cx="180" cy="185" r="9" fill="${d}"/>
      <path d="M112 72 l 30 26 M248 72 l -30 26" ${S}/>
      <circle cx="106" cy="66" r="20" fill="${a}" ${S}/><circle cx="254" cy="66" r="20" fill="${c}" ${S}/>
      <path d="M250 270 q 30 10 50 -10" ${S} fill="none" stroke="${a}"/>`),

    walk: ([a, b, c, d]) => base(`
      <ellipse cx="135" cy="245" rx="36" ry="58" fill="${a}" ${S} transform="rotate(-14 135 245)"/>
      <circle cx="112" cy="168" r="13" fill="${a}" ${S}/><circle cx="138" cy="160" r="11" fill="${a}" ${S}/>
      <circle cx="160" cy="166" r="10" fill="${a}" ${S}/><circle cx="176" cy="180" r="9" fill="${a}" ${S}/>
      <ellipse cx="232" cy="165" rx="36" ry="58" fill="${c}" ${S} transform="rotate(14 232 165)"/>
      <circle cx="262" cy="88" r="13" fill="${c}" ${S}/><circle cx="236" cy="80" r="11" fill="${c}" ${S}/>
      <circle cx="214" cy="86" r="10" fill="${c}" ${S}/><circle cx="198" cy="100" r="9" fill="${c}" ${S}/>
      <path d="M70 120 h 30 M58 145 h 30 M280 250 h 30 M268 275 h 30" ${S} stroke="${d}"/>`),

    rainbow: ([a, b, c, d]) => base(`
      <ellipse cx="180" cy="215" rx="125" ry="70" fill="${ink}" opacity=".08"/>
      <ellipse cx="180" cy="205" rx="125" ry="70" fill="#fff" ${S}/>
      <ellipse cx="180" cy="205" rx="92" ry="48" fill="#FFF8EF" stroke="${ink}" stroke-width="4"/>
      <circle cx="140" cy="195" r="26" fill="${a}" ${S}/>
      <circle cx="195" cy="180" r="24" fill="${b}" ${S}/>
      <path d="M220 215 c 10 -40 50 -40 50 -10 c -10 20 -40 25 -50 10 z" fill="${c}" ${S}/>
      <circle cx="175" cy="225" r="18" fill="${d}" ${S}/>
      <path d="M195 180 l 6 -28" ${S}/><path d="M201 154 c 12 -10 24 -4 24 -4 c -10 10 -24 4 -24 4" fill="${c}" ${S}/>
      <path d="M70 95 q 110 -70 220 0" fill="none" stroke="${a}" stroke-width="12" stroke-linecap="round"/>
      <path d="M90 108 q 90 -55 180 0" fill="none" stroke="${b}" stroke-width="12" stroke-linecap="round"/>
      <path d="M110 121 q 70 -40 140 0" fill="none" stroke="${c}" stroke-width="12" stroke-linecap="round"/>`),

    moon: ([a, b, c, d]) => base(`
      <path d="M215 70 A 115 115 0 1 0 290 225 A 90 90 0 1 1 215 70 Z" fill="${d}" ${S}/>
      <path d="M120 220 q 14 -12 28 0" ${S} fill="none"/><path d="M175 220 q 14 -12 28 0" ${S} fill="none"/>
      <path d="M145 250 q 18 14 36 0" ${S} fill="none"/>
      <path d="M262 98 l 8 18 18 8 -18 8 -8 18 -8 -18 -18 -8 18 -8 z" fill="${b}" ${S}/>
      <path d="M95 92 l 6 13 13 6 -13 6 -6 13 -6 -13 -13 -6 13 -6 z" fill="${c}" ${S}/>
      <circle cx="292" cy="170" r="9" fill="${a}"/><circle cx="70" cy="170" r="7" fill="${b}"/>`),

    strength: ([a, b, c, d]) => base(`
      <rect x="80" y="160" width="200" height="34" rx="17" fill="${c}" ${S}/>
      <rect x="62" y="118" width="42" height="118" rx="16" fill="${a}" ${S}/>
      <rect x="256" y="118" width="42" height="118" rx="16" fill="${a}" ${S}/>
      <rect x="34" y="138" width="34" height="78" rx="12" fill="${b}" ${S}/>
      <rect x="292" y="138" width="34" height="78" rx="12" fill="${b}" ${S}/>
      <path d="M150 268 l 10 22 24 4 -18 16 4 24 -20 -12 -20 12 4 -24 -18 -16 24 -4 z" fill="${d}" ${S} transform="translate(20 -30) scale(.8)"/>
      <path d="M180 70 v 30 M140 84 l 12 22 M220 84 l -12 22" ${S} stroke="${d}"/>`),

    jar: ([a, b, c, d]) => base(`
      <rect x="112" y="96" width="136" height="34" rx="12" fill="${d}" ${S}/>
      <path d="M118 130 h 124 c 18 20 22 50 22 80 v 52 c 0 22 -16 34 -38 34 h -92 c -22 0 -38 -12 -38 -34 v -52 c 0 -30 4 -60 22 -80 z" fill="${c}" ${S}/>
      <path d="M100 205 c 40 -20 120 20 160 0 v 57 c 0 20 -14 30 -34 30 h -92 c -20 0 -34 -10 -34 -30 z" fill="${a}" opacity=".9"/>
      <circle cx="150" cy="180" r="9" fill="#fff"/><circle cx="200" cy="165" r="6" fill="#fff"/><circle cx="220" cy="230" r="8" fill="#fff"/>
      <circle cx="160" cy="245" r="6" fill="#fff"/><circle cx="185" cy="205" r="5" fill="#fff"/>
      <path d="M112 162 c 0 20 -6 40 -6 60" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".7" fill="none"/>
      <path d="M262 82 l 6 13 13 6 -13 6 -6 13 -6 -13 -13 -6 13 -6 z" fill="${b}" ${S}/>`),

    heart: ([a, b, c, d]) => base(`
      <path d="M180 290 C 90 230 60 180 70 140 C 82 92 140 82 180 130 C 220 82 278 92 290 140 C 300 180 270 230 180 290 Z" fill="${a}" ${S}/>
      <path d="M110 150 c 4 -22 20 -32 38 -30" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none" opacity=".7"/>
      <path d="M92 195 h 40 l 14 -30 20 60 18 -42 12 12 h 70" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="292" cy="82" r="20" fill="${c}" ${S}/><circle cx="70" cy="270" r="14" fill="${b}" ${S}/>
      <circle cx="300" cy="270" r="10" fill="${d}"/>`),

    drop: ([a, b, c, d]) => base(`
      <path d="M180 62 C 150 120 104 160 104 214 C 104 258 138 292 180 292 C 222 292 256 258 256 214 C 256 160 210 120 180 62 Z" fill="${b}" ${S}/>
      <path d="M180 120 C 162 156 136 182 136 214 C 136 240 156 262 180 262" fill="none" stroke="${a}" stroke-width="12" stroke-linecap="round" opacity=".6"/>
      <path d="M148 220 c 6 18 18 26 30 28" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none"/>
      <path d="M262 110 c 26 -20 50 -6 50 -6 c -14 24 -40 20 -50 6 z" fill="${c}" ${S}/>
      <path d="M262 110 l -18 22" ${S}/>
      <circle cx="80" cy="120" r="18" fill="${d}" ${S}/><circle cx="70" cy="250" r="11" fill="${c}" ${S}/>`),

    leaf: ([a, b, c, d]) => base(`
      <path d="M90 270 C 70 160 150 80 280 80 C 290 200 220 280 90 270 Z" fill="${b}" ${S}/>
      <path d="M90 270 C 150 200 200 150 260 100" ${S} fill="none"/>
      <path d="M150 215 l -10 -40 M190 175 l -4 -44 M150 215 l 40 6 M190 175 l 44 4" ${S} fill="none"/>
      <circle cx="96" cy="100" r="30" fill="${d}" ${S}/>
      <path d="M96 52 v -14 M96 162 v -14 M48 100 h -14 M158 100 h -14" ${S} stroke="${d}"/>
      <circle cx="290" cy="270" r="16" fill="${c}" ${S}/>`),

    fan: ([a, b, c, d]) => base(`
      <path d="M180 270 L 80 140 A 140 140 0 0 1 280 140 Z" fill="${b}" ${S}/>
      <path d="M180 270 L 113 120 M180 270 L 150 106 M180 270 L 210 106 M180 270 L 247 120" ${S} fill="none"/>
      <path d="M80 140 A 140 140 0 0 1 113 120 L 180 270 Z" fill="${a}" ${S}/>
      <path d="M150 106 A 140 140 0 0 1 210 106 L 180 270 Z" fill="${a}" ${S}/>
      <path d="M247 120 A 140 140 0 0 1 280 140 L 180 270 Z" fill="${a}" ${S}/>
      <circle cx="180" cy="270" r="14" fill="${d}" ${S}/>
      <path d="M58 220 q 16 -10 32 0 M270 220 q 16 -10 32 0 M62 250 q 14 -8 28 0" ${S} fill="none" stroke="${c}"/>`),

    search: ([a, b, c, d]) => base(`
      <circle cx="160" cy="160" r="82" fill="${b}" ${S}/>
      <circle cx="160" cy="160" r="58" fill="#fff" ${S}/>
      <path d="M220 220 L 282 282" stroke="${ink}" stroke-width="30" stroke-linecap="round"/>
      <path d="M220 220 L 282 282" stroke="${d}" stroke-width="16" stroke-linecap="round"/>
      <path d="M128 160 c 10 -24 30 -24 40 0 s 30 24 40 0" fill="none" stroke="${a}" stroke-width="9" stroke-linecap="round"/>
      <path d="M128 140 c 8 -14 20 -18 30 -16" stroke="${c}" stroke-width="8" stroke-linecap="round" fill="none"/>
      <circle cx="285" cy="90" r="16" fill="${a}" ${S}/><circle cx="70" cy="270" r="12" fill="${c}" ${S}/>`),

    star: ([a, b, c, d]) => base(`
      <path d="M180 62 l 34 72 78 10 -58 54 15 78 -69 -38 -69 38 15 -78 -58 -54 78 -10 z" fill="${a}" ${S}/>
      <path d="M150 190 q 30 24 60 0" ${S} fill="none"/>
      <circle cx="158" cy="160" r="8" fill="${ink}"/><circle cx="202" cy="160" r="8" fill="${ink}"/>
      <circle cx="140" cy="182" r="10" fill="${b}" opacity=".6"/><circle cx="220" cy="182" r="10" fill="${b}" opacity=".6"/>
      <path d="M70 90 l 8 18 M60 120 h 20 M290 280 l -8 -18 M300 250 h -20" ${S} stroke="${d}"/>
      <circle cx="80" cy="280" r="12" fill="${c}" ${S}/><circle cx="290" cy="80" r="12" fill="${b}" ${S}/>`),
  };
})();
