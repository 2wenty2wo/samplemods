# Charonz

![Charonz](docs/screenshots/charonz.png)

A pocket two-voice sequencer synth with five moons of clock, by GreasyCratez. An instrument for Akai MPC standalone hardware.

Status: Tested on the MPC Key 61 (MPC OS 3.11.0.12).

## Play it

1. Put the folder in `VST2 Plugins` on a drive (MPC OS 3.10.1 or later; Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support).
2. Pick a program and press Play on the MPC (or the Play key on the BOARD page). 31 programs run by themselves; "Hand Played" waits for keys.
3. Stopped, the keys play both voices. MPC notes 36-39 are pads 1-4.

## Pages

- **BOARD**: the box with its knobs, switches, pads, lamps and patch cords, and a deck in four Q-Link columns.
- **SEQ**: both four-step sequences, turn-round keys, clock, pads.
- **PATCH**: eight inputs against Io, Europa, Titan, Oberon, Triton, Step Invert, Threshold and Touch.
- **VOICE**: the two voices, envelope, mix.
- **FX**: reverb with shimmer, pattern delay, echo, loop.

## What it does

- Spread: right of noon divides the clock across the five moons; left of noon the patterns change at random; noon locks them.
- Width: noon is narrow pulses; each way widens the moons one after another.
- Inputs without a cord follow their normal: each voice is gated by its own step pulse.
- Step knobs fully right: a random note.
- Voice modes: Classic, Wavetable (32 tables made by the plugin), Reed (voice 1) or Percussion (voice 2).
- Intensity fully right (or Loop): the echo repeats for ever. Stop, All Notes Off or Loop off ends it.
- Below that, every factory program is under -60 dBFS 10 s after the last key or the transport stops (tests/test.py tails).
- Test limits: a wave-position (Voice) or Drive move makes a bigger step than usual, but no bigger than the same sound standing still at some position of the knob.
- Lamps show the moons and the steps.

## Left out

- No audio input (voice 1's third mode is an oscillator), no CV or MIDI out.

## Build

`python tools/build_all.py`. Tests: `python tests/test.py`, `python tests/qlinks.py`, `python tools/level.py --check`.

## CPU

About 2 % of one desktop PC core in the heaviest program tested. No CPU figure from an MPC. Instrument only: it does not run on the MPC Sample.

## Changes

- 0.1.1: factory preset volumes evened out, so this plugin matches the other GreasyCratez instruments. Saved projects keep their volume. Tested on the MPC Key 61 (MPC OS 3.11.0.12).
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

MIT, see [LICENSE](LICENSE). Fonts are under the SIL Open Font License (see tools/fonts).
