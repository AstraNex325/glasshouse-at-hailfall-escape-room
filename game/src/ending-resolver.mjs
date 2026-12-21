// endingResolver: two endings and a freeze. Carry the seed case out
// through the broken shutter, or stay and keep the boiler alive till
// dawn — the debrief names the road not taken.

export const ENDINGS = [
  {
    id: 'shutter-escape',
    name: 'Ending 1 — Out Through the Shutter',
    text: 'You climb through the broken shutter with the seed case against your chest, hail needling your coat, and run for the bothy stove. Behind you the glasshouse ticks and cools — but the frost orchids travel with you.',
    other: 'The other road: stay, and keep the boiler alive till dawn.',
  },
  {
    id: 'dawn-keeper',
    name: 'Ending 2 — Keeper of the Dawn',
    text: 'You feed the boiler its last warmth and sit among the orchids as the glass turns gold. When the day staff force the door, every bench is misted, warm, and alive — and so are you.',
    other: 'The other road: out through the broken shutter, seed case in hand.',
  },
];

export const endingResolver = {
  count: () => ENDINGS.length,
  freezeCheck(state) {
    if (state.ending) return state.ending;
    if (state.temp <= 0) return 'freeze';
    if (state.orchid <= 0) return 'freeze';
    if (state.minutes <= 0 && !state.boilerLit) return 'freeze';
    return null;
  },
  resolve(state, choiceId) {
    const ending = ENDINGS.find((e) => e.id === choiceId);
    state.ending = ending.id;
    return ending;
  },
  debrief(state) {
    const ending = ENDINGS.find((e) => e.id === state.ending);
    return {
      endingName: ending ? ending.name : 'The Freeze',
      endingText: ending
        ? ending.text
        : 'The thermometer touches zero and the benches go silent under frost. The hail wins this night — wind the clock back and try the chain again.',
      otherRoad: ending ? ending.other : 'Both endings are still ahead of you.',
      minutesUsed: state.elapsed,
      hintsUsed: state.hintsUsed,
      puzzlesSolved: state.solved.length,
      orchidHealth: Math.round(state.orchid),
      pressureChoice: state.pressureChoice || '—',
    };
  },
};
