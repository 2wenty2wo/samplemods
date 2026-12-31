# Dotz

![Dotz](docs/screenshots/dotz.png)

A live granular echo for the MPC with a chance around every knob. It keeps the last five seconds of what you play and
throws grains of it back: choose how often, how long, how far back and at what pitch, then let the dice wander round each.

**Status:** 0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12). CPU load on the MPC is not measured. Not tried on an MPC Sample.

## Controls

- **Rate** grains a second (0 to 20, bottom = no new grains). With **Sync** on: 1/2, 1/3, 1/4, 1/8, 1/12, 1/16, 1/24 of the MPC tempo (120 if none).
- **Size** 10 ms to 1 s. **Time** how far back, 0 to 5 s. **Pitch** -2 to +2 octaves.
- **Chance** (Rate, Size, Time, Pitch): how far each grain may wander from the knob. On the face one Chance knob shows the depth the **dice button** points at (lamps: cyan Rate, green Size, yellow Time, red Pitch).
- Toggles: **Direction** forward / random / reverse; **Pitch Mode** smooth (catches at the octaves; chance is at most a semitone) / octaves / semitones; **Envelope** percussive / smooth / swell.
- **Space** up to noon pans the grains; past noon reverb fades in too.
- **Hold** freezes the memory; Time then picks how much of it is used. **Mix**, **On**.
- **MORE** page: Steps (semitones or fifths), Spread, Feedback, Tone, Scale for semitone chance, Duck, Dry Verb, Mono Out (random grain volume instead of panning), Level.
- **BENT** page: Dice Stuck, Holes, Jam, Latch, No Env, Double, Self, and the Bend switch (off = exactly the stock sound).

29 programs, 4 of them bent (and 34 parameters). Knob FX on the MPC Sample: Rate, Size, Pitch; shift Time, Space, Mix.

## Not there

Tap tempo (the clock follows the MPC), preset slots, MIDI, expression input and its morph, a momentary hold, a
tails-on bypass (On off cuts the grains), the mono-input and bypass-type menu options.

Pitched-up grains read copies of the memory that are low-passed as it is recorded, so they do not fold back
(measured: at least 62 dB down at +7, +12 and +24 semitones). Tones that would land above about 19-20 kHz are
removed rather than folded. A Latch slip above +24 semitones (bent) can fold a little.

## Installing

MPC OS 3.10.1 or later, with External plugins enabled (Preferences > Enhancements (Beta) > Enable Enhancements and
External Plugin Support). Copy `GreasyCratez - VST - Dotz` into a `VST2 Plugins` folder on a drive. On an MPC Sample
(firmware 1.4.0 or later) it runs as Knob FX: see the SDK's `docs/knob-fx.md`.

## CPU

About 2.6 % of one desktop core with 18 grains, reverb and every extra (best of 5, the PC fully busy). The memory and
its copies take about 10 MB an instance at 44.1 / 48 kHz. Not measured on an MPC.

## Building

`python tools/build_all.py`. The 3D pages are baked separately with `python tools/stomp3d/bake.py` and
`--page=more` (needs Blender). Tests: `python tools/run_tests.py`; demos: `--demo`, then `python tools/spectro.py`.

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
