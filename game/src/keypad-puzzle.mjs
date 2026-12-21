// keypadPuzzle: dead until boiler steam reaches it; the code is the
// planting calendar's circled frost nights, in plain sight all along.
import { KEYPAD_CODE } from './rooms-and-clues.mjs';

export const keypadPuzzle = {
  code: KEYPAD_CODE,
  powered: (state) => state.steam >= 60,
  press(state, digit) {
    state.keypadEntry = (state.keypadEntry + digit).slice(-4);
    return state.keypadEntry;
  },
  clear(state) {
    state.keypadEntry = '';
  },
  submit(state) {
    if (!keypadPuzzle.powered(state)) return { ok: false, why: 'The keypad is dark — it needs boiler steam first.' };
    if (state.keypadEntry !== KEYPAD_CODE) {
      state.keypadEntry = '';
      return { ok: false, why: 'Red blink. The calendar on the palm-house wall knows this code.' };
    }
    return { ok: true, why: 'Green. The irrigation gallery door sighs open.' };
  },
};
