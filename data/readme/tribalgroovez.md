# GreasyCratez Tribal Groovez 0.1.0

![Tribal Groovez](docs/screenshots/tribal-groovez.png)

Groove box: eight drum parts • two mono synths • two accents • sixteen step keys • eleven effects • 64 patterns

The charcoal member of the Tribal family: the Tribal Drumz case and workflow, with synth parts. Press PLAY, tap keys, turn knobs.

## What is in it

- **Drum parts 1, 2, 3, 4, 5A, 5B, 6A, 6B**: 121 drum waves calculated by the plugin (no recordings). 5A cuts 5B and back; so do 6A and 6B.
  Per part: **Wave, Pitch, EG Time, Amp EG** (decay or held), **Level, Pan, Effect**, Roll, Mute.
- **Synth 1 and 2**, one note each: 50 waves (basic, detuned, sync, FM, stacked, chords, voices, noise). **Cutoff, Resonance, EG Int**
  (below 0 the envelope rises), **Drive, Glide** (in steps), EG Time, Amp EG, Level, Pan, Effect, Roll. Gates 1/4 to 64 steps; a note
  that starts while the last still sounds only moves the pitch.
- **Drum Accent and Synth Accent** tracks.
- **One effect per pattern**, on or off per part, two knobs: Reverb, Flanger/Chorus, Phaser, Ring Mod, Pitch Shifter, Compressor, Distortion,
  Decimator, Resonator, Filter, Mod Delay. Then **one cross-fed delay**, free or in steps.
- **Motion**: record knob moves for each part, the effect and the delay.
- **Pitch bend**: the wheel bends both synth parts (Bend Range 0 to 12 st, default 2, on the PADS page); drums ignore it.
- **64 patterns** (34 filled with our own, the rest empty), a **song** of 64 places, level, note, gate, roll and chance per step.
- **Transpose** (-24..+24) moves the synths.
- Silent until you play or start it. Stop, the MPC stopping and All Notes Off end everything.

## Start here

1. Press **PLAY** on the panel, or start the MPC.
2. Tap a **Part Select** key: the sixteen keys show that part's steps.
3. Tap some steps. Turn **Pitch/Glide**, **EG Time**, **Cutoff**.
4. **Keyboard** key: the sixteen keys play the part (synths in notes).

## Pages

| Key | Page |
|---|---|
| F1 | **PANEL**: the chosen part, effect, delay, Part Select |
| F2 | **STEPS**: sixteen faders for level, note, gate, roll, chance and motion |
| F3 | **GRID 1** / **GRID 2**: every part, sixteen steps |
| F4 | **SONG** |
| F5 | **MIX** / **PADS** |

On the dial's **Pattern** rows: Pattern, Tempo, Wave, Gate Time, Note (tap a step key first). MIDI Notes "Pads" from note 36: eight drum
parts, the two synths, drum accent, synth accent, solo, effect, roll, mute; keys above play the chosen part in tune. Other modes: Classic
(usual drum notes), Chromatic, Patterns, Mutes, Transpose.

## Status (honest)

**Status: 0.1.0, tested on an MPC Key 61.** The CPU load on the MPC has not been measured.

- PC checks (`python tools/probe.py`): all pass. Processor about 2.6 % of one PC core with all ten parts, both synth drives, the effect
  and the delay. The load on the MPC has not been measured.
- Chord waves go through one filter together, so they intermodulate a little (more with Drive).
- An **instrument**: it does not run on the MPC Sample. No MPE, no MIDI out, no desktop window layout.
- All sounds, patterns and art are our own.

## Install

1. Copy the folder `GreasyCratez - VST - Tribal Groovez` into `VST2 Plugins` at the top of an MPC drive.
2. The MPC needs **MPC OS 3.10.1 or later**, with **Preferences → Enhancements (Beta) → Enable Enhancements** and **External Plugin Support** on.

## Build

```bash
python tools/build_all.py
```

Needs the MPC Plugin SDK two folders up, Python with Pillow and NumPy, and zig. Blender only to bake the panels again (`python tools/bake.py`).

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

MIT, Copyright (c) 2026 GreasyCratez. Code, waves (`tools/waves.py`, `src/Waves.h`), pictures and patterns are our own. Fonts: David Libre,
Linux Libertine and Titillium Web (SIL Open Font License, texts in `tools/fonts`). Not connected to or endorsed by any maker of instruments.
