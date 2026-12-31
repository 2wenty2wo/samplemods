# Lagz

![Lagz](docs/screenshots/lagz.png)

Three ways to be late, by **GreasyCratez**: grains, a tapped delay and a tape head on one clocked memory. The clock is
the sample rate of that memory, so turning it moves time and pitch together. Our own code and art.

**Status:** 0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12). CPU load on the MPC is not measured. Not tried on an MPC Sample.

**Needs** MPC OS 3.10.1 or later with External plugins enabled (Preferences > Enhancements (Beta) > Enable Enhancements
and External Plugin Support). It is an effect: it also runs on the **MPC Sample** as Knob FX (firmware 1.4.0 or later;
MIDI Config > Dev Enhancements (Beta) > Custom Plug-In Support; install through the microSD card in SD Card Access mode).

## Controls

| Control | What |
|---|---|
| Prog | Grain, TDL (tapped delay) or Tape |
| Clock | 12.5 to 50 kHz. Low = long, low and dark; high = short and bright |
| P1 | Grain: Move (reverse, freeze, forward, or scrub). TDL: Shape (fading out, gate, fading in). Tape: six speeds |
| P2 | Grain: Mode (stretch, scatter, scrub). TDL: Verb (denser, plain, smeared). Tape: Rand (flips, fixed, wild) |
| Loop | Repeats the memory. 75 = for ever, 100 = input closed |
| Feed | Feedback of the delayed sound. Can build up; it is limited |
| Tone, Mix, Volume, Mod, Level | Tilt, dry/wet, up to +16 dB, random clock vibrato, output trim |
| Left + Hold | What the Hold switch does: Frozen, Endless (keeps recording) or Feed (brings Feed in fully) |
| Bypass Mode | True (bit-exact), Gate (also empties the memory), Trail (repeats ring on) |
| Lock | Free, Note (Clock in semitones) or Sync (memory time on the MPC tempo) |
| Stereo, Duck, Low Cut | Ours. All off by default; Stereo 0 is mono |

**Pages:** PEDAL (pedal and deck; Q-Link columns Time, Keep, Switch, Ours) and BENT (Slip, Bit, Cross, Table, Late,
Leak, Line, Bend). Bend off is identical to the stock sound. On the face, a tap on a toggle panel steps it.
**Knob FX:** P1, Clock, Mix; shift: Program, P2, Loop. 28 programs, four of them bent.

## Not included

- The CTRL jack and expression input (use Q-Links). Its place on the face is taken by the Lock choice.
- The internal trims (Feed maximum, Feed rest level, bypass gain): fixed by us.
- Momentary "hold the switch" action: Hold and Engage are on/off.
- What is in the memory is not saved with the project.
- Bypass Mode is on the face only, with no Q-Link.

## CPU

About 0.6 % of one PC core at defaults, 1.5 % at 50 kHz in stereo (best of three; the PC was busy). Not measured on an MPC.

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
