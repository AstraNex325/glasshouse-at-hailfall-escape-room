// inventorySystem: what the night botanist is carrying, always on screen.
import { ITEMS } from './rooms-and-clues.mjs';

export const inventorySystem = {
  has: (state, id) => state.inv.includes(id),
  give(state, id) {
    if (!state.inv.includes(id)) state.inv.push(id);
    return ITEMS[id];
  },
  take(state, id) {
    state.inv = state.inv.filter((x) => x !== id);
    if (state.selected === id) state.selected = null;
  },
  select(state, id) {
    state.selected = state.selected === id ? null : id;
    return state.selected ? ITEMS[id].blurb : 'Hands empty.';
  },
  describe: (state) => state.inv.map((id) => ({ id, ...ITEMS[id] })),
};
