# Saucerz

![Saucerz](docs/screenshots/saucerz.png)

A space-age studio console effect from the year of the flying saucers: top boost, sub octave, ring modulation, sustain
fuzz and a six-way phase filter, with two foot pedals that any of eight sliders can be given to. Effect, by GreasyCratez.

**Status:** version 0.1.0. Tested on the MPC Key 61 (MPC OS 3.11.0.12).

## Controls

| Page | Controls |
|---|---|
| CONSOLE, column 1 | Left Pedal, Right Pedal, Bypass Mix, Output |
| CONSOLE, column 2 | Top Boost, Sub Octave, Ring Mod, Fuzz |
| CONSOLE, column 3 | Mod Speed, Ramp Time, Mod Depth, Freq Shift |
| CONSOLE, column 4 | Treatment, Modulation, Decay, Rise |
| CONSOLE, touch only | the sliders, the eight pedal switches, Trigger, Buzz, the two treadles, Bypass |
| SWITCHES | the pedal switches (+ / 0 / -), Trigger, Buzz, Growl, Sync, Width, Engage, each with a Q-Link |
| BENT | Diode, Stuck, Leak, Swap, Flip, Sag, Jitter, Bend switch |

MPC Sample Knob FX: Left Pedal, Right Pedal, Bypass Mix; shift: Treatment, Depth, Fuzz. Not tried on an MPC Sample. Not tried on an MPC Sample. Not tried on an MPC Sample.

38 programs (33 and 5 "Bent: ...").

## Playing it

Give a slider to a pedal with its switch: **+** pushes it towards full as you press, **-** pulls it towards zero, **0**
leaves it alone. One treadle can then move several things at once. The "One Move" programs show it.

- Sub Octave and the octave-up of Ring follow one note at a time; chords warble.
- CPU: about 1 % of one core of the build PC, 2.4 % with everything on.

## Level

The wet is held close to the input's loudness.

## Install

Copy the folder `GreasyCratez - VST - Saucerz` into a `VST2 Plugins` folder on a drive. The MPC needs MPC OS 3.10.1
or later with Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support. As Knob FX it also
runs on the MPC Sample (firmware 1.4.0 or later; MIDI Config > Dev Enhancements (Beta), then Custom Plug-In Support),
installed through its microSD card in SD Card Access mode.

## Build

`python tools/build_all.py`. The 3D pages are baked separately with Blender: `python tools/art.py build/s3`,
`python tools/desk_wood.py --out build/s3`, then `blender -b -P tools/bake.py -- build/s3 tools/chassis`.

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
