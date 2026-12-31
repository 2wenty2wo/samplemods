# Flintz

![Flintz](docs/screenshots/flintz.png)

Stereo drive, wavefolder and moving filter for Akai MPC standalone, by GreasyCratez. Our own code and art.

**Status:** 0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12). CPU load on the MPC is not measured. Not tried on an MPC Sample.

input -> clean (Blend) + [Low Cut -> Gain -> Drive / Fold -> filter -> gate -> Level] -> Output

## Pages

- **PEDAL**: the face (tap LAYER for the white words, LFO MAP / ENV MAP to set depths on the face) and 16 Q-Links.
- **LFO MAP / ENV MAP** (F2): every modulation depth.
- **MORE / DRONE** (F3): Spin, gate, follower style, reset keys; the one-voice drone.
- **BENT** (F4): circuit bends, off until Bend is up.

30 programs, four of them bent. Preset (left switch) plays one of six stored settings while the knobs wait.

MPC Sample Knob FX: Gain, Cutoff, Drive / Fold; with Shift: Mode, Rate, LFO > Cutoff.

## What is different or missing

- No MIDI: the pedal's synth layer is one Drone voice without envelope. No four voices.
- No CV / expression jack, no saving into the six slots, no level options.
- Never louder than the input unless you turn Level past noon (our addition).
- Envelope times, gate timing, shaper curves and depth laws are our own.

## Install and build

Copy `GreasyCratez - VST - Flintz` into a `VST2 Plugins` folder. MPC OS 3.10.1 or later, with External plugins enabled
(Preferences > Enhancements). On an MPC Sample it runs as Knob FX (firmware 1.4.0 or later).

`python tools/build_all.py` from this folder.

## Changes

- 0.1.0: first public release.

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

MIT, Copyright (c) 2026 GreasyCratez. Original DSP and artwork. Fonts under the SIL Open Font License, in `tools/fonts/`.
