# Randomizer FX

![Randomizer FX](docs/screenshots/randomizer-fx.png)

An effect that mixes itself: the sibling of Randomizer. Press **Randomize** (the orb) and up to ten of 24 small effect
blocks are picked, ordered, wired (Chain, Pairs or Web), blended into each other and fed back (Melt).

For Akai MPC standalones (MPC OS 3.10.1 or later; Preferences > Enhancements (Beta) > Enable Enhancements and External
Plugin Support). On an MPC Sample (firmware 1.4.0 or later; MIDI Config > Dev Enhancements (Beta) > Custom Plug-In
Support) it runs as Knob FX: Blend, Melt, Mix; shift: Style, Roll, Slots.

**Status:** version 0.1.0. Tested on the MPC Key 61 (MPC OS 3.11.0.12). CPU load on an MPC is not measured. Not tried on an MPC Sample.

## Blocks
Granular, Stutter, Tape Age, Skip, Looper, Chorus, Flanger, Pitch, Drive, Fold, Crush, Wah, Ring Mod, Tremolo, Vibrato,
Phaser, Reverb, Filter, Rotary, Delay, Reverse, Formant, EQ Tilt, Ducker. Each has Amount, Character and Inject.

## Controls
- **Randomize / Mutate / Undo (16) / Recall / Shuffle Order**. Style steers the dice: Any, Chill, Dub, Broken,
  Underwater, Metal, Space, Rhythm, Lo-Fi, Chaos.
- **Slots** (0..10, also the lit rail under the jars): how many jars are in the pot. A jar: drag it, or double tap for the list.
- **Keep** Blocks / Order / Blend / Rhythm / Space.
- **HEAVY** shows when a hand-made set is over the CPU budget. The dice never pick such a set.
- Time blocks follow the MPC tempo (Rhythm). The level is held near the input's (slow make-up, never past full scale).
- The whole idea is parameters (Seed + jars), so projects and MPC presets bring it back. Undo history is not saved.
- 35 programs: Init, 30 ideas, 4 "Bent:". BENT page last.

## Limits
- Crush aliases on purpose. Ring Mod on chords is clangy by nature (it tops out at 55 % wet).
- Pitch is a time-domain shifter: within 2 cents on a note and on the low note of a Cm9, but chords get some splice roughness.
- Knobs and keys are read once every 32 samples; the audio is the same at any block size.

All DSP and drawings are our own (skin drawing code adapted from Randomizer).

## Install

Copy `GreasyCratez - VST - Randomizer FX` into a `VST2 Plugins` folder on a drive. MPC OS 3.10.1 or later, with Preferences >
Enhancements (Beta) > Enable Enhancements and External Plugin Support. On an MPC Sample (firmware 1.4.0 or
later; MIDI Config > Dev Enhancements (Beta) > Custom Plug-In Support) it runs as Knob FX, installed through the microSD card.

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
