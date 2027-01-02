# Notchz 0.2.0

![Notchz](docs/screenshots/notchz.png)

An eight-voice analog-style synthesizer for Akai MPC standalones, by GreasyCratez. It is built round one gesture: a
two-pole filter that sweeps from low-pass, through a notch, to high-pass on a single control.

The name, code and programs are our own, and it uses no samples. It has not been compared with any hardware.

## What is in it

- Two oscillators. Each mix knob is off in the middle: left for saw, right for pulse. Hard sync, 32' to 4', width 10 to 90 %.
- One two-way Mod knob per oscillator: pitch to the left, pulse width to the right, from the LFO or an envelope.
- A 12 dB/oct filter with Sweep (low-pass, notch, high-pass) and a Band-Pass switch. It never oscillates by itself.
- Two envelopes whose Decay is also the release, until you give Release its own time.
- An LFO (triangle, saw, square, steps, drift), free or in time with the MPC.
- Mono, Legato, Unison, or 2 to 8 voices; Drift makes the voices differ a little.
- Drive, chorus, echo in time with the MPC, reverb.
- A red lamp for each voice.
- 32 programs.

## Install

1. Use MPC OS 3.10.1 or later. Turn on Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support.
2. Copy the folder `GreasyCratez - VST - Notchz` into a folder called `VST2 Plugins` on a drive of the MPC.
3. Restart the MPC.

It is an instrument, so it does not run on the MPC Sample.

## Status

Version 0.2.0, tested on an MPC Key 61. The CPU load on the MPC has not been measured. If it is too heavy, set Voices to 4 or 6.

- No MPE and no BENT page.

## Build

`python tools/build_all.py`. The panel plates are made separately: `python tools/panel_paint.py`, then
`blender -b -P tools/render_plates.py -- PANEL ENV MIX FX PLAY switches knob_big knob_small`.

## Changes

- 0.2.0: first public release.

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
