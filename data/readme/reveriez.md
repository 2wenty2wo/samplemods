# Reveriez

![Reveriez](docs/screenshots/reveriez.png)

A pattern-octave effect for Akai MPC standalone hardware, by GreasyCratez. It steps your signal between an octave
down, itself and an octave up in rhythm.

**Status:** Tested on an MPC Key 61 (MPC OS 3.11.0.12). Not tried on an MPC Sample or a 64-bit MPC; CPU on the MPC is not measured. It has not been compared with any hardware by ear.

## Use
- PEDAL: Shape, Dry Mix, Drive, Tone; Subdivision, Bank, Preset, Tempo; Hold, Hold Style, Rec Knobs, Engage.
- Hold Style: Toggle (tap on, tap off), Latch (each tap grabs anew, two quick taps release), Momentary (held while the key
  or HOLD footswitch is touched; a Q-Link holds above the middle).
- Output is the master for everything. Effect Level (SETUP) turns only the effect up or down, -12 to +12 dB.
- GRID: your own pattern, 3 voices x 16 steps x 1 to 4 bars. Draw it, or press REC and tap. It plays as Saved 12.
- SETUP: output, effect level, sync, tap tempo, expression, and saving to Saved 1 to 11 (kept in the project).
- BENT: seven circuit bends and their toggle. Off changes nothing.
- MPC Sample Knob FX: Shape, Subdivision, Dry Mix / Preset, Tone, Hold.

## How it differs from its neighbours
Backspinz is a four-step octave sequencer inside a delay; Triadz adds diatonic voices; Stutterz freezes and glitches.
Reveriez has no delay: a rhythm pattern over -12 / 0 / +12 with a morphing envelope, a tap recorder and knob loops.

## Limits
No MIDI. The octave voices are about 20 ms behind on average. CPU is about 0.6 % of one PC core; not measured on ARM.

## Needs
MPC OS 3.10.1 or later with External plugins enabled (Preferences > Enhancements (Beta)). Knob FX on the MPC Sample
needs firmware 1.4.0 or later.

## Build and test
```
python tools/stomp3d/bake.py          (only to redraw the 3D pages; needs Blender)
python tools/build_all.py
python tools/run_tests.py
```
MIT, (c) 2026 GreasyCratez.

## Changes

- **0.1.0**: user and factory patterns, a grid editor, tap recording, knob loops, Hold and a circuit-bent page.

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

MIT, Copyright (c) 2026 GreasyCratez. Fonts in `tools/fonts/`: SIL Open Font License.
