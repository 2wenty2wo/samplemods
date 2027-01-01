# GreasyCratez Machinez

![Machinez](docs/screenshots/machinez.png)

**Eight classic drum machines rebuilt as circuits**, for Akai MPC standalones. Pick a kit and the whole panel turns into that
machine. Mix drums from any of them, then run them through ten filters and the boxes people really plug them into.

![Eight faces](docs/screenshots/faces.png)

## Status

- **0.2.0 was tested on an MPC Key 61** (MPC OS 3.11.0.12). The figures here were measured on a PC.
- **No samples and no ROM dumps inside.** Everything is calculated. Where the old machines played memory chips (Seven, Latin,
  Nine's cymbals) the waves are our own, made to the same bit depth and rate, so they are close relatives and not copies.
- Not affiliated with or endorsed by any drum machine maker.

## Requirements & install

- Copy the folder `GreasyCratez - VST - Machinez` into a `VST2 Plugins` folder at the top of an MPC drive.
- **MPC OS 3.10.1 or later**, with **Preferences → Enhancements (Beta) → Enable Enhancements** and **External Plugin Support** on.
- Machinez is an **instrument**: it does **not** run on the MPC Sample.

## The machines

| Kit | Built from | How sure |
|---|---|---|
| Eight | ringing filters, six squares | measured against a published tuning chart and circuit studies |
| Nine | swept oscillators, 6-bit cymbal memory | drums from published descriptions, cymbals our own |
| Six | small ringing filters, six squares | squares and band filters from published values, the rest by family |
| Seven | 8-bit memory at 25 kHz | our own waves |
| Latin | the same, Latin percussion | our own waves |
| Lounge | ringing filters, coil-filtered noise | measured against a published adjustment table |
| Combo | squares, ringing filters | squares, hats and bell from published values, the rest by family |
| Pocket | four squares and noise | hats and clap from a published study, the rest by family |

`tools/measure.py` checks 28 drums for pitch and ring time on every build.

## Playing

Pads A01 to A16 (from C1) play the sixteen drums. A star means the original never had that drum, so it is borrowed from a sibling.

| Pad | Eight | Nine | Six | Seven | Latin | Lounge | Combo | Pocket |
|---|---|---|---|---|---|---|---|---|
| A01 Kick | Bass Drum | Bass Drum | Bass Drum | Bass Drum 1 | Low Conga | Bass Drum | Bass Drum | Bass Drum |
| A02 Rim | Rim Shot | Rim Shot | Rim Shot* | Rim Shot | Mute Hi Conga | Rim Shot | Rim Shot | Rim Shot* |
| A03 Snare | Snare Drum | Snare Drum | Snare Drum | Snare Drum 1 | High Timbale | Snare Drum | Snare Drum | Snare Drum |
| A04 Clap | Hand Clap | Hand Clap | Hand Clap* | Hand Clap | Quijada | Tambourine | Hand Clap | Hand Clap |
| A05 Snare 2 | Snare Tight | Snare Snappy | Snare Dry | Snare Drum 2 | Low Timbale | Metallic Beat | Snare Dry | Snare Thin |
| A06 Tom Low | Low Tom | Low Tom | Low Tom | Low Tom | Low Bongo | Low Conga | Low Tom | Low Tom* |
| A07 Closed Hat | Closed Hat | Closed Hat | Closed Hat | Closed Hat | Cabasa | Hi-Hat | Closed Hat | Closed Hat |
| A08 Tom Mid | Mid Tom | Mid Tom | Mid Tom | Mid Tom | Claves* | Low Bongo | Mid Tom | Mid Tom* |
| A09 Shaker | Maracas | Maracas* | Maracas* | Tambourine | Maracas | Maracas | Maracas | Maracas* |
| A10 Tom High | High Tom | High Tom | High Tom | High Tom | High Bongo | High Bongo | High Tom | High Tom* |
| A11 Open Hat | Open Hat | Open Hat | Open Hat | Open Hat | Long Whistle | Hi-Hat Long | Open Hat | Open Hat |
| A12 Cowbell | Cowbell | Cowbell* | Cowbell* | Cowbell | High Agogo | Cowbell | Cowbell | Cowbell* |
| A13 Conga | Mid Conga | Tom Conga | Mid Conga* | Open Hi Conga* | Open Hi Conga | High Conga | Low Conga | Mid Conga* |
| A14 Crash | Cymbal | Crash | Cymbal | Crash | Star Chime | Cymbal | Cymbal | Cymbal |
| A15 Perc | Claves | Claves* | Claves* | Bass Drum 2 | Low Agogo | Guiro | Claves | Claves* |
| A16 Ride | Cymbal Short | Ride | Cymbal Short | Ride | Short Whistle | Claves | Cymbal Short | Cymbal Short |

- Hit a pad and the MACHINE knobs turn **that** drum.
- **KIT** changes all sixteen drums. **Machine** (or the SOUNDS page) changes one drum only.
- **Upper Keys: Tuned** plays the chosen drum in tune from C3 up. Good for long kick bass lines.
- A closed hat stops the open hat (Hat Choke).

## Your own pads

**PADS** (second page of F2, GROOVE): tap a drum, then hit a pad. That pad now plays it and the two swap (the wait ends
after 10 s). **Reset All** puts them back. Saved in the project and in `pads.dat`; only incoming notes are remapped (not the
groove, the screen keys or tuned upper keys).

## The groove

1. Press **START / STOP**. It runs by itself, and locks to the song when the MPC plays. (Run: With Song starts and stops with it.)
2. **PATTERN < >** loads one of 24 beats.
3. Press **STEPS**: the sixteen keys now write the chosen drum. Once = a step, twice = an accent, three times = off.
4. Shuffle, Accent and Steps (1 to 16) are on GROOVE. Your steps are saved in the project.

## Pages (Q-Links in vertical columns of four)

| Key | Page | What is on it |
|---|---|---|
| F1 | **MACHINE** | the face; Tune, Decay, Tone, Snap · Machine, Filter, Reso, Dirt · Echo, Reverb, Pan, Level · Kit, Cutoff, Resonance, Volume |
| F2 | **GROOVE** | pattern, run, steps, shuffle · accent, velocity, hat choke, pads select · step keys, upper keys, face |
| F3 | **SOUNDS, TUNE, DECAY, TONE, SNAP** | one knob for each of the sixteen drums |
| F4 | **LEVEL, PAN, ECHO, REVERB, DIRT** | the same |
| F5 | **FILTER** | the main filter: model, envelope, LFO, route. **CUT, RESO, ENV**: every drum's own filter |
| F6 | **CRUNCH, SPACE, OUT** | fuzz, old sampler, phaser · tape echo, reverb · drive, glue, pump, tone |

**Face: Auto** follows the kit. You can also pin one.

## The main filter

Round 24, Bright 24, Bright 12, High 24 (four-stage chip filters), Acid 18 (diode ladder), Scream Low / Band (two op-amps that hit
their rails), Clean Low / Band / High and Notch. All run at twice the sample rate, are solved without a delay in the loop, and bend
where the circuit bends. It can take all drums, everything but the kick, only the hats, and so on, with an envelope fired by the
drum you choose and an LFO locked to the beat.

## Why these effects

| Style | What went with the machine | Here |
|---|---|---|
| Acid, techno | the drums through a hot distortion pedal, a squelchy filter | Fuzz with Keep Bass, Acid 18 |
| Hip-hop, Miami bass | a 12-bit sampler at 26 kHz, long tuned kicks, gated snares | Old Sampler, Kick Decay, Gate reverb |
| Dub techno | tape delay, spring reverb, slow phaser | Tape Echo with three heads, Spring, Phaser |
| House | desk drive, bus compression, the kick ducking everything | Drive, Glue, Pump |

## Programs

40: Eight Stock, Nine Stock, Six Stock, Seven Stock, Latin Stock, Lounge Stock, Combo Stock, Pocket Stock, Robot Parade, Trunk Rattler, Slow Chrome, Basement Tape, Twelve Bit Crate, Acid Warehouse, Squelch Kit, Rodent Floor, Jack Track, Deep Four, Harbour Dub, Spring Yard, Small Rooms, Gated Snare Club, Cold Wave, Freestyle Night, Lounge Lizard, Quiet Room Box, Concrete Lounge, Rooftop Agogo, Midnight Timbales, Juke Box, Triple Hats, Half Speed Hero, Pumping Iron, Howling Tower, Talking Hats, Phase Two, Crushed Toys, Family Reunion, Slow Sweep, Broken Radio.

A program changes the sound and the pattern. The groove keeps running, and your chosen drum stays chosen.

## CPU

On a PC: about 1 % of one core for a busy groove, about 2 % with the big filter, about 5 % with every effect on at once.
Not yet measured on an MPC. The main filter sleeps while its cutoff is fully open.

## Building

`python tools/build_all.py` (needs the MPC Plugin SDK two folders up). Sounds are data in `tools/sounds.py`, parameters and pages in
`tools/panel.py`, faces in `tools/faces.py`.

## Changes

- **0.2.0** (2026-12-28): the PADS page (your own pads).
- **0.1.0**: first public release.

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

MIT (see [LICENSE](LICENSE)). Copyright (c) 2026 GreasyCratez. Fonts in the pictures: Barlow Semi Condensed and Titillium Web (SIL Open Font License, `tools/fonts/`).

The Greasy.wtf mark is not covered by the MIT licence.
