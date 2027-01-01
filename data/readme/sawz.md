# Sawz

![Sawz](docs/screenshots/sawz.png)

A virtual analog polysynth of the late 1990s kind, for Akai MPC standalone, built around the seven-saw "super saw".
It has not been compared with an original.

Status: 0.1.2. Tested on the MPC Key 61 (MPC OS 3.11.0.12). A look-ahead limiter (1.5 ms delay) keeps loud chords from clipping.

## What it does
- 8 voices. OSC1: super saw, triangle mod, noise, feedback, square, saw, triangle. OSC2: square, saw, triangle, noise, sync.
- Cross mod, ring mod, pitch envelope, two LFOs, low / band / high-pass at 12 or 24 dB, two ADSRs, pan.
- Ribbon strip along the bottom of page 1. Two motion lanes (record a knob, replay it in song time).
- Arpeggiator with 16 rhythm phrases. Chorus / flanger, delay, bass / treble. 64 programs.

## Play
Page SAWZ: the panel; the four columns under it are on the Q-Links. MOTION page: pick a target, set RECORD, turn the knob,
set PLAY. Mod wheel adds LFO 2. Sustain pedal holds.

## Install
Copy `GreasyCratez - VST - Sawz` into a `VST2 Plugins` folder on a drive. Needs MPC OS 3.10.1 or later with External
plugins enabled: Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support.
Instruments do not run on the MPC Sample.

## Limits
No split / dual, morphing, external input or key-assigned phrases. Envelope, LFO, cutoff, chorus and delay ranges are our
guesses. CPU: worst program about 2.1 % of one PC core; not measured on an MPC.
Supersaw numbers from Adam Szabo's published analysis, "How to Emulate the Super Saw" (KTH, 2010).

## Changes

- 0.1.2: first release.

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
