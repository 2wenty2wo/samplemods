# Tubez

![Tubez](docs/screenshots/tubez.png)

A **passive tube equalizer** for Akai MPC standalones, by GreasyCratez: the blue-grey rack unit of the 1950s with its few big
knobs, and its mid-range companion one page further. It does not do surgery. It makes a kick fat and a vocal airy with one
turn, and it is hard to make it sound bad.

Independent work: not made, endorsed or checked by any hardware maker. The code, the artwork and the programs are ours.

## The controls

Four Q-Link columns, read top to bottom through both rack units. The lower unit is the same on both pages.

| Page | Column 1 | Column 2 | Column 3 | Column 4 |
|---|---|---|---|---|
| **EQ** | Low Boost, Low Cut, Low Freq, Drive | High Boost, Bandwidth, High Freq, Mix | High Cut, Cut Freq, Output, EQ In | Works On, Match |
| **MIDS** | Low Peak, its Freq, Drive | Mid Dip, its Freq, Mix | High Peak, its Freq, EQ In | Works On, Match |
| **BENT** | Ring, Sag, Bias, Wander | Micro, Hum, Caps, Bend | | |

- **Low Boost and Low Cut together** is the famous trick: they do not cancel. The lows stay up and a gentle dip opens just above
  them, so a kick gets weight without mud. Try both at 5 on 60 Hz.
- **High Boost** has a **Bandwidth**: 0 is a narrow, taller peak, 10 a broad, softer lift. **High Cut** is a separate shelf.
- **MIDS**: two peaks and one dip, for body, mud and bite. All three at 0 takes that unit out of the path.
- **Drive** pushes the tube and the iron. The level stays, the colour grows.
- **Works On**: both sides, only the middle (kick, bass, voice) or only the sides (width). The rest passes untouched.
- **Match** keeps the loudness about where it was, so you judge the tone and not the volume. It is a fixed trim per setting: no pumping.
  Output comes after it and still does exactly what it says; Drive changes the colour, not the match.
- **EQ In** down takes all boosts and cuts out and leaves the tube in, like the switch on such units.
- **The glass** shows the curve the network really makes, Mix included. The dim bars behind it are what comes in.

**BENT** has seven circuit bends and the switch for them: Ring (the low coil rings on), Sag (a tired supply), Bias (a crooked tube), Wander
(loose selector contacts), Micro (a tube that clangs), Hum, Caps (fresh, dry, leaky). BEND down = the stock equalizer.

## Programs

22: Init, Kick Trick, 808 Weight, Snare Crack, Drum Bus Glow, Boom Bap Bottom, Trap Tops, Bass Round, Vocal Air, Vocal Presence,
Dusty Keys, Warm Pad, Sample Cleaner, Lo-Fi Blanket, House Shine, Mix Polish, Wide Air, Centre Weight, and four "Bent:" ones.

## Install

Copy `GreasyCratez - VST - Tubez` into a folder named `VST2 Plugins` on a drive of the MPC. It needs **MPC OS 3.10.1 or
later** and Preferences > Enhancements (Beta) > **Enable Enhancements** and **External Plugin Support**.

**MPC Sample** (firmware 1.4.0 or later; MIDI Config > Dev Enhancements (Beta), then Custom Plug-In Support): runs as a Knob FX.

| | Knob 1 | Knob 2 | Knob 3 |
|---|---|---|---|
| Turn | Low Boost | Low Cut | High Boost |
| With SHIFT | Low Freq | High Freq | Drive |

## State of this version (0.1.0)

- **Tested on the MPC Key 61.** Also automated tests and Akai's host simulator on a PC.
- CPU: about 1.0 to 1.3 % of one core of a PC at 48 kHz, about 2.0 to 2.3 % in the heaviest bent program. CPU load is not measured on an MPC.
- The curves follow the network's published part values within 0.5 dB up to 20 kHz (within 0.25 dB below 10 kHz). Where nothing is
  published (knob tapers, coil losses) the numbers are our reading. `docs/DESIGN.md` lists both.
- The tube and iron are a simple curve set to the published distortion, not a circuit model. No unit was measured or compared by ear.
- Match is worked out for music with a usual balance. A lone bass or a lone hi-hat can end up a few dB louder or quieter.
- Peaks are held just under full scale, unless what comes in is hotter than that.

## Build

`python tools/build_all.py` inside Akai's MPC Plugin SDK (`plugins/Tubez`).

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
