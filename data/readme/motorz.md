# GreasyCratez Motorz 0.1.0

![Motorz](docs/screenshots/motorz.png)

Standalone instrument • eight spinning motors read by light, plus a digital voice • own skin • 40 programs • standard MIDI

A polysynth whose pitch has weight. Two motor voices of four notes each and a digital voice of four notes. Each motor is a
rotating mass: **Accel** and **Brake** set how fast it reaches a note and how it runs down, **From** and **To** where it
starts and where it goes after the key. The eight discs in the window turn and light up while notes sound.

**Status:** version 0.1.0. Tested on the MPC Key 61 (MPC OS 3.11.0.12).

## Pages
- **PANEL**: the instrument straight on, and four Q-Link columns: Main (Gas, Drift, Cross Mod, Output), Voice 1, Voice 2
  (Wave, Scale, Accel, Volume), Filter (Cutoff, Reso, Drive, Type). The knobs on the instrument answer to touch. The square
  keys are steps 1-8, Play, Random, Clutch, Arp; the small lamps are links, Latch, Panic and Gas 0.
- **VOICE** / **ENV**: waves (sine, saw, square, pickup), scale 32' to 2', From / To, Accel / Brake, amp envelopes (ADSR, AD,
  AR, DADSR, ADSHR, AD loop) with curve.
- **FILTER** / **LINKS**: a filter per motor voice (24 dB low-pass, 12 dB band-pass, 12 dB high-pass, 24 dB all-pass) with
  drive and envelope; the digital filter.
- **DIGITAL**: saw, square, pulse, triangle, sine or noise, wave shaping, noise, hard sync to a motor.
- **MOD** / **LFO**: three LFOs with two destinations each, free or synced, and a mod envelope.
- **PLAY** / **STEPS** / **GATES**: voice mode (Poly 4+4, Poly 8, Split, Unison, Mono), latch, arpeggiator, 16-step
  sequencer with glide, ratchet, chance and repeat, both on the MPC's tempo.

**Clutch:** hold the key, turn several knobs, let go: they all apply at once. **Random** moves the sound knobs by Random Amt.
**Panic**, All Notes Off and stopping the MPC's transport silence latched notes and sequences.

## Not included
The vocoder and audio input (an MPC instrument gets no audio), CV, motion recording (record Q-Links with the MPC instead),
aftertouch, MPE.

## Install
Needs MPC OS 3.10.1 or later with External plugins enabled: Preferences > Enhancements (Beta) > Enable Enhancements and
External Plugin Support. Copy the folder "GreasyCratez - VST - Motorz" into a `VST2 Plugins` folder on a drive. It is an
instrument, so it does not run on the MPC Sample.

CPU on the development PC: about 2 % of one core with 8 motors and 4 digital voices. Not measured on an MPC.

## Build
`python tools/build_all.py` (programs, probe tests, skin, native, arm32, arm64, host test, preset report, previews, CPU).
`python tools/qlink_check.py` turns every Q-Link while notes play. The panel plates are Blender renders:
`python tools/make_skin.py --render` after a layout change.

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

MIT (see [LICENSE](LICENSE)). Copyright (c) 2026 GreasyCratez. Fonts: SIL OFL (`tools/fonts/`).
