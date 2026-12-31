# Rewindz

![Rewindz](docs/screenshots/rewindz.png)

A video deck and a drawer full of tape machines that nobody has serviced since 1991, as one effect for Akai MPC, by
GreasyCratez. It colours like tape, wears out like tape, and has a transport you can play: STOP, PAUSE, REWIND, F.FWD,
SLOW and REVERSE, by hand, by chance, or from a sixteen step timer. Effect, stereo in / out.

## Start here

- **MACHINE** picks one of eighteen: Studio Reel, Home Reel, Chrome Deck, Ferric Deck, Four Track, Boombox, Pocket Player,
  Eight Track, Micro Recorder, Answer Phone, VHS Hi-Fi, VHS SP, VHS LP, VHS EP, Camcorder, 8 mm PCM, Toy Camera, Projector.
- **WEAR** takes everything that is wrong with it from new (0) to ruined (200 %).
- **DRIVE** pushes the tape. It gets denser and dirtier, not louder.
- Hold a **transport key** on the screen (or draw it as automation): it stays down until you touch it again.
- 77 programs, by mood: machines, lo-fi, nostalgia, wobble, damage, small and crushed, moves, space, bent.

## The pages

| Page | What is on it |
|---|---|
| DECK | The cassette, the display, six transport keys, and the twelve controls you need most: Machine, Wear, Drive, Mix / Wow, Flutter, Melt, Varispeed / Dropouts, Chew, Tracking, Hiss |
| TAPE | **Record head** Drive, Bias (under: gritty and bright, over: dull and clean), Tape Stock (Ferric, Chrome, Metal, Bargain, Baked), Auto Level. **Play head** Tone, Head Bump, Azimuth, Noise Reduction (played without decoding, or decoded twice). **Copies** a dub of a dub, up to eight, early digital Converter, Speaker (TV Set to Next Room), Stereo. **Noise** Hiss, Hum, Crackle, Mechanics |
| TAPE, second press: MOTOR | Wow and Flutter with their rates, Varispeed, Melt, Side Drift, Scrape, Sag (loud notes slow the motor), Magnet (somebody waves one past the reel, in time), and when the noise is heard: With Music, In The Gaps, Always |
| FAULTS | **Video** Tracking, Head Buzz, Snow, Tear. **Creases** Dropouts with length and depth, Chew. **Old tape** Ghost (the recording underneath), Side B (the other side, backwards), Layers (sound on sound) |
| MOVES | What the keys do: Stop and Start Time, Wind Speed, Return (Race Back, Cut, Next Beat, Next Bar), Pause Size, Slow Speed, Cycle, Start On. **Chance** makes moves by itself, the same ones every time the song passes the same place. **Timer** runs the program |
| MOVES, second press: PROGRAM | Sixteen steps, each Play, Stop, Pause, Rewind, Forward, Slow or Reverse |
| SPACE | **Second deck** for doubling, chorus and true tape flanging. **Echo** with one, two or three heads or side to side. **Room**. Low Cut, Width, Mix, Output |
| BENT | A circuit-bent servo board: Servo, Dead Head, Shuffle, Comb, Overmod, Sync Leak, Field, and Bend, which switches it all in |

Every column is one Q-Link column, top to bottom. POWER is a bypass: off is your sound, bit for bit.

**Good to know**

- The sound can only be rewound as far as the tape goes: about eleven seconds.
- Nothing can play faster than it is recorded, so F.FWD jumps back one Cycle and winds from there to the present.
- With the MPC stopped, the moves follow its tempo from a clock of their own.
- PAUSE holds a loop for about ten seconds, then takes a newer one.
- Mix below 100 % is lined up with the tape when the motor runs true. With Wow it drifts around the dry sound, like a
  chorus. The dry part is late by 1 to 3 ms at usual settings, up to about 20 ms with Wow at full.

## Install

Copy the folder `GreasyCratez - VST - Rewindz` into a `VST2 Plugins` folder at the top of an MPC drive. The MPC must run
MPC OS 3.10.1 or later with External plugins enabled (Preferences → Enhancements (Beta) → Enable Enhancements and External
Plugin Support).

On an **MPC Sample** it runs as a Knob FX (firmware 1.4.0 or later; MIDI Config → Dev Enhancements (Beta), then Custom
Plug-In Support), installed through its microSD card in SD Card Access mode. The six knobs there: Wear, Wow, Mix; with
SHIFT: Machine, Drive, Chance.

## How it was designed

All the sound is our own code. The tape remembers what was on it a moment ago (hysteresis), then runs out of room, at twice
the sample rate. The transport is a real tape: a ring of memory with a play head whose speed changes. The frequency ranges
and noise levels of the machines follow published figures for such formats where we found any (see
[docs/DESIGN.md](docs/DESIGN.md)); **the machines are types, not copies of particular units, and none was measured.**

## Status

0.1.0, first release. Tested on an MPC Key 61; not tried on an MPC Sample. Also checked on a computer: engine probe
(exactness, response, timing, long loops, random settings), host_sim, the validator for 32 and 64 bit, level and wet
checks. On the PC it was built on it uses about 0.8 % of one core with the default program and about 2 % with everything
on; an MPC is many times slower and has not been measured.

## Build

`python tools/build_all.py` inside Akai's MPC Plugin SDK (`<sdk>/plugins/Rewindz`). The pictures of the front are rendered
with Blender (`tools/render_plates.py`) and checked in, so a normal build does not need it.

## Changes

- **0.1.0**: first release.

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

MIT. Fonts: Barlow Semi Condensed, Titillium Web, Silkscreen, Sedgwick Ave (SIL Open Font License, texts in `tools/fonts`).
