# Petalz

![Petalz](docs/screenshots/petalz.png)

A rhythm effect made of waves, for Akai MPC, by GreasyCratez. Put it on a pad, a loop, a voice or a whole bus. Up to six
waves with whole-number ratios start together; where they agree, the sound opens. What comes out are grooves with their
own accents, a little off the grid, that still come home on the bar. Effect, stereo in / out. All DSP and artwork is our
own; the way of making rhythms follows a published music theory.

## Start here

1. Put Petalz on a track with a long sound (a pad is best) and press play.
2. Press **DICE**. Every press is a new pattern; **BACK** returns to the one before (it remembers the last ones).
3. Turn **Hold** up: the smooth waves become steps. Turn **Hits** up: a drum strikes at every high point.

The flower is one turn of the pattern, clockwise from the top; the strip under it is the same turn from left to right. The
sixteen marks are an even grid, so you can see what is off it. HIGH counts the high points, GRID is the even grid you would
need to write the pattern down exactly.

| BLOOM | What it does |
|---|---|
| **Length** | how long one turn takes, 1/8 to 8 bars |
| **Hold** | smooth waves (0) to held steps (100): each high point is held until the next low point, then it is quiet |
| **Smooth** | rounds the edges |
| **Depth** | all of MOVE at once |
| **Amp, Filter, Pan, Binaural** | what the pattern moves. Filter, Pan and Binaural go both ways and are off in the middle |
| **Hits** | the level of the built-in drum voice |
| **Soft Clip, Mix, Volume** | the way out |

## The other pages

| Page | Columns |
|---|---|
| WAVES 1-3, 4-6 | each wave has **Ratio** (1 to 64 times a turn), **Level**, **Phase** and **On**. Ratios without a common divisor (5 and 7, 3 and 8) give the most interesting patterns |
| CLOCK | **CLOCK** Song or Free, Speed (1/4 x to 4 x), Free Rate, Rotate. **STEPS** Step (length: To Low is halfway, 100 ties the steps together), Even (no accents), Morph (how slowly one pattern turns into the next), Freeze. **CURVE** Fill (stretches the pattern to full height), Invert, Curve, Stereo (the right side runs behind) |
| TONE | **FILTER** eleven types: clean, screaming and dark, each low, high and band, and two combs; Cutoff, Resonance, Keep Low (everything below stays untouched). **HITS** Tune, Decay, Noise, Drop. **PLAY** Hit When, Hit Accent, Hit Melody (higher points play higher notes), Hit Spread |
| BENT | our circuit-bent gearbox: Slip, Bleed, Fold, Rust, Leak, Starve, Gears, and Bend, which switches it all in |

Every column is one Q-Link column, top to bottom. 49 programs, seven of them bent.

## Good to know

- **It is an effect, not a drum machine.** On the MPC an effect gets no notes and cannot send any, so pads do not play it
  and it cannot trigger your own drums. Its own drum voice (Hits) is there for that.
- It reads the song position, so a pattern always starts on the bar, and two copies with the same settings run together.
  With the song stopped it keeps turning; Hits stay silent then, unless Hit When is changed.
- Short sounds only come through where the pattern is open. On drums, start with Amp at 50 % or use Keep Low.
- A pattern takes away sound; Petalz makes up a part of the level, not all of it.

## Install

Copy the folder `GreasyCratez - VST - Petalz` into a `VST2 Plugins` folder at the top of an MPC drive. The MPC must run
MPC OS 3.10.1 or later with External plugins enabled (Preferences → Enhancements (Beta) → Enable Enhancements and External
Plugin Support).

On an **MPC Sample** it runs as a Knob FX (firmware 1.4.0 or later; MIDI Config → Dev Enhancements (Beta), then Custom
Plug-In Support), installed through its microSD card in SD Card Access mode. The six knobs there: Petals (the ratio of the
second wave), Length, Mix; with SHIFT: Hold, Filter, Pan.

## Status

0.1.0, first release. Tried on an MPC Key 61. The figures below were measured on a PC.

- High points land within 0.02 ms of the theory, hits within two samples, the same at every block size.
- Mix at 0 and Bend at Stock are bit-identical to the plain signal and to the plain effect.
- CPU on the MPC is not measured. On a PC a program takes 0.2 to 0.7 % of a core; the MPC's ARM core is several times
  slower.
- The flower's pictures take about 28 MB when unpacked, so opening the page the first time may take a moment.

## Build

`python tools/build_all.py` with Akai's MPC Plugin SDK 1.2, Python with Pillow and NumPy, and Zig. The panel and the
BENT flower are Blender renders, checked in under `tools/chassis/` and `art3d/flower/`; the build does not need Blender.

## Changes

- **0.1.0**: first public release.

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

MIT (see [LICENSE](LICENSE)). Copyright (c) 2026 GreasyCratez. Fonts in the pictures: SIL Open Font License
([NOTICE](NOTICE), `tools/fonts/`).
