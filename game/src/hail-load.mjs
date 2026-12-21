// hailLoad: ice piling on the glass roof while the shutters are jammed.
// Venting sheds it fast and crashes the temperature; stoking through it
// keeps the heat and risks the panes.

export const hailLoad = {
  tickMinute(state) {
    if (!state.vented) state.hail = Math.min(100, state.hail + 0.9);
  },
  ventRoof(state) {
    // The priced choice: hail gone now, heat gone with it.
    state.vented = true;
    state.hail = 8;
    state.temp = Math.max(-4, state.temp - 6);
    state.orchid = Math.max(0, state.orchid - 18);
  },
  danger: (state) => state.hail >= 85,
};
