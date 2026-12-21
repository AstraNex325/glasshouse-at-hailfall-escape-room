// irrigationPressure: four colour-painted gallery valves. Opened in
// seed-packet order they restore misting pressure; out of order they
// hammer and reset.
import { VALVE_ORDER } from './rooms-and-clues.mjs';

export const irrigationPressure = {
  order: VALVE_ORDER,
  openValve(state, colour) {
    const expected = VALVE_ORDER[state.valvesOpened.length];
    if (colour !== expected) {
      state.valvesOpened = [];
      state.pressure = Math.max(0, state.pressure - 20);
      return { ok: false, why: 'Pipe hammer! The valves reset. The seed packets know the order.' };
    }
    state.valvesOpened.push(colour);
    state.pressure = Math.min(100, state.pressure + 25);
    const done = state.valvesOpened.length === VALVE_ORDER.length;
    return {
      ok: true,
      done,
      why: done
        ? 'Mist sighs over the benches. Pressure restored — the vault seal is free.'
        : `The ${colour} valve turns sweetly. Pressure ${state.pressure}%.`,
    };
  },
};
