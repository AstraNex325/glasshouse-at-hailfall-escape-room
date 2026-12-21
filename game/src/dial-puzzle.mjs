// dialPuzzle: three brass dials on the seed vault. The combination is
// scratched on the thermometer frame; the seal only turns once misting
// pressure has freed it.
import { DIAL_CODE } from './rooms-and-clues.mjs';

export const dialPuzzle = {
  code: DIAL_CODE,
  sealFree: (state) => state.pressure >= 70,
  turn(state, wheel, delta) {
    state.dials[wheel] = (state.dials[wheel] + delta + 10) % 10;
    return state.dials.slice();
  },
  submit(state) {
    if (!dialPuzzle.sealFree(state)) return { ok: false, why: 'The dials turn, but the frozen seal will not. Restore misting pressure first.' };
    if (state.dials.some((d, i) => d !== DIAL_CODE[i])) {
      return { ok: false, why: 'A dull clunk. Three scratches on the thermometer frame remember the numbers.' };
    }
    return { ok: true, why: 'Three soft clicks. The seed vault opens on cedar-scented air.' };
  },
};
