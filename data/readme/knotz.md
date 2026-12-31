# Knotz

![Knotz](docs/screenshots/knotz.png)

A looper you can cut and splice while it runs: record, overdub, replace, insert, multiply, stutter-paste and undo,
plus a second play head with its own pitch, direction, stutter and drift. MPC effect by GreasyCratez.

**Status: 0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12).** Not tried on an MPC Sample or in the MPC desktop software.
It is our own design. It was not compared with any pedal and no claim is made that it sounds like one.

## Using it
- **PEDAL** page: the pedal's knobs, keys and footswitches all work; the panel beside it has the same controls in the
  four Q-Link columns. The lamps show which loop function is running.
- **Init** records one bar from the first sound it hears (Auto), then loops it under your playing.
- Function buttons are toggles: press to start, press again to end. One runs at a time; starting another ends the first.
- **Quantise** Off / Step (1/16) / Bar (4 beats) from the MPC tempo. A function that waits says `WAIT: ...`.
- **Undo** steps back through up to 32 edits. When the 80 s history runs over old audio, those steps go and the
  Undo Steps window says `OLD GONE`.
- **Scroll** looks back through what was written, in parts of the loop; **Keep** adopts what you hear.
- **HEAD** page: A, B and C each keep their own Head Pitch (+-24 semitones, with Glide), Reverse, Stutter, Drift and Feed.
- **Loops are not saved with the project.** Settings are; a loaded project never starts recording by itself.
- Latency 0.

## How it differs from Loopsy and Snipz
Loopsy layers one loop (up to eight layers). Snipz slices what it records into tracks. Knotz edits one loop as a list
of pieces: edits change the loop's length, undo is exact, you can scroll back in time, and a second head reads the same rope.

## MPC Sample (Knob FX)
Main: Dry / Loop, Decay, Head Mix. Shift: Head Pitch, Stutter, Low Cut. There are no buttons on a Sample: **Auto** records
the first bar by itself, then the six knobs work on that loop. To take a new loop, load the effect again.

## Levels, as measured
- Loop alone: +0.05 dB against what was recorded. New playing over the loop at noon: +0.94 dB.
- Init sets Dry / Loop to `Dry +56` so a loop of the bar you are still playing adds about +0.9 dB rather than doubling.
- A short stutter repeats one hit, so its average can be higher than the input (+5.7 dB rms on a 1/16 drum slice);
  its peaks stay below the input (-1.6 dB).
- "Far Side" and "Loop Forward" turn your playing down (about -2.4 and -2.9 dB before anything is looped).
- Dry plus loop is bent over before full scale.

## Not included
Substitute, stacking, trigger/start and pause functions, hold-to-run, MIDI, expression pedal, modulation and auto-follow,
endless reverse, saving loops.

## Needs
Akai MPC standalone with MPC OS 3.10.1 or later and External plugins on (Preferences > Enhancements (Beta) > Enable
Enhancements and External Plugin Support). MPC Sample: firmware 1.4.0 or later, Custom Plug-In Support, installed via
the microSD card. Memory about 17 MB per instance. CPU about 1 % of one desktop core in the worst case; not measured on an MPC.

## Building
`python tools/build_all.py` (engine tests: `python tools/run_tests.py`; front panel and demos: `--demo`). MIT.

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
