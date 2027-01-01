# Frayz

![Frayz](docs/screenshots/frayz.png)

A delay + reverb pedal that decides, every turn of its LFO, what to remember, how fast to play it and which way round. For standalone Akai MPCs (and Knob FX on the MPC Sample). An independent
take; not made or endorsed by any hardware maker.

0.1.0 tested on MPC Key 61 (MPC OS 3.11.0.12) on 2026-12-27.

## Install

Copy the folder `GreasyCratez - VST - Frayz/` into a `VST2 Plugins` folder on a drive. The MPC needs **MPC OS 3.10.1 or
later** and External plugins switched on (Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin
Support).

**MPC Sample:** Frayz runs as Knob FX (firmware v1.4.0 or later; MIDI Config > Dev Enhancements (Beta), then Custom
Plug-In Support), installed through the MPC Sample's microSD card in SD Card Access mode.

## Controls

The pedal face (all touchable), repeated on the deck for the Q-Links:

| Control | What it does |
|---|---|
| RATE | Speed of the LFO, and of the decisions: one per turn (0.1 to 12 Hz; with Sync, note values) |
| DEPTH | How far the LFO bends the pitch (Vibrato) or the level (Tremolo) of the repeats |
| CHANCE | Middle = plain delay. Left: new sound gets in less often. Right: the line more often repeats itself (ratchets that do not fade) |
| SMEAR | Single echoes > feedback > diffusion > a reverb tail |
| SHAPE | Sine, Triangle, Ramp, Square, Smooth random, Steps, Envelope (a hit rolls the dice when Seed is Off) |
| DISSOLVE | Middle = off. Left: fewer samples per second ("Crumble"). Right: reverse, later at half and quarter speed |
| GLITCH | Middle = off. Left: the clock steps to half / double. Right: random jumps of 1/4, 1/2, 2x, 4x, more often |
| TIME | 20 ms to 1.2 s (with Sync, note values) |
| FILTER | Low pass, or high pass, on the repeats |
| MIX | Dry / repeats; fully left is your signal, untouched |
| Vibrato / Tremolo, Low Pass / High Pass | The two tiny buttons with blue lamps (the same as the two deck keys) |
| HOLD (left footswitch) | Repeat what is in the line, take nothing new |
| ON/OFF (right footswitch) | Engage. Off = your signal, bit exact |

**Our additions** (deck and THREADS page):

| Control | What it does |
|---|---|
| Seed | Off = new dice every time. 1 to 16 = the same glitches come back every **Bars**, locked to the song position while the MPC plays |
| Bars | Length of the seeded pattern: 1/2, 1, 2, 4, 8 bars |
| Sync | Rate and Time step through note values of the MPC tempo |
| Division | Repeat length: Whole, Dotted (3/4), Triplet (2/3), Half of TIME |
| LFO Speed | The waveform runs x1, x2, x3, x4, /2, /4 of the decision rate |
| Spread | Offsets the right side's modulation |
| Duck | The repeats step back while you play |
| Trails | Off switch lets the tail ring out |
| Mix Mode | Standard, or Split: Mix left = wobble only (on your signal), middle = all, right = repeats only |
| Level | Output trim |

The strip of 16 stitches shows the last decisions: cream = new sound let in, rose = repeated, gold = the clock jumped,
grey = nothing let in, ring = next.

**BENT** page (nothing does anything until BEND is up): Drops, Finger, Stuck Bit, Cross, Moth Holes, Hum, Address
(STOCK / XOR / SHORT), BEND.

## Pages and Q-Links (columns, top to bottom)

| Page | Column 1 | Column 2 | Column 3 | Column 4 |
|---|---|---|---|---|
| PEDAL | Chance, Smear, Glitch, Dissolve | Time, Filter, Mix, Shape | Rate, Depth, Mod Type, Filter Type | Seed, Bars, Hold, Engage |
| THREADS | Division, LFO Speed, Spread, Sync | Duck, Level, Mix Mode, Trails | | |
| BENT | Drops, Finger, Stuck Bit, Cross | Moth Holes, Hum, Address, Bend | | |

## Programs

Init, Plain Repeats, Soft Sweater, Harp Hall, Dropped Words, Stutter Loom, Octave Sparrows, Stepping Stones, Crumbled
Keys, Backwards Birds, Unravelling, Drum Moths, Ducked Cloud, Wobble Knit, Tremble Yarn, Telephone Threads, Modulation
Only, Envelope Dice, Frozen Stitch, Long Scarf, and four Bent: Moth Holes, Crossed Needles, Short Thread, Scrambled Loom.

## MPC Sample (Knob FX)

| Knob | Normal | SHIFT |
|---|---|---|
| 1 | Chance | Glitch |
| 2 | Smear | Dissolve |
| 3 | Mix | Time |

Everything else stays as in **Init**: engaged, Rate 1.4 Hz, Sine vibrato at 20 %, Seed 3 over 2 bars, Sync off.

## CPU

Measured on a Windows PC, not on an MPC: about 1 % of one core at 44.1 kHz with everything up (dsp_test, best of 6 short
runs). Two delay lines of 524288 samples each (2 MB each).

## Not known

The random laws, the clock steps, the reverse halving, the voicing of the tail and all ranges are our own design. The stitch strip is written by a
small screen thread: not seen on an MPC yet.

## Tests

`python tools/build_all.py` builds and tests everything.

## Changes

- **0.1.0** (2026-12-27) First public release.

## Contact

Found a bug? Open an issue here with the plugin version, your MPC model and MPC OS version.
Anything else: [support@greasy.wtf](mailto:support@greasy.wtf). New releases and announcements:
[Discord](https://greasy.wtf/discord). Made something with it? We love being tagged:
[X @GreasyCratez](https://x.com/GreasyCratez) · [Instagram @greasy.wtf](https://instagram.com/greasy.wtf) ·
[Reddit u/GreasyCratez](https://www.reddit.com/user/GreasyCratez/),
or post it in #show-and-tell on [Discord](https://greasy.wtf/discord).
All GreasyCratez plugins: [greasy.wtf/cratez](https://greasy.wtf/cratez) and [mpcplug.com](https://mpcplug.com).
The plugins are free. [Leave a tip](https://ko-fi.com/greazy).

## Licence

MIT, Copyright (c) 2026 GreasyCratez. Font licences are in `tools/fonts/`.
