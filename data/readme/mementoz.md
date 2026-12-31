# Mementoz

![Mementoz](docs/screenshots/mementoz.png)

A warm analog delay with chorus and vibrato for standalone Akai MPCs (and Knob FX on the MPC Sample): a sweet input
stage, a compander round two bucket-brigade chips, and repeats that get darker and softer every time round. Our own code
and artwork.

**Status: 0.1.0, tested on the MPC Key 61 (MPC OS 3.11.0.12) on 2026-12-25.** MPC type: Delay.

## Install

Copy the folder `GreasyCratez - VST - Mementoz/` into a `VST2 Plugins` folder on a drive. The MPC needs **MPC OS 3.10.1
or later** and External plugins switched on (Preferences > Enhancements (Beta) > Enable Enhancements and External
Plugin Support).

**MPC Sample:** runs as Knob FX (firmware v1.4.0 or later; MIDI Config > Dev Enhancements (Beta), then Custom Plug-In
Support), installed through the MPC Sample's microSD card in SD Card Access mode.

## Controls

| Control | What it does |
|---|---|
| Blend | Dry to echo |
| Level | The input stage: unity at 40, above it louder with a mild overdrive; OVERLOAD lights when it clips. It colours the dry sound too |
| Feedback | One repeat to self-oscillation (from about 75 to 80 %) |
| Chrs/Vibr | Speed of the clock wobble: slow chorus to fast vibrato |
| Depth | How far the pitch moves (more on longer delays, as on a bucket delay) |
| Delay | 53 to 550 ms (turning it bends what is already echoing) |
| Footswitch | Engage |
| Sync, Division | Delay from the MPC tempo, halved or doubled into range |
| Long | Twice the chips: up to 1.1 s, darker |
| Tone, Ducking, Spread | Darker or brighter repeats; playing pushes them down; wider, mono-safe |
| Runaway | Held: the feedback swells; let go and it falls back |
| Tails | On: echoes ring out when bypassed |
| Age, Hiss, Low Cut, Output Trim | Wear, noise, thinner repeats, level |

Turn Delay and Feedback right down for pure chorus or vibrato.

**BENT:** Clock Finger, Leak, Starve, Bias, Bleed, Pump, Chips (Stock / Tap / Loop), Bend. All off while Bend is down.

## Pages and Q-Links (Key 61, columns)

| Page | Column 1 | Column 2 | Column 3 |
|---|---|---|---|
| PEDAL | Delay, Feedback, Blend, Level | Chrs/Vibr, Depth, Sync, Division | Tone, Ducking, Spread, Runaway |
| MORE | Engage, Long, Tails, Output | Age, Hiss, Low Cut | |
| BENT | Clock Finger, Leak, Starve, Bias | Bleed, Pump, Chips, Bend | |

## Programs

Init, Slapback Diner, Long Warm Tail, Seasick Chorus, Shimmy Vibrato, Dotted Dream, Dub Fade Out, Hot Front End,
Ducked Vocal, Wide Electric Piano, Twice As Far, Smeared Drums, Attic Find, Edge Of Howl, and three Bent ones: Finger On
Clock, Flat Battery, Loose Chips.

Level check: programs run -3.7 to +0.3 dB against bypass (level_check, worst single figure). wet_check: 18 of 18 PASS.

## MPC Sample Knob FX

| Knob | Plain | SHIFT |
|---|---|---|
| 1 | Delay | Depth |
| 2 | Feedback | Chorus / Vibrato |
| 3 | Blend | Level |

Init: engaged, Blend 45, Level 40, Feedback 38, chorus at Depth 25, Delay 326 ms, Sync off.

## CPU and memory

Under 1 % of one PC core (measured on a PC, not an MPC). Buffers: about 50 KB.

## Not implemented / our reading

No direct output, no expression input. LFO rates, preamp clip and several other numbers are our reading; not compared
by ear with a hardware unit.

## Build

`python tools/build_all.py` (DSP and host tests, native, arm32, arm64, host_sim). The 3D page is baked separately:
`python tools/stomp3d/bake.py` and `--page=more` (Blender).

## Changes

* **0.1.0** (2026-12-25): first public release.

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

MIT, Copyright (c) 2026 GreasyCratez. Fonts: SIL Open Font License (`tools/fonts/`).
