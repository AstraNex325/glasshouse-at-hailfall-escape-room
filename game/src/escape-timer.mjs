// escapeTimer: minutes until dawn. The hail eases at first light and
// the day staff arrive — but only a warm glasshouse survives to see it.

export const escapeTimer = {
  startMinutes: 150,
  tickMinute(state) {
    state.minutes = Math.max(0, state.minutes - 1);
    state.elapsed += 1;
  },
  clock(state) {
    const dawn = 6 * 60; // 06:00
    const now = dawn - state.minutes;
    const hh = String(Math.floor(now / 60)).padStart(2, '0');
    const mm = String(now % 60).padStart(2, '0');
    return `${hh}:${mm}`;
  },
  label: (state) => `${escapeTimer.clock(state)} · dawn in ${state.minutes} min`,
};
