# Sixerz

![Sixerz](docs/screenshots/sixerz.png)

A six voice polysynth for Akai MPC standalone hardware, by GreasyCratez. It is in the style of the polysynths of the early 1980s.
The name, the artwork, the sounds and the code are our own.

**Status: 0.1.0, tested on an MPC Key 61.** The CPU load on the MPC has not been measured.

## What is in it

- Six voices, each with one oscillator (saw, pulse, pulse with its own modulation) and a square sub oscillator one or two
  octaves down.
- A four pole low-pass filter that goes into self oscillation, one envelope, VCA on the envelope or on a gate, a 2 dB step
  attenuator.
- One triangle modulator with delay, on pitch, filter or level. The mod wheel adds vibrato.
- Chorus, phase or ensemble (one at a time), plus drive, delay and reverb.
- Arpeggiator (free or in time with the MPC, 1 or 2 octaves or full range), chord memory, unison, hold.
- 64 programs in banks A to H, picked with the bank and number keys or from the MPC's preset list.
- Mono, until STEREO WIDTH or VOICE SPREAD is raised.

## Pages

SIXERZ (main panel and programmer), VOICE (modulator, output), MOTION (arpeggiator, chord memory), FX, PLAY.
Each block of up to four controls is one column of Q-Links.

## Install

Needs MPC OS 3.10.1 or later, with External plugins enabled (Preferences, Enhancements (Beta), Enable Enhancements and
External Plugin Support). Copy the `GreasyCratez - VST - Sixerz` folder into a `VST2 Plugins` folder on a drive.
This is an instrument: it does not run on the MPC Sample.

## Limits

- The sound is our own. It has not been compared with any hardware.
- No external trigger or CV inputs. The MPC saves your settings with the project.
- CPU: the dearest setting takes under 2 % of one core of the development PC. It has not been measured on an MPC.

## Build

`python tools/build_all.py` (probe tests, skin, native, arm32, arm64, host test). The plates in `tools/chassis/` come
from `tools/panel_paint.py` and `tools/render_plates.py` (Blender). Code: MIT. Fonts: SIL OFL (`tools/fonts/`).

## Changes

- 0.1.1: factory preset volumes evened out, so this plugin matches the other GreasyCratez instruments. Saved projects keep their volume. Tested on the MPC Key 61 (MPC OS 3.11.0.12).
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

MIT (see [LICENSE](LICENSE)). Copyright (c) 2026 GreasyCratez.
