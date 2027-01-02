# Shroomz

![Shroomz](docs/screenshots/shroomz.png)

A 1970s West Coast music box for Akai MPC standalone hardware, by GreasyCratez: fold a wave until it screams, then close it in a
gate that rings like a struck drum. The panel is drawn after that family of suitcase synths; the name, mushroom, patches and
code are our own.

**Status:** version 0.1.0. Tested on the MPC Key 61 (MPC OS 3.11.0.12).

## What is in it

- **Complex oscillator:** a sine pushed through a wave folder (Timbre), with a triangle, square or spike mixed in (Shape).
- **Modulation oscillator:** slow or audible; balanced, AM or FM on the complex oscillator.
- **Dual lo pass gate:** two gates, each a filter, an amplifier or both, with the slow fall of a light-driven gate.
- **Envelope, pulser and a five-stage sequencer**, each able to start the others. Four random voltages.
- **Patch bay:** fourteen inputs, each takes a cord from any of sixteen sources. Four more cords with their own level.
- **Keys:** slope (glide), arpeggiator, touch strip, four preset voltages, or sixteen tuned strips on the pads.
- **Quantizer** with your own scale, and a spring reverb.
- 48 programs: plucks, basses, leads, sequences, two-note patches, percussion and textures.

## First five minutes

1. Pick **Init Cap** and play a key. You hear the plain voice: envelope into gate 1.
2. Raise **Timbre**. The sine folds and gets bright.
3. On PATCH, turn **TIMBRE** to *Seq*. On TIME, each stage now has its own brightness.
4. Hold a key: the pulser walks the stages. **RUN WITH** on KEYS lets it follow the MPC's transport, or run always.

Good to know: a fader at the top is the fast end for Attack, Sustain, Decay and Period. A control's **CV** fader
does nothing until a cord is in its jack.

## Pages

SHROOMZ (the whole front), OSC and TUNING, TIME and SHAPE, PATCH and CORDS, KEYS and STRIPS. Each column of up to four controls
is one column of Q-Links.

## Install

Needs MPC OS 3.10.1 or later, with External plugins enabled (Preferences, Enhancements (Beta), Enable Enhancements and
External Plugin Support). Copy the `GreasyCratez - VST - Shroomz` folder into a `VST2 Plugins` folder on a drive.
This is an instrument: it does not run on the MPC Sample.

## Limits

- The MPC gives an instrument no audio input, so there is an **Aux** source (noise or an oscillator) in place of a preamp.
- One voice, or two with PLAY on two notes. There are no chords.
- CPU, on the development PC only: under 3 % of one core for the dearest program, 0.3 % at rest. Not measured on an MPC.
- The folder and the gates are models made from published descriptions, not measured from a real unit.
- No MPE.

## Build

`python tools/build_all.py` (DSP tests, native, skin, arm32, arm64, host tests). Code: MIT. Fonts: SIL OFL (`tools/fonts/`).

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

MIT (see [LICENSE](LICENSE)). Copyright (c) 2026 GreasyCratez.
