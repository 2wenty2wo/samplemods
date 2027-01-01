# Fridgez

![Fridgez](docs/screenshots/fridgez.png)

A big tube bass amp with its speaker cabinets, by GreasyCratez. Two rigs: **Arena** (a high power head on a sealed 8x10)
and **Studio** (a small flip-top amp on a ported 1x15).

**Status:** 0.1.0. Tested on the MPC Key 61 (MPC OS 3.11.0.12). The sound is our own design
from published figures; it has not been compared with any amp or cabinet.

## Controls

| Control | What it does |
|---|---|
| Volume | preamp level: more grit than loudness |
| Bass / Midrange / Treble | flat in the middle |
| Mid Freq | 220 Hz, 800 Hz or 3 kHz |
| Ultra Lo | three positions: Bass Cut, Off, Ultra Lo (a deep scoop round 600 Hz) |
| Ultra Hi | top lift, less of it the higher Volume is |
| Rig | Arena or Studio; the picture follows |
| Drive | pushes the output stage |
| Sag | how far the supply droops under load |
| Cabinet | Matched (follows Rig), 8x10, 1x15, 4x10, Off |
| Mic | from the dust cap (bright) to the cone edge (dark) |
| Master | output; lifts the amp only, turns everything down |
| Clean Blend | your dry signal mixed back in, phase-matched so the lows stay |
| DI / Cab | the amp alone against the amp through its cabinet |
| Engage | the standby switch |

CAB page: Bright, Pad (-15 dB), Bias (Studio: 1964 cathode or 1966 fixed, which also moves the tone stack).
BENT page: Torn Cone, Cold Bias, Brownout, Loose Tube, Fridge Hum, Motorboat, Microphonic and the Bend switch.
30 programs (bass first, then 808, kick, synth bass, drums) and 4 "Bent:" programs.

MPC Sample (Knob FX): knobs Volume, Bass, Treble; shift knobs Midrange, Drive, Rig.

## Needs

MPC OS 3.10.1 or later, with External plugins enabled (Preferences > Enhancements (Beta) > Enable Enhancements and
External Plugin Support). On an MPC Sample (firmware 1.4.0 or later) it runs as Knob FX.

## CPU

On the build PC, best of five: 1.0 % of one core for program 0, 1.3 % worst with a mono source, 2.2 % worst with a true
stereo source (two amps run). Not measured on an MPC.

## Build

    python tools/build_all.py                                     everything, checks included
    python tools/stomp3d/bake.py [--page=studio|--page=cab]       re-render the pages (needs Blender)

MIT licence. Fonts (SIL OFL): Titillium Web, Barlow Semi Condensed, Sedgwick Ave.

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
