# Moltenz

![Moltenz](docs/screenshots/moltenz.png)

A high-gain metal distortion for standalone Akai MPCs: a big mid hump into a hard clipper, a thump and a bite that are
built in, and a three-band EQ with a sweepable middle. Our own code and artwork.

**Status: 0.1.0, tested on the MPC Key 61 (MPC OS 3.11.0.12) on 2026-12-25.**
MPC type: Drive.

## Pages

**PEDAL**: the pedal (Level, High / Low, Middle / Mid Freq, Dist, CHECK light; the treadle is the footswitch) and our
control deck with the EQ screen. The two middle knobs are dual concentric: **touch the centre** for the inner knob
(Low, Mid Freq), **touch the scale and word under it** for the outer ring (High, Middle). **BENT**: circuit bends.

## Controls

| Control | What it does |
|---|---|
| Level | the pedal's output |
| Low / High | +-20 dB: a 105 Hz band, and a top shelf |
| Middle / Mid Freq | +-15 dB, 240 Hz to 4.7 kHz boosting (to 6.3 kHz cutting) |
| Dist | gain x2 to x252 |
| Tight | high-pass before the gain |
| Gate | noise gate, Off or -74 to -28 dB |
| Sub Blend | clean lows under the distortion (crossover 120 Hz), for 808s, kicks and bass |
| Blend | dry to pedal, kept in step |
| Mode | Stock, or Custom: tighter and more headroom (our idea) |
| Fizz | low-pass after the EQ |
| Stack | a much smaller mid hump, friendlier into an amp |
| Out Trim | output trim |

The screen draws the Low and High curves, a dashed line at the Middle gain and a band at the Mid Freq: the middle peaks
where they cross. It does not draw the pedal's own built-in humps, Stack, Tight or Fizz.

## Q-Links (Key 61, vertical columns)

| Column | Top to bottom |
|---|---|
| A PLAY | Dist, Low, Middle, High |
| B SHAPE | Mid Freq, Level, Tight, Gate |
| C MIX | Sub Blend, Blend, Mode, Fizz |
| D MORE | Stack, Out Trim, Engage |
| BENT left | Howl, Ring, Melt, Wander |
| BENT right | Embers, Cold Joint, Clip, Bend |

## Programs

Init, Scooped Wall, Honk Lead, Drum Bus Heat, Melted 808, Bass Furnace, Synth Lava, Keys In Embers, Tight Riff,
Into The Amp, Mud Volcano, Ice Pick, Warehouse Kick, and Bent: Molten Core, Ember Spit, Ringing Iron, Heat Haze.

## MPC Sample (Knob FX)

| Knob | Parameter | SHIFT | Parameter |
|---|---|---|---|
| 1 | Dist | 1 | Low |
| 2 | Middle | 2 | High |
| 3 | Mid Freq | 3 | Gate |

Everything else stays at Init: engaged, Level 12:00, Tight 20 Hz, Sub Blend off, Blend 100 %, Mode Stock, Fizz 7 kHz,
Stack and Bend off.

## CPU and memory

About 1 to 1.9 % of one core of the development PC (stereo); not measured on an MPC. About 150 KB of tables per
instance. No worker threads.

## Levels

No program is more than 0.6 dB over the input at its saved settings (pluck and pad). A quiet input is lifted up to 15 dB:
that is the distortion's own gain (turn Gate and Dist down, or Level).

## Not done / our reading

Levels, hump and peak sizes, EQ corner of High, gate and every extra control are our reading.
Dist at minimum is nearly clean on low notes (distortion starts in the mids). Nobody has compared it to a hardware unit by ear.

## Install

MPC OS 3.10.1 or later; enable Preferences → Enhancements (Beta) → Enable Enhancements and External Plugin Support. Copy
`GreasyCratez - VST - Moltenz/` into a `VST2 Plugins` folder. MPC Sample: firmware 1.4.0 or later, Custom Plug-In Support,
by microSD card.

## Build

`python tools/build_all.py`.

## Changes

* **0.1.0** (2026-12-25): first public release.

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

MIT (`LICENSE`). Copyright (c) 2026 GreasyCratez. Fonts: SIL OFL (`tools/fonts/`). Lettering and artwork are our own.
