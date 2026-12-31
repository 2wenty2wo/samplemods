# Notchz FX 0.1.0

![Notchz FX](docs/screenshots/notchz-fx.png)

The filter of Notchz as a stereo effect for Akai MPC standalones, by GreasyCratez. One control sweeps it from
low-pass, through a notch, to high-pass. The name, code and programs are our own, and it uses no samples.

## What is in it

- A 12 dB/oct filter with Sweep (low-pass, notch, high-pass), a Band-Pass switch and Overload.
- An envelope that follows the input's level, or starts on each hit, moving cutoff and Sweep.
- An LFO (triangle, saw, square, steps, drift), free or in time with the MPC, with a left / right offset.
- Drive, low and high, chorus, echo in time with the MPC, reverb, dry / wet Mix.
- 32 programs.

## Install

1. Use MPC OS 3.10.1 or later. Turn on Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support.
2. Copy the folder `GreasyCratez - VST - Notchz FX` into a folder called `VST2 Plugins` on a drive of the MPC.
3. Restart the MPC.

**MPC Sample** (firmware 1.4.0 or later): it runs as Knob FX. Turn on MIDI Config > Dev Enhancements (Beta), then
Custom Plug-In Support, and copy it to the microSD card in SD Card Access mode. Knobs: Cutoff, Resonance, Notch.
SHIFT knobs: Envelope Amount, LFO Amount, Mix.

## Status

Tested on an MPC Key 61 (MPC OS 3.11.0.12). Not tried on an MPC Sample or a 64-bit MPC; CPU on the MPC is not measured.

## Build

`python tools/build_all.py`. The panel plates are made separately: `python tools/panel_paint.py`, then
`blender -b -P tools/render_plates.py -- PANEL LFO FX switches`.

## Changes

- **0.1.0**: the filter, envelope, LFO, effects and 32 programs.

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

MIT, Copyright (c) 2026 GreasyCratez. Fonts: Linux Biolinum and Titillium Web, SIL Open Font License (`tools/fonts/`).
