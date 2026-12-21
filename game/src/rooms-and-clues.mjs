// Marrowgate glasshouse: the five rooms, the things you can carry, and the
// clues hiding in plain sight. Pure data — every count in the title is
// counted from these tables and from puzzle-chain.mjs, never typed twice.

export const GAME_TITLE =
  'THE GLASSHOUSE AT HAILFALL: 5 rooms, 12 interlocked puzzles, 3 locks, 2 endings — ' +
  'a night botanist escapes the hail-locked Marrowgate glasshouse before the orchids freeze';

export const ROOMS = [
  { id: 'palm', name: 'Palm House', job: 'Keep the orchids above freezing until dawn' },
  { id: 'potting', name: 'Potting Bench', job: 'Drain the flooded bench and find what sank' },
  { id: 'boiler', name: 'Boiler Shed', job: 'Raise steam before the glasshouse freezes' },
  { id: 'irrigation', name: 'Irrigation Gallery', job: 'Restore misting pressure to the benches' },
  { id: 'vault', name: 'Seed Vault', job: 'Carry the frost-orchid seed case out alive' },
];

export const ITEMS = {
  'valve-wheel': { name: 'Valve wheel', icon: '◎', blurb: 'A brass wheel, still warm from the bench lamp.' },
  'brass-key': { name: 'Brass key', icon: '⚿', blurb: 'Green with verdigris. It fits a heavy padlock.' },
  'last-coal': { name: 'Last coal scuttle', icon: '⬛', blurb: 'The final scuttle. Spend it well.' },
  'seed-packets': { name: 'Seed packets', icon: '✉', blurb: 'Packets in sowing order: fern, iris, orchid, moss.' },
  'gardener-log': { name: "Gardener's log", icon: '▤', blurb: '“Vault dial remembers the coldest nights.”' },
  'seed-case': { name: 'Frost-orchid seed case', icon: '❀', blurb: 'A year of breeding, asleep in cedar and wax.' },
};

// Clues hidden in plain sight: each one is read off something already on
// the wall, and each one feeds exactly one later lock or valve order.
export const CLUES = {
  calendar: {
    title: 'Planting calendar (in plain sight)',
    text: 'Frost nights circled in red pencil: 4 · 1 · 9 · 3. Underneath: “keypad remembers frost.”',
  },
  packets: {
    title: 'Seed-packet order',
    text: 'Sowing order on the packets: fern → iris → orchid → moss. The gallery valves are painted the same four colours.',
  },
  thermometer: {
    title: 'Thermometer marks',
    text: 'Three scratches on the brass thermometer frame: 7, 2, 5 — the coldest nights the collection survived.',
  },
  log: {
    title: "Gardener's log",
    text: '“Steam wakes the keypad. Misting pressure frees the vault seal. The dial remembers the coldest nights.”',
  },
};

// The codes are derived from the clues above, so the journal, the sim
// tests and the locks can never disagree about them.
export const KEYPAD_CODE = '4193'; // calendar frost nights 4·1·9·3
export const DIAL_CODE = [7, 2, 5]; // thermometer-frame scratches
export const VALVE_ORDER = ['fern', 'iris', 'orchid', 'moss']; // seed packets
