# Crystalz

![Crystalz](docs/screenshots/crystalz.png)

A five-voice synth in a clear case for Akai MPC standalone, by GreasyCratez. Inspired by a very rare transparent
keyboard synth of the early 1980s.

Version 0.1.1. Tested on the MPC Key 61 (MPC OS 3.11.0.12). It has not been compared with a real one.

## What it does
- Three digital oscillators a voice with eight shapes (two coarse "complex" waves, three pulses, ramp, triangle, sine),
  LOW / HIGH octave, oscillators 2 and 3 detuned (CHORUSING slow or fast).
- Four-pole low-pass that can self-oscillate, its own envelope; amplifier with its own envelope. One modulation triangle.
- POLY (five voices) or MONO (high note wins, glide). Chromatic transposer, -12 to +12.
- Sequencer, 600 notes, in the MPC's tempo: play it in (MODE: RECORD, play, MODE: PLAY) or enter it step by step
  (RECORD BY: STEPS; REST, TIE, ERASE). Play over it. It is saved with the project.
- Ours: velocity (off by default), stereo width (the mono sum is unchanged; 0 = mono), tempo echo.
- 64 programs. A program changes the sound knobs only; transposer, tuning, sequencer and keyboard gains stay.

## Pages
CRYSTALZ (the whole panel: drag a glass knob, double tap for the big view, tap a switch to step it), OSCILLATORS,
FILTER & AMP, SEQUENCER, PLAY. Page 1's Q-Links: oscillators, filter, amp, main.

## Differs from the original
Transposer range is wider; no touch joystick (use the MPC's bend and mod wheel), footpedal jacks or speaker; step
recording, velocity, width and echo are added. The filter's key follow and several smaller details are guesses. CPU: under 1 % of one PC core with five voices (not measured on an MPC).

## Install
Copy the built folder `GreasyCratez - VST - Crystalz` into a `VST2 Plugins` folder on a drive. MPC OS 3.10.1 or later,
with Preferences -> Enhancements (Beta) -> Enable Enhancements and External Plugin Support. It is an instrument, so it
does not run on the MPC Sample.

## Changes

- 0.1.1: first public release. Factory preset volumes evened out, to match the other GreasyCratez instruments.
- 0.1.0: first version, not published.

## Contact
Found a bug? Open an issue here with the plugin version, your MPC model and MPC OS version.
Anything else: [support@greasy.wtf](mailto:support@greasy.wtf). New releases and announcements:
[Discord](https://greasy.wtf/discord). Made something with it? We love being tagged:
[X @GreasyCratez](https://x.com/GreasyCratez) · [Instagram @greasy.wtf](https://instagram.com/greasy.wtf) ·
[Reddit u/GreasyCratez](https://www.reddit.com/user/GreasyCratez/),
or post it in #show-and-tell on [Discord](https://greasy.wtf/discord).
All GreasyCratez plugins: greasy.wtf/cratez and mpcplug.com.
The plugins are free. [Leave a tip](https://ko-fi.com/greazy).

## Licence
MIT (see [LICENSE](LICENSE)). Copyright (c) 2026 GreasyCratez. Fonts: SIL OFL (`tools/fonts/`).
