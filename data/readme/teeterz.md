# Teeterz

![Teeterz](docs/screenshots/teeterz.png)

A seesaw between two effect chains, for Akai MPC standalone hardware (effect). By GreasyCratez. MIT licence.
Made to be used as a **pair**: one copy last on each of two tracks. As track A goes down, track B comes up. Original code and art.

One copy alone does nothing dramatic: it is half of a seesaw. With Side on **A** it is only a tremolo on its own track, and with
Side on **Both** and the two levels equal it is only a gentle wobble.

**Status:** 0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12). Not tried on an MPC Sample or a 64-bit MPC; processor load on an MPC is not measured.

## Set it up (two tracks)

An MPC plugin cannot hold other plugins, so the two "loops" are two tracks with the same sound on them.

1. Make your sound on a track. Copy the track, so both play the same thing.
2. Put different effects on each track.
3. Add Teeterz **last** on both.
4. On the second track, set **Side** to **B**.

Turn the knobs on the **A** copy: they drive both. The B copy keeps only its own Volume, Side, Link and Engage; its other knobs wait
until it is on its own. Touch the Link knob to see `1 leads` on A and `1 linked` on B.

- **Returns** work the same way: Teeterz last on two returns. The dry track is then still heard as well.
- **More pairs:** give each pair its own **Link** number (1 to 8). `in use` means another A copy already has that number.
- **One track:** set Side to **Both**. Lower Level B for a deeper tremolo, or load Ring Bell for a ring modulator.

## Controls

| Control | What it does |
|---|---|
| Time | Speed. Note values (8 bars to 1/16), Hz, or a pitch when Range is Ring |
| Space | How far it swings. 0: both chains play, nothing moves |
| Shape | Ramp Up, Ramp Down, Square, Triangle, Sine, Sweep, Rnd Level, Rnd Slope |
| Balance | Where it rests: towards A or towards B |
| Level A, Level B | The loudness of each chain |
| Edge | Rounds the corners |
| Skew | How long it stays on each half |
| Link, Side | The pair's number, and which end this copy is |
| Sync | Free, Tap (Time picks a note value of your taps) or MPC. In MPC the Tap switch does nothing |
| Range | Swing (0.05 to 20 Hz) or Ring (20 Hz to 2 kHz) |
| Swap | A and B change places |
| Flip B | Turns chain B upside down (for ring modulation) |
| Curve (Straight) | Equal: equal loudness for two different chains. Line: exact sum for two alike chains |
| Restart | In Free and Tap, starts again at A when the MPC starts |
| Engage | Off on A: you hear track A only. Off on B: track B passes as it is |

**BENT** page: Stagger, Stick, Skip, Leak, Thump, Drop, Ratchet, and the Bend switch that lets them in. The pair bends together.

Programs change how it swings. They never change Side, Link or Volume, so you can pick one on either track.

## MPC Sample (Knob FX)

One pad effect at a time, so there is no pair: leave Side on **A** for a tremolo (Side Both only wobbles gently there, as the
two levels are not on a knob). Knobs: Time, Space, Shape. SHIFT: Side, Balance, Range.

## What to know

- While you turn a knob fast, the pair can be off by up to about 0.7 dB for a moment. It is exact again when you stop.
- An effect with latency on one track makes the two chains arrive at different times. That is a matter of the chains, not of Teeterz.
- "Sweep" is our own reading of that word: it waits at A and makes one short curved visit to B.
- The two copies meet in a 1.5 KB file in the MPC's memory (`/dev/shm`). No sound goes through it.
- CPU: the pair uses about 1 % of one core of a desktop PC. Not measured on an MPC.

## Install

Needs MPC OS 3.10.1 or later, with Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support.
Copy `GreasyCratez - VST - Teeterz` into `VST2 Plugins` on an MPC drive and restart the MPC. For the MPC Sample use its SD Card
Access mode (firmware 1.4.0 or later; MIDI Config > Dev Enhancements (Beta) > Custom Plug-In Support).

## Changes

- **0.1.0**: first version.

## Build

`python tools/build_all.py` inside Akai's MPC Plugin SDK (`plugins/Teeterz`). The 3D page is baked with `python tools/stomp3d/bake.py` (Blender).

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

MIT, Copyright (c) 2026 GreasyCratez. Original DSP and artwork. Bundled fonts in tools/fonts are under the SIL OFL.
