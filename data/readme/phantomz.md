# Phantomz

![Phantomz](docs/screenshots/phantomz.png)

Six tuned bodies that ring when you play at them. A stereo effect for Akai MPC standalone hardware, by GreasyCratez.

**Status:** 0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12). Not tried on an MPC Sample or in the MPC desktop software.
CPU load on the MPC has not been measured.

## Using it
- Pick a **Model** (Strings, Tubes, Bars), a **Root** and a **Chord**. **Decay** sets how long they ring; all the way up is endless.
- Play drums, keys or samples into it. Short, sharp sounds show the tuning best; long dense ones get muddy.
- **LAYER** swaps the pedal's knobs to their white names (Reverb, Position, Touch 1, Time, Voicing, Touch 2). The Q-Links always reach everything.
- The **plate** strikes all six with no input. **PULSE** plays them in a pattern at the MPC tempo.
- **TOUCH** switches the touch effect on: Mosaic (grains), Tape Ring (looper), Clockwork (drums) or Spiral (rising or falling peaks).
  In Tape Ring: on = record or overdub, off = play, two quick presses = erase.
- MORE page: reverb, exciter, filters and our extras. NOTES page: your own chord. BENT page: eight ways to break it.
- MPC Sample (Knob FX): Root, Decay, Mix; with SHIFT Chord, Tone, Model.

## Not there
No MIDI (the MPC gives effects none), so no note playing, velocity or user scales; no contact mic or mic gain; no preset slots,
CV or expression; the Touch key latches only; bypass does not keep trails.

## Good to know
- A program pick clears the tails and the recorded loop. The loop is not saved with the project.
- CPU: about 1 to 2 % of one PC core; expect several times that on an MPC (not measured).

## Install

Copy the folder `GreasyCratez - VST - Phantomz` into a `VST2 Plugins` folder on a drive. The MPC needs MPC OS 3.10.1 or later, with
Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support on. On the MPC Sample it runs as Knob FX
(firmware 1.4.0 or later; MIDI Config > Dev Enhancements (Beta), then Custom Plug-In Support), installed through the microSD
card in SD Card Access mode.

## Build
`python tools/build_all.py` (skin baking: `python tools/stomp3d/bake.py`, `--page=more`, `--page=notes`, needs Blender).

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

MIT, see [LICENSE](LICENSE). Fonts under the SIL Open Font License (`tools/fonts/`).
