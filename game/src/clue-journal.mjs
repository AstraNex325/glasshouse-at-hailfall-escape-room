// clueJournal: every clue found in plain sight, kept readable forever.
import { CLUES } from './rooms-and-clues.mjs';

export const clueJournal = {
  record(state, id) {
    if (!state.clues.includes(id)) state.clues.push(id);
    return CLUES[id];
  },
  has: (state, id) => state.clues.includes(id),
  entries: (state) => state.clues.map((id) => ({ id, ...CLUES[id] })),
};
