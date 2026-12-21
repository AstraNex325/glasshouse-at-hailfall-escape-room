// orchidHealth: the collection you are locked in with. Cold and dry
// air hurt it; warmth and mist heal it. At zero, the night is lost.

export const orchidHealth = {
  tickMinute(state) {
    if (state.temp < 4) state.orchid = Math.max(0, state.orchid - 0.7);
    else if (state.temp > 9 && state.pressure >= 70) state.orchid = Math.min(100, state.orchid + 0.4);
    else if (state.temp > 9) state.orchid = Math.min(100, state.orchid + 0.1);
  },
  label: (state) =>
    state.orchid >= 75 ? 'thriving' : state.orchid >= 45 ? 'stressed' : state.orchid > 0 ? 'freezing!' : 'lost',
};
