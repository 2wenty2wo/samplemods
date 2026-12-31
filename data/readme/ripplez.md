# Ripplez

![Ripplez](docs/screenshots/ripplez.png)

Up to 64 echoes packed into a set length, chopped before and smeared after, for the MPC.

**Status:** 0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12). CPU load on the MPC is not measured. Not tried on an MPC Sample.

## Controls

- **Taps** 1 to 64, all inside **Length** (10 ms to 10 s). Under 50 ms it becomes a comb.
- **Spread**: centre even. Left crowds the taps early (they slow down), right crowds them late (they speed up).
- **Taper**: left fades up (reverse-like), right fades down, centre level.
- **Feedback**: a Length-long delay round the whole machine. **Predelay** 0 to 1 s. **Width**: taps alternate left and
  right; the sign picks which side is first.
- **Chop**: Off, Triangle, Saw, Ramp, Square, Random, Swell, Trigger. **Speed** is the LFO speed (0.1 to 40 Hz), Swell's
  rise (5 ms to 3 s) or Trigger's release (5 ms to 2 s). **Sens** 0 to 9 (MORE) is for Swell and Trigger.
- **Slurm**: slow detuned copies and a short smear. **Tone**: left darker, right brighter taps. **Mix**, **Level**.
- **Clock** (FREE / SYNC): Length, Predelay and chop Speed become note values of the MPC tempo (120 if none). A note
  value longer than 10 s (Length) or 1 s (Predelay) is held there.
- Footswitches: **On / Off** and **Freeze** (the last Length goes round, nothing new comes in).
- **MORE**: Sens, Low Cut, Duck, Level, Sync, Freeze, Engage, Tails, Kill Dry.
- **BENT**: Shuffle, Stuck Chop, Drag, Jam, Missing, Invert, Starve, and the Bend switch (off = exactly the stock sound).

32 programs, 4 of them bent; 29 parameters. Knob FX on the MPC Sample: Taps, Length, Mix; shift Spread, Taper, Slurm.

## Against Swarmz

Swarmz is our other multi-tap: a sound-design tool with an XY pad, Random, Wander and Glide, 2 to 64 taps. Ripplez has
what Swarmz has not: the chopper (LFO, Swell, Trigger), Slurm, tempo sync, predelay, tone on the taps, and one tap. It
has no Random, XY pad, Wander or Glide. Moving a time here cross-fades (no pitch bend); in Swarmz the taps slide.

## Not there

Preset slots, MIDI, expression input and its morph, tap tempo (the clock follows the MPC), momentary footswitches,
buffer / relay bypass modes.

## Installing

MPC OS 3.10.1 or later, with External plugins enabled (Preferences > Enhancements (Beta) > Enable Enhancements and
External Plugin Support). Copy `GreasyCratez - VST - Ripplez` into a `VST2 Plugins` folder on a drive. On an MPC Sample
(firmware 1.4.0 or later) it runs as Knob FX: see the SDK's `docs/knob-fx.md`.

## CPU

Under 1 % of one desktop core with 64 stereo taps, Slurm and the chopper (best of 5, other sessions running). Not
measured on an MPC. Memory: about 4.5 MB of delay lines at 44.1 kHz.

## Building

`python tools/build_all.py`. The 3D pages are baked separately with `python tools/stomp3d/bake.py` and `--page=more`
(needs Blender). Tests: `python tools/run_tests.py`; demos: `--demo`, then `python tools/spectro.py`.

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
