# Mutantz

![Mutantz](docs/screenshots/mutantz.png)

A **stereo filter rack from the 1990s** for Akai MPC standalones, by GreasyCratez. Two creamy 24 dB low-pass filters, one for
each side, that keep their low end when the resonance goes up. Each has an envelope follower that breathes with the drums, an
LFO and a level stage. Put it on a drum loop, a bass, keys or a whole bus.

Modelled on the features and published behaviour of a stereo filter rack of 1996. Independent work: not made, endorsed or checked
by any hardware maker, no recording or measurement of a real unit was used. The code, the artwork and the programs are ours.

## The pages

The left half is the left side, the right half is the right side, in a mirror. While **Link** is lit, turning a control on either
half moves its partner too. Q-Links are four columns, read top to bottom through both rack units.

| Page | Column 1 | Column 2 | Column 3 | Column 4 |
|---|---|---|---|---|
| **FILTER** | L Cutoff, Resonance, Env Sweep, LFO Depth | **Drive**, L Sens, Attack, Release | **Mix**, R Sens, Attack, Release | R Cutoff, Resonance, Env Sweep, LFO Depth |
| **LFO** | L Rate, Depth, Wave, LFO Moves | R Phase, Smooth, Sync, Restart | Chop, Chop Width, L / R Apart, Link | R Rate, Depth, Wave, LFO Moves |
| **SOURCE** | L Env From, Low Cut, Follows, VCA | Make Up | Output | R Env From, Low Cut, Follows, VCA |
| **BENT** | Split, Cross, Drip, Melt | Choke, Swap, Rail, BEND | | |

- **The glass** shows both filter curves as they move: low notes outside, high notes in the middle.
- **Sens** is how hard the sound pushes the envelope. **Env Sweep** is how far, and which way, that moves the cutoff.
- **Follows:** *Env* follows the level, *Gate* is fully open while the sound is loud enough and shut below it.
- **VCA** lets the envelope open the level too, so quiet parts disappear.
- **LFO Moves:** *VCF* the filter, *VCA* the level, or *Both*. **Sync** turns the rates into note values locked to the song.
- **Chop** cuts the sound in time with the LFO. **L / R Apart** moves the two cutoffs away from each other.
- **Env From:** its own side, both sides, the other side, or another track (SC 1 to 4). For another track, put
  **DualBank SC Send** (it comes with [DualBank 2](https://github.com/GreasyCratez/DualBank)) on that track and choose the same number; without it, SC 1 to 4 are silent.
- Resonance at the top makes the filter sing by itself. Fed with silence, it fades out after a few seconds.

**BENT** has eight circuit bends. BEND down = the stock filter, bit for bit.

## Programs

23: Init, Funk Quack, Dub Undertow, Drum Whoosh, Breaks Opener, Acid Squelch, Slow Tide, Ping Pong Wings, Eighth Chopper, House
Lift, Hat Tickler, Gated Room, Backwards Wah, Rhodes Shimmer, Vocal Under Water, Bass Growler, Two Minds, Random Robot, Kick Key
(SC 1), and four "Bent:" ones.

## Install

Copy `GreasyCratez - VST - Mutantz` into a folder named `VST2 Plugins` on a drive of the MPC. It needs **MPC OS 3.10.1 or
later** and Preferences > Enhancements (Beta) > **Enable Enhancements** and **External Plugin Support**.

**MPC Sample** (firmware 1.4.0 or later; MIDI Config > Dev Enhancements (Beta), then Custom Plug-In Support): runs as a Knob FX.

| | Knob 1 | Knob 2 | Knob 3 |
|---|---|---|---|
| Turn | Cutoff | Reso | Env |
| SHIFT + turn | Depth | Rate | Mix |

These are the left side's knobs; with Link on (every program but Two Minds) they move both sides.

## State of this version (0.1.0)

- **Tested on the MPC Key 61.** It also passes the SDK's host simulator and our own tests on a computer.
- CPU: about 0.6 % of one core of a PC at 48 kHz. Load is not measured on an MPC.
- No added delay. It does not oversample: folded tones stay under -68 dB at Drive 50 %, and reach -45 dB at Drive 100 %.
- It follows what is published about the original (slope, controls, ranges). It is not a part-by-part circuit model.

## Build

`python tools/build_all.py` inside Akai's MPC Plugin SDK (`plugins/Mutantz`).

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
