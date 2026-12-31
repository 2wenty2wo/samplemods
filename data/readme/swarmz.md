# Swarmz

A **multitap delay for sound design** for Akai MPC standalones, by GreasyCratez. One sound goes in and up to 64
echoes come back: you set where the swarm starts and how far it stretches on an XY pad, bend their spacing and their
levels, scatter them, throw them left and right, feed them back or freeze them.

![Swarmz](docs/screenshots/swarmz.png)

One of the eight tools of the **Lab set** ([Bandz](https://github.com/GreasyCratez/Bandz), [Combz](https://github.com/GreasyCratez/Combz), Swarmz, [Orbitz](https://github.com/GreasyCratez/Orbitz), [Frostz](https://github.com/GreasyCratez/Frostz), [Spiralz](https://github.com/GreasyCratez/Spiralz), [Resonz](https://github.com/GreasyCratez/Resonz), [Shufflez](https://github.com/GreasyCratez/Shufflez)):
our own takes on classic studio sound-design tools, asked for by a member of our Discord. The idea is classic; the
code, numbers and drawings are our own (see [docs/DESIGN.md](docs/DESIGN.md)).

## Controls

Everything is on **one page**: sixteen controls in four Q-Link columns, and an XY pad.

| Column | Controls |
|---|---|
| **1. The swarm** | First, Range, Taps, Feedback |
| **2. Its shape** | Time Curve, Level Curve, Random, Rate |
| **3. Its sound** | Stereo, Tone, Duck, Freeze |
| **4. The same on every Lab tool** | Wander, Glide, Mix, Level |

- **The XY pad** moves First (left / right) and Range (up / down). The two knobs and the pad always agree.
- **First** is the time of the first echo (1 ms to 3 s). **Range** is the time from the first echo to the last (1 ms to
  4 s). Very short settings turn the swarm into a metallic comb.
- **Taps** is the number of echoes, 2 to 64.
- **Feedback** sends the last echo back in, so the whole swarm repeats.
- **Time Curve** bends the spacing: 0 is even, + crowds the echoes early and spreads them later, - does the reverse
  (they speed up, like a bouncing ball).
- **Level Curve** bends the loudness: 0 all equal, + fading out, - swelling in (up to 30 dB from one end to the other).
- **Random** lets every echo stray from its place, by up to that share of the average spacing. **Rate** is how often new
  places are drawn; each echo slides there over that time, with a little tape-like pitch wobble.
- **Stereo**: 0 keeps every echo in the middle, 100 puts them alternately hard left and hard right.
- **Tone** darkens what Feedback repeats. **Duck** turns the echoes down while the input is loud.
- **Freeze** stops listening: the last First + Range of sound goes round and round, and the swarm keeps reading it.
- **Glide** (0 to 30 s): pick another preset and the continuous controls morph from where they are to the new preset,
  in the new preset's Glide time (Taps and Freeze switch at once). A knob you turn by hand is never slowed down.
- **Wander** lets the pad's two controls drift slowly at random.
- **Mix** at 0 % gives back the input untouched. It loads at 100 % (echoes only): turn it down to hear the dry sound
  with them. **Level** is the plugin's output.

## Programs

12: Swarm, Close Cluster, Bouncing Ball, Ripples Outward, Swelling Up, Tin Corridor, Hail, Ping Pong Pair,
Dark Trails, Behind the Beat, Seasick, Endless Swarm.

**MPC Sample (Knob FX)**: First / Range / Mix, SHIFT: Taps / Feedback / Time Curve.

## Install

Copy the folder `GreasyCratez - VST - Swarmz` into a `VST2 Plugins` folder on a drive of the MPC. Needs **MPC OS
3.10.1 or later** with **Preferences -> Enhancements (Beta) -> Enable Enhancements and External Plugin Support** on. It
is an effect, so it also runs on the **MPC Sample** as Knob FX (firmware 1.4.0 or later; MIDI Config -> Dev
Enhancements (Beta) -> Custom Plug-In Support), installed through the microSD card in SD Card Access mode.

## Status

0.2.1, the first public release, is **tested on an MPC Key 61** (MPC OS 3.11). Also passed on the PC: DSP tests (echo times,
both curves, stereo sides, Random, Freeze, Duck, Tone, feedback bounded, every program rendered), stress test, host
simulator, 32-bit and 64-bit MPC builds validated, `logo_check`, `preset_report_check`, `level_check`, `wet_check`
(no FAIL; Bouncing Ball, Ping Pong Pair and Dark Trails carry a level WARN), `knobfx_check`, `preview_ui`.
CPU: about 1.2 % of one PC core with 64 taps; the cost on an MPC has not been measured.
Memory: two ring buffers of at least 8 s (about 4 MB together at 44.1 or 48 kHz).

Not implemented: more than 64 taps, tempo sync, a BENT page.

Build: `python tools/build_all.py`. Tests: `python tools/run_tests.py`.

## Changes

- **0.2.1** (2026-12-22): first public release. Pale panel with black knobs, one colour per column and its own badge.
  The sound, the controls and their order are those of the unreleased 0.1.0.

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

MIT, (c) 2026 GreasyCratez. Fonts in `tools/fonts/` are under their own free licences, files beside them.
