# Clankz

![Clankz](docs/screenshots/clankz.png)

A modern metal bass drive for Akai MPC standalone, by GreasyCratez. A clean bass path sits beside a CMOS-style clipper;
a four-band EQ follows, and works with the drive off too.

**Status:** 0.1.0. Tested on the MPC Key 61 (MPC OS 3.11.0.12). The sound is our own design
from a pedal's published behaviour and has not been compared with the original.

Needs MPC OS 3.10.1 or later, with Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support.
Runs as an insert effect; on an MPC Sample as Knob FX (firmware v1.4.0 or later; MIDI Config > Dev Enhancements (Beta),
then Custom Plug-In Support; see the SDK's docs/knob-fx.md).

## Controls

| Control | What it does |
|---|---|
| Master | overall output, also with the drive off |
| Blend | clean against driven |
| Level | volume of the driven path only |
| Drive | how hard the clippers are pushed |
| Bass / Lo Mids / Hi Mids / Treble | +-12 dB: 100 Hz shelf, 250/500/1k peak, 750/1.5k/3k peak, 5 kHz shelf |
| Attack (Cut/Flat/Boost) | treble into the clippers |
| Grunt (Cut/Flat/Boost) | low end into the clippers |
| Distortion, Engage | drive on/off, effect on/off (the two footswitches) |
| Gate, Tight (ours) | gate and low cut on the driven path only |
| MORE page | input trim, clean low-pass, clean phase, Keep Lows, cabinet (off / 8x10 / 4x10 / 1x15) |
| BENT page | seven circuit bends and the Bend switch (off = not in the sound at all) |

Keep Lows (on by default) holds everything under 110 Hz clean whatever Blend says.

Knob FX (MPC Sample): Drive, Blend, Level; shift: Bass, Treble, Grunt.

## Not included

Cabinet loading and desk extras (cabinet loader, DI and ground-lift switches, aux and headphone jacks, USB) are left out; the
cabinet filter here is our own curves. A 26-sample delay (0.6 ms) comes with the oversampling and is not reported to the host.

## Build

`python tools/build_all.py` (the baked skin is checked in; `python tools/stomp3d/bake.py` and `--page=more` need Blender).
MIT licence. Fonts: Montserrat, Barlow, Titillium Web, Sedgwick Ave (SIL OFL, licences in tools/fonts).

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
