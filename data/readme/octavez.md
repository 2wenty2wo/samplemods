# Octavez

![Octavez](docs/screenshots/octavez.png)

Polyphonic octaves for standalone Akai MPCs (and Knob FX on the MPC Sample): two octaves down, one down, one up and two up,
each on its own fader, from chords, drums or whole samples. Organ-like, with a swell on every note, a resonant low-pass and
detune. Independent work: not made, endorsed or checked by the maker of any other pedal.

**Status:** tested on an MPC Key 61.

## Install

Copy the folder `GreasyCratez - VST - Octavez/` into a `VST2 Plugins` folder on a drive. The MPC needs **MPC OS 3.10.1
or later** and External plugins switched on (Preferences > Enhancements (Beta) > Enable Enhancements and External
Plugin Support).

**MPC Sample:** Octavez runs as Knob FX (firmware v1.4.0 or later; MIDI Config > Dev Enhancements (Beta), then Custom
Plug-In Support), installed through the MPC Sample's microSD card in SD Card Access mode.

## Controls

The **pedal**:

| Control | What it does |
|---|---|
| DRY OUTPUT | Your own sound. On all five mix faders 75 is as loud as the input |
| -2 / -1 OCTAVE, +1 / +2 OCTAVES | The four octave voices |
| DRY FX | Which effects your own sound takes. Tap for the next: off (none), red (Attack), green (Attack and LP Filter), amber (all three) |
| Q | Resonance of the filter, four steps, the lamp brighter with each |
| ATTACK | The octaves swell in, 20 ms to 3 s, each note of a chord by itself |
| LP FILTER | Low-pass on the octaves, 90 Hz to 18 kHz; at the top it is out |
| DETUNE | Doubles the up octaves a few cents sharp and flat |
| Corner knob | Output level; the lamps show it in 6 dB steps |
| STEREO | Mono: both sides share the octaves. Stereo: each side gets its own (about 1.8 times the CPU) |
| BYPASS | On / off. Off = your signal, bit for bit |

**Our additions** on the control deck, beside knobs for the faders: **Width** (spreads the up octaves, mono-safe), **Drive** (warmth on the
octaves), **Tight** (takes rumble out of the down octaves), **Tilt** (up octaves darker or brighter), **Level**.

**BENT** page (nothing happens until BEND is up): Slip (the low octaves lose their place), Cross (bands play at a neighbour's
loudness), Bit Rot (loudness in coarse steps), Regen (output back into the input: octaves of octaves), Bag (the pipes keep
blowing), Xtal (slow converter clock), Stops (the +2 fader plays x4, x3 or x5), BEND.

## Pages and Q-Links (Key 61, columns)

| Page | Column 1 | Column 2 | Column 3 | Column 4 |
|---|---|---|---|---|
| PEDAL | -2, -1, +1, +2 Oct | Dry Output, Attack, LP Filter, Detune | Dry FX, Q, Width, Level | Drive, Tight, Tilt, Engage |
| BENT | Slip, Cross, Bit Rot, Regen | Bag, Xtal, Stops, Bend | | |

Stereo is a touch control (left footswitch).

## Programs

Init, Sunday Organ, Sub Floor, Twelve Strings, Slow Tide, Ghost Choir, Dub Pressure, Glass Toy, Deep Kit, Roller Rink, Vowel
Pedal, Bass Double, Cathedral Dust, Bent: Leaky Bag, Bent: Wrong Stops, Bent: Stairwell, Bent: Broken Reeds.

## MPC Sample Knob FX

| | Knob 1 | Knob 2 | Knob 3 |
|---|---|---|---|
| Knobs | -1 Oct | +1 Oct | Dry |
| Shift | +2 Oct | Filter | Detune |

It starts as **Init**: your sound with one octave below and one above, engaged, filter open.

## CPU, latency, memory

Measured on a Windows PC, not on an MPC: 1.2 to 2.5 % of one core per program, 2.8 % for the heaviest (Deep Kit, Stereo on).
Your dry sound has no delay (unless DRY FX and ATTACK are both on). The octaves speak about 10 to 13 ms after a low note, 5 to 7 ms
at 1 kHz, 2 ms at 3 kHz. Octavez reports 0 latency to the MPC, so the dry sound stays on the grid.

## Honest limits

- The octaves up are cleanest on single notes and simple chords. On dense four-note chords +2 gets grainy.
- On very low notes (around A1) the up octaves keep some of the input's own harmonics.
- Drum hits are softened: the octaves of a snare arrive about 18 ms late in energy. That is why Dry is up in most programs.
- The fader laws, filter range, voicing and detune amounts are our own choices, not measurements of any hardware. No
  preset slots: use the MPC's own.

Measurements and sources: `docs/DESIGN.md`.

## Build

    python tools/build_all.py          tests, skin, native + arm32 + arm64, host_sim, zip
    python tools/stomp3d/bake.py       re-bake the 3D page (needs Blender)

Fonts: Montserrat, Barlow Semi Condensed, Sedgwick Ave (SIL Open Font License, texts in `tools/fonts/`). Code: MIT.

## Changes

- **0.1.0** (2026-12-23): first public release.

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

MIT, (c) 2026 GreasyCratez. See `LICENSE`.
