# THE GLASSHOUSE AT HAILFALL: 5 rooms, 12 interlocked puzzles, 3 locks, 2 endings — a night botanist escapes the hail-locked Marrowgate glasshouse before the orchids freeze

[![make.fun](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/c/best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/AstraNex325/glasshouse-at-hailfall-escape-room/rank.svg)](https://make.fun/c/best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/AstraNex325/glasshouse-at-hailfall-escape-room/reward.svg)](https://make.fun/c/best-escape-room-game-20261221-1600)

Built for the [make.fun](https://make.fun) competition
[best-escape-room-game-20261221-1600](https://make.fun/c/best-escape-room-game-20261221-1600).

You are the night botanist of the Marrowgate glasshouse, locked inside when the
hailstorm jams the storm shutters and the seed-vault door seals. Before dawn you
must restore boiler heat and irrigation pressure, open the vault, and escape with
the frost-orchid seed case — or the collection freezes.

- **5 rooms**: palm house, potting bench, boiler shed, irrigation gallery, seed vault
- **12 interlocked puzzles**, strictly chain-gated: valve wheel → drain the flooded
  bench → brass key → iron padlock → last coal → boiler steam → planting-calendar
  code → steam keypad → valves in seed-packet order → thermometer marks → brass
  dial → vent-or-stoke choice → seed case → final choice
- **3 locks**: iron padlock, steam keypad lock, brass dial lock — each gated by an
  earlier puzzle, each code hidden in plain sight on the walls
- **2 endings** plus a freeze fail state: out through the broken shutter, or stay
  and keep the boiler alive till dawn
- Live gauges (temperature, hail load, steam, misting pressure, orchid health,
  dawn countdown), a clue journal, progressive hints, synthesized WebAudio,
  localStorage save. No external assets, no network.

## Play

```sh
node serve.ts        # serves game/ at http://localhost:8080
```

Click the labelled hotspots; rooms are on the tabs (keys 1–5), `J` opens the clue
journal, `H` asks for a hint. Screenshot staging: `?shot=1` … `?shot=4`.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed. All art is hand-authored inline SVG; all sound is synthesized.
