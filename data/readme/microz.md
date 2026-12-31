# Microz

![Microz](docs/screenshots/microz.png)

A monophonic analogue-style guitar and bass synthesizer pedal, as an insert effect for Akai MPC standalone hardware, by
GreasyCratez.

**Status:** 0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12). Not tried on an MPC Sample or in the MPC desktop software.

## What it does

Play one note at a time into it.

- **Voices:** Sub Octave (one octave down), Guitar (the input through the filter), Octave (one up), Square Wave (hard
  clipped, follows your picking).
- **Attack Delay:** fades every new note in; high settings sound bowed.
- **Filter sweep:** a playing level above **Trigger** jumps the filter to **Start Freq**; it glides to **Stop Freq** at
  **Rate**. **Resonance** sharpens it. **Retrig** can fire it in time with the MPC instead.
- **Voicing:** Guitar or Bass (violet or green pedal; bass uses lower ranges).
- **Also:** Gain (input trimmer), Tracking (Clean or Raw), Dry, Level, Width (mono-safe), Curve, and a BENT page.

## Pages

1. **SYNTH:** the pedal (ten sliders and a footswitch) and a second box with four Q-Link columns.
2. **MORE:** the sweep drawn from Start to Stop, with Width, Curve, Voicing and Tracking.
3. **BENT:** eight circuit bends; with Bend off they do nothing.

33 programs (program 1 is `Init`).

## MPC Sample (Knob FX)

Knobs: **Start, Stop, Rate**. Shift knobs: **Sub, Square, Reso**. The plugin needs firmware v1.4.0 or later there (MIDI
Config, Dev Enhancements (Beta), Custom Plug-In Support), installed through the MPC Sample's microSD card in SD Card Access
mode.

## Standalone MPC

Needs MPC OS 3.10.1 or later with External plugins enabled: Preferences, Enhancements (Beta), Enable Enhancements and
External Plugin Support. Copy the `GreasyCratez - VST - Microz` folder into a `VST2 Plugins` folder on a drive.

## CPU and limits

- Under 1 % of one PC core with everything on (offline test); not measured on an MPC.
- Monophonic: chords confuse the octave tracking.
- Very low notes take about three cycles to lock.
- No desktop build. Levels and ranges were set by measurement.

## Build

```
python tools/build_all.py      DSP tests, skin, native + arm32 + arm64, host_sim, zip
python tools/demos.py          five demo WAVs in build/demos/
```

The 3D pictures are baked into `tools/chassis*/` (Blender is only needed to change them: `python tools/stomp3d/bake.py`,
also with `--page=bass` and `--page=more`). `src/microz_programs.h` is written by `tools/programs.py`.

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

MIT, see [LICENSE](LICENSE). Fonts under the SIL Open Font License (`tools/fonts/`).
