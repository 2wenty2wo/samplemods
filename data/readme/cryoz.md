# Cryoz 0.1.0 · GreasyCratez

![Cryoz](docs/screenshots/cryoz.png)

A bucket-brigade "room": one delay chip line, six taps, feedback and a slow triangle on the clock. Not a room simulator:
short smeared echoes, ringing comb tones and a fluttering metal tail. Space moves the clock, so it bends pitch and gets darker
as it gets longer. Our own code and art.

**Status:** 0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12). CPU load on the MPC is not measured. Not tried on an MPC Sample.

## Controls

| Control | What it does |
|---|---|
| Space | The clock: longest tap 40 to 200 ms. All six taps move together and keep their ratios |
| Feedback | Decay. Above about 85 % it sings by itself (bounded) |
| Mix, Level | Dry to wet; Level is the wet level, soft clip when hot |
| Rate, Depth | Triangle on the clock, 0.03 to 35 Hz. Depth Off = no LFO at all |
| Sync | Rate follows the MPC tempo (2 bar to 1/16); 120 without a tempo |
| Width | 0 = mono wet; up = taps left and right, mono sum unchanged |
| Voicing | First (darker) or Second (brighter, tighter lows in the loop) |
| Grit, Noise, Damp, Low Keep, Duck | Drive, hiss, darker repeats, lows kept out of the wet, wet steps back while you play |
| Tails, Freeze | Bypass rings out; the buckets hold what is in them |
| Output, Engage | Our output trim; bypass (bit for bit without Tails) |

**BENT** page (turn Bend on): Lift, Starve, Leak, Shuffle, Drift, Whine, Loop (Stock / Invert / Short).

30 programs, Init and five bent ones included. **Hull Drone** rings for a very long time on purpose.

## MPC Sample (Knob FX)

| Knob | Main | Shift |
|---|---|---|
| 1 | Space | Rate |
| 2 | Feedbk | Depth |
| 3 | Mix | Level |

## How it differs from our other reverbs and delays

- **Scatterz** also has six points and a movable clock, but it is stereo with four modes. Cryoz has one fixed tap pattern, a mono
  line, a triangle on the clock and a narrow, gritty band.
- **Cascadez** pours a reverb into a fuzz; its clocked bucket mode is one of three rooms. Cryoz has no fuzz.
- **Moonwalkz** is a six-tap series delay with flanger and phasers, timed in up to seconds. Cryoz lives under 200 ms.

## Installation

Copy **GreasyCratez - VST - Cryoz** into **VST2 Plugins** on an MPC drive. MPC OS 3.10.1 or newer. Preferences →
Enhancements (Beta): turn on Enable Enhancements and External Plugin Support. Rescan or restart, load as an insert.
MPC Sample: firmware 1.4.0 or newer, microSD in SD Card Access mode, MIDI Config → Dev Enhancements (Beta) → Custom Plug-In Support.

About 0.6 % of one PC core; load on an MPC is not measured. No MIDI: effects get none on the MPC.
Build: `python tools/build_all.py`.

## Changes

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

MIT, Copyright (c) 2026 GreasyCratez. Original DSP and artwork. Fonts under the SIL Open Font License, in `tools/fonts/`.
