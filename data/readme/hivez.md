# Hivez

![Hivez](docs/screenshots/hivez.png)

A **tuned comb bank with a morph pad** for Akai MPC standalones, by GreasyCratez. Eight combs ring whatever you feed
them: drums turn into pitched percussion, voices into chords, noise into bells and metal drones. The code, numbers and drawings are our own.

## How it differs from Combz and Resonz

Combz has five combs on a chord list; Resonz has up to 32 resonators spread between two frequencies. Hivez gives each of
**eight combs its own interval, level and decay**, has a **continuous Polarity** (full series to odd harmonics an octave
down), a **grain stage** in front, **upward and downward levelling** behind, and **four complete sounds on a morph pad**
with 12 self-moving paths and a step sequence.

## Look

A full software panel: grey-blue surround, charcoal panels, thin rules, one red.
MAIN has the stack of comb ridges (it follows Pitch; Decay does not reshape it), bar rows of the eight combs, the morph
pad and four Q-Link columns. COMBS and STEPS are draggable bars, four to a column. MORPH has ROLL and STORE at the
pad's corners. Pages: MAIN, COMBS, STEPS, MORPH, MORE, BENT. Engage and Hold are on MORE.

## Controls

- **Pitch** 20 Hz to 8 kHz (Hz and note), **Glide**, **Root** (Knob, or a note: the knob then picks the octave),
  **Octave**, **Polarity**, **Chord** (adds a chord to the eight intervals).
- **Combs**: Interval (-48 to +48 semitones, with cents), Level, Decay (50 ms to 5 s). **Decay** on the front trims all
  eight (x 1/16 to x 16, kept within 50 ms to 5 s). A comb above 12 kHz drops by octaves.
- **Grit** and **Spray**: 24 ms grains read from up to 100 ms back. **Flatten** and **Time**: lifts the quiet, holds down
  the loud (up to +30 dB, closed below about -70 dB).
- **Morph pad**: in the middle you hear your knobs. Towards the rim the corners A B C D take over (combs, Polarity, Grit,
  Spray, Flatten, Time; the pitch is shared); **on the rim those knobs are not heard**. **Store** puts what you hear into
  a corner, **Dice** rolls a corner, **Lock** keeps rows from the dice. **Drift** pulls the puck along one of 12 paths at
  **Rate** (free or synced, **Reverse**).
- **Steps** (2 to 8) with a root offset each, at a tempo division.
- **Width** (0 = mono-compatible centre), **Low Cut**, **Hold** (input shut, the ring goes on), **Engage**, **Tails**,
  **Mix**, **Level**.
- **BENT**: Swap, Drag, Stuck Comb, Crossed, Grit Jam, Starve, Bleed; nothing happens until BEND is up.

Corners are saved with the project. Picking another program loads that program's corners (stored ones are replaced).

No MIDI (an MPC effect gets none): Root, Chord and Steps set the pitch instead.

31 programs, 4 of them bent. **MPC Sample (Knob FX)**: Pitch / Decay / Mix, SHIFT: Polarity / Flatten / Morph X.

## Install

Copy `GreasyCratez - VST - Hivez` into a `VST2 Plugins` folder on a drive of the MPC. Needs **MPC OS 3.10.1 or later**
with **Preferences -> Enhancements (Beta) -> Enable Enhancements and External Plugin Support** on. It is an effect, so
it also runs on the **MPC Sample** as Knob FX (firmware 1.4.0 or later; MIDI Config -> Dev Enhancements (Beta) ->
Custom Plug-In Support), installed through the microSD card in SD Card Access mode.

## Status

0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12). CPU load on the MPC is not measured. Not tried on an MPC Sample. No desktop build made.
On one PC core: 1.0 to 2.0 % for the worst of the 31 programs.

Build: `python tools/build_all.py`. Tests: `python tools/run_tests.py`. MIT, (c) 2026 GreasyCratez.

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
