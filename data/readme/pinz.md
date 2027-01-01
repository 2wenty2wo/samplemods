# Pinz

![Pinz](docs/screenshots/pinz.png)

A mono synth for Akai MPC standalone hardware, by GreasyCratez, that you patch with pins on a board of 16 sources by 16
destinations. It is inspired by the small pin-matrix synths of about 1970: hardwood case, cream panel, coloured knobs and pin board. The name, the artwork, the sounds and the
code are our own.

**Status:** 0.1.1. Tested on the MPC Key 61 (MPC OS 3.11.0.12). It has not been compared with any original.

## What is in it

- 256 holes, each empty or with a white (usual), red (exact) or green (weak) pin. Pins in one column add up.
- Three oscillators (sine and ramp; square and triangle; square and triangle down to slow speeds), noise, ring modulator,
  diode-ladder filter that oscillates, trapezoid envelope that can loop by itself, spring, two outputs, a two-way stick.
- One note at a time. KEYS: Normal (oscillators follow the keys in tune) or Matrix (only through pins).
- A 16 step sequencer, started by a held key or by the MPC's transport.
- 64 programs: 16 basses, 14 leads, 8 keys and pads, 6 sequences, 4 keyboard-through-pins, 16 that play themselves.

## Pages

PINZ: the whole board (tap a corner to open it), the main knobs, three spare pins that choose the pin colour and
the red attack button. MTX 1-4 (under PINZ): 8 by 8 holes; tap a hole to put
in or pull the chosen pin, or use the Pin Row, Pin Column and Put Pin Q-Links. SOURCES and KEYBOARD: oscillators, tuning,
inputs, keys. SHAPE: filter, trapezoid, spring. OUT: outputs, stick and touch pad (the stick works through its pins, rows 15 and 16: every program has them, usually
left/right to pitch and up/down to the filter; pull them and it does nothing). SEQUENCE and STEPS 13.
Each block of up to four controls is one column of Q-Links.

## Install

Needs MPC OS 3.10.1 or later, with External plugins enabled (Preferences, Enhancements (Beta), Enable Enhancements and
External Plugin Support). Copy the `GreasyCratez - VST - Pinz` folder into a `VST2 Plugins` folder on a drive.
This is an instrument: it does not run on the MPC Sample.

## Limits

- CPU: the dearest program takes about 2.3 % of one core of the development PC. A board with all 256 pins in takes about
  8 %. Nothing has been measured on an MPC.
- There is no live audio input. The two input rows carry the keyboard, a feed of the output, hum or clicks instead.
- The programs that play themselves sound as soon as they are picked, with no key.
- One drawn pin needs one parameter, so the plugin has 385 parameters; load time on an MPC is not measured.

## Build

`python tools/build_all.py` (DSP tests, native, skin, arm32, arm64, host tests). `--render` paints and bakes the plates
again (Blender). Code: MIT. Fonts: SIL OFL (`tools/fonts/`).

## Changes

- 0.1.1: first public release. The stick now does something in every program (before, 62 of 64 had no pin in its rows); Joystick Siren pinned to
  the oscillator it uses. At its centre the stick leaves the sound as it was. A project saved with 0.1.0 keeps its own pins: pick the program again.
- 0.1.0: first version, not published.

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

MIT (see [LICENSE](LICENSE)). Copyright (c) 2026 GreasyCratez.
