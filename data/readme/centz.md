# Centz

![Centz](docs/screenshots/centz.png)

Two voices a few cents apart, one up and one down, each with a long delay, for the MPC.

**Status:** 0.1.0. Tested on the MPC Key 61 (MPC OS 3.11.0.12).

## Controls

- **Mix** (0 = the input, untouched), **Pitch A** 0 to +50 cents, **Pitch B** 0 to -50 cents, **Pitch Mix** A to B.
- **Delay A**, **Delay B** 0 to 3 s; with **Sync** on, note values up to 2 bars (6 s limit). **Feedback** 0 to 100 %. **Tone**: right of noon boosts highs, left boosts lows.
- **Depth** (100 % swings both shifts from 0 to twice their setting), **Rate/Sens**, **Mod**: the envelope lowers the shift, an LFO moves it, or the envelope raises it.
- **Flex** doubles both shifts and glides. **Retrigger** restarts the LFO. **Output**, **Engage**.
- **MORE**: Width, Bass Mono (low notes stay in the middle, unshifted; default about 150 Hz), LFO Shape, Ping, Tails, Kill Dry.
- **BENT**: Clock, Drunk, Address, Blind, Rot, Surge, Warble, and the Bend switch (off = exactly the stock sound).

35 programs, 4 of them bent; 30 parameters. Knob FX on the MPC Sample: Pitch A, Pitch B, Mix; shift Delay A, Delay B, Depth.

## How it differs from our other plugins

Doublez shifts and delays up to 60 ms with no LFO or envelope on the pitch. Widez is a chorus of moving delay lines with
no pitch shift. Tritopz is a three-voice chorus. Choruz is a chorus / flanger. Centz is two fixed micro shifts with delays
up to seconds, feedback and a modulated shift.

## Not there

Tap tempo (the delays follow the MPC tempo with Sync), live preset lamps beyond the first, pedal preset slots, MIDI,
expression input, momentary footswitches, buffer / relay bypass, separate note-value controls. The wet voice is about
9 to 13 ms late at zero delay; the dry sound is not.

## Installing

MPC OS 3.10.1 or later, with External plugins enabled (Preferences > Enhancements (Beta) > Enable Enhancements and
External Plugin Support). Copy `GreasyCratez - VST - Centz` into a `VST2 Plugins` folder on a drive. On an MPC Sample
(firmware 1.4.0 or later) it runs as Knob FX: see the SDK's `docs/knob-fx.md`.

## Levels

Send Return is all wet (Kill Dry) for a send, so on an insert it reads about 2.5 dB lower on bass and drums.

## CPU

About 0.7 % of one desktop core with everything on. Not measured on an MPC.

## Building

`python tools/build_all.py`. The 3D pages are baked with `python tools/stomp3d/bake.py` and `--page=more` (needs Blender).
Tests: `python tools/run_tests.py`; demos: `--demo`, then `python tools/spectro.py`.

## Changes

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

MIT, Copyright (c) 2026 GreasyCratez. Original DSP and artwork. Fonts under the SIL Open Font License, in `tools/fonts/`.
