# HelheimElderVerb

![HelheimElderVerb](docs/screenshots/helheimelderverb.png)

A **studio reverb with twenty modes and three eras** for Akai MPC standalones, by GreasyCratez. Halls, plates, rooms, chambers, spaces,
gated and reverse shapes, with three keys that change how old it sounds.

Modelled on the published features of a well-known style of studio reverb plugin. Independent work: not made, endorsed or checked by its
maker. No recording, impulse response, code, artwork or program name of theirs was used.

## The pages

Q-Links are columns, read top to bottom, left to right. The twenty modes are keys down the left, under a drawing of the
mode's shape (a picture, not a measurement).

| Page | Column 1 | Column 2 | Column 3 | Column 4 |
|---|---|---|---|---|
| **REVERB** | Mix, Mode, Predelay, Predelay Sync | Decay, Size, Colour (era keys) | Attack, Early Diff, Late Diff, Width | Bass Freq, Bass Mult, High Freq, High Shelf |
| **MOD** | Mix, Mode, Predelay, Predelay Sync | Decay, Size, Colour | Mod Rate, Mod Depth | Low Cut, High Cut |
| **BENT** | Stuck, Clock, Bit Rot, Addr Jump | Sag, Leak, Wire, Bend | | |

- **Modes:** Concert Hall, Bright Hall, Plate, Room, Chamber, Random Space, Chorus Space, Ambience, Cathedral, Palace, Chamber 1979,
  Hall 1984, Nonlinear, Gated, Reverse, Huge, Smooth Plate, Smooth Room, Dirty Hall, Dirty Plate.
- **Colour:** *1970s* runs the reverb at half the sample rate, with coarse input and grainy movement. *1980s* is limited to about 15 kHz and
  moves smoothly. *NOW* is full band and clean.
- **Decay** 0.2 to 70 s. In Nonlinear, Gated and Reverse it sets the length of the shape (up to 2.5 s) and there is no feedback; Late Diff,
  Bass and High Shelf act less there, as the tank is not used.
- **Predelay** up to 500 ms, or a note value with **Sync** (up to 2.2 s).
- **BENT:** six circuit bends and Wire (*Flip*, *Hot*). Bend down = the stock reverb, bit for bit.

Changing Mode or Colour fades the reverb out, clears it and fades the new one in; the old tail does not carry over.

## Programs

36, the last three "Bent:". For a send, set Mix to 100 %.

## Install

Copy `GreasyCratez - VST - HelheimElderVerb` into a folder named `VST2 Plugins` on a drive of the MPC. It needs **MPC OS 3.10.1 or later** and
Preferences > Enhancements (Beta) > **Enable Enhancements** and **External Plugin Support**.

**MPC Sample** (firmware 1.4.0 or later; MIDI Config > Dev Enhancements (Beta), then Custom Plug-In Support): runs as a Knob FX.

| | Knob 1 | Knob 2 | Knob 3 |
|---|---|---|---|
| Turn | Decay | Size | Mix |
| SHIFT + turn | PreDly | Era | Mode |

## State of this version (0.1.0)

- Tested on the MPC Key 61 (MPC OS 3.11.0.12). Not tried on an MPC Sample.
- CPU: about 1 to 1.5 % of one core of a PC. Not measured on an MPC. Delay memory about 7 MB.
- Decay time was measured (around 1 kHz, NOW colour, six tank modes, 0.6 to 20 s) within about 10 %. Not measured for the other modes
  or colours.
- Programs are within about 5 dB of each other on a test signal.
- Made for 44.1 and 48 kHz; above 96 kHz the times come out shorter.

## Build

`python tools/build_all.py` inside Akai's MPC Plugin SDK (`plugins/HelheimElderVerb`).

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
