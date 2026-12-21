// The 12 interlocked puzzles, data-driven and strictly chain-gated:
// every puzzle names the earlier puzzles it needs, so the room answers
// itself in one order you can work out from the clues on its walls.

export const PUZZLES = [
  { id: 'find-wheel', name: 'Find the valve wheel', room: 'palm', needs: [] },
  { id: 'drain-bench', name: 'Drain the flooded potting bench', room: 'potting', needs: ['find-wheel'] },
  { id: 'padlock', name: 'Open the iron padlock (lock 1 of 3)', room: 'boiler', needs: ['drain-bench'] },
  { id: 'stoke-boiler', name: 'Stoke the boiler with the last coal', room: 'boiler', needs: ['padlock'] },
  { id: 'read-calendar', name: 'Read the planting calendar in plain sight', room: 'palm', needs: [] },
  { id: 'keypad', name: 'Wake the steam keypad (lock 2 of 3)', room: 'palm', needs: ['stoke-boiler', 'read-calendar'] },
  { id: 'valve-order', name: 'Open the gallery valves in seed-packet order', room: 'irrigation', needs: ['keypad'] },
  { id: 'read-marks', name: 'Read the thermometer marks and the log', room: 'palm', needs: ['valve-order'] },
  { id: 'dial', name: 'Turn the vault dial (lock 3 of 3)', room: 'vault', needs: ['valve-order', 'read-marks'] },
  { id: 'pressure-choice', name: 'Vent the roof or stoke harder — pay the price', room: 'palm', needs: ['dial'] },
  { id: 'take-case', name: 'Take the frost-orchid seed case', room: 'vault', needs: ['dial', 'pressure-choice'] },
  { id: 'final-choice', name: 'Escape through the shutter, or keep the boiler till dawn', room: 'palm', needs: ['take-case'] },
];

export const puzzleChain = {
  count: () => PUZZLES.length,
  byId: (id) => PUZZLES.find((p) => p.id === id),
  isSolved: (state, id) => state.solved.includes(id),
  missingNeeds: (state, id) =>
    puzzleChain.byId(id).needs.filter((n) => !state.solved.includes(n)),
  canSolve: (state, id) =>
    !puzzleChain.isSolved(state, id) && puzzleChain.missingNeeds(state, id).length === 0,
  // Solve only when the chain allows it; returns why not, for the message bar.
  solve(state, id) {
    if (puzzleChain.isSolved(state, id)) return { ok: false, why: 'already done' };
    const missing = puzzleChain.missingNeeds(state, id);
    if (missing.length) {
      return { ok: false, why: 'first: ' + missing.map((m) => puzzleChain.byId(m).name).join('; ') };
    }
    state.solved.push(id);
    return { ok: true, why: puzzleChain.byId(id).name };
  },
  nextUnsolved: (state) => PUZZLES.find((p) => !state.solved.includes(p.id)) || null,
  progress: (state) => ({ solved: state.solved.length, total: PUZZLES.length }),
};
