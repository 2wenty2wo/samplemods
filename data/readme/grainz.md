# Grainz 0.1.0 · GreasyCratez

![Grainz](docs/screenshots/grainz.png)

Eight effects made of nothing but grains: chorus, flanger, vibrato, pitch shift, tremolo, ring modulation, overdrive and
reverb. Pick two and blend them with Morph. Small even grains give the clean classic; big scattered grains fall apart.
An effect in a glazed clay box, with a glass dish of raked sand in the lid.

**Status:** version 0.1.0. Tested on the MPC Key 61 (MPC OS 3.11.0.12).

## Controls
- **Kind A, Kind B, Morph** (0 = all A, 100 = all B), **Mix** (0 = the input, bit for bit), **Output**.
- **Depth, Rate** (Hz; ring pitch in Ring, tempo value with Sync), **Size** (2..250 ms), **Density** (overlap).
- **Spread** (differences between grains), **Scatter** (random timing), **Shape** (square to struck), **Feedback**.
- **Tone, Bass Keep** (lows stay dry; Chorus always keeps those under about 130 Hz dry), **Freeze** (holds the sound;
  the footswitch).
- **MORE page:** Engage, Sync, Division, Pitch (-24..+24), Scale, Reverse, Width.
- **BENT page:** Shuffle, Sour, Drag, Stuck, Holes, Howl, Invert; Bend off = stock, bit for bit.

39 programs, 4 of them bent.

Wet delay: none in Flanger, Tremolo, Ring and Overdrive; 1-7 ms Vibrato; 7-17 ms Chorus; 15 ms or more in Reverb;
Pitch grows with Size and shift. The dry signal is never delayed.

## CPU
Heaviest setting, 48 kHz / 128 frames, one PC core at high priority, three runs of `tests/probe.py cpu`: 2.20 %, 2.49 %,
2.48 % (PC load 27-37 %; budget 3 %). On a busy PC the same figures read up to about 3.6 %. CPU load on the MPC is not measured.

## Install
MPC OS 3.10.1 or later, with External plugins enabled (Preferences, Enhancements). Copy the folder
`GreasyCratez - VST - Grainz` into a `VST2 Plugins` folder on a drive.
MPC Sample (Knob FX, firmware 1.4.0 or later): knobs Kind A, Depth, Mix; shift Size, Morph, Rate. Not tried on an MPC Sample.

## Build
`python tools/build_all.py`. The clay is pre-rendered in `tools/chassis/`; `python tools/bake.py` renders it again
(Blender 5.1).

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

MIT, Copyright (c) 2027 GreasyCratez. Original DSP and artwork. Fonts under the SIL Open Font License, in `tools/fonts/`.
