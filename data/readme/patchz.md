# Patchz

![Patchz](docs/screenshots/patchz.png)

A small modular synth on one screen for Akai MPC standalone hardware, by GreasyCratez. It has the parts of a classic 1970s
portable modular, and every connection between them is yours: a 16 by 16 patch bay where each cord has its own amount. The panel
is drawn after that kind of instrument; the name, patches and code are our own.

**Status:** 0.1.0. Tested on the MPC Key 61 (MPC OS 3.11.0.12). It has not been compared with an original instrument.

## What is in it

- Three oscillators (sine, triangle, saw, pulse; six ranges; width; hard sync of 3 to 2), white or pink noise.
- Three-input mixer with drive, 24 dB ladder filter that sings by itself, a low cut, and a fixed bank of fourteen filters.
- Two envelopes, two amplifiers (linear or expo), LFO (free or in MPC time), touch ribbon.
- Eight steps with a second row of values, or an arpeggiator. One, two or four voices. Stereo delay.
- 64 programs: 14 basses, 12 leads, 5 brass, 8 pads, 9 keys and bells, 8 sequences, 8 percussion, drones and effects.

## The patch bay

Rows send, columns receive. A cord has the colour of its source; a white ring means it is inverted, and a bigger plug is a bigger amount. Lit arrows show
where signal runs.

1. On PATCH BAY, tap a quarter of the bay to open it.
2. Tap an empty hole: a cord goes in, at the last amount you used.
3. Tap a cord to pick it, then turn AMOUNT. Tap it again to pull it.
4. CLEAR ALL pulls every cord if you press it twice within three seconds.

Good to know: 100 into a CTRL column opens that amp fully. STEPS B at 100 into PITCH is one semitone per number. A sound
source into an FM column stays in tune; a control source there moves the pitch by up to an octave.

## Pages

PATCHZ (the front: modules, jacks and cords), PATCH BAY (the whole bay; BAY 1 to 4 behind it), SOURCES and MIX, SHAPE and BANK, STEPS and ROW B, PLAY. Each block of up to four
controls is one column of Q-Links.

## Install

Needs MPC OS 3.10.1 or later, with External plugins enabled (Preferences, Enhancements (Beta), Enable Enhancements and
External Plugin Support). Copy the `GreasyCratez - VST - Patchz` folder into a `VST2 Plugins` folder on a drive.
This is an instrument: it does not run on the MPC Sample.

## Limits

- CPU, on the development PC only: about 2.5 % of one core for the dearest one or two voice program, about 5 % with four
  voices. Four voices will cost much more on an MPC; use Mono or Duo if it struggles.
- Each oscillator has one output, set by its WAVE knob, not a jack for every wave.
- A voice stops once its key is up and both envelopes have ended, so drones need a held key.
- One drawn cord needs one parameter, so there are 393; load time on an MPC is not measured.

## Build

`python tools/build_all.py` (DSP tests, native, skin, arm32, arm64, host tests). `--render` paints and bakes the plates
again (Blender). Code: MIT. Fonts: SIL OFL (`tools/fonts/`).

## Changes

- 0.1.0: first version.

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
