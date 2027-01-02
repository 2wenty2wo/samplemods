# Claritz (GC-234)

![Claritz](docs/screenshots/claritz.png)

One clear, continuous reverb space for standalone MPCs, by GreasyCratez. No modes: you shape one room.

**Status:** version 0.1.0. Tested on the MPC Key 61 (MPC OS 3.11.0.12). CPU load on an MPC is not measured. Not tried on an MPC Sample.

It is an independent work, modelled only on the published features of a modern studio reverb. It is not
made or endorsed by its maker, and uses none of its code, artwork, presets or recordings.

## Controls

- **Space**: room size and decay time together (0.2 to 10 s).
- **Decay Rate**: 50 to 200 %, stretches the decay without changing the size.
- **Brightness**: how long and how loud the top stays.
- **Character**: still, then lively, then chorused.
- **Distance**: close (early reflections) to far (mostly tail, later).
- **Predelay**, **Sync** (note values), **Width**, **Thickness** (soft drive, density, low mids).
- **Ducking**: the tail steps back while you play. **Gate**: off, or how long the tail stays after a hit; it follows the input by itself.
- **DECAY EQ page**: six bands, each with its frequency and its decay time (25 to 400 %). The screen draws the result.
- **Post EQ**: Low Cut, High Cut, Tilt. **Mix** (100 % is wet only) and **Output**.

35 programs, level-matched on a test signal (`dsp_test calibrate` writes `src/cz_trims.h`).

MPC Sample Knob FX: Space, Rate, Mix; shift: Bright, Dist, PreDly.

## How it works

Early reflections (their own pattern left and right), four input allpasses a side, then 16 modulated delay lines mixed by a
Hadamard matrix. Each line carries a filter for each of the six decay bands and one for Brightness. Boosted bands are scaled
back where they overlap, so the tail cannot run away. Long settings are limited to 60 s in a band.

## CPU

About 1.5 to 2 % of one core of the build PC per instance (host_sim and dsp_test). Not measured on an MPC.

## Install

Copy `GreasyCratez - VST - Claritz` into a `VST2 Plugins` folder on a drive. MPC OS 3.10.1 or later, with Preferences >
Enhancements (Beta) > Enable Enhancements and External Plugin Support. On an MPC Sample (firmware 1.4.0 or
later; MIDI Config > Dev Enhancements (Beta) > Custom Plug-In Support) it runs as Knob FX, installed through the microSD card.

## Build

`python tools/build_all.py` (tests, skin, native + arm32 + arm64, host_sim, program report, previews, Q-Link check).
Output: `build/GreasyCratez - VST - Claritz/`. Needs MPC OS 3.10.1 or later with External plugins enabled
(Preferences, Enhancements (Beta)). On an MPC Sample (firmware 1.4.0 or later) it runs as Knob FX.

Not done: no spectral post EQ beyond low cut, high cut and tilt; no stereo-in "true stereo" tank; no freeze.

MIT licence.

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

MIT, Copyright (c) 2026 GreasyCratez. Original DSP and artwork. Fonts under the SIL Open Font License, in `tools/fonts/`.
