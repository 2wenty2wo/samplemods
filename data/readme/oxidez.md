# Oxidez

![Oxidez](docs/screenshots/oxidez.png)

A lo-fi tape effect with seven touch modes and a four-track looper, for standalone Akai MPCs (and Knob FX on the MPC
Sample). It is modelled on a pedal of the same kind; the name, words, drawings and code are our own.

**Status:** 0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12). Not tried on an MPC Sample or in the MPC desktop software.

## What it does

Signal: input > looper and touch mode > reverb (if before) > noise > wow, flutter, crinkle, dropouts, broken machine,
tape stop, crushed cassette > low-pass and high-pass > compressor or tape saturation > reverb (if after) > mix.
The dry signal never goes through any of it.

- **Wow and flutter** are random, not sine waves. **Dropouts** snag and catch up, **Crinkle** bites out short pieces.
  Left and right each do their own.
- **Noise**: hiss on the left of the knob, crackle on the right, both in the middle. **Noise Lvl** sets how much.
  At the default the plugin makes a quiet hiss with no input.
- **Reverb**: middle is off, left is before the tape, right is after. **Decay** goes from a spring to endless.

## The seven touch modes (Mode, then TOUCH)

| Mode | T1 | T2 | TOUCH |
|---|---|---|---|
| Carousel | chord | direction and volume | record, release to hear; again replaces; two quick presses erase |
| Brake | stop time | start time | hold to stop |
| Junker | depth | chaos | on / off |
| Stutter | division of a beat | loop or resample | hold to repeat (MPC tempo) |
| Crush | crush rate | bits | on / off |
| Rust | how much each pass keeps | speed and direction | record, release to hear, press again to overdub and rot |
| Gaps | loss | blur | on / off (adds latency only while on; dry stays in step) |

TOUCH is a switch you press on and press off, not a momentary footswitch.

## Pages

- **PEDAL**: the pedal and its deck. The four knobs on the pedal change with the page: tap a coloured sign, or the white
  button. The Q-Links always reach everything.
- **MORE**: speeds, Decay, Reso, Trim, Compressor or Tape, Drift, Duck, Low Keep.
- **LOOPER**: four stereo tracks: Record, Volume, Speed (0.5x to 2x, five scales), Reverse, Erase, Loop Sync.
  Each track holds 20 s of tape: 20 s recorded at normal speed, 40 s at half speed, 10 s at double.
  **Loops are not saved with the project.**
- **BENT**: seven faults with a Bend switch: flat roller, lifting splice, crooked head, slipping belt, lost bias,
  print-through, dead erase head.

33 programs, four of them bent. MPC Sample Knob FX: Wow, Low-pass, Mix; shift Flutter, Dropouts, Reverb.

## Left out

The sine-wave synth (an effect gets no notes), MIDI control, CV, the pedal's own preset slots, tap tempo (the MPC's
tempo is used).

## Install

MPC OS 3.10.1 or later, with External plugins enabled (Preferences > Enhancements (Beta) > Enable Enhancements and
External Plugin Support). Copy the folder `GreasyCratez - VST - Oxidez` into `VST2 Plugins` on a drive. On the MPC
Sample (firmware 1.4.0 or later; MIDI Config > Dev Enhancements (Beta) > Custom Plug-In Support) it goes on the microSD
card in SD Card Access mode.

## Cost

About 35 MB of memory at 48 kHz, taken once. On the PC used to build it: about 1.3 % of one core at the default and
2.3 % in the worst case. Not measured on an MPC.

## Build

`python tools/build_all.py`. The 3D pages are baked with `python tools/stomp3d/bake.py` (also `--page=more`,
`--page=looper`), which needs Blender; the results are in `tools/chassis*/`. MIT licence.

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
