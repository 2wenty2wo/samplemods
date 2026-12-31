# GreasyCratez Reelz

![Reelz](docs/screenshots/reelz.png)

Reelz is a stereo tape machine effect for standalone MPC and MPC Sample. It processes the audio on a track: it is not an instrument. Start with Mixdown, then push Drive.

Status: 0.3.0, tested on the MPC Key 61 (MPC OS 3.11.0.12). The built-in tests pass on a PC. CPU load on the MPC has not been measured (about 4 % of one core per block in the PC host test).

## The three Q-Link columns

- **Transport**: Wow (slow pitch drift), Flutter (fast shake), Hiss (all three off unless you turn them up), and Mix.
- **Recorder**: Deck (Master, Studio, Cassette, or Bypass for the electronics colour with no tape), Calibration, Drive and Headroom (how hard the deck is hit before it distorts; Low is the dirtiest).
- **Print**: Bias (positive is brightest, negative darkest and denser), Enhance (adds a sweetened, lifted copy of the clean input beside the tape), Width and output Level.

Calibration, from most open to most compressed: Open, Punch, Thick, Crush. Deck and Bias do not change the Enhance path; Calibration does.

Eight programs. On the MPC Sample, Knob FX: Deck, Drive, Mix; with SHIFT: Calibration, Bias, Enhance.

## Design

A digital effect in the style of a passive tape simulator. All code, coefficients, names and artwork are original; no hardware was measured or matched.

## Install

Copy the folder `GreasyCratez - VST - Reelz` into a `VST2 Plugins` folder on a drive. The MPC needs **MPC OS 3.10.1 or later** and External plugins switched on (Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support). It is in the effects list as an insert.

**MPC Sample:** Reelz runs as Knob FX (firmware v1.4.0 or later; MIDI Config > Dev Enhancements (Beta), then Custom Plug-In Support), installed through the MPC Sample's microSD card in SD Card Access mode.

## Build

`python tools/build_all.py` in this folder (inside the MPC Plugin SDK's `plugins/`). The baked artwork is included. To redraw it: `python tools/desk_wood.py --out tools/chassis`, `python tools/face_paint.py`, then Blender 5.1 with `-b -P tools/render_pedal.py`.

## Changes

- **0.3.0** (2026-12-28) First public release: stereo tape effect with three decks and a tape bypass, four calibrations, wow, flutter, hiss, parallel Enhance and eight programs.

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

MIT, Copyright (c) 2026 GreasyCratez. Font licences are in `tools/fonts/`.
