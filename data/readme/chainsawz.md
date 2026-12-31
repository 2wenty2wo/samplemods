# Chainsawz

![Chainsawz](docs/screenshots/chainsawz.png)

A buzz-saw distortion effect for standalone Akai MPCs: huge lows, huge upper mids, and the ripping gaps between notes.
Modelled stage by stage, with our own code and artwork.

**Status: 0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12).**

## Pages

**PEDAL**: the pedal (Level, Color Mix L and H, Dist, CHECK light; the rubber treadle is the footswitch) and our control deck
with the tone-curve screen. **BENT**: circuit bends.

## Controls

| Control | What it does |
|---|---|
| Level | the pedal's output |
| Low / High | the two tone bands, -20..+20 dB (87 Hz; 958 + 1278 Hz) |
| Dist | drive |
| Dimed | Low, High and Dist all on full, at a safe level |
| Mode | '83, or Custom: more gain, tighter |
| Rip | germanium crossover: eats small signals |
| Tight | high-pass before the gain |
| Gate | noise gate, Off or -72..-24 dB |
| Sub Blend / Sub Freq | clean low end under the fuzz, for 808s, kicks and bass |
| High Freq | moves the 1 kHz pair |
| Air | low-pass for the fizz |
| Out Trim | output trim |

## Q-Links (Key 61, vertical columns)

| Column | Top to bottom |
|---|---|
| A PLAY | Dist, Low, High, Level |
| B GRIND | Rip, Tight, Gate, Sub Blend |
| C SHAPE | Dimed, Mode, Air, High Freq |
| D MORE | Sub Freq, Out Trim, Engage |
| BENT left | Howl, Rectify, Sag, Gyro |
| BENT right | 2 Stroke, Cold Joint, Clip, Bend |

The tone-curve screen follows the Low and High knobs (not Dimed or High Freq).

## Programs

Init, Death Saw, Drum Bus Crush, 808 Shredder, Bass Rumble Saw, Synth Swarm, Warehouse Kick, Torn Cone, Hornet Lead,
Mud Tide, Tight Chug, Dusty Break, Keys Through Saw, and Bent: Two Stroke, Gyro Drift, Patched Back, Dying Battery.

## MPC Sample (Knob FX)

| Knob | Parameter | SHIFT | Parameter |
|---|---|---|---|
| 1 | Dist | 1 | Sub (Sub Blend) |
| 2 | Low | 2 | Gate |
| 3 | High | 3 | Rip |

Everything else stays at Init: engaged, Level 12:00, Mode '83, Tight 33 Hz, Sub Freq 130 Hz, High Freq 0.96 kHz, Air 7 kHz,
Dimed and Bend off.

## CPU and memory

About 2 to 3 % of one core of the development PC (stereo, worst program; 2.1 % on a quiet PC); not measured on an MPC. About 1 MB of tables per
instance. No worker threads.

## Install

MPC OS 3.10.1 or later; enable Preferences → Enhancements (Beta) → Enable Enhancements and External Plugin Support. Copy
`GreasyCratez - VST - Chainsawz/` into a `VST2 Plugins` folder. MPC Sample: firmware 1.4.0 or later, Custom Plug-In Support,
by microSD card.

## Build

`python tools/build_all.py`.

## Changes

* **0.1.0** (2026-12-23): first version.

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
