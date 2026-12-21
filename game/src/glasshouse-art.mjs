// glasshouseArt: layered, bright, hand-authored SVG scenes — arched
// glass with hail streaks, palm silhouettes, orchid benches, a brass
// boiler. Cream, leaf green and brass; big labels; nothing murky.
// One room in a single frame, locks and clues readable at a glance.

const hailStreaks = (n) => {
  let s = '';
  for (let i = 0; i < n; i++) {
    const x = (i * 173) % 1280;
    const y = (i * 97) % 300;
    s += `<line x1="${x}" y1="${y}" x2="${x - 26}" y2="${y + 44}" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.85"/>`;
    s += `<circle cx="${x - 30}" cy="${y + 52}" r="5" fill="#ffffff" opacity="0.9"/>`;
  }
  return s;
};

const glassArches = (sky = '#cfe8f7', dawn = false) => {
  let panes = '';
  for (let i = 0; i < 6; i++) {
    const x = 30 + i * 208;
    panes += `<path d="M${x} 470 L${x} 190 Q${x + 94} 40 ${x + 188} 190 L${x + 188} 470" fill="${dawn ? '#ffe9b8' : sky}" stroke="#2e6b4f" stroke-width="9"/>`;
    panes += `<line x1="${x + 94}" y1="96" x2="${x + 94}" y2="470" stroke="#2e6b4f" stroke-width="5" opacity="0.55"/>`;
    panes += `<line x1="${x}" y1="300" x2="${x + 188}" y2="300" stroke="#2e6b4f" stroke-width="5" opacity="0.55"/>`;
  }
  return `<rect width="1280" height="540" fill="${dawn ? '#fff3d6' : '#eaf6ee'}"/>${panes}` +
    `<rect y="470" width="1280" height="70" fill="#d9c49a"/><rect y="470" width="1280" height="10" fill="#b89b62"/>`;
};

const palmTree = (x, y, s = 1) => {
  let fronds = '';
  for (let i = 0; i < 7; i++) {
    const a = (-160 + i * 26) * Math.PI / 180;
    const ex = x + Math.cos(a) * 150 * s;
    const ey = y - 210 * s + Math.sin(a) * 90 * s + 46 * s;
    fronds += `<path d="M${x} ${y - 210 * s} Q${x + Math.cos(a) * 90 * s} ${y - 250 * s} ${ex} ${ey}" fill="none" stroke="#2f8f57" stroke-width="${11 * s}" stroke-linecap="round"/>`;
  }
  return `<path d="M${x} ${y} Q${x + 14 * s} ${y - 110 * s} ${x} ${y - 210 * s}" fill="none" stroke="#8a6238" stroke-width="${17 * s}" stroke-linecap="round"/>${fronds}`;
};

const orchidBench = (x, y, w = 340) => {
  let flowers = '';
  const cols = ['#e75480', '#f4a7c3', '#ffffff', '#c86dd7', '#ffb347'];
  for (let i = 0; i < 9; i++) {
    const fx = x + 26 + i * (w - 52) / 8;
    flowers += `<line x1="${fx}" y1="${y}" x2="${fx}" y2="${y - 44}" stroke="#2f8f57" stroke-width="5"/>` +
      `<circle cx="${fx}" cy="${y - 56}" r="15" fill="${cols[i % cols.length]}"/><circle cx="${fx}" cy="${y - 56}" r="6" fill="#ffe27a"/>` +
      `<ellipse cx="${fx - 14}" cy="${y - 8}" rx="17" ry="7" fill="#3aa564" transform="rotate(-24 ${fx - 14} ${y - 8})"/>`;
  }
  return `<rect x="${x}" y="${y}" width="${w}" height="16" rx="6" fill="#8a6238"/>` +
    `<rect x="${x + 14}" y="${y + 16}" width="14" height="64" fill="#6e4c28"/><rect x="${x + w - 28}" y="${y + 16}" width="14" height="64" fill="#6e4c28"/>${flowers}`;
};

const lockBadge = (x, y, open, label) =>
  `<g><rect x="${x - 62}" y="${y - 20}" width="124" height="40" rx="20" fill="${open ? '#2f8f57' : '#c0392b'}"/>` +
  `<text x="${x}" y="${y + 7}" text-anchor="middle" font-size="19" font-weight="bold" fill="#ffffff">${open ? '✓ OPEN' : '🔒 ' + label}</text></g>`;

const thermometerArt = (x, y, temp) => {
  const h = Math.max(8, Math.min(150, (temp + 4) * 7));
  return `<g><rect x="${x}" y="${y}" width="74" height="230" rx="16" fill="#fff8e7" stroke="#b8860b" stroke-width="6"/>` +
    `<rect x="${x + 27}" y="${y + 190 - h}" width="20" height="${h}" rx="9" fill="#e74c3c"/>` +
    `<circle cx="${x + 37}" cy="${y + 196}" r="20" fill="#e74c3c"/>` +
    `<text x="${x + 37}" y="${y + 34}" text-anchor="middle" font-size="24" font-weight="bold" fill="#7a4a12">${Math.round(temp)}°C</text>` +
    `<text x="${x + 37}" y="${y + 262}" text-anchor="middle" font-size="17" font-weight="bold" fill="#2e6b4f">THERMOMETER</text>` +
    `<text x="${x + 37}" y="${y + 240}" text-anchor="middle" font-size="15" font-weight="bold" fill="#c0392b">scratches 7·2·5</text></g>`;
};

const calendarArt = (x, y) =>
  `<g><rect x="${x}" y="${y}" width="250" height="200" rx="12" fill="#fffdf2" stroke="#2e6b4f" stroke-width="7"/>` +
  `<rect x="${x}" y="${y}" width="250" height="48" rx="12" fill="#2e6b4f"/>` +
  `<text x="${x + 125}" y="${y + 33}" text-anchor="middle" font-size="23" font-weight="bold" fill="#ffffff">PLANTING CALENDAR</text>` +
  `<text x="${x + 125}" y="${y + 86}" text-anchor="middle" font-size="19" fill="#445">frost nights, circled in red:</text>` +
  `<text x="${x + 125}" y="${y + 140}" text-anchor="middle" font-size="46" font-weight="bold" fill="#c0392b">4 · 1 · 9 · 3</text>` +
  `<text x="${x + 125}" y="${y + 178}" text-anchor="middle" font-size="17" font-style="italic" fill="#7a4a12">“the keypad remembers frost”</text></g>`;

const vaultDoorArt = (x, y, state) => {
  const keypadDigits = '123456789*0#'.split('').map((d, i) =>
    `<rect x="${x + 26 + (i % 3) * 44}" y="${y + 118 + Math.floor(i / 3) * 40}" width="36" height="32" rx="7" fill="#fdf6d8" stroke="#b8860b" stroke-width="3"/>` +
    `<text x="${x + 44 + (i % 3) * 44}" y="${y + 142 + Math.floor(i / 3) * 40}" text-anchor="middle" font-size="19" font-weight="bold" fill="#5b3a08">${d}</text>`).join('');
  const dials = state.dials.map((d, i) =>
    `<circle cx="${x + 196 + i * 62}" cy="${y + 168}" r="28" fill="#f7d774" stroke="#8a6238" stroke-width="6"/>` +
    `<text x="${x + 196 + i * 62}" y="${y + 179}" text-anchor="middle" font-size="30" font-weight="bold" fill="#5b3a08">${d}</text>`).join('');
  return `<g><rect x="${x}" y="${y}" width="372" height="400" rx="22" fill="#7a4a2b" stroke="#4a2c14" stroke-width="9"/>` +
    `<rect x="${x + 18}" y="${y + 18}" width="336" height="364" rx="16" fill="#96603a"/>` +
    `<text x="${x + 186}" y="${y + 58}" text-anchor="middle" font-size="27" font-weight="bold" fill="#ffe9b8">SEED VAULT</text>` +
    `<text x="${x + 92}" y="${y + 98}" text-anchor="middle" font-size="19" font-weight="bold" fill="#ffffff">KEYPAD LOCK</text>` +
    `<rect x="${x + 26}" y="${y + 104}" width="128" height="176" rx="12" fill="#34495e"/>${keypadDigits}` +
    `<text x="${x + 258}" y="${y + 98}" text-anchor="middle" font-size="19" font-weight="bold" fill="#ffffff">DIAL LOCK</text>${dials}` +
    `<text x="${x + 258}" y="${y + 232}" text-anchor="middle" font-size="16" fill="#ffe9b8">three brass dials</text>` +
    `<circle cx="${x + 186}" cy="${y + 326}" r="34" fill="none" stroke="#f7d774" stroke-width="11"/>` +
    `<text x="${x + 186}" y="${y + 386}" text-anchor="middle" font-size="17" font-weight="bold" fill="#ffe9b8">frost-orchid seeds inside</text></g>`;
};

export const glasshouseArt = {
  palmHouse(state) {
    return `<svg viewBox="0 0 1280 540" role="img" aria-label="Palm house">` +
      glassArches() + hailStreaks(Math.round(state.hail / 4)) +
      palmTree(618, 478, 1.25) + palmTree(800, 478, 0.95) +
      // coal-store gate with the iron padlock, far left
      `<g><rect x="36" y="250" width="150" height="226" rx="12" fill="#5d6d7e" stroke="#2c3e50" stroke-width="7"/>` +
      [0, 1, 2, 3].map((i) => `<line x1="${66 + i * 32}" y1="262" x2="${66 + i * 32}" y2="464" stroke="#2c3e50" stroke-width="7"/>`).join('') +
      `<text x="111" y="238" text-anchor="middle" font-size="20" font-weight="bold" fill="#2c3e50">COAL STORE</text>` +
      `<circle cx="111" cy="372" r="30" fill="#f7d774" stroke="#8a6238" stroke-width="7"/><rect x="92" y="372" width="38" height="34" rx="7" fill="#b8860b"/>` +
      `<text x="111" y="442" text-anchor="middle" font-size="17" font-weight="bold" fill="#ffffff">IRON PADLOCK</text></g>` +
      calendarArt(212, 128) + thermometerArt(486, 118, state.temp) +
      orchidBench(196, 404, 380) + orchidBench(596, 428, 260) +
      vaultDoorArt(876, 66, state) +
      lockBadge(111, 196, state.locks.padlock, 'LOCK 1') +
      lockBadge(968, 40, state.locks.keypad, 'LOCK 2') +
      lockBadge(1134, 40, state.locks.dial, 'LOCK 3') +
      `</svg>`;
  },

  pottingBench(state) {
    const drained = state.solved.includes('drain-bench');
    return `<svg viewBox="0 0 1280 540" role="img" aria-label="Potting bench">` +
      glassArches('#d8f0e2') + hailStreaks(6) + palmTree(1130, 478, 0.85) +
      `<rect x="120" y="330" width="760" height="34" rx="10" fill="#8a6238"/>` +
      `<rect x="160" y="364" width="26" height="112" fill="#6e4c28"/><rect x="814" y="364" width="26" height="112" fill="#6e4c28"/>` +
      (drained
        ? `<ellipse cx="500" cy="322" rx="330" ry="16" fill="#c9a86a"/><text x="500" y="300" text-anchor="middle" font-size="24" font-weight="bold" fill="#2e6b4f">bench drained — brass key found</text>`
        : `<ellipse cx="500" cy="320" rx="350" ry="26" fill="#5dade2" opacity="0.9"/><text x="500" y="292" text-anchor="middle" font-size="24" font-weight="bold" fill="#1a5276">FLOODED BENCH — something sank in there</text>`) +
      [0, 1, 2, 3, 4].map((i) => `<g><path d="M${190 + i * 150} 330 l14 -52 h64 l14 52 z" fill="#c96f4a"/><circle cx="${226 + i * 150}" cy="252" r="24" fill="#3aa564"/><circle cx="${226 + i * 150}" cy="238" r="12" fill="#e75480"/></g>`).join('') +
      `<g><circle cx="500" cy="432" r="46" fill="none" stroke="#b8860b" stroke-width="14"/>` +
      [0, 60, 120].map((a) => `<line x1="${500 - 42 * Math.cos(a * Math.PI / 180)}" y1="${432 - 42 * Math.sin(a * Math.PI / 180)}" x2="${500 + 42 * Math.cos(a * Math.PI / 180)}" y2="${432 + 42 * Math.sin(a * Math.PI / 180)}" stroke="#b8860b" stroke-width="10"/>`).join('') +
      `<text x="500" y="512" text-anchor="middle" font-size="20" font-weight="bold" fill="#5b3a08">BENCH DRAIN — wants a valve wheel</text></g>` +
      `<g><rect x="930" y="120" width="280" height="190" rx="12" fill="#fffdf2" stroke="#2e6b4f" stroke-width="6"/>` +
      `<text x="1070" y="162" text-anchor="middle" font-size="22" font-weight="bold" fill="#2e6b4f">SEED PACKETS</text>` +
      ['fern', 'iris', 'orchid', 'moss'].map((n, i) => `<rect x="${956 + i * 62}" y="186" width="52" height="78" rx="7" fill="${['#3aa564', '#8e6cc8', '#e75480', '#7fb069'][i]}"/><text x="${982 + i * 62}" y="232" text-anchor="middle" font-size="15" font-weight="bold" fill="#ffffff">${n}</text>`).join('') +
      `<text x="1070" y="296" text-anchor="middle" font-size="16" fill="#7a4a12">sowing order = valve order</text></g>` +
      orchidBench(930, 404, 300) + `</svg>`;
  },

  boilerShed(state) {
    const lit = state.boilerLit;
    return `<svg viewBox="0 0 1280 540" role="img" aria-label="Boiler shed">` +
      `<rect width="1280" height="540" fill="#f3e5cf"/>` +
      [0, 1, 2, 3, 4, 5].map((r) => `<line x1="0" y1="${70 + r * 72}" x2="1280" y2="${70 + r * 72}" stroke="#e0c9a2" stroke-width="6"/>`).join('') +
      `<rect y="470" width="1280" height="70" fill="#cbb287"/>` +
      // the great brass boiler
      `<g><rect x="430" y="120" width="420" height="330" rx="90" fill="#c98f2e" stroke="#8a6238" stroke-width="10"/>` +
      `<rect x="430" y="210" width="420" height="26" fill="#8a6238"/><rect x="430" y="330" width="420" height="26" fill="#8a6238"/>` +
      `<circle cx="640" cy="272" r="58" fill="#fff8e7" stroke="#8a6238" stroke-width="8"/>` +
      `<line x1="640" y1="272" x2="${640 + 42 * Math.cos((180 - state.steam * 1.8) * Math.PI / 180)}" y2="${272 - 42 * Math.sin((180 - state.steam * 1.8) * Math.PI / 180)}" stroke="#c0392b" stroke-width="8" stroke-linecap="round"/>` +
      `<text x="640" y="356" text-anchor="middle" font-size="21" font-weight="bold" fill="#5b3a08">STEAM ${Math.round(state.steam)}%</text>` +
      `<rect x="556" y="384" width="168" height="66" rx="14" fill="${lit ? '#e67e22' : '#4a4a4a'}"/>` +
      (lit ? `<path d="M600 442 q14 -44 30 -8 q16 -40 30 -4 q12 -30 24 12 z" fill="#f7d774"/>` : `<text x="640" y="426" text-anchor="middle" font-size="19" font-weight="bold" fill="#ffffff">FIREBOX COLD</text>`) +
      `<rect x="606" y="40" width="68" height="92" fill="#8a6238"/><text x="640" y="102" text-anchor="middle" font-size="18" font-weight="bold" fill="#ffffff">BOILER</text></g>` +
      // pipes to the keypad and benches
      `<path d="M850 180 H1120 V330" fill="none" stroke="#b8860b" stroke-width="22"/><path d="M430 180 H180 V330" fill="none" stroke="#b8860b" stroke-width="22"/>` +
      `<text x="1120" y="160" text-anchor="middle" font-size="19" font-weight="bold" fill="#7a4a12">steam → keypad</text>` +
      `<text x="180" y="160" text-anchor="middle" font-size="19" font-weight="bold" fill="#7a4a12">heat → benches</text>` +
      // coal scuttle + gardener log
      `<g><path d="M120 470 l26 -96 h150 l26 96 z" fill="#5d6d7e"/><ellipse cx="221" cy="376" rx="78" ry="22" fill="#2c3e50"/>` +
      `<text x="221" y="512" text-anchor="middle" font-size="20" font-weight="bold" fill="#2c3e50">LAST COAL SCUTTLE</text></g>` +
      `<g><rect x="940" y="350" width="250" height="130" rx="12" fill="#fffdf2" stroke="#7a4a12" stroke-width="6"/>` +
      `<text x="1065" y="392" text-anchor="middle" font-size="21" font-weight="bold" fill="#7a4a12">GARDENER'S LOG</text>` +
      `<text x="1065" y="428" text-anchor="middle" font-size="16" fill="#445">“steam wakes the keypad…”</text>` +
      `<text x="1065" y="456" text-anchor="middle" font-size="16" fill="#445">“the dial remembers cold nights”</text></g>` +
      thermometerArt(96, 150, state.temp) +
      lockBadge(221, 316, state.locks.padlock, 'LOCK 1') + `</svg>`;
  },

  irrigationGallery(state) {
    const cols = { fern: '#3aa564', iris: '#8e6cc8', orchid: '#e75480', moss: '#7fb069' };
    const valves = Object.keys(cols).map((name, i) => {
      const x = 230 + i * 270;
      const open = state.valvesOpened.includes(name);
      return `<g><rect x="${x - 18}" y="150" width="36" height="270" fill="#7fb3d5"/>` +
        `<circle cx="${x}" cy="300" r="58" fill="none" stroke="${cols[name]}" stroke-width="18"/>` +
        [0, 60, 120].map((a) => `<line x1="${x - 52 * Math.cos(a * Math.PI / 180)}" y1="${300 - 52 * Math.sin(a * Math.PI / 180)}" x2="${x + 52 * Math.cos(a * Math.PI / 180)}" y2="${300 + 52 * Math.sin(a * Math.PI / 180)}" stroke="${cols[name]}" stroke-width="12"/>`).join('') +
        `<rect x="${x - 74}" y="386" width="148" height="44" rx="22" fill="${open ? '#2f8f57' : '#fff8e7'}" stroke="${cols[name]}" stroke-width="5"/>` +
        `<text x="${x}" y="416" text-anchor="middle" font-size="22" font-weight="bold" fill="${open ? '#ffffff' : '#333'}">${open ? '✓ ' : ''}${name.toUpperCase()}</text>` +
        (open ? `<path d="M${x} 420 q-30 46 -60 58 M${x} 420 q0 52 0 64 M${x} 420 q30 46 60 58" stroke="#5dade2" stroke-width="7" fill="none" stroke-linecap="round"/>` : '') +
        `</g>`;
    }).join('');
    return `<svg viewBox="0 0 1280 540" role="img" aria-label="Irrigation gallery">` +
      glassArches('#d6f0f7') + hailStreaks(5) +
      `<rect x="90" y="104" width="1100" height="44" rx="22" fill="#2e86ab"/>` +
      `<text x="640" y="134" text-anchor="middle" font-size="24" font-weight="bold" fill="#ffffff">MISTING MAIN — pressure ${Math.round(state.pressure)}%</text>` +
      valves + orchidBench(170, 452, 420) + orchidBench(700, 452, 420) +
      `<text x="640" y="72" text-anchor="middle" font-size="23" font-weight="bold" fill="#1a5276">Open the valves in seed-packet order: fern → iris → orchid → moss</text></svg>`;
  },

  seedVault(state, dawn = false) {
    let jars = '';
    for (let r = 0; r < 3; r++) {
      jars += `<rect x="120" y="${190 + r * 112}" width="1040" height="16" fill="#8a6238"/>`;
      for (let i = 0; i < 8; i++) {
        const x = 160 + i * 128;
        jars += `<rect x="${x}" y="${128 + r * 112}" width="62" height="62" rx="10" fill="${['#f7d774', '#a8d8a8', '#f4a7c3', '#a8c8ec'][i % 4]}" stroke="#7a4a12" stroke-width="4"/><rect x="${x + 8}" y="${116 + r * 112}" width="46" height="14" rx="5" fill="#7a4a12"/>`;
      }
    }
    const taken = state.solved.includes('take-case');
    return `<svg viewBox="0 0 1280 540" role="img" aria-label="Seed vault">` +
      glassArches(dawn ? '#ffe9b8' : '#e8f2e4', dawn) + (dawn ? '' : hailStreaks(4)) +
      `<rect x="90" y="70" width="1100" height="430" rx="20" fill="#fdf3da" stroke="#8a6238" stroke-width="8" opacity="0.96"/>` +
      `<text x="640" y="122" text-anchor="middle" font-size="30" font-weight="bold" fill="#5b3a08">SEED VAULT — a year of breeding, asleep in cedar</text>` +
      jars +
      (taken
        ? `<text x="640" y="486" text-anchor="middle" font-size="24" font-weight="bold" fill="#2e6b4f">the frost-orchid case is in your hands ❀</text>`
        : `<g><rect x="520" y="392" width="240" height="86" rx="16" fill="#7a4a2b" stroke="#f7d774" stroke-width="7"/>` +
          `<text x="640" y="430" text-anchor="middle" font-size="23" font-weight="bold" fill="#ffe9b8">❀ FROST-ORCHID</text>` +
          `<text x="640" y="460" text-anchor="middle" font-size="19" fill="#ffe9b8">SEED CASE</text></g>`) +
      `</svg>`;
  },
};
