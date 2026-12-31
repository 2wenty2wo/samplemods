# Subz

![Subz](docs/screenshots/subz.png)

**A new octave under your kicks, 808s and basses**, for Akai MPC standalones, by GreasyCratez. Put it on a kick, an 808, a bass
or a whole drum bus. It hears the lows, divides them by two and plays the result underneath: the trick 1970s discos used to put the
bottom back into records.

Built on the working principle of the subharmonic boxes of the late 1970s and their later two-band rack form. Independent work:
not made, endorsed or checked by any hardware maker. The code, the artwork and the programs are ours.

## The page

Four Q-Link columns, read top to bottom through both rack units.

| Column | Controls |
|---|---|
| 1 | **Sub** (how much new octave), **Tail** (how long it rings on after the hit), **Drive** (harmonics, so small speakers hear it too), **Mix** |
| 2 | **Low Boost** (a wide lift at 65 Hz, on everything), **Threshold** (how loud the lows must be), **Tight** (takes the deepest lows out of the dry sound, to make room), **Mono Lows** (everything below this goes to the middle) |
| 3 | **24-36 Hz** and **36-56 Hz** (a level per band, three lamps each), **Tune**, **Mode** |
| 4 | **Output**, **Operate** (out = your sound untouched), **Phase**, **Listen** (only the sub) |

- **Mode Follow:** the sub is exactly one octave under what comes in, slides included. Tune rests; its window says FOLLOW.
- **Mode Note:** every hit rings the note on **Tune**. Set it to the key of the track: the kick then plays the root.
- **Phase Auto** turns the sub the way up that supports the kick, hit by hit. Plus and Minus fix it.
- **The amber screen:** the new note and its pitch, and the last three seconds: what came in stands up, the sub hangs down.

**A quick start:** on a kick, turn Sub up until you feel it, then Tail to fit the gap to the next hit. Too woolly: turn 36-56 Hz down.
Speakers struggling: turn 24-36 Hz down. Check on headphones or a subwoofer: small speakers do not play 25 Hz.

**BENT** has eight circuit bends (Skip, Leak, Droop, Mains, Rattle, Wobble, Chip, BEND). BEND down = the stock unit.

## Programs

22: Init, Boom Bap Floor, Trap Eighths, 808 Extender, Disco System, House Kick Weight, Techno Rumble, Dub Plate, Small Speakers,
Kick Tuner G, Drum Break Belly, Bass Guitar Weight, Synth Bass Under, Lo-Fi Thump, Film Hit, Tight And Deep, Mono Club, Soul Mix
Warmth, and four "Bent:" ones.

## Install

Copy `GreasyCratez - VST - Subz` into a folder named `VST2 Plugins` on a drive of the MPC. It needs **MPC OS 3.10.1 or
later** and Preferences > Enhancements (Beta) > **Enable Enhancements** and **External Plugin Support**.

**MPC Sample** (firmware 1.4.0 or later; MIDI Config > Dev Enhancements (Beta), then Custom Plug-In Support): runs as a Knob FX,
installed through its microSD card in SD Card Access mode.

| | Knob 1 | Knob 2 | Knob 3 |
|---|---|---|---|
| | Sub | Tail | Drive |
| SHIFT | Low Boost | Mode | Tune |

## State of this version (0.1.0)

- **Tested on the MPC Key 61.** Also the SDK's host simulator and our own DSP tests on a PC.
- CPU: about 0.6 % of one core of a PC (host simulator, 44.1 kHz); load is not measured on an MPC.
- No delay on your sound. The sub itself starts about 12 ms after a kick: it has to see half a wave first.
- It hears one note at a time per band. Two notes at once in the lows (50 Hz and 98 Hz) work; two close together (55 Hz and
  65 Hz) stumble. A bass whose overtone is much louder than its note can get its sub on the wrong note.
- Two things differ from the hardware on purpose: the divided wave steers a sine instead of chopping the audio (same note, faster, no
  extra tone to filter out), and Tail, Drive, Tune, Tight, Mono Lows, Threshold and Phase Auto are ours.
- Nobody publishes the centre of the original Low Boost, its largest sub level or its lamp marks: those are our reading.

## Build

`python tools/build_all.py` inside Akai's MPC Plugin SDK (`plugins/Subz`).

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
