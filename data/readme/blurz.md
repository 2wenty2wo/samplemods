# Blurz (GreasyCratez)

![Blurz](docs/screenshots/blurz.png)

A dirty echo that mishears: every repeat loses a little of the words, like a game of telephone. Effect.

**Status:** version 0.1.0. Tested on the MPC Key 61 (MPC OS 3.11.0.12). CPU load on an MPC is not measured. Not tried on an MPC Sample. The sound is our own model (a clocked memory that gets slower, darker and grittier as Time grows).

## Controls
- **PEDAL**: Volume, Time, Blend, Repeats, the Blur toggle (Off / Shallow / Deep), footswitch and lamp. Beside them, in
  Q-Link columns: Time, Repeats, Blend, Volume / Blur, Ramp Rate, Ramp Depth, Dirt / Mishear, Tone, Spread, Swell /
  Sync, Duck, Hold, Effect On.
- **MORE**: Hiss, Pump, Narrow, Lose It / Wander, Syllable, Volume, Effect On.
- **BENT**: Crossed Wires, Dropped Call, Stuck Mouth, Bad Clock, Broken Bits, Line Hum, Squeal, Bend. Bend off changes nothing.
- 30 programs and 4 "Bent:" programs. Knob FX: Time, Reps, Blend; shift Blur, Mishear, Dirt.

## Good to know
- Blend is never fully dry or wet. Turning it changes the balance, not the loudness: the echoes are matched to the input,
  and the dry side keeps its lows. Dirt changes the colour, not the level.
- Repeats from about 82 % take off. The output never goes more than 3 dB over the loudest recent input (at Volume 0).
- With Blur on and Time high the repeats vanish; turn Time down to get them back. Switch "Lose It" (MORE) turns this off.
- Blur bends the repeats' pitch: about a quarter tone at the Shallow default, up to about two semitones at Deep, full.
- About half a millisecond of delay in the dirt stage, not reported to the host; none with Engage off.
- Sync needs the MPC's tempo. Delay times above 1 s are halved.

## Install
Copy the folder `GreasyCratez - VST - Blurz` into a `VST2 Plugins` folder on a drive. MPC OS 3.10.1 or later, with
Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support. On an MPC Sample it is a Knob FX
(firmware 1.4.0 or later; MIDI Config > Dev Enhancements (Beta) > Custom Plug-In Support), installed through its microSD
card in SD Card Access mode.

## Build
`python tools/build_all.py` (the 3D pages are baked by `tools/stomp3d/bake.py`, which needs Blender; `--page=move` bakes
the MORE page). MIT licence.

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
