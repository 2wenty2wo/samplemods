# EQ-4

A simple, readable 4-band parametric EQ for Akai MPC standalone, in a comic
pop-art MAG-style skin. Free and open source (MIT).

![EQ-4 on the MPC screen](docs/screenshots/eq-4.png)

## Features

- Four minimum-phase RBJ biquad bands: **Low-Shelf**, **2x Mid Bell**,
  **High-Shelf**. Each band: On/Off, Freq 20 Hz-20 kHz, Gain +/-15 dB,
  Q 0.1-18.
- **HPF** 24 dB/oct, 20-1000 Hz, with On/Off, before the bands.
- **Output** +/-24 dB and a transparent **Bypass**.
- Everything on one page: big Gain/Freq/Q knobs per band, HPF and Output
  on the right. No curve display, by design.
- Q-Link banks per band: bank 1 = LOW, bank 2 = MID 1, bank 3 = MID 2,
  bank 4 = HIGH (Gain/Freq/Q/On-Off in each).
- 6 presets: Flat, Vocal, Drum Bus, Bass Clean, Air, Comic POW.
- Zero latency, low CPU, no oversampling, no M/S mode.
- As an effect it also runs on the MPC Sample as Knob FX (firmware
  v1.4.0 or later), with a 3 + 3 knob mapping declared in `plugin.json`.

Version 1.1.9, uid `DEQ4`, manufacturer Underdog.

## Install (MPC standalone)

Requirements: MPC OS **3.10.1 or later**, with **Enable Enhancements**
and **External Plugin Support** turned on (Preferences -> Enhancements).
Back up your projects before installing external plugins.

1. Download `EQ-4-1.1.9-mpc-sdk.zip` from the Releases page and unzip it.
2. Copy the `Underdog - VST - EQ-4` folder into a `VST2 Plugins` folder
   at the root of your SD card / USB drive (create it if needed). Remove
   any old `Dee - VST - EQ-4` folder first.
3. Insert the card/drive and restart the MPC.
4. Add it on a track: Insert FX -> External Plugins -> Underdog -> EQ-4.
5. After updating the plugin, remove it from the track and add it again
   (or restart the MPC), otherwise the MPC may keep the old version.

You can also install it from the
[Open MPC catalog](https://open-mpc.github.io/) once listed there.

## Build from source

EQ-4 is built with Akai's
[MPC Plugin Builder SDK](https://github.com/inmusic-software/mpc-plugin-builder-sdk)
(MIT). Clone the SDK, copy this repository into its `plugins/EQ-4`
folder, then from the SDK root:

```sh
python3 tools/build.py plugins/EQ-4
```

That produces the `Underdog - VST - EQ-4` folder (arm32 + arm64) under
`plugins/EQ-4/build/`. Skin art: `art.py`; skin layout: `make_skin.py`.
The parameter order and uid `DEQ4` are permanent: append new parameters
only, never reorder.

## Tested

Developed and checked on an MPC One+ (standalone) during December 2026,
plus the SDK host simulator, strict validator and UI preview. The exact
MPC OS version used for the hardware check is not recorded here yet, so
this release is listed without a `tested.json` claim.

## License

MIT - see [LICENSE](LICENSE). The panel artwork in `skins/` is part of
this project and covered by the same license.

EQ-4 is an independent community plugin. It is not made by, endorsed by,
or affiliated with Akai Professional or inMusic. "MPC" is a trademark of
its owner; the name is used here only to say what the plugin runs on.
