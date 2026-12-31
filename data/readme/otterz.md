# Otterz

![Otterz](docs/screenshots/otterz.png)

A **three-band "over the top" compressor** for Akai MPC standalones, by GreasyCratez. It pushes loud parts down **and**
lifts quiet parts up, in the highs, mids and lows separately, both at once. That is the bright, dense, in-your-face sound of
modern bass and drums. Turned down low it adds detail to almost anything.

Independent work: not made, endorsed or checked by the makers of any other compressor. The code, the artwork and the
programs are ours.

## The pages

| Page | Columns (Q-Links, top to bottom) |
|---|---|
| **Otterz** | **Depth** (how much of it), **Time**, **In Gain**, **Out Gain** · **High**, **Mid**, **Low** gain, **Mix** · **Up**, **Down**, **Drive** (dirt), **Soft Clip** |
| **BANDS** | Above, Below, Speed and Solo for each band · Low Split, High Split, Floor, Link |
| **BENT** | eight circuit bends; BEND down = the stock compressor |

- **The displays:** in the **amber** zone quiet sound is lifted, in the **green** zone loud sound is squashed. The **cyan line**
  is the level going in, the **orange dot** the level coming out, the number is the dB being added or taken.
  **Drag the left half** of a display to move the lift, **the right half** to move the squash.
- **Start with Depth at 20 to 40 %.** 100 % is the full effect and meant to be too much.
- **Up lifts noise too.** Raise **Floor** if hiss or room comes up between the hits.
- **Time** scales every attack and release: low is crunchy, high is smooth.
- **Soft Clip** rounds off what the squash throws up, so the output stays under full scale.

Bends: Swap (the kick squashes the treble), Flip (loud goes quiet, quiet goes loud), Swim (the splits drift), Drool (long
tails), Gurgle, Starve, Mid Wire, BEND.

## Programs

21: Over The Top, Just A Lick, Drum Slap, Break Fryer, Bass Squash, Sub Stays Put, Reese Chewer, Vocal Up Front, Lead Glass,
Pad Bloom, Only The Lift, Only The Push, Half And Half, Mix Bus Shine, Tape Deck Party, Deep Fryer, and five "Bent:" ones.

## Install

Copy `GreasyCratez - VST - Otterz` into a folder named `VST2 Plugins` on a drive of the MPC. It needs **MPC OS 3.10.1 or
later** and Preferences > Enhancements (Beta) > **Enable Enhancements** and **External Plugin Support**.

**MPC Sample** (firmware 1.4.0 or later, Custom Plug-In Support on): runs as a Knob FX. Knobs: Depth, Time, Mix.
With SHIFT: Upward, Downward, Drive.

## State of this version (0.1.0)

- **Tested on an MPC Key 61.** CPU: about 2 % of one core of a PC; the MPC's own figure has not been measured.
- The split points are 88 Hz and 2.5 kHz. Thresholds, ratios and times are our settings from commonly used values, not
  compared side by side with any other compressor.
- Drums come out about as loud as they went in. **A steady loud pad comes out up to 13 dB quieter**, because all of it is over
  the squash point: use Out Gain, or less Down. Quiet input is lifted by up to about 17 dB: that is the effect.
- At Mix 0, or Depth 0 with the gains at 0, the level is unchanged to within 0.02 dB.

## Build

`python tools/build_all.py` inside Akai's MPC Plugin SDK (`plugins/Otterz`).

## Changes

- **0.1.0** (2026-12-23): first public release.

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
