# Hijackz

![Hijackz](docs/screenshots/hijackz.png)

Your bass takes over an oscillator. A GreasyCratez effect for Akai MPC standalone: the oscillator is hard-synced to the
note you play, can be bent by your signal (linear FM), follows how hard you play, and runs an eight-step sequence at the
MPC's tempo. Clean lows can stay underneath.

**Status:** version 0.2.0. Tested on the MPC Key 61 (MPC OS 3.11.0.12). CPU load on an MPC is not measured. Not tried on an MPC Sample. The sound is our own design.

Needs MPC OS 3.10.1 or later, with Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support.
Runs as an insert effect; on an MPC Sample as Knob FX (firmware v1.4.0 or later; MIDI Config > Dev Enhancements (Beta),
then Custom Plug-In Support).

## Controls

| Control | What it does |
|---|---|
| Frequency | 25 Hz to 1.6 kHz. With Sync on it changes the tone, not the note |
| Wave | triangle, saw, square, narrow pulse, morphing |
| Env Amount | how far your playing pushes the pitch up (up to 4 octaves) |
| FM Amount | your signal bends the oscillator: rasp up high, a cardboard flap down low |
| Drive | into a soft clipper. Lamp: green = signal, amber = working, red = clipping |
| Mix | your signal against the oscillator (full right = only the oscillator) |
| Sync | the oscillator restarts with every cycle of your note |
| Tracking | Steady (default): on chords and rough sound the oscillator locks to the lowest strong note instead of breaking up. Wild: the raw sync |
| Output | level |
| Foot switch | effect on / off (off = your input, 26 samples late) |
| Low Keep | clean lows under 60 to 320 Hz (default 137 Hz); 0 = off |
| Filter, Resonance | a low-pass after the oscillator |
| Snap | Frequency in semitones |
| Second Osc, Second Level | another oscillator an interval away |
| LFO Rate, Amount, Shape, Sync | pitch LFO, free or in tempo |
| MOVE page | Sequence on, Step Rate, Steps 1 to 8 (+-24 semitones), Glide, Hold, Tail |
| BENT page | Drift, Stairs, Ring Bleed, Starve, Sync Skip, Self FM, Chatter, Bend (off = not in the sound) |

**Hold** keeps the oscillator droning after you stop playing. Turn Hold off (or Engage off) to stop it; a program pick
or project load also lets it go.

The oscillator's loudness follows your playing and closes when you stop. Below about -47 dBFS the gate stays shut.

Knob FX (MPC Sample): Frequency, Env Amount, Mix; shift: Wave, FM Amount, Drive.

## Limits

One note at a time: on a chord, Steady sings its lowest strong note; Wild lets the chord confuse the sync. Drums have no
note, so they still come out rough. The sync is made for bass and melody notes (tested B0 to C5).

## Install

Copy `GreasyCratez - VST - Hijackz` into a `VST2 Plugins` folder on a drive. MPC OS 3.10.1 or later, with Preferences >
Enhancements (Beta) > Enable Enhancements and External Plugin Support. On an MPC Sample (firmware 1.4.0 or
later; MIDI Config > Dev Enhancements (Beta) > Custom Plug-In Support) it runs as Knob FX, installed through the microSD card.

## Build

`python tools/build_all.py` (the baked skin is checked in; `python tools/stomp3d/bake.py` and `--page=move` need Blender).
MIT licence. Fonts: Montserrat, Barlow, Titillium Web, Sedgwick Ave (SIL OFL, licences in tools/fonts).

## Changes

- 0.2.0: first release.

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
