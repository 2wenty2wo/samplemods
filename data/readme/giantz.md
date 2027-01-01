# GreasyCratez Giantz 0.2.1

![Giantz](docs/screenshots/giantz.png)

Standalone instrument • eight voices, two oscillators each • own skin • standard MIDI

A big analog-style polysynth, modelled on the large eight-voice instrument of the early 1980s: two oscillators with sync
and cross modulation, a high-pass into a 12 / 24 dB low-pass, two envelopes, four ways to assign the voices, dual and
split, and an arpeggiator. The panel has sliders, coloured square keys and a live picture of the waves and filters.

**Status:** Tested on the MPC Key 61 (MPC OS 3.11.0.12). Behaviour comes from public documentation and general knowledge, not from
measuring an original.

## Pages

- **GIANTZ**: the slider panel, the key row, the picture; Q-Link columns VCO, VCF, ENV-2, MAIN
- **VCO**: modulator, VCO-1, VCO-2, LFO
- **FILTER**: VCF, modulation, both envelopes; second page AMP: level, tremolo, velocity, envelope switches
- **MODES**: assign (POLY 1, POLY 2, SOLO, UNISON), key mode (WHOLE, DUAL, SPLIT), bender, tuning
- **ARP**: up, down, up/down, random, 1 to 4 octaves, on the MPC's time or free
- **FX**: chorus, delay, reverb (ours, all off at first)

## Dual and split

The panel is the upper patch. The lower patch is one of the 64 factory programs, chosen with **Lower Patch**, with its own
level and octave. It cannot be edited by itself. Each side has four voices.

## Programs

64 programs of our own: brass, strings and pads, basses, leads, keys and plucks, arpeggios, dual/split and effects.

## Not implemented

Editing the lower patch, patch memory chords, the original's memory and tape functions, aftertouch, MPE.

## Install

Needs MPC OS 3.10.1 or later with External plugins enabled: Preferences > Enhancements (Beta) > Enable Enhancements and
External Plugin Support. Copy the folder "GreasyCratez - VST - Giantz" into a `VST2 Plugins` folder on a drive. It is
an instrument, so it does not run on the MPC Sample.

CPU on the development PC: 2.4 % of one core at worst (eight voices with effects). Not measured on an MPC.

## Build

`python tools/build_all.py` (programs, probe tests, skin, native, arm32, arm64, host test, previews, CPU). The panel
plates are Blender renders: `python tools/make_skin.py --render` after a layout change. Also `python tools/qlink_check.py`.

## Changes

- 0.2.1: first public release. Factory preset volumes evened out, to match the other GreasyCratez instruments.
- 0.2.0: not published. A new black metal panel.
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
