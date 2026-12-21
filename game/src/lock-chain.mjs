// lockChain: three locks, each gated by an earlier puzzle — the iron
// padlock by the drained bench, the keypad by steam + calendar, the
// dial by misting pressure + thermometer marks.

export const LOCKS = [
  { id: 'padlock', name: 'Iron padlock', guards: 'Coal store', gatedBy: 'drain-bench' },
  { id: 'keypad', name: 'Steam keypad lock', guards: 'Irrigation gallery', gatedBy: 'stoke-boiler' },
  { id: 'dial', name: 'Brass dial lock', guards: 'Seed vault', gatedBy: 'valve-order' },
];

export const lockChain = {
  count: () => LOCKS.length,
  opened: (state) => LOCKS.filter((l) => state.locks[l.id]).length,
  isOpen: (state, id) => Boolean(state.locks[id]),
  open(state, id) {
    state.locks[id] = true;
    return LOCKS.find((l) => l.id === id);
  },
  chips: (state) =>
    LOCKS.map((l) => ({ ...l, open: Boolean(state.locks[l.id]) })),
};
