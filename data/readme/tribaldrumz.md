# GreasyCratez Tribal Drumz 0.2.0

![Tribal Drumz](docs/screenshots/tribal-drumz.png)

Eleven-part drum synth • sixteen step keys • a grid of all parts • 64 patterns • motion sequences on every knob

The red twin of Tribalz: a small silver groove box that makes drums from scratch. Press PLAY, tap keys on and off, and turn knobs while it runs.

## What is in it

- **Four percussion synths.** Sine or triangle from 20 Hz to 12 kHz, bent by one of six modulators (saw, square, triangle, S & H, noise,
  envelope) that run from a slow 0.1 Hz up to 5 kHz. Kicks, snares, toms, bells, zaps and things without a name.
- **Two noise parts** (white, pink, metal, crackle) whose Decay counts in steps, so they stay in time.
- **Closed hat, open hat, crash and hand clap**, four flavours each, all calculated on the spot. The hats cut each other off, and so do crash and clap.
- **Accent**: a part of its own that lifts everything on its steps.
- **Ring 1** (synth 1 x synth 2), **Cross** (synth 2 bends synth 1; synth 2's Level says how hard) and **Ring 2** (synth 4 x the noise parts).
- **Low Boost** on every part: more weight first, then dirt.
- **A stereo delay** whose sides feed each other: free, moved by its own motion sequence, or in steps.
- **All eight knobs work on all ten sounds**, modulation included, and every one of them can be recorded as a motion sequence.
- **Level, pitch, roll and chance for each step**, on sixteen faders over the sixteen keys.
- **Each part has its own length**, 1 to 64 steps. Sixteenths, thirty-seconds or triplets. Swing 50 to 75 %.
- **64 patterns** in four banks: 32 ready to play, 32 empty. **Song**: up to 64 places, each a pattern, how often, and a tuning offset.
- **Record** by playing the pads while it runs, or step by step (REC while it stands still).
- It follows the MPC's transport, or starts by hand on the MPC's tempo or its own.

## Start here

1. Press **PLAY** on the panel, or start the MPC.
2. Tap a **Part Select** key: you hear the part, and the sixteen keys show its steps.
3. Tap some of the keys 1 to 16.
4. Turn **Pitch** and **Mod Depth**.
5. Press **REC**, turn Pitch again, press REC again: the knob now moves by itself.
6. Turn the big dial for the next pattern.

## Pages

| Key | Page |
|---|---|
| F1 | **PANEL**: everything for the chosen part, and the Part Select keys |
| F2 | **STEPS**: sixteen faders for any step value or motion of the chosen part |
| F3 | **GRID 1**: synths and noise, sixteen steps each |
| F4 | **GRID 2**: hats, crash, clap, accent |
| F5 | **SONG** |
| F6 | **MIX**: level, pan and mute of every part, delay, tuning, Raw |

The Q-Links are columns, like the knobs. On the STEPS and SONG pages they are rows of four, like the faders.

**Part Select** lies like the MPC's pads: key 1 is at the bottom left. The last six keys are Accent, Solo, Ring 1, Cross, Ring 2 and Mute (while Mute
is lit, the part keys mute). The knobs follow the pad you hit, or stay (dial: MIDI, Knobs).

**Shift**, then a key: 1 to 4 length of all parts, 5 to 7 step size, 8 swing, 9 move the part, 10 copy, 11 clear motion, 12 clear part, 13 paste,
14 random part, 15 undo, 16 take the pattern back as it was last written. **WRITE** keeps your changes in the pattern; press it twice, or pick
another place with the dial or a Pattern Set key first. The project saves everything either way.

**The dial** turns the lit row of the lit column: PATTERN (pattern, tempo, step level, step pitch, step record), SONG, GLOBAL (metronome, sound,
start, protect, follow) and MIDI (notes, channel, velocity, knobs, first pad). **Sound: Raw** runs the voices at 39 kHz without smoothing.

**MIDI notes**, five ways:

| Notes | What the keys do |
|---|---|
| Pads | From note 36: the ten sounds, accent (hold), solo, ring 1, cross, ring 2, roll (hold). The keys above play the chosen part in tune |
| Classic | The usual drum notes: kick 36, snare 38, clap 39, hats 42 and 46, crash 49 ... |
| Chromatic | The chosen part in semitones, C4 = as its knob says |
| Patterns | Each key picks a pattern |
| Mutes | Each key mutes a part |

## Status (honest)

0.2.0 tested on MPC Key 61 (MPC OS 3.11.0.12) on 2026-12-27.
- PC measurements (`python tools/probe.py`): tuning within 0.1 cent; steps within 0.02 ms of the beat at every block size; 6000 rounds of random keys,
  notes, jumps and loads without a bad sample.
- **Processor**: about 1 % of one PC core. There is no MPC figure yet.
- No real instrument was measured and nothing was sampled. The sound is our own model.
- There is no audio input, so the two input parts of the instrument that inspired it are noise parts here.
- It is an **instrument**, so it does not run on the MPC Sample. No MPE. It cannot send MIDI. There is no special window for the MPC desktop software.

## Patterns (32)

Red Dirt Drive, Tin Can Parade, Basement Engine, Slow Porch, Glass Elevator, Broken Escalator, Cassette Funeral, Copper Wire Bounce,
Fourteen Stairs, Neon Laundromat, Marrow, Paper Lanterns, Sub Station, Ferris Wheel Rust, Cold Brew Shuffle, Thunder Toy, Ant Highway,
Velvet Hammer, Lost Satellite, Market Day, Iron Lung Disco, Five and Dime, Rust Belt Waltz, Hail On A Van, Quiet Machinery, Bull In Bloom,
Switchboard, Dust Devil Trot, Undertow, Triplet Kitchen, Night Shift Crew, Last Bus Out.

## Install

1. Copy the folder `GreasyCratez - VST - Tribal Drumz` into `VST2 Plugins` at the top of an MPC drive.
2. The MPC needs **MPC OS 3.10.1 or later**, with **Preferences → Enhancements (Beta) → Enable Enhancements** and **External Plugin
   Support** switched on.

## Build

```bash
python tools/build_all.py
```

Needs the MPC Plugin SDK two folders up (or `MPC_SDK`), Python with Pillow and NumPy, and zig. Blender is only needed to bake the panels again
(`python tools/bake.py`).

## Changes

- **0.2.0** PADS page (second page of MIX): tap a sound, hit a pad, and the two swap; Reset All; a wait ends after 10 s.
  The map is saved in the project and in `pads.dat`, so a new track starts with your pads. It works with MIDI Notes "Pads"
  only and moves with First Pad; your own sequencer and the screen keys are not remapped.
- **0.1.0** First version, not released.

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

MIT, Copyright (c) 2026 GreasyCratez. All code, pictures and patterns are our own. Fonts: David Libre, Linux Libertine (digits) and Titillium Web
(SIL Open Font License, texts in `tools/fonts`). Not connected to or endorsed by any maker of synthesizers.
