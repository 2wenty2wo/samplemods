# Levelz

![Levelz](docs/screenshots/levelz.png)

A **1960s stereo tube limiter** for Akai MPC standalones, by GreasyCratez. It does not grab: it leans. The harder you push, the
firmer it gets, and it lets go slowly. Good on whole mixes, voices, drums, bass and samples that should sit still. It looks like
the tall grey unit from a mastering room, with two big needle meters.

Independent work: not made, endorsed or checked by any hardware maker. The code, the artwork and the programs are ours.

## The LEVEL page

Four Q-Link columns, each one a column of real controls.

| Column | Controls, top to bottom |
|---|---|
| 1 | **Input** (how hard you push it), **Threshold** (0 = off, 10 = grabs early), **Make Up**, **Mix** |
| 2 | **Time** (six settings), **Knee** (Hard to Soft), **Low Cut** (the limiter stops hearing the bass), **Tube** (colour) |
| 3 | **Side Chain** (listen to another track), **Link** (both sides move together), **Mode**, **Channel 2** |
| 4 | **Output**, **Meter** (what the needles show: limiting, input or output) |

- **Time:** 1 to 4 go from quick to patient (0.3, 0.8, 2 and 5 seconds to let go). **5** and **6** decide for themselves: quick after a
  single peak, slow when it has been loud for a while. 6 is the one for a finished mix.
- **Mode:** Left-Right, or Mid-Side (channel 1 is the middle, channel 2 the sides).
- **Channel 2:** *Follows 1* = both channels share their settings: turn either one on the **CH 1+2** page and the other moves with it.
  *On Its Own* = channel 2 has its own Input, Threshold, Knee and Time there. Turn Link down as well if the two should not touch each other.
- **Side Chain:** put the companion effect *DualBank SC Send* on a kick track, choose the same number here, and the kick
  pushes this track down. Without a sender nothing is limited.
- **The glass:** how much was turned down in the last 20 seconds, one bar every half second, for both channels.

**A quick start:** load *Init*, turn Threshold up until the needles fall to about 3 (dB) on the loud parts, then set Make Up so it is as loud as
before. Time 6 for a mix, 1 or 2 for drums, 5 for a voice.

**BENT** has eight circuit bends: Starve (weak supply), Thump (a worn tube), Lag (it hunts up and down), Ping (tubes that ring), Doze
(sleepy heaters), Arc (sparks), Tubes (Stock, Sharp, Gassy) and BEND, which switches all of it in. BEND down = the stock limiter.

## Programs

22: Init, Mix Glue, Slow Master, Vocal Velvet, Crooner Close, Drum Room 1964, Break Flattener, Parallel Tubes, 808 Holder, Upright Hug,
Keys Pillow, Side Lid, Wide But Calm, Sample Dust, Lo-Fi Lounge, String Bed, Two Mono Units, Kick Track (SC 1), and four "Bent:" ones.

## Install

Copy `GreasyCratez - VST - Levelz` into a folder named `VST2 Plugins` on a drive of the MPC. It needs **MPC OS 3.10.1 or
later** and Preferences > Enhancements (Beta) > **Enable Enhancements** and **External Plugin Support**.

**MPC Sample** (firmware 1.4.0 or later, Custom Plug-In Support on): runs as a Knob FX.

| | Knob 1 | Knob 2 | Knob 3 |
|---|---|---|---|
| Plain | Threshold | Time | Mix |
| With SHIFT | Input | Low Cut | Make Up |

## State of this version (0.1.0)

- **Tested on the MPC Key 61.** Measured on a PC. CPU: 1 to 2 % of one core of a PC; load is not measured on an MPC.
- The limiter is a model of the published circuit: its four input / output curves are met within 0.3 dB on average, its attack and
  release times within about 15 % (the maker never said where they end: docs/DESIGN.md says how we count). Nobody compared it with a real unit by ear, and no recording of one was used.
- Attack is fast but not instant, so the first wave of a hard hit gets through. This is a leveler, not a brick wall: for a ceiling
  nothing passes, put a peak limiter behind it.
- With Make Up above 3 dB the last stage rounds off peaks near full scale. The old unit had 5 dB more room there.
- The side chain signal arrives one or two blocks late (a few milliseconds).
- No latency.

## Build

`python tools/build_all.py` inside Akai's MPC Plugin SDK (`plugins/Levelz`).

## Changes

- **0.1.0** (2026-12-25): first public release.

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

MIT, Copyright (c) 2026 GreasyCratez. Fonts: SIL Open Font License (texts in `tools/fonts/`).
