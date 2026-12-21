// saveGame: the night persists in localStorage; a fresh dawn is one
// button away. Screenshot staging never touches the save.

const KEY = 'glasshouse-at-hailfall-v1';

export function freshState() {
  return {
    room: 'palm',
    inv: [],
    selected: null,
    solved: [],
    locks: { padlock: false, keypad: false, dial: false },
    clues: [],
    temp: 7,
    hail: 34,
    steam: 0,
    pressure: 0,
    orchid: 82,
    minutes: 150,
    elapsed: 0,
    boilerLit: false,
    vented: false,
    pressureRisk: false,
    pressureChoice: null,
    valvesOpened: [],
    keypadEntry: '',
    dials: [0, 0, 0],
    hintsUsed: 0,
    hintDepth: {},
    ending: null,
    message: 'Hail hammers the glass. The vault door has sealed, the shutters are jammed, and the orchids are cooling. You are the night botanist — get out before dawn, seed case in hand.',
  };
}

export const saveGame = {
  save(state) {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode */ }
  },
  load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return null;
      return { ...freshState(), ...JSON.parse(raw) };
    } catch {
      return null;
    }
  },
  clear() {
    try { localStorage.removeItem(KEY); } catch { /* private mode */ }
  },
};
