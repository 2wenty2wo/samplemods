# Orbitz

![Orbitz](docs/screenshots/orbitz.png)

A **Doppler machine** for Akai MPC standalones, by GreasyCratez. Your sound becomes a source that moves around a
listener: the pitch bends up as it comes closer and down as it leaves, and far away it is quieter and duller. Place
the orbit on an XY pad and set its radius, speed and shape.

One of the eight tools of the **Lab set** (Bandz, Combz, Swarmz, Orbitz, Frostz, Spiralz, Resonz, Shufflez): our own
takes on classic tape-studio sound-design techniques, asked for by a member of our Discord. The ideas are
classic; the code, numbers and drawings are our own (see [docs/DESIGN.md](docs/DESIGN.md)).

## Controls

Everything is on **one page**: sixteen controls in four Q-Link columns, and an XY pad.

| Column | Controls |
|---|---|
| **1. The orbit** | X Pos, Y Pos, Radius, Speed |
| **2. Physics** | Doppler, Distance, Size, Follow |
| **3. Ears and path** | Width, Air, Shape, Reverse |
| **4. The same on every Lab tool** | Wander, Glide, Mix, Level |

- **The XY pad** moves the centre of the orbit: X Pos (left / right) and Y Pos (behind / in front). The listener sits
  in the middle. The two knobs and the pad always agree.
- **Radius** is the size of the orbit. At 0 the source stands still on the centre.
- **Speed** is turns per second (0.01 to 40 Hz). Very fast orbits turn the sound into a new, rough timbre.
- **Doppler** is how much of the travel time you hear: 0 % leaves the pitch alone. **Distance** is how much farther
  away means quieter. The two are separate.
- **Size** says how many metres one step of the pad stands for (1 to 50): bigger means stronger pitch bends and longer
  delays.
- **Follow** (0 to 10 s) is how slowly the orbit's centre catches up with the pad.
- **Width** at 100 % gives two ears and two orbits a quarter turn apart; at 0 % one ear and mono movement.
- **Air** dulls the sound with distance.
- **Shape**: Circle, Ellipse, Eight, Line (straight left and right), Drift (a smooth random walk inside the radius).
- **Reverse** turns the other way.
- **Glide** (0 to 30 s): pick another preset and every control morphs from where it is to the new preset, in the new
  preset's Glide time. A knob you turn by hand is never slowed down.
- **Wander** lets the pad's two controls drift slowly at random.
- **Mix** at 0 % gives back the input untouched. **Level** is the plugin's output.

## Programs

12: Orbit, Passing By, Slow Carousel, Figure Eight, Close Whisper, Far Field, Wasp, Spinning Horn, Long Siren,
Drifting Leaf, Iron Whirl, Lost Satellite.

**MPC Sample (Knob FX)**: Speed / Radius / Mix, SHIFT: Doppler / Distance / Size.

## Install

Copy the folder `GreasyCratez - VST - Orbitz` into a `VST2 Plugins` folder on a drive of the MPC. Needs **MPC OS
3.10.1 or later** with **Preferences -> Enhancements (Beta) -> Enable Enhancements and External Plugin Support** on. It
is an effect, so it also runs on the **MPC Sample** as Knob FX (firmware 1.4.0 or later; MIDI Config -> Dev
Enhancements (Beta) -> Custom Plug-In Support), installed through the microSD card in SD Card Access mode.

## Status

0.2.1 is the first public release, tested on an MPC Key 61 (MPC OS 3.11). It has not been tried on an MPC Sample or a
64-bit MPC. Passed on the PC: DSP tests (pitch bend
matches the orbit's geometry, no pitch change at Doppler 0 %, level of a still source, Width, jumps, worst case
bounded, every program rendered), stress test, host simulator, 32-bit and 64-bit MPC builds validated, `logo_check`,
`preset_report_check`, `level_check`, `wet_check` (no FAIL), `knobfx_check`, `preview_ui`.
CPU: about 0.2 % of one PC core; the cost on an MPC has not been measured.
Memory: 0.6 s of delay per channel (about 0.5 MB at 48 kHz).

Not implemented: tempo sync of Speed, a BENT page.

Build: `python tools/build_all.py`. Tests: `python tools/run_tests.py`.

## Changes

- **0.2.1**: first public release.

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
