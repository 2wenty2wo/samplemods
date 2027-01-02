# Cubez

![Cubez](docs/screenshots/cubez.png)

A filter you move through like a room. Eight filter shapes sit on the corners of a cube; **Frequency**, **Morph** and
**Transform** move one point inside it.

**Status:** version 0.1.0. Tested on the MPC Key 61 (MPC OS 3.11.0.12). CPU load on an MPC is not measured. Not tried on an MPC Sample.

All filter shapes, names and art are ours; no product cube data is used.

## Signal
Drive (-30..+40 dB) into 7 two-pole sections per channel (14 poles, 14 zeros) with soft clips between them, 2x
oversampled; per-cube level trim; **Low Keep** (fourth-order split at 130 Hz: the input's lows in place of the filtered lows, standing back when the cube has closed to lows only);
level keeper; limiter; DC block; Output; Mix (dry delayed 15 samples); Engage.

## Pages
- **CUBE**: the display is a touch pad (Morph across, Frequency up) with a Transform strip. Q-Link columns:
  Frequency, Morph, Transform, Output / Cube, Drive, Peak, Mix / Freq Move, Morph Move, Trans Move, Rate /
  Follow, Follow To, Glide, Engage.
- **LIB**: 64 cubes in eight families (Talk, Low Pass, Notch, Peaks, Phase, Bodies, Metal, Wild); Cube B and Fade.
- **PATH**: eight places in the cube, stepped at the MPC tempo. Q-Links set steps 1-4; press PATH again for steps 5-8.
- **MOVE**: LFO rate, shape, sync, ratios, envelope follower.
- **BENT**: circuit-bent extras; with Bend off the output is bit-identical to stock.

Knob FX: Frequency, Morph, Transform / Cube, Drive, Rate. 30 programs and 4 "Bent:" ones.

## Not done
No filter sequencer or CV jacks (Path and the moves take their place). The jacks and link curves on page 1 are drawn, not live.
One program, "Thin Cab Breakup", loses 7 dB of a bass line under 120 Hz (a speaker cabinet). CPU on the PC: 2.4-3.1 % of a core.

## Install

Copy `GreasyCratez - VST - Cubez` into a `VST2 Plugins` folder on a drive. MPC OS 3.10.1 or later, with Preferences >
Enhancements (Beta) > Enable Enhancements and External Plugin Support. On an MPC Sample (firmware 1.4.0 or
later; MIDI Config > Dev Enhancements (Beta) > Custom Plug-In Support) it runs as Knob FX, installed through the microSD card.

## Build
`python tools/build_all.py` (3D page baked with `python tools/stomp3d/bake.py`, needs Blender; result is in
`tools/chassis*`). Cubes are designed in `tools/cubes.py`; `python tests/check.py cal` re-levels the programs.

## Changes

- 0.1.0: first release.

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
