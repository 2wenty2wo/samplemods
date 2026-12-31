# Doublez

![Doublez](docs/screenshots/doublez.png)

A **two-voice pitch and delay rack** for Akai MPC standalones, by GreasyCratez, in the spirit of the big studio pitch
boxes of the late 1980s. Out of the box it makes anything wide: one copy a few cents up on the left, one a few cents down
on the right. Five more algorithms are one key away.

Built on the working order of those racks (see [docs/DESIGN.md](docs/DESIGN.md)). Independent work: not made,
endorsed or checked by any hardware maker. No code, samples or presets of theirs are in it; the code, artwork and programs are ours.

## The six algorithms

| Key | What it does | Wheel A / B | Time A / B |
|---|---|---|---|
| **Micro** | The classic wide double. Chords are fine | Detune A / B, up to 50 cents | Delay A / B, 0 to 60 ms |
| **Harmony** | Two voices that stay in your Key and Scale. Play one note at a time | Voice A / B, up to 7 scale steps down or up | Delay A / B, up to 1 s |
| **Shift** | Two free voices. With Feedback each repeat climbs again | Voice A / B, two octaves down to up | Delay A / B, up to 1 s |
| **Crystal** | Slices played backwards at another pitch | Pitch A / B, steps that agree with each other | Slice A / B, 0.1 to 1.4 s |
| **Swept** | Six delays, each swept at its own speed: chorus to metal tubes | Depth / Rate | First / Last delay, 1 to 250 ms |
| **Taps** | 2 to 12 echoes in a rhythm | Taps / Spacing (rush, even, drag) | Length / Smear |

The words in the green windows change with the algorithm, on the panel and on the MPC, so they always say what the knob does now.

## The page

Four Q-Link columns, read top to bottom through both rack units.

| Column | Controls |
|---|---|
| 1 | **Wheel A**, **Time A**, **Feedback**, **Mix** |
| 2 | **Wheel B**, **Time B**, **Tone** (left closes the top, right thins the bottom), **Width** |
| 3 | **Balance** (A to B; in Taps first to last), **Drift** (slow wandering; in Taps **Bands**: every echo rings on a note of the scale), **Convert** (0 clean, up = an older, grainier converter), **Output** |
| 4 | **Algorithm** (the yellow keys), **Key** (the keypad), **Scale**, **Sync** (times as note values; in Swept the Rate) |

**Key and Scale** work in Harmony, and in Taps when Bands is up. The lamp beside KEY says IN USE or IDLE; while idle no key is lit.

**The window** shows every repeat: time runs to the right, the left side stands up, the right side hangs down, and the
height is how loud it is right now. On top: what A and B are doing at this moment and, in Harmony, the note it hears.

**BENT** has eight circuit bends (Clock, Address, Blind, Cross, Rot, Stick, Math, BEND). BEND down = the stock box, bit for bit.

## Programs

20: Init, Vocal Halo, Bass Two Wide, Slap Twins, Third And Fifth, Church Of Two, Lead Section, Octave Shadow, Two Horn Stab,
Spiral Stairs, Glass Stairs, Backwards Rain, Slow Pool, Chrome Tube, Seasick Keys, Ping Pong Dust, Steel Drum Taps, and
three "Bent:" ones.

## Install

Copy `GreasyCratez - VST - Doublez` into a folder named `VST2 Plugins` on a drive of the MPC. It needs **MPC OS 3.10.1 or
later** and Preferences > Enhancements (Beta) > **Enable Enhancements** and **External Plugin Support**.

**MPC Sample** (firmware 1.4.0 or later, Custom Plug-In Support on): runs as a Knob FX.

| | Knob 1 | Knob 2 | Knob 3 |
|---|---|---|---|
| Plain | Pitch (wheel A) | Time (Time A) | Mix |
| SHIFT | Feedback | Algo | Key |

## State of this version (0.1.0)

- **Tested on the MPC Key 61.** The figures below were measured on a PC.
- CPU: the heaviest program takes about 1 % of one core of a PC (2 % while the PC was busy); load is not measured on an MPC. Only the running algorithm costs anything.
- Pitches are within 0.1 cent of what the window says, drum hits come through once, and changing the algorithm does not click.
- **The wet sound is late by nature.** In Micro a hit comes up to 4 ms later than the Delay reads: the voice needs that to find a
  clean place to splice. The dry sound is not delayed and nothing is reported to the MPC.
- **Harmony hears one note at a time.** On chords it picks one of them. Micro is measured clean on chords; how big shifts
  of whole chords sound has not been judged by ear.
- Two loud copies add up, so the mix is rounded off softly above -2 dBFS and stays under 0 (before Output). Mix 0 is the input, bit for bit.
- The words of five knobs change with the algorithm. The panel does that itself; whether the MPC also renews the names beside
  the Q-Links, and the values in those five windows, at once has not been separately checked.
- It has the working order and the published numbers of the original, not its converters or code. What is our own reading is listed in
  [docs/DESIGN.md](docs/DESIGN.md).

## Build

`python tools/build_all.py` inside Akai's MPC Plugin SDK (`plugins/Doublez`).

## Changes

- **0.1.0** (2026-12-25): first public release.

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

MIT, Copyright (c) 2026 GreasyCratez. Fonts: SIL Open Font License (texts in `tools/fonts/`).
