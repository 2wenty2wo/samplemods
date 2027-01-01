# Mantaz

![Mantaz](docs/screenshots/mantaz.png)

A bass chorus with a low split, for Akai MPC standalone (effect). The chorus, vibrato or flanger works only above the
split; the bottom end is left where it was. By GreasyCratez. Version 0.1.0. MIT.

**Status:** 0.1.0. Tested on the MPC Key 61 (MPC OS 3.11.0.12).

## Pages
- **PEDAL**: the pedal (four knobs, lamp, treadle) and four Q-Link columns: Level, Low Filter, Rate, Depth | Split Freq,
  Width, Voices, Shape | Bass, Treble, Vibrato, Flanger | Master, Mix, Sync, Engage.
- **MORE**: Delay, Regen (flanger only), Tone, Grit | Low Level, Stereo (Spread / Split / Mono), X-Over.
- **BENT**: eight bends. They act on the chorus only. Bend off = bit-identical to the clean plugin.

MPC Sample (Knob FX): Level, Rate, Depth; shifted Low Filter, Split, Mix.

## Good to know
- **Split Freq** is the border. **Low Filter** sets how much of what is above it enters the chorus (Cut ... Flat).
- Stereo "Spread" puts the chorus upside down on the right as Width goes up, so a mono sum keeps the whole low end and
  loses only some of the chorus. "Split" gives chorus left, clean right.
- **X-Over** also lifts the low end (about +4 dB at 40-100 Hz), on purpose.
- Sync follows the MPC tempo (4/1 to 1/8); Off uses Rate.
- A safety ceiling rounds off peaks above -2.5 dBFS while Engage is on. Engage off is bit-exact bypass.
- Effects get no MIDI on the MPC; there is no CV or expression input.

## MPC
MPC OS 3.10.1 or later, with External plugins enabled (Preferences > Enhancements (Beta) > Enable Enhancements and
External Plugin Support). MPC Sample: firmware 1.4.0 or later, Custom Plug-In Support, via the microSD card.

## Build
`python tools/build_all.py`. The 3D pages are baked separately (`python tools/stomp3d/bake.py`, and `--page=more`).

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
