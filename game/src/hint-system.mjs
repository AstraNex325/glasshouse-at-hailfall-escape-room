// hintSystem: a hint only once the room has stalled — three deepening
// nudges per puzzle, counted honestly in the dawn debrief.
import { puzzleChain } from './puzzle-chain.mjs';

const NUDGES = {
  'find-wheel': ['Something brass glints under the orchid bench.', 'Search the palm house, low down.', 'Take the valve wheel beneath the bench.'],
  'drain-bench': ['The flooded bench has a drain that wants a wheel.', 'Fit the valve wheel at the potting bench.', 'Use the wheel on the bench drain; take what sank.'],
  padlock: ['The coal store padlock is heavy and brass-key shaped.', 'The key from the drained bench fits it.', 'Unlock the iron padlock in the boiler shed.'],
  'stoke-boiler': ['Cold boiler, full scuttle, no heat.', 'Coal first, then the firebox.', 'Stoke the boiler with the last coal.'],
  'read-calendar': ['A clue hangs in plain sight on the palm-house wall.', 'Red pencil circles four frost nights.', 'Read the planting calendar: 4 · 1 · 9 · 3.'],
  keypad: ['The keypad wakes on steam and remembers frost.', 'Calendar numbers, in order.', 'Enter 4-1-9-3 on the steam keypad.'],
  'valve-order': ['Four painted valves; four seed packets.', 'Fern, iris, orchid, moss.', 'Open the gallery valves in packet order.'],
  'read-marks': ['The thermometer frame is scratched, and the log explains it.', 'Three coldest nights, three numbers.', 'Read the marks: 7, 2, 5.'],
  dial: ['Misting pressure frees the seal; marks set the dials.', 'Seven, two, five.', 'Turn the vault dials to 7-2-5 and open.'],
  'pressure-choice': ['The roof is groaning under hail.', 'Vent fast and cold, or stoke slow and risky.', 'Choose at the roof vent — both prices are shown.'],
  'take-case': ['The vault is open and the case is waiting.', 'Cedar and wax, on the middle shelf.', 'Take the frost-orchid seed case.'],
  'final-choice': ['Shutter or boiler: one saves you, one saves them all.', 'Dawn is close either way.', 'Choose your ending at the broken shutter.'],
};

export const hintSystem = {
  hint(state) {
    const next = puzzleChain.nextUnsolved(state);
    if (!next) return 'Nothing left but dawn.';
    const used = state.hintDepth[next.id] || 0;
    state.hintDepth[next.id] = Math.min(2, used + 1);
    state.hintsUsed += 1;
    return NUDGES[next.id][used];
  },
};
