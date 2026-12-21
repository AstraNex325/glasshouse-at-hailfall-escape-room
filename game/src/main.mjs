// THE GLASSHOUSE AT HAILFALL — main: renders the five rooms, wires the
// hotspots to the interlocked systems, stages the four screenshots.
// You are the night botanist of the Marrowgate glasshouse, locked in by
// hail; restore heat and misting pressure, open the seed vault, and get
// the frost-orchid seed case out before the collection freezes.
import { ROOMS, ITEMS } from './rooms-and-clues.mjs';
import { puzzleChain, PUZZLES } from './puzzle-chain.mjs';
import { inventorySystem } from './inventory-system.mjs';
import { lockChain } from './lock-chain.mjs';
import { clueJournal } from './clue-journal.mjs';
import { keypadPuzzle } from './keypad-puzzle.mjs';
import { dialPuzzle } from './dial-puzzle.mjs';
import { boilerAndHeat } from './boiler-and-heat.mjs';
import { irrigationPressure } from './irrigation-pressure.mjs';
import { hailLoad } from './hail-load.mjs';
import { orchidHealth } from './orchid-health.mjs';
import { hintSystem } from './hint-system.mjs';
import { escapeTimer } from './escape-timer.mjs';
import { endingResolver } from './ending-resolver.mjs';
import { saveGame, freshState } from './save-game.mjs';
import { synthAudio } from './synth-audio.mjs';
import { glasshouseArt } from './glasshouse-art.mjs';

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
let state = shot ? freshState() : (saveGame.load() || freshState());
let modal = null; // keypad | dial | journal | choice | final | ending | help

const HOTSPOTS = {
  palm: [
    { id: 'gate', label: '🔒 Coal-store gate', x: 8.7, y: 82 },
    { id: 'calendar', label: '📅 Calendar clue', x: 26, y: 20 },
    { id: 'thermometer', label: '🌡 Thermometer marks', x: 41, y: 17 },
    { id: 'bench', label: '❀ Search orchid bench', x: 44, y: 93 },
    { id: 'keypad', label: '⌨ Keypad lock', x: 75.5, y: 66 },
    { id: 'dial', label: '◎ Dial lock', x: 88.6, y: 55 },
    { id: 'vent', label: '⛅ Roof vent & hail load', x: 56, y: 13 },
  ],
  potting: [
    { id: 'packets', label: '✉ Seed packets', x: 83.6, y: 38 },
    { id: 'drain', label: '◎ Bench drain', x: 39, y: 80 },
    { id: 'bench2', label: '🪴 Examine bench', x: 39, y: 56 },
  ],
  boiler: [
    { id: 'coal', label: '⬛ Last coal scuttle', x: 17, y: 80 },
    { id: 'firebox', label: '🔥 Firebox', x: 50, y: 76 },
    { id: 'log', label: "▤ Gardener's log", x: 83, y: 80 },
    { id: 'gauge', label: '◉ Steam gauge', x: 50, y: 50 },
  ],
  irrigation: [
    { id: 'valve-fern', label: 'fern valve', x: 18, y: 56 },
    { id: 'valve-iris', label: 'iris valve', x: 39, y: 56 },
    { id: 'valve-orchid', label: 'orchid valve', x: 60, y: 56 },
    { id: 'valve-moss', label: 'moss valve', x: 81, y: 56 },
  ],
  vault: [{ id: 'case', label: '❀ Frost-orchid seed case', x: 50, y: 81 }],
};

function say(msg, sound) {
  state.message = msg;
  if (sound) synthAudio[sound]();
  if (!shot) saveGame.save(state);
  render();
}

function solve(id) {
  const r = puzzleChain.solve(state, id);
  if (!r.ok) { say('Not yet — ' + r.why + '.', 'deny'); return false; }
  return true;
}

const actions = {
  bench() {
    if (puzzleChain.isSolved(state, 'find-wheel')) return say('Only orchid roots and a watering can under the bench now.', 'click');
    if (!solve('find-wheel')) return;
    inventorySystem.give(state, 'valve-wheel');
    say('Under the orchid bench: a brass valve wheel, still warm from the bench lamp. Something flooded is waiting for it.', 'pickup');
  },
  calendar() {
    clueJournal.record(state, 'calendar');
    if (!puzzleChain.isSolved(state, 'read-calendar')) solve('read-calendar');
    say('Planting calendar, in plain sight all along: frost nights circled 4 · 1 · 9 · 3 — “the keypad remembers frost.” Noted in your journal.', 'pickup');
  },
  thermometer() {
    if (!puzzleChain.isSolved(state, 'valve-order')) {
      return say(`The thermometer reads ${Math.round(state.temp)}°C and falling. Three scratches on its brass frame — 7, 2, 5 — mean nothing yet.`, 'click');
    }
    clueJournal.record(state, 'thermometer');
    clueJournal.record(state, 'log');
    if (!puzzleChain.isSolved(state, 'read-marks')) solve('read-marks');
    say('Now it clicks: the scratches 7 · 2 · 5 are the coldest nights, and the log says the vault dial remembers them. Journal updated.', 'pickup');
  },
  gate() { state.room = 'boiler'; say('Through to the boiler shed. The coal store gate and its iron padlock are here.', 'click'); },
  vent() {
    if (puzzleChain.isSolved(state, 'pressure-choice')) return say(`Hail load ${Math.round(state.hail)}%. The choice is made; live with it till dawn.`, 'click');
    if (!puzzleChain.isSolved(state, 'dial')) return say(`Hail load ${Math.round(state.hail)}% and climbing. The roof vent wheel is iced fast — open the vault first, then decide.`, 'deny');
    modal = 'choice'; render();
  },
  keypad() { modal = 'keypad'; synthAudio.click(); render(); },
  dial() { modal = 'dial'; synthAudio.click(); render(); },
  packets() {
    clueJournal.record(state, 'packets');
    inventorySystem.give(state, 'seed-packets');
    say('Seed packets in sowing order: fern → iris → orchid → moss. The gallery valves are painted the same four colours.', 'pickup');
  },
  bench2() {
    say(puzzleChain.isSolved(state, 'drain-bench')
      ? 'The bench is drained and tidy. The brass key it hid is yours.'
      : 'The potting bench is flooded to the rim. Something brass glints under the water, near a drain with no wheel.', 'click');
  },
  drain() {
    if (puzzleChain.isSolved(state, 'drain-bench')) return say('The drain gurgles, empty and satisfied.', 'click');
    if (!inventorySystem.has(state, 'valve-wheel')) return say('The drain spindle is bare — it wants a valve wheel.', 'deny');
    if (!solve('drain-bench')) return;
    inventorySystem.give(state, 'brass-key');
    say('The wheel fits. Brown water spirals away — and there, in the silt, a brass key. The flooded bench was hiding it.', 'unlock');
  },
  coal() {
    if (inventorySystem.has(state, 'last-coal') || puzzleChain.isSolved(state, 'stoke-boiler')) return say('The scuttle is empty. Every lump is spoken for.', 'click');
    if (!state.locks.padlock) {
      if (!inventorySystem.has(state, 'brass-key')) return say('The coal store is shut with a heavy iron padlock. It wants a brass key.', 'deny');
      if (!solve('padlock')) return;
      lockChain.open(state, 'padlock');
      inventorySystem.give(state, 'last-coal');
      return say('The brass key turns with a green-stiff click — lock 1 of 3 open. Inside: the last coal scuttle. Take it to the firebox.', 'unlock');
    }
    inventorySystem.give(state, 'last-coal');
    say('You heft the last coal scuttle.', 'pickup');
  },
  firebox() {
    if (puzzleChain.isSolved(state, 'stoke-boiler')) return say('The boiler ticks and sighs, steam holding. Heat is reaching the benches.', 'steam');
    if (!inventorySystem.has(state, 'last-coal')) return say('A cold firebox and no coal. The coal store padlock comes first.', 'deny');
    if (!solve('stoke-boiler')) return;
    inventorySystem.take(state, 'last-coal');
    boilerAndHeat.stoke(state);
    say('Coal catches. The boiler wakes with a deep brass sigh — steam climbs, heat rolls toward the benches, and somewhere a keypad lights up.', 'steam');
  },
  log() {
    clueJournal.record(state, 'log');
    inventorySystem.give(state, 'gardener-log');
    say('Gardener’s log: “Steam wakes the keypad. Misting pressure frees the vault seal. The dial remembers the coldest nights.”', 'pickup');
  },
  gauge() { say(`Steam ${Math.round(state.steam)}%. ${keypadPuzzle.powered(state) ? 'Enough to wake the keypad.' : 'The keypad needs 60% steam.'}`, 'click'); },
  case() {
    if (puzzleChain.isSolved(state, 'take-case')) { modal = 'final'; return render(); }
    if (!puzzleChain.isSolved(state, 'pressure-choice')) return say('The case is here — but the roof is groaning under hail. Settle the vent-or-stoke choice in the palm house first.', 'deny');
    if (!solve('take-case')) return;
    inventorySystem.give(state, 'seed-case');
    modal = 'final';
    say('The frost-orchid seed case, cedar and wax, warm against your ribs. Now: out through the shutter, or stay and keep the boiler till dawn?', 'pickup');
  },
};
for (const colour of ['fern', 'iris', 'orchid', 'moss']) {
  actions['valve-' + colour] = () => {
    if (puzzleChain.isSolved(state, 'valve-order')) return say('Mist drifts over the benches. Pressure holds.', 'click');
    const r = irrigationPressure.openValve(state, colour);
    if (!r.ok) return say(r.why, 'deny');
    if (r.done) solve('valve-order');
    say(r.why, r.done ? 'steam' : 'click');
  };
}

function choosePressure(kind) {
  if (!solve('pressure-choice')) { modal = null; return render(); }
  state.pressureChoice = kind;
  modal = null;
  if (kind === 'vent') {
    hailLoad.ventRoof(state);
    say('You haul the vent open. Hail avalanches off the roof — and the temperature crashes with it. Orchids shiver; the panes are safe. Now take the seed case.', 'steam');
  } else {
    boilerAndHeat.stokeHarder(state);
    say('You stoke harder and ride the pressure needle into the red. Heat surges, hail stays, panes groan — but the orchids glow. Now take the seed case.', 'steam');
  }
}

function chooseEnding(id) {
  if (!puzzleChain.isSolved(state, 'final-choice')) solve('final-choice');
  endingResolver.resolve(state, id);
  modal = 'ending';
  synthAudio.dawn();
  if (!shot) saveGame.save(state);
  render();
}

function tickMinute() {
  if (shot || state.ending) return;
  escapeTimer.tickMinute(state);
  boilerAndHeat.tickMinute(state);
  hailLoad.tickMinute(state);
  orchidHealth.tickMinute(state);
  const frozen = endingResolver.freezeCheck(state);
  if (frozen === 'freeze') { state.ending = 'freeze'; modal = 'ending'; }
  saveGame.save(state);
  render();
}

function gaugeChip(icon, label, value, warn) {
  return `<span class="chip${warn ? ' warn' : ''}">${icon} ${label} <b>${value}</b></span>`;
}

function modalHtml() {
  if (!modal) return '';
  if (modal === 'keypad') {
    const digits = '1234567890'.split('').map((d) => `<button class="pad" data-key="${d}">${d}</button>`).join('');
    return `<div class="overlay"><div class="card">
      <h2>⌨ Steam Keypad Lock <small>(lock 2 of 3)</small></h2>
      <p>${keypadPuzzle.powered(state) ? 'Steam hums in the pipe. The display glows amber.' : 'Dark. It needs boiler steam (60%) before it will listen.'}</p>
      <div class="entry">${state.keypadEntry.padEnd(4, '·')}</div>
      <div class="padgrid">${digits}<button class="pad" data-key="clear">C</button><button class="pad go" data-key="enter">OPEN</button></div>
      <p class="fine">Clue in plain sight: the planting calendar's circled frost nights.</p>
      <button class="btn" data-close>Step back</button></div></div>`;
  }
  if (modal === 'dial') {
    const wheels = state.dials.map((d, i) => `<div class="wheel">
      <button class="pad" data-dial="${i}:1">▲</button><div class="dialnum">${d}</div>
      <button class="pad" data-dial="${i}:-1">▼</button></div>`).join('');
    return `<div class="overlay"><div class="card">
      <h2>◎ Brass Dial Lock <small>(lock 3 of 3)</small></h2>
      <p>${dialPuzzle.sealFree(state) ? 'Misting pressure has freed the frozen seal.' : 'The seal is frozen — restore misting pressure in the gallery first.'}</p>
      <div class="wheels">${wheels}</div>
      <p class="fine">Three scratches on the thermometer frame remember the numbers.</p>
      <button class="btn go" data-dial-open>Turn the vault open</button>
      <button class="btn" data-close>Step back</button></div></div>`;
  }
  if (modal === 'journal') {
    const entries = clueJournal.entries(state);
    return `<div class="overlay"><div class="card wide">
      <h2>▤ Clue Journal</h2>
      ${entries.length ? entries.map((e) => `<div class="clue"><b>${e.title}</b><p>${e.text}</p></div>`).join('') : '<p>No clues yet. Look at the walls — this room hides things in plain sight.</p>'}
      <h3>Puzzle chain — ${state.solved.length}/12 solved</h3>
      <ol class="chain">${PUZZLES.map((p) => `<li class="${state.solved.includes(p.id) ? 'done' : ''}">${state.solved.includes(p.id) ? '✓' : '○'} ${p.name}</li>`).join('')}</ol>
      <button class="btn" data-close>Close journal</button></div></div>`;
  }
  if (modal === 'choice') {
    return `<div class="overlay"><div class="card wide">
      <h2>⛅ The Roof Is Groaning — Choose, and Pay</h2>
      <p>Hail load <b>${Math.round(state.hail)}%</b> · glasshouse <b>${Math.round(state.temp)}°C</b> · orchids <b>${Math.round(state.orchid)}%</b> · steam <b>${Math.round(state.steam)}%</b></p>
      <div class="choices">
        <button class="choice" data-choice="vent"><b>VENT THE ROOF</b>
          <span>Fast: hail avalanches off, panes safe.</span>
          <span class="price">Price: temperature crashes −6°C, orchid health −18%.</span></button>
        <button class="choice" data-choice="stoke"><b>STOKE HARDER</b>
          <span>Slow: heat surges, orchids glow, hail stays.</span>
          <span class="price">Price: steam pressure into the red — pane risk till dawn.</span></button>
      </div>
      <p class="fine">Either road opens the way to the seed case. Neither is free.</p></div></div>`;
  }
  if (modal === 'final') {
    return `<div class="overlay"><div class="card wide">
      <h2>❀ Seed Case in Hand — The Last Choice</h2>
      <p>${escapeTimer.label(state)} · orchids ${Math.round(state.orchid)}% (${orchidHealth.label(state)})</p>
      <div class="choices">
        <button class="choice" data-ending="shutter-escape"><b>OUT THROUGH THE SHUTTER</b>
          <span>Carry the frost-orchid case into the hail and run for the bothy stove. You and the seeds live; the benches take their chances.</span></button>
        <button class="choice" data-ending="dawn-keeper"><b>STAY TILL DAWN</b>
          <span>Keep the boiler alive among the orchids until the day staff force the door. Everything alive at first light — if the heat holds.</span></button>
      </div></div></div>`;
  }
  if (modal === 'ending') {
    const d = endingResolver.debrief(state);
    return `<div class="overlay dawn"><div class="card wide">
      <h2>🌅 ${d.endingName}</h2><p>${d.endingText}</p>
      <div class="debrief">
        <span>⏱ ${d.minutesUsed} min of the night</span><span>🧩 puzzles ${d.puzzlesSolved}/12</span>
        <span>🔓 locks ${lockChain.opened(state)}/3</span><span>💡 hints used ${d.hintsUsed}</span>
        <span>❀ orchid health ${d.orchidHealth}%</span><span>⛅ choice: ${d.pressureChoice}</span>
      </div>
      <p class="fine">${d.otherRoad}</p>
      <button class="btn go" data-restart>Wind the night back — play again</button></div></div>`;
  }
  if (modal === 'help') {
    return `<div class="overlay"><div class="card wide">
      <h2>How to escape the Marrowgate glasshouse</h2>
      <p>Click labelled hotspots to search and use. Click an inventory item to examine it. Rooms are on the tabs (keys 1–5); <b>J</b> journal, <b>H</b> hint, <b>Esc</b> close.</p>
      <p>Chain: valve wheel → drain the bench → brass key → iron padlock → last coal → boiler steam → calendar code → keypad → valves in packet order → thermometer marks → vault dial → vent-or-stoke choice → seed case → your ending. Keep the glasshouse above 0°C until dawn.</p>
      <button class="btn" data-close>Back to the hail</button></div></div>`;
  }
  return '';
}

function sceneArt() {
  if (modal === 'ending' && state.ending !== 'freeze') return glasshouseArt.seedVault(state, true);
  return {
    palm: glasshouseArt.palmHouse,
    potting: glasshouseArt.pottingBench,
    boiler: glasshouseArt.boilerShed,
    irrigation: glasshouseArt.irrigationGallery,
    vault: (s) => glasshouseArt.seedVault(s, false),
  }[state.room](state);
}

function render() {
  const room = ROOMS.find((r) => r.id === state.room);
  const progress = puzzleChain.progress(state);
  const nav = ROOMS.map((r, i) => {
    const locked = (r.id === 'irrigation' && !state.locks.keypad) || (r.id === 'vault' && !state.locks.dial);
    return `<button class="tab${r.id === state.room ? ' on' : ''}" data-room="${r.id}" ${locked ? 'data-locked="1"' : ''}>${locked ? '🔒 ' : ''}${i + 1}. ${r.name}</button>`;
  }).join('');
  const locks = lockChain.chips(state).map((l) =>
    `<span class="chip lock ${l.open ? 'open' : 'shut'}">${l.open ? '🔓' : '🔒'} ${l.name}</span>`).join('');
  const hotspots = (HOTSPOTS[state.room] || []).map((h) =>
    `<button class="hotspot" data-act="${h.id}" style="left:${h.x}%;top:${h.y}%">${h.label}</button>`).join('');
  const inv = inventorySystem.describe(state).map((it) =>
    `<button class="slot${state.selected === it.id ? ' sel' : ''}" data-item="${it.id}" title="${it.blurb}"><span class="icon">${it.icon}</span>${it.name}</button>`).join('')
    || '<span class="empty">Inventory empty — search the benches.</span>';

  document.getElementById('app').innerHTML = `
    <header>
      <div class="title">🌿 THE GLASSHOUSE AT HAILFALL <small>Marrowgate glasshouse · night botanist · 5 rooms · 12 puzzles · 3 locks · 2 endings</small></div>
      <div class="gauges">
        ${gaugeChip('🌡', 'Temp', Math.round(state.temp) + '°C', state.temp < 4)}
        ${gaugeChip('🧊', 'Hail load', Math.round(state.hail) + '%', hailLoad.danger(state))}
        ${gaugeChip('♨', 'Steam', Math.round(state.steam) + '%', false)}
        ${gaugeChip('💧', 'Misting', Math.round(state.pressure) + '%', false)}
        ${gaugeChip('❀', 'Orchids', Math.round(state.orchid) + '%', state.orchid < 45)}
        ${gaugeChip('🌅', '', escapeTimer.label(state), state.minutes < 30)}
      </div>
    </header>
    <nav>${nav}
      <span class="spacer"></span>
      <span class="chip prog">🧩 Puzzles ${progress.solved}/12 · 🔓 Locks ${lockChain.opened(state)}/3</span>
      <button class="btn" data-journal>▤ Journal</button>
      <button class="btn" data-hint>💡 Hint</button>
      <button class="btn" data-help>?</button>
      <button class="btn" data-restart>↺ New night</button>
    </nav>
    <main>
      <div class="scene">${sceneArt()}${hotspots}
        <div class="roomtag"><b>${room.name}</b> — ${room.job}</div>
      </div>
    </main>
    <footer>
      <div class="inventory"><span class="invlabel">🎒 INVENTORY</span>${inv}</div>
      <div class="message">${state.message}</div>
    </footer>
    ${modalHtml()}`;
  wire();
}

function wire() {
  document.querySelectorAll('[data-act]').forEach((b) => b.onclick = () => actions[b.dataset.act] && actions[b.dataset.act]());
  document.querySelectorAll('[data-room]').forEach((b) => b.onclick = () => {
    if (b.dataset.locked) return say(b.textContent.includes('Vault')
      ? 'The seed vault is shut behind its brass dial lock.'
      : 'The irrigation gallery door is shut behind the steam keypad lock.', 'deny');
    state.room = b.dataset.room;
    synthAudio.click();
    if (!shot) saveGame.save(state);
    render();
  });
  document.querySelectorAll('[data-item]').forEach((b) => b.onclick = () => {
    const blurb = inventorySystem.select(state, b.dataset.item);
    say(`${ITEMS[b.dataset.item].name}: ${blurb}`, 'click');
  });
  document.querySelectorAll('[data-close]').forEach((b) => b.onclick = () => { modal = null; render(); });
  document.querySelectorAll('[data-key]').forEach((b) => b.onclick = () => {
    const k = b.dataset.key;
    if (k === 'clear') keypadPuzzle.clear(state);
    else if (k === 'enter') {
      const r = keypadPuzzle.submit(state);
      if (!r.ok) return say(r.why, 'deny');
      if (!puzzleChain.isSolved(state, 'keypad')) solve('keypad');
      lockChain.open(state, 'keypad');
      modal = null;
      return say(r.why + ' Lock 2 of 3 open — the irrigation gallery is yours.', 'unlock');
    } else { keypadPuzzle.press(state, k); synthAudio.dialClick(); }
    render();
  });
  document.querySelectorAll('[data-dial]').forEach((b) => b.onclick = () => {
    const [wheel, delta] = b.dataset.dial.split(':').map(Number);
    dialPuzzle.turn(state, wheel, delta);
    synthAudio.dialClick();
    render();
  });
  const dialOpen = document.querySelector('[data-dial-open]');
  if (dialOpen) dialOpen.onclick = () => {
    const r = dialPuzzle.submit(state);
    if (!r.ok) return say(r.why, 'deny');
    if (!puzzleChain.isSolved(state, 'dial')) solve('dial');
    lockChain.open(state, 'dial');
    modal = null;
    state.room = 'palm';
    say(r.why + ' Lock 3 of 3 open. But the roof is groaning — settle the hail choice at the vent before you take the case.', 'unlock');
  };
  document.querySelectorAll('[data-choice]').forEach((b) => b.onclick = () => choosePressure(b.dataset.choice));
  document.querySelectorAll('[data-ending]').forEach((b) => b.onclick = () => chooseEnding(b.dataset.ending));
  const journal = document.querySelector('[data-journal]');
  if (journal) journal.onclick = () => { modal = 'journal'; render(); };
  const hint = document.querySelector('[data-hint]');
  if (hint) hint.onclick = () => say('Hint: ' + hintSystem.hint(state), 'click');
  const help = document.querySelector('[data-help]');
  if (help) help.onclick = () => { modal = 'help'; render(); };
  document.querySelectorAll('[data-restart]').forEach((b) => b.onclick = () => {
    state = freshState(); modal = null; saveGame.clear(); render();
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { modal = null; render(); }
  else if (e.key >= '1' && e.key <= '5') {
    const r = ROOMS[Number(e.key) - 1];
    const locked = (r.id === 'irrigation' && !state.locks.keypad) || (r.id === 'vault' && !state.locks.dial);
    if (!locked) { state.room = r.id; render(); }
  }
  else if (e.key.toLowerCase() === 'j') { modal = 'journal'; render(); }
  else if (e.key.toLowerCase() === 'h') say('Hint: ' + hintSystem.hint(state), 'click');
  else if (modal === 'keypad' && /^[0-9]$/.test(e.key)) { keypadPuzzle.press(state, e.key); render(); }
});

// Deterministic screenshot staging: ?shot=1..4
function stageShot(n) {
  const give = (...ids) => ids.forEach((id) => inventorySystem.give(state, id));
  const solved = (...ids) => ids.forEach((id) => state.solved.push(id));
  if (n === 1) {
    solved('find-wheel', 'drain-bench', 'padlock', 'read-calendar');
    state.locks.padlock = true;
    give('valve-wheel', 'brass-key', 'seed-packets');
    clueJournal.record(state, 'calendar'); clueJournal.record(state, 'packets');
    Object.assign(state, { room: 'palm', temp: 8, hail: 46, steam: 0, pressure: 0, orchid: 79, minutes: 132, elapsed: 18 });
    state.message = 'One room, three locks: iron padlock open, steam keypad and brass dial still shut. The planting calendar hides the code in plain sight — 4 · 1 · 9 · 3.';
  } else if (n === 2) {
    solved('find-wheel', 'drain-bench', 'padlock', 'stoke-boiler', 'read-calendar', 'keypad', 'valve-order');
    state.locks.padlock = state.locks.keypad = true;
    give('valve-wheel', 'brass-key', 'seed-packets', 'gardener-log');
    ['calendar', 'packets', 'log'].forEach((c) => clueJournal.record(state, c));
    state.valvesOpened = ['fern', 'iris', 'orchid', 'moss'];
    Object.assign(state, { room: 'boiler', temp: 12, hail: 58, steam: 78, pressure: 100, orchid: 88, minutes: 96, elapsed: 54, boilerLit: true, hintsUsed: 1 });
    state.message = 'Boiler lit, misting restored — journal open, 7/12 solved.';
    modal = 'journal';
  } else if (n === 3) {
    solved('find-wheel', 'drain-bench', 'padlock', 'stoke-boiler', 'read-calendar', 'keypad', 'valve-order', 'read-marks', 'dial');
    state.locks = { padlock: true, keypad: true, dial: true };
    give('valve-wheel', 'brass-key', 'seed-packets', 'gardener-log');
    state.dials = [7, 2, 5];
    Object.assign(state, { room: 'palm', temp: 11, hail: 78, steam: 64, pressure: 100, orchid: 76, minutes: 71, elapsed: 79, boilerLit: true, hintsUsed: 1 });
    state.message = 'Vault open — but hail load is 78% and the roof is groaning. Vent fast and cold, or stoke slow and risky?';
    modal = 'choice';
  } else if (n === 4) {
    solved('find-wheel', 'drain-bench', 'padlock', 'stoke-boiler', 'read-calendar', 'keypad', 'valve-order', 'read-marks', 'dial', 'pressure-choice', 'take-case', 'final-choice');
    state.locks = { padlock: true, keypad: true, dial: true };
    give('valve-wheel', 'brass-key', 'seed-packets', 'gardener-log', 'seed-case');
    state.dials = [7, 2, 5];
    Object.assign(state, { room: 'vault', temp: 14, hail: 12, steam: 52, pressure: 100, orchid: 91, minutes: 9, elapsed: 141, boilerLit: true, vented: true, pressureChoice: 'vent', hintsUsed: 1 });
    endingResolver.resolve(state, 'dawn-keeper');
    state.message = 'Dawn through the glass. The seed case is safe, and so is every orchid.';
    modal = 'ending';
  }
}

if (shot) stageShot(Number(shot));
render();
if (!shot) setInterval(tickMinute, 4000); // one game-minute per 4 seconds

// Headless smoke hook: ?smoke=1 clicks a hotspot and opens the keypad,
// then reports into the DOM for the harness to read.
if (params.get('smoke')) {
  const errors = [];
  window.addEventListener('error', (e) => errors.push(String(e.message)));
  setTimeout(() => {
    const before = state.inv.length;
    document.querySelector('[data-act="bench"]')?.click();
    const pickedUp = state.inv.length > before;
    document.querySelector('[data-act="keypad"]')?.click();
    const keypadOpen = Boolean(document.querySelector('.padgrid'));
    document.querySelector('[data-key="4"]')?.click();
    document.body.dataset.smoke = JSON.stringify({
      started: Boolean(document.querySelector('.scene svg')),
      pickedUp, keypadOpen, entry: state.keypadEntry, errors,
    });
  }, 60);
}
