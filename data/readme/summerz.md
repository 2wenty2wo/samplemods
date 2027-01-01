# Summerz

![Summerz](docs/screenshots/summerz.png)

A six-voice polysynth for Akai MPC standalone hardware, with a MACHINE switch of six choices named by year: '82 HAND,
'82, '84, '86, '04 and '22. One engine, one panel. A control the chosen machine does not have is dimmed and does nothing.

Version 0.1.1. Tested on the MPC Key 61 (MPC OS 3.11.0.12). It is our own
reading of published descriptions: nobody has compared it with any instrument.

## What each machine does

| Machine | In short | Voices |
|---|---|---|
| '82 HAND | stepless high-pass, pulse width from LFO, hand or envelope, chorus I / II / I+II, arpeggio | 6 |
| '82 | high-pass in four steps, chorus I / II / I+II, arpeggio | 6 |
| '84 | bass boost step, glide, poly 1 / poly 2 / unison, chorus I / II | 6 |
| '86 | 3 pulse, 5 saw and 6 sub shapes, 32', two envelope levels, envelope key follow, its own PWM rate, pitch envelope, velocity, pressure, chorus rate, chord memory | 6 |
| '04 | two layers of calculated wave tables, low / band / high filter, second envelope, reverb | 8 |
| '22 | the DCO voice with stacked saws, second envelope, delay, reverb, chord memory, arpeggio | 8 |

A machine change fades out and back in over about 12 ms; held keys stay held and every setting is kept.

## Pages

SUMMERZ (a working panel of sliders, keys and the machine block, with four Q-Link columns under it: DCO, VCF, ENV, MAIN), VOICE and
SHAPES, LAYERS, MOTION, FX, PLAY. Each Q-Link column stands under its own section band.

On page 1 LFO Delay, VCF LFO, Level, Pulse, Saw and Machine are touch only; each has a knob on another page.

## Programs

64 built in: 12 '82 HAND, 14 '82, 14 '84, 12 '86, 6 '04, 6 '22. Each program sets its machine.

## Not implemented

- '22 has an arpeggiator only, no step sequencer.
- '04 has 12 calculated instrument waves in two layers, not a sample library; no rhythm, song or phrase features.
- No MPE. No tap tempo, external inputs or triggers.

## Install

Needs MPC OS 3.10.1 or later with External plugins enabled: Preferences > Enhancements (Beta) > Enable Enhancements and
External Plugin Support. Copy the folder "GreasyCratez - VST - Summerz" into a `VST2 Plugins` folder on a drive. It is
an instrument, so it does not run on the MPC Sample.

CPU on the development PC: under 3 % of one core with all voices and effects. Not measured on an MPC.

## Build

`python tools/build_all.py` (programs, probe tests, skin, native, arm32, arm64, host test, previews, CPU). The panel
plates are Blender renders: `python tools/make_skin.py --render` after a layout change. Also `python tools/qlink_notes.py`.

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
