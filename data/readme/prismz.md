# Prismz

![Prismz](docs/screenshots/prismz.png)

A four-module colour console for Akai MPC standalones, by GreasyCratez. Modelled on the Hologram Electronics Chroma
Console: four modules in a chain, five effects in each, every one of them with its own colour. All DSP and artwork is
our own; no code, samples or graphics from the pedal are used.

| Module | Effects | Knobs |
|---|---|---|
| **CHARACTER** | Drive, Sweeten, Fuzz, Howl, Swell | TILT (tone, and the drives' shape), AMOUNT |
| **MOVEMENT** | Doubler, Vibrato, Phaser, Tremolo, Pitch | RATE, AMOUNT |
| **DIFFUSION** | Cascade, Reels, Space, Collage, Reverse | TIME, AMOUNT |
| **TEXTURE** | Filter, Squash, Cassette, Broken, Interference | AMOUNT (and MIX for the whole chain) |

- **SECONDARY layer**: SENSITIVITY (how early the drives break up), DRIFT for MOVEMENT and DIFFUSION (instability,
  warble, degradation), an EFFECT VOL per module (DIFFUSION's scales the wet only) and OUTPUT LEVEL.
- **CAPTURE**: a 30-second looper and sustainer. Rec, then Play. Takes shorter than 1.6 s become a seamless pad,
  longer ones loop with a crossfade. Post FX (recorded after the effects, default) or Pre FX (the loop plays into
  the effects, so you can keep twisting them). Stop clears it. Recordings are not saved.
- **GESTURE**: turn GESTURE on, move any top or AMOUNT knob, turn it off: the move loops. Synced, it speeds up and slows
  down with the tempo. Moving a recorded knob afterwards erases its recording (as on the pedal); ERASE clears all.
  Gestures are saved with the project. They move the sound, not the MPC's on-screen knob.
- **Tempo**: tap the TAP footswitch twice (or pick Sync = MPC to follow the MPC's tempo); RATE and TIME then pick
  note divisions for Vibrato, Phaser, Tremolo, Cascade, Reels, Collage and Reverse.
- **FX SETUP**: any of the 24 module orders, the FILTER style (LPF / Tilt / HPF), DUAL BYPASS (which modules the
  BYPASS footswitch switches), Headroom (the pedal's calibration, picked by hand), Trails.
- **BENT** (page 4, our addition): the console's board after a circuit bender: Loop (output into input, gated by
  your playing), Clock (wobbling DSP clock), Bits (starved converters), Stutter (RAM skips), Bus (overdriven summing
  bus between modules), Xtalk (left and right bridged, with a radio whine), Route (Stock / Reverse / Parallel), and
  BEND. With BEND off the sound is bit-identical to the stock console.

21 programs: Prism (the default: Sweeten, Vibrato with drift, Reels, Cassette), Tape Dreams, Bucket Brigade, Hall Of
Mirrors, Cloud Swell, Blown Speaker, Howl Stabs, Backwards Tape, Sub Drone, Octave Halo (reverb into the octave up),
Collage Loops, Broken Walkman, Radio Ghosts, Chop Shop, Phase Swirl, Crate Drums, Telephone, and four Bent ones.

The pedal's MIDI chart and how it maps to our parameters: [docs/CC-MAP.md](docs/CC-MAP.md). Design notes, sources and
what differs from the pedal: [docs/DESIGN.md](docs/DESIGN.md).

## Install

Copy the folder `GreasyCratez - VST - Prismz` into a `VST2 Plugins` folder at the top of an MPC drive. The MPC must run
MPC OS 3.10.1 or later with External plugins enabled (Preferences → Enhancements (Beta) → Enable Enhancements and
External Plugin Support).

On an **MPC Sample** it runs as a Knob FX (firmware 1.4.0 or later; MIDI Config → Dev Enhancements (Beta), then Custom
Plug-In Support), installed through its microSD card in SD Card Access mode. The six knobs there: CHARACTER AMOUNT,
TIME, MIX; with SHIFT: RATE, DIFFUSION AMOUNT, TEXTURE AMOUNT. The default program (Prism) is fully engaged.

## Status (2026-12-18)

- Built for arm32 + arm64 + this PC; DSP tests, stress test, host_sim, level_check (every program within -4.7 .. +2.1
  dB of the input), wet_check (0 FAIL), validator (0 errors, 0 warnings), logo check, Knob FX check, UI previews and
  the desktop-host snapshot pass on the PC. Skin: four pages, CONSOLE (the pedal), SECOND (the teal second layer),
  SETUP and BENT. 0.1.1: the pedal and its deck lie on a butcher-block desk with a margin of wood round them.
- Tested on an MPC Key 61 (MPC OS 3.11.0.12, 2026-12-18; see `tested.json`). CPU on the MPC has not been measured: on
  this PC the heaviest chain (Howl, 12-stage Phaser, Space, Interference) runs at about 65x real time, roughly 1.5 % of
  a core; expect several times that on the MPC's ARM core.
- Not implemented: automatic calibration (pick Headroom by hand), the pedal's 80 preset slots (the MPC's programs and
  presets do that job), MIDI clock in/out and expression input (the MPC owns MIDI; follow its tempo with Sync = MPC).
  Capture recordings are not saved with the project (the pedal does not save them either).

## Build

From the SDK root: `python plugins/Prismz/tools/build_all.py` (DSP tests, native build, skin, arm32 + arm64, host_sim,
zip). Demos of every program: build `tests/render_demos.cpp` (see its header) and run it.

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

MIT, Copyright (c) 2026 GreasyCratez. Fonts in `tools/fonts/` are under their own OFL / free licences (files beside
them). The DSP is our own (no third-party code). "Chroma Console" and "Hologram Electronics" are named here only to say
what Prismz is modelled on; they are not used in the plugin's name, skin or programs.

## Changes

* **0.1.1** (2026-12-18): first public release. The pedal and its deck sit on a butcher-block desk with a margin of wood round them.
