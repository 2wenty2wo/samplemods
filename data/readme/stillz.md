# Stillz

![Stillz](docs/screenshots/stillz.png)

A pedal that holds a sound still. Play a chord and it stays, as long as you like, while you play on top. The held sound can slide
into the next chord, stack up, fade in slowly, and run through one of eleven effects. For standalone Akai MPCs, and as Knob FX on
the MPC Sample. An independent design with our own code and artwork; not made or endorsed by any hardware maker.

Status: 0.1.0, the first public release. Tested on an MPC Key 61 (MPC OS 3.11.0.12). Not tried on an MPC Sample.

## Install

Copy the folder `GreasyCratez - VST - Stillz/` into a `VST2 Plugins` folder on a drive. The MPC needs **MPC OS 3.10.1 or later**
and External plugins switched on (Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support).

**MPC Sample:** Stillz runs as Knob FX (firmware v1.4.0 or later; MIDI Config > Dev Enhancements (Beta), then Custom Plug-In
Support), installed through the MPC Sample's microSD card in SD Card Access mode.

## Controls on the pedal

| Control | What it does |
|---|---|
| DRY / EFFECT | Level of your playing and of the held sound, up to +3 dB |
| ATTACK / DECAY | How slowly the held sound comes in (to 5 s) and dies away (to 20 s, fully up: endless) |
| THRESHOLD | How hard a note must be to be caught. Up = softer notes too |
| LAYER | How much of the older held sounds stays when a new one is caught |
| GLISS | How slowly one held sound slides into the next, to 5 s |
| RATE / DEPTH | The two knobs of the effect. The words by the dial say what they do; the window shows it in its own unit |
| Dial | Detune, Echo, Delay, Flange, Phase, Mod, Rotary, Trem 1, Trem 2, Pitch, Filter |
| MODE | Steps through the five modes |
| EFFECT | The effect on or off |
| BYPASS | Hold on or off (Freeze). Off, only your playing comes through, untouched |

| Mode | What BYPASS does | Lights |
|---|---|---|
| Moment | On: holds what is sounding now. Off: lets go | MOMENT |
| Sustain | On: every new note is held until you switch off | MOMENT + LATCH |
| Auto | On: every new note is held and dies away by DECAY | AUTO |
| Latch | On: holds what is sounding now and keeps it. GRAB takes a new one | LATCH |
| Live FX | No holding: the effect works on your playing | all three |

## EXP page

| Control | What it does |
|---|---|
| Expression | The expression pedal. Automate it or turn it |
| Exp Does | Effect: turns RATE up (at Pitch: one octave up). Morph: moves seven knobs to their TOE places |
| Toe ... | Where Attack, Decay, Threshold, Layer, Gliss, Rate and Depth are at 100 % |
| Low Cut, Width, Level | Low end out of the held sound; stereo width; output level |
| Clock | Takes a new hold on every 1/16 to 2 bars of the MPC's tempo |
| Freeze, Grab, Lock | Same as BYPASS; take a new hold now; keep this one, ignore new notes |

**BENT** page (does nothing until BEND is up): **Drift** (notes float), **Stretch** (chords turn to bells), **Rot** (holes in the
sound), **Stick** (hangs and jumps), **Crush** (few steps), **Bleed** (the held sound eats its own effect), **Read** ALL / ODD /
HIGH, **BEND**.

## Pages and Q-Links (columns)

| Page | Column 1 | Column 2 | Column 3 | Column 4 |
|---|---|---|---|---|
| PEDAL | Attack, Decay, Layer, Gliss | Dry, Effect, Threshold, Mode | Type, Rate, Depth, FX On | Freeze |
| EXP | Expression, Exp Does, Toe Rate, Toe Depth | Toe Attack, Toe Decay, Toe Layer, Toe Gliss | Toe Thresh, Low Cut, Width, Level | Clock, Freeze, Grab, Lock |
| BENT | Drift, Stretch, Rot, Stick | Crush, Bleed, Read, Bend | | |

## Programs

Init, Every Note Stays, Glass Organ, Chord Glide, Bowed Air, Layer Cake, Hold The Chord, Foot Down, Piano Pedal, Square Heart, Slow Breath, Octave Below, Fifth Above, Closed Door, Jet Stream, Pad From Drums, Eighth Note Stills, New Chord Every Bar, Quarter Slides, Bass Shadow, Live Detune, Live Rotary, Live Whammy, Exp Opens Up, Bent: Bell Tower, Bent: Stuck Motor, Bent: Moth Eaten, Bent: Eats Itself.

## MPC Sample (Knob FX)

| | Knob 1 | Knob 2 | Knob 3 |
|---|---|---|---|
| Knobs | Decay | Gliss | Effect |
| Shift | Attack | Type | Dry |

## CPU and memory

About 1 % of one PC core, 2 % in the worst case we could make. Not measured on an MPC. Skin pictures: about 34 MB unpacked.

## Not implemented and limits

- The BYPASS switch latches. Touch has no press-and-hold here; automate Freeze for short holds.
- No send and return jacks. For the held sound alone, turn DRY down.
- One toe setting per project or program, not one per effect.
- Two notes less than about 40 Hz apart lean on each other by a few cents while they are held.

## Tests

`python tools/build_all.py` builds and tests everything (about two minutes).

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

MIT, Copyright (c) 2026 GreasyCratez. Font licences are in `tools/fonts/`.
