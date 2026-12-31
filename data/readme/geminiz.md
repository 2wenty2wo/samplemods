# Geminiz

![Geminiz](docs/screenshots/geminiz.png)

A double optical phaser on a desk console, for standalone Akai MPCs (and Knob FX on the MPC Sample): two six-stage
phasers with two sweep generators, side by side, one into the other or one per input, a pedal and a two-button foot box.
Our own code and artwork.

**Status: 0.1.0, tested on the MPC Key 61 (MPC OS 3.11.0.12) on 2026-12-25.**

## Install

Copy the folder `GreasyCratez - VST - Geminiz/` into a `VST2 Plugins` folder on a drive. The MPC needs **MPC OS 3.10.1
or later** and External plugins switched on (Preferences > Enhancements (Beta) > Enable Enhancements and External
Plugin Support).

**MPC Sample:** Geminiz runs as Knob FX (firmware v1.4.0 or later; MIDI Config > Dev Enhancements (Beta), then Custom
Plug-In Support), installed through the MPC Sample's microSD card in SD Card Access mode.

## Controls

**PHASE**, the console:

| Control | What it does |
|---|---|
| Rate 1, Rate 2 | Speed of each sweep generator, 0.1 to 18 Hz |
| Rate Control | MAN: the Rate 1 knob. PED: the pedal sets generator 1's speed |
| Shape 1, 2 | Sine, or square (the lamps round its corners) |
| Depth A, B | How far each phasor sweeps. About 8 is smoothest at slow rates |
| Feedback A, B | 0: plain notches. Higher: peaks between them. Full: picks single notes out of a chord |
| Sweep A | Phasor A follows generator 1 or the pedal |
| Sweep B | Phasor B follows generator 1, generator 2 or the pedal |
| Sweep Sync | NORM, or REV: B sweeps the opposite way |
| B Input | IN A: both on the same input, A left and B right. OUT A: B after A (12 stages). IN B: left through A, right through B |
| Phasor A, B | The two stomps: each phasor in or out |
| POWER | Off = your signal, untouched |
| Pedal | The treadle: sweeps whatever is set to PED |
| Env to Pedal | How hard your playing moves the pedal |

**DECK**, ours: Sync and Division for each generator, Gen 2 Lock (generator 2 at a fixed ratio of generator 1), Lamp Speed
(slow to quick lamps), Center (where the sweep sits), Mix, Width, Drive, Tone, Level, Engage. The picture shows how the
two sets of notches are wired.

**BENT** (all off until BEND is up): Lamp Bleed (each phasor's sound moves the other), Stuck Cells, Flicker, Ripple,
Sag, Overwind (feedback past its stop), Wiring (STOCK / CROSS / FLIP), BEND.

**Loud:** high feedback makes tall narrow peaks, and Overwind sings by itself. Loud peaks turn the feedback down, and a
limiter holds the output under -1 dBFS.

## Pages and Q-Links (columns)

| Page | Column 1 | Column 2 | Column 3 | Column 4 |
|---|---|---|---|---|
| PHASE | Rate 1, Depth A, Feedback A, Shape 1 | Rate 2, Depth B, Feedback B, Shape 2 | B Input, Sweep B, Sweep Sync, Sweep A | Pedal, Env to Pedal, Phasor A, Phasor B |
| DECK | Sync 1, Division 1, Sync 2, Division 2 | Gen 2 Lock, Rate Control, Lamp Lag, Center | Mix, Width, Drive, Tone | Level, Engage |
| BENT | Lamp Bleed, Stuck Cells, Flicker, Ripple | Sag, Overwind, Wiring, Bend | | |

## Programs

Init, Skank Upstroke, String Pad Swirl, Twelve Stage Dive, Counter Orbit, Square Step Chords, Ring Metal, Auto Wah
Follower, Break Beat Sweeper, Pedal Slow Burn, Two Room Stereo, Ratio Waltz, Gentle Vintage Keys, Note Picker,
Bent: Lamps Arguing, Bent: Dead Cells, Bent: Mains Sickness, Bent: Over Wound.

## MPC Sample (Knob FX)

| | Knob 1 | Knob 2 | Knob 3 |
|---|---|---|---|
| Knob | Rate 1 | Depth A | Fdbk A |
| What it does | Speed of the sweep | Sweep range of phasor A | Peaks of phasor A |
| Program 0 (Init) | 3.6 (of 1 to 10) | 8 | 4 |
| SHIFT | Rate 2 | B Input | Fdbk B |
| What it does | Speed of phasor B's sweep | Parallel / series / stereo | Peaks of phasor B |
| Program 0 (Init) | 4.6 (of 1 to 10) | IN A | 5 |

Init has both phasors on (B Depth 7), Mix 100 %, engaged. The rest cannot be reached on the MPC Sample.

## CPU

Measured on a Windows PC, not on an MPC: 1.3 % of one core with everything on (series, drive, bends).

## Not implemented / our reading

The console's separate input jacks are the plugin's left and right input; its jacks and blue front lip are not drawn.
The two rate-control and shape rockers of generator 1 sit in the other order, so the Q-Link frames stay clean.
Lamp and photocell behaviour, the sweep range in Hz and the feedback law are our reading; not compared by ear with a
real unit. The maker's noise figure (86 dB) is not modelled: with silence in, Geminiz is silent.

## Build

    python tools/build_all.py                          tests, skin, native + arm32 + arm64, host_sim, zip
    python tools/stomp3d/bake.py [--page=deck]         re-bake a 3D page (needs Blender)
    build/host_test.exe demos                          five demo files in build/demos/ (after build_all)

## Changes

* **0.1.0** (2026-12-25): first public release.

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

MIT, (c) 2026 GreasyCratez. See `LICENSE`. Fonts: Barlow Semi Condensed, Montserrat and Sedgwick Ave (SIL OFL, texts in `tools/fonts/`).
