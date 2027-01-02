# Mammothz

![Mammothz](docs/screenshots/mammothz.png)

A six-voice polyphonic synthesizer with three oscillators per voice, a mixer that drives, and a four-pole ladder filter.
By GreasyCratez. Version 0.1.0. MIT licence.

**Status: 0.1.0, tested on an MPC Key 61.** The CPU load on the MPC has not been measured.

Our own code, artwork and programs. It has not been compared with any hardware.

## Playing
- Three oscillators: 16', 8', 4', 2'; triangle, saw and pulse, alone or together; pulse width; 2-to-1 hard sync; oscillator 3 can be a low-frequency source.
- Mixer: the three oscillators and pink noise. Above 4 to 5 it starts to round off; near 10 the oscillators beat against each other.
- Filter: cutoff, emphasis (oscillates a little past 7), contour amount, keyboard tracking off, 1/3, 2/3 or full.
- Two ADSR contours with return to zero, unconditional, keyboard follow and release switches.
- Per-voice modulation (oscillator 3 and the filter contour) to pitch, pulse width and filter; one LFO with seven destinations.
- Poly (four ways of handing out voices) or mono with 1 to 6 voices stacked; glide; chord memory; arpeggiator.
- Ours: velocity to filter and level, vintage drift, pan spread, arpeggiator in time with the MPC, chorus, delay, reverb.
- 64 programs. Choose with the arrows beside the name or the MPC's program list.

Chord memory: hold a chord and set CHORD MEMORY to PLAY, or set BUILD, play notes one at a time, then PLAY.

## Pages
MAMMOTHZ (program keypad, 18 lamps: voice by oscillator, mixer, filter, main controls), OSC, CONTOURS, MOD (voice modulation and LFO), PLAY, FX.
Each column is one Q-Link column.

Keypad: type a program number (1 to 64), then ENTER. A = next, B = back, C = clear what you typed. ENTER alone brings the
stored program back. On OSC, each waveform key switches one wave on or off; the Q-Link steps through all combinations.

## Installing
Copy `GreasyCratez - VST - Mammothz` into a `VST2 Plugins` folder on a drive. The MPC needs MPC OS 3.10.1
or later, with Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support. It is an instrument, so
it does not run on the MPC Sample.

## CPU
On the build PC, six voices with everything on use about 1.8 to 2.7 % of one core. The load on the MPC has not been measured.

## Not in it
Foot pedals and control voltage, keyboard output, storing program sequences, the sequencer.

## Building
`python tools/build_all.py` (programs, tests, native, arm32, arm64, skin, checks). Skin art: `tools/panel_paint.py`,
`tools/render_plates.py` (Blender), `tools/make_skin.py`.

## Changes

- 0.1.0: first public release.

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
