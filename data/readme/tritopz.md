# Tritopz

![Tritopz](docs/screenshots/tritopz.png)

Three choruses a third of a turn apart, a detuner and a swirl, for the MPC.

**Status:** 0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12). CPU load on the MPC is not measured. Not tried on an MPC Sample.

## Controls

- **Mix**, one knob with two halves: left of noon **Chorus** 0 to 99, noon **Vibrato** (wet only), right of noon **Chorale** 99 down to 0.
- **Rate** 0.1 to 20 Hz; with **Clock** on Sync, note values from 4 bars to 1/32 of the MPC tempo (120 if none).
- **Left, Center, Right**: how deep each voice moves. **Off** removes the voice; a side with no voice stays dry.
- **Detune** up to 40 cents, down on the left, up on the right. **Offset** moves the right one by up to 4 cents, **Det Mix** is its own level.
- **Delay** 0.39 to 200 ms (the three lines are 0.68, 1 and 1.42 times this, the left and right capped at 200). **Tone**: right of noon cuts highs, left cuts lows.
- **Swirl** (right footswitch): a phaser on the effect, or a frequency shifter (**Swirl Type**). **On** (left footswitch).
- **MORE**: Mix Env and Rate Env (follow your playing), Sync, Swirl Type, Voicing (General, Synth, Guitar, Bass), Low Keep, Grit, Width, Retrigger, Kill Dry, Tails, On.
- **BENT**: Stuck Clk, Collapse, Leak, Slip, Lock, Compander, Feed, and the Bend switch (off = exactly the stock sound).

31 programs, 4 of them bent; 32 parameters. Knob FX on the MPC Sample: Mix, Rate, Detune; shift Left, Center, Right.

The voices leave the lowest notes (under about 120 Hz) alone, so bass does not vanish in mono.

## Not there

Preset slots, MIDI, expression input and its morph, tap tempo (the clock follows the MPC), momentary
footswitches, bypass modes (buffer / relay). At Mix 0 the detuner still sounds if Det Mix is up, as its level
is separate.

## Installing

MPC OS 3.10.1 or later, with External plugins enabled (Preferences > Enhancements (Beta) > Enable Enhancements and
External Plugin Support). Copy `GreasyCratez - VST - Tritopz` into a `VST2 Plugins` folder on a drive. On an MPC Sample
(firmware 1.4.0 or later) it runs as Knob FX: see the SDK's `docs/knob-fx.md`.

## CPU

About 1 % of one desktop core with everything on (best of 5, other sessions running). Not measured on an MPC.

## Building

`python tools/build_all.py`. The 3D pages are baked separately with `python tools/stomp3d/bake.py` and `--page=more`
(needs Blender). Tests: `python tools/run_tests.py`; demos: `--demo`, then `python tools/spectro.py`.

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

MIT, Copyright (c) 2026 GreasyCratez. Original DSP and artwork. Fonts under the SIL Open Font License, in `tools/fonts/`.
