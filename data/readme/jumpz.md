# Jumpz

![Jumpz](docs/screenshots/jumpz.png)

A big two-oscillator polysynth for Akai MPC standalone, in the spirit of the big polysynths of the early
1980s. Version 0.1.1. Tested on the MPC Key 61 (MPC OS 3.11.0.12). It has not been compared with an original.

## What it does

- 4, 6 or 8 voices; each has two oscillators (saw, pulse, both off = triangle), hard sync and filter envelope to
  oscillator 2, a switch mixer with noise, a 2 or 4 pole low-pass and two ADSR envelopes.
- LFO (triangle, sine, square, sample and hold) to pitch, pulse width and filter; a second "lever" LFO on the mod wheel.
- Polyphonic portamento, unison, chord, hold, double and split (the lower part is one of the 64 programs).
- Per-voice drift and pan. Chorus, echo and reverb are our additions and can be off.
- Added by us: velocity, pressure, cross mod (from the earlier model of this family), F-envelope depth.

## Pages

JUMPZ (the panel, touch and Q-Links), OSC, FILTER, MOD, VOICES, FX. Q-Links are vertical columns of four.

## Programs

64: brass, strings and pads, basses, leads, keys and plucks, double and split, chords and effects.

## Not implemented

The programmer (MPC programs replace it), auto-tune, the second LFO per voice board, MPE, a separate editable lower
panel (the lower part is a stored program).

## Install

Needs MPC OS 3.10.1 or later. Copy the folder `GreasyCratez - VST - Jumpz` into a `VST2 Plugins` folder on a drive,
then switch on Preferences -> Enhancements (Beta) -> Enable Enhancements and External Plugin Support. It does not run on
the MPC Sample.

## Build

`python tools/build_all.py` (the panel pictures: `python tools/make_skin.py --render`, needs Blender).

## Changes

- 0.1.1: first public release. Factory preset volumes evened out, to match the other GreasyCratez instruments.
- 0.1.0: first version, not published.

## Contact

Found a bug? Open an issue here with the plugin version, your MPC model and MPC OS version.
Anything else: [support@greasy.wtf](mailto:support@greasy.wtf). New releases and announcements:
[Discord](https://greasy.wtf/discord). Made something with it? We love being tagged:
[X @GreasyCratez](https://x.com/GreasyCratez) · [Instagram @greasy.wtf](https://instagram.com/greasy.wtf) ·
[Reddit u/GreasyCratez](https://www.reddit.com/user/GreasyCratez/),
or post it in #show-and-tell on [Discord](https://greasy.wtf/discord).
All GreasyCratez plugins: greasy.wtf/cratez and mpcplug.com.
The plugins are free. [Leave a tip](https://ko-fi.com/greazy).

## Licence

MIT (see [LICENSE](LICENSE)). Copyright (c) 2026 GreasyCratez. Fonts: SIL OFL (`tools/fonts/`).
