# Minnowz

![Minnowz](docs/screenshots/minnowz.png)

What you just played comes back as a shoal. An echo and micro-loop effect for the MPC that keeps the last 32 seconds,
listens for your attacks and answers with your own notes: up to 32 small loops that repeat, glide, strum, step round or
splash about.

**Status:** 0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12). CPU load on the MPC is not measured. Not tried on an MPC Sample.

## The six algorithms (Mode)

| Mode | What it does |
|---|---|
| Shoal | a cloud of short repeats of what you just played; Octave 0.5x to 4x, Spread in semitones |
| Glint | the same cloud, speeds dealt from an octave set in fixed rotation; Humanise lets other intervals in |
| Tide | every loop sweeps in pitch: Rise, Fall, Up Oct, Split; Sweep time 1.34 to 8 s; Swell Spread |
| Wake | waits until you stop, then strums the notes back, oldest first |
| Eddy | an arpeggio of your notes in playing order, through an octave set; runs on for 5 s |
| Splash | random note, random octave, about half reversed |

The names on the panel change with the mode (Voices / Strings / Overlap, Stagger / Strum / Step, Decay / Repeats ...).
In Eddy and Splash, Decay is not used: a step rings for as long as Overlap says.

## Controls

- **MAIN:** six mode tabs across the top, the shoal picture (Voices = how many fish, Length = the loop bar, Stagger =
  the gap, Decay = the fade, the mode's line under them) with four Playback keys below it, and four Q-Link columns.
  Loops: Voices, Length, Stagger, Decay. Texture: Mode, Playback, Octaves, Glide. Memory: Refresh, Reverb, Sync, Freeze.
  Output: Width, Clarity, Mix, Output (Level).
- **LISTEN:** Sense, Depth, Target (Character, Length, Spread, Density, Decay), Invert / Freeze, Sync, On, Spread.
- **TONE:** Filter, Rate (the loops' sample rate: lower is slower, lower and duller), Pitch, Level / Wobble, Tremolo, Width.
- **BENT:** Deaf, Shuffle, Drag, Stuck, Duck Flip, Holes, Self and the Bend switch (off = exactly the stock sound).

**Refresh** clears the shoal when an attack is louder than it (or Off). **Clarity** ducks the loops under your playing
in four bands. **Sync** turns Length and Stagger into note values of the MPC tempo (120 if none).

## Programs and Knob FX

35 programs (4 bent), 35 parameters. MPC Sample Knob FX: Length, Voices, Mix; shift Decay, Octaves, Refresh.

## How this differs from our Loomz and Dotz

Loomz keeps one second and weaves it again; Dotz throws single grains from five seconds with dice on each. Neither
listens to you. Minnowz finds your attacks, cuts the memory into your own notes and answers with them (strum, arpeggio,
random replay), clears itself on a new loud attack and ducks under your playing.

## Not there

Separate settings per mode (one shared set), in/out meters, tap tempo, MIDI, preset slots. The loops are not saved with the project.

## Installing

MPC OS 3.10.1 or later, with External plugins enabled (Preferences > Enhancements (Beta) > Enable Enhancements and
External Plugin Support). Copy `GreasyCratez - VST - Minnowz` into a `VST2 Plugins` folder on a drive. On an MPC Sample
(firmware 1.4.0 or later: MIDI Config > Dev Enhancements (Beta), then Custom Plug-In Support; install through the
microSD card in SD Card Access mode) it runs as Knob FX: see the SDK's `docs/knob-fx.md`.

## CPU and memory

About 2.8 % of one desktop core with 32 voices at 4x, reverb and Clarity (best of 5; another build was running on the
PC). Not measured on an MPC. The memory and its band-limited copies take 32 MB an instance at 44.1 / 48 kHz (64 MB at
96 kHz).

## Building

`python tools/build_all.py`. The 3D plates are baked with `python tools/make_skin.py --render` (Blender 5.1; needed only
after a change in `tools/panel/`). Tests: `python tools/run_tests.py`; demos: `--demo`, then `python tools/spectro.py`.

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
