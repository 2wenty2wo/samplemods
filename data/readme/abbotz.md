# Abbotz

![Abbotz](docs/screenshots/abbotz.png)

An echo and a room that sing to each other. A stereo delay (1 ms to 10 s) and a reverb feed one another, the result is
sung through vowel formant filters (a small choir: A E I O U, low and high voices), and one big Macro knob pushes many
controls at once. Modelled on the controls of a small choir-echo pedal; it has not been compared with one.

**Status:** 0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12). Not tried on an MPC Sample or in the MPC desktop software.

## Using it

- **Time** (1 ms to 10 s, or note values with Sync), **Feedback** (echo repeats and room length; past about 85 % it
  keeps going on its own, bounded), **Balance** (room only ... delay only), **Reverse**, **Ping Pong**.
- **Voice** (how much goes through the vowels), **Vowel** (morphs A E I O U), **Character** (low / both / high voices),
  **Glide** (left: steps between vowels; right: slides). **Auto Vowel** picks a new vowel at each new attack.
- **Fluctuate**: each new phrase jumps the delay time and holds it (range: **Fluct Range**).
- **Grind** (drive with more lows and highs), **Decay** (fewer bits, crackle that stops when you stop), **Mod**,
  **Low Cut / High Cut** (both closed = almost silent), **Pre-delay** or **Pre Half**, **Grains** (octave and fifth).
- **Mix**: noon is both, equal power. **Mix Mode: Input** keeps your sound full and sets how much enters the effect.
- **Macro**: set a depth for each control on the MACRO page, and a level at which Reverse, Grains, Auto Vowel or
  Fluctuate flip. **Macro Hold** raises the Macro while it is on and lets it fall when off, over **Ramp** (20 ms to
  20 s). The knobs themselves never move. Macro at zero is exactly your patch.
- Ours: **Duck**, **Width**, **Freeze**, **Wet Level**, **Tails** (ringing on after Engage off).
- **BENT** page: Shuffle, Sour, Drag, Stuck Rev, No Room, Howl, Invert, and the Bend switch (off = the stock sound).

29 programs (4 bent). Knob FX on the MPC Sample: Time, Voice, Mix; shift Feedback, Vowel, Macro.

## Not there

Macro set-up by holding a button and turning, the Macro knob's "past the end" overshoot, on-board preset morphing,
tap tempo (the MPC tempo is used with Sync), expression, CV and MIDI.

## How it differs from our others

Mantraz is a desk delay with a filter and a valve; Vowelz is a voice synthesizer. Abbotz puts vowels on an echo and
reverb of your audio, moved by your attacks, with a macro.

## Installing

MPC OS 3.10.1 or later, with External plugins enabled (Preferences > Enhancements (Beta) > Enable Enhancements and
External Plugin Support). Copy `GreasyCratez - VST - Abbotz` into a `VST2 Plugins` folder on a drive. On an MPC Sample
(firmware 1.4.0 or later) it runs as Knob FX: see the SDK's `docs/knob-fx.md`.

## CPU and memory

About 2 % of one desktop core (best of 5, PC busy). About 10 MB an instance. No MPC CPU figure is claimed.

## Building

`python tools/build_all.py`. The 3D pages are baked separately: `python tools/stomp3d/bake.py`, then with
`--page=more`, `--page=keys`, `--page=macro` (needs Blender). Tests: `python tools/run_tests.py`; demos: `--demo`,
then `python tools/spectro.py`.

MIT, (c) 2026 GreasyCratez. Fonts: OFL (tools/fonts).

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
