// boilerAndHeat: coal in, steam up, glasshouse temperature follows.
// Heat is the clock that matters — at 0°C the orchids freeze.

export const boilerAndHeat = {
  stoke(state) {
    state.boilerLit = true;
    state.steam = Math.min(100, state.steam + 75);
    state.temp = Math.min(18, state.temp + 5);
  },
  stokeHarder(state) {
    // The priced choice: fast heat, real pressure risk.
    state.steam = Math.min(100, state.steam + 30);
    state.temp = Math.min(19, state.temp + 4);
    state.pressureRisk = true;
  },
  // One game-minute of physics.
  tickMinute(state) {
    if (state.boilerLit) {
      state.steam = Math.max(0, state.steam - 1);
      state.temp = Math.min(17, state.temp + (state.steam > 40 ? 0.12 : -0.05));
    } else {
      state.temp = Math.max(-4, state.temp - 0.16);
    }
    if (state.vented) state.temp = Math.max(-4, state.temp - 0.1);
  },
};
