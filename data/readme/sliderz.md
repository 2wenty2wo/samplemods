# Sliderz

![Sliderz](docs/screenshots/sliderz.png)

Two slider synths in one for Akai MPC standalone, by GreasyCratez.

- **BIG**: three oscillators, ring modulator, two four-pole filter types, ADSR and AR, sample and hold, spring reverb and a
  patch bay. Fifteen destinations have a built-in connection; a cord you plug replaces it (24 sources).
- **SMALL**: two oscillators, duophonic (the lowest held key plays oscillator 1, the highest oscillator 2), hard sync,
  three filter versions, high-pass, sample and hold.

One MACHINE switch at the top of every page chooses. 64 programs (32 each, 16 with cords).

**Status: 0.1.0, tested on an MPC Key 61.** The CPU load on the MPC has not been measured.

## Pages

| Key | What |
|---|---|
| SLIDERZ | The main sliders and switches |
| OSC | Tuning, FM amounts, pulse width, sources |
| FILTER | Filter, what moves it, mixer, amplifier |
| MOD | Envelopes, LFO (free or tempo), sample and hold, lag |
| PATCH | BIG only: touch a source, then a destination. The same pair again unplugs |
| FX | Echo, chorus, pan, width, spring, keyboard settings |

Each block of four sliders is one Q-Link column: left to right on the screen is top to bottom on the knobs, as on Bladez.
A double tap on a slider opens the large knob. Switches are touch only.

## Playing

- MONO (default) or POLY 4. BIG mono picks the low, high or last key (FX page); SINGLE trigger keeps the envelope while legato.
- Sustain pedal, pitch bend (range on FX) and mod wheel (vibrato, also a patch source).
- POLY 4 runs without oversampling (a little more aliasing) and costs the most processor.

## Install

Needs MPC OS 3.10.1 or later, with External plugins enabled (Preferences → Enhancements (Beta) → Enable Enhancements and
External Plugin Support). Copy the folder `GreasyCratez - VST - Sliderz` into a `VST2 Plugins` folder on a drive.
It is an instrument: it does not run on the MPC Sample.

## Processor

Measured on a busy PC, best of five runs: one-voice programs at most 2.1 % of one core, POLY 4 programs at most 2.9 %
(single runs reach 3.1 %). The load on the MPC has not been measured.

## Build

`python tools/build_all.py` (contract, programs, native build, skin, tile, ARM builds, checks). Levels:
`python tools/bank.py --level`. Tests: `python tools/probe.py`, `python tools/sanitize.py`, `python tools/qlink_notes.py`.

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
Fonts: Titillium Web and Barlow Semi Condensed (SIL Open Font License, `tools/fonts/`).
Sound engine, panel and programs are our own work. Not affiliated with or endorsed by any other maker.
