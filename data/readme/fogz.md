# Fogz

![Fogz](docs/screenshots/fogz.png)

Get lost inside the last half minute. An effect for Akai MPC, by GreasyCratez. Stereo in / out, all DSP and artwork our
own.

Everything you play is held in a memory of at least 30 seconds. A loop of it is played as worn **tape**, as a cloud of
**grains** or as a frozen **spectrum**, at any speed from four times backwards to four times forwards, standing still
included.

## Start here: the FOG page

| Column | Knobs |
|---|---|
| **LOOP** | Start (where the loop ends: right = now), Length (20 ms to 30 s, or 1/16 to 8 bars), Slip (left and right drift apart), Window (soft seam) |
| **MOVE** | Speed (-4x to +4x, 0.00x stands still), Wander (the loop walks by itself), Snap (free, octaves, fifths), Mode |
| **GRAIN / TAPE / SPECTRUM** | the four main knobs of the mode on this tab |
| **OUT** | Rate (sample-rate fog), Press (squeeze), Erode (a frozen loop slowly wears), Mix |

- **The window** is the whole memory as a forest: one spruce per slice, taller is louder, oldest at the left, now at the
  right. The loop is marked along the shore, the lamp is the play head, held material turns yellow. Touch it: across sets
  Start, up sets Length.
- **CATCH** holds the last bar (or beat) you just heard, in time with the song. **FREEZE** stops recording.
- The FOG key has three tabs, FOG GRN, FOG TAPE and FOG SPEC: the same page with that mode's knobs. Q-Links are fixed per
  tab on the MPC, so while another mode plays, the third column says so and offers one tap to switch.
- Negative Speed plays backwards (there is no separate Reverse switch).

## The other pages

| Page | Columns |
|---|---|
| TAPE | **REEL** Age, Wow, Flutter, Noise. **HEAD** Bias, Dropout, Glide, Restore (gives an eroded loop back) |
| GRAIN | **GRAINS** Pitch, Size, Density, Spray. **SCATTER** Scatter, Backwards, Width, Focus |
| SPECTRUM | **SPECTRUM** Pitch, Blur, Gate, Comb. **HARMONY** Drift, Shift, Key, Chord |
| MORE | **OUTPUT** Volume, Tone, Clip. **CATCH** Sync, Catch Size, Freeze, Catch. **DICE** Roll. **LOCKS** Loop, Move, Fog, Out |
| BENT | eight house bends; Bend at stock leaves the sound bit for bit unchanged |

## MPC Sample (Knob FX)

| Knob | Normal | SHIFT |
|---|---|---|
| 1 | Speed | Mode |
| 2 | Length | Start |
| 3 | Mix | Freeze |

Program 0 on the MPC Sample: engaged, Freeze off.

## Programs

25: a default (Morning Fog, grain at half speed, one bar back), live followers, worn tape, catch-and-hold sounds, and four
"Bent: ..." ones. Levels are within a few dB of the input. The wet is held at or under the average level of what you are playing, so a loud loop comes down when you play quieter.

## Where it runs

Akai MPC standalone with MPC OS 3.10.1 or later and External plugins enabled (Preferences, Enhancements (Beta), Enable
Enhancements and External Plugin Support). As an effect it also runs on the MPC Sample as Knob FX (see the SDK's
`docs/knob-fx.md`). Copy `GreasyCratez - VST - Fogz/` into a drive's `VST2 Plugins` folder.

## Status

Version 0.1.0, tested on an MPC Key 61. The CPU figures behind the design are from a PC (about 1 to 2.5 % of one core); CPU on
the MPC's ARM cores has not been measured, and it has not been loaded on a real MPC Sample.

## Contact

Found a bug? Open an issue here with the plugin version, your MPC model and MPC OS version.
Anything else: [support@greasy.wtf](mailto:support@greasy.wtf). New releases and announcements:
[Discord](https://greasy.wtf/discord). Made something with it? We love being tagged:
[X @GreasyCratez](https://x.com/GreasyCratez) · [Instagram @greasy.wtf](https://instagram.com/greasy.wtf) ·
[Reddit u/GreasyCratez](https://www.reddit.com/user/GreasyCratez/),
or post it in #show-and-tell on [Discord](https://greasy.wtf/discord).
All GreasyCratez plugins: [greasy.wtf/cratez](https://greasy.wtf/cratez) and [mpcplug.com](https://mpcplug.com).
The plugins are free. [Leave a tip](https://ko-fi.com/greazy).

## Changes

- 0.1.0: first public release.

## Licence

MIT, Copyright (c) 2026 GreasyCratez. See [LICENSE](LICENSE).
