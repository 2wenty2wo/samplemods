# GreasyCratez Bytez 0.1.0

![Bytez](docs/screenshots/bytez.png)

Standalone instrument • own 3D hardware skin • standard MIDI • 21 December 2026

An explorative algorithmic **Bytebeat, Floatbeat & Recursive Math Synthesizer** for Akai MPC standalones. One-line
mathematical equations—driven by an incrementing time register `t` and bitwise/harmonic operators—generate everything
from classic 8-bit chiptune symphonies, Sierpinski fractals and glitch breakbeats to concert-pitched basslines, acid
lines, wavetable micro-loops, dub chords and silky Floatbeat harmonic pads.

## What makes Bytez playable

- **24 curated parametric formulas + live 3-stage visual Formula Composer (`COMPOSE`)**: explore iconic Bytebeat,
  fractal, breakbeat, FM-modulo and continuous Floatbeat equations with four live variables (**Var A–D**), or build
  brand-new one-line math expressions directly on the MPC Q-Links without typing code.
- **Four Clock Modes**: **Pitch** (concert-tuned polyphonic up to 6 voices—C3 plays C3!), **Song** (BPM-locked
  generative rhythms), **Slice** (every MIDI key/pad jumps to a different loop slice across the 32-bit math timeline),
  and **Chord** (adds a harmonic companion stream into stereo).
- **Six Core Engines**: `8-Bit` (classic unsigned wrap), `Signed`, `Liquid` (HD interpolated smooth bitwise),
  `Float` (cosine-interpolated continuous math), `1-Bit` (PWM comparator), and `Dual` (8-bit + Liquid hybrid), with
  1–16 bit resolution, `Smooth` slew, `Recurs` output-to-equation recursion, and true `Stereo Dt` L/R math offset.
- **Dual Layer B + Slow ByteCV**: layer a second independent formula via parallel **Mix**, bitwise **XOR**, or
  **Ring Mod**, or run Layer B slowly as an algorithmic **ByteCV** modulator routed to Cutoff, Var A–C, Loop Start,
  Pitch, Bits, or the 4-slot Mod Matrix.
- **Analog-Style Finishing & FX**: clean octave-down **Sub Osc**, DC blocker, alias-taming Hi Cut, resonant 12/24 dB
  **SVF Filter**, **Drive**, West-Coast **Wavefolder**, 3-band EQ, Stereo **Chorus**, tempo-synced **Delay**, and
  4-line Hadamard **Shimmer Reverb**.
- **One-Tap `MUTATE` Key**: press the backlit amber key on `BYTEZ` to spin fresh musical equations and Composer
  patches while preserving your Volume, Envelopes, and FX.
- **Circuit-Bent `BENT` Board (`REV GC-98`)**: six hardware bends (`Xtal Sag`, `Bit Flip`, `Addr Short`, `Rail Starve`,
  `Bus Leak`, `Glitch Hold`), 3-way `ALU Chip` (`Stock` / `CMOS` / `Overclk`), and master `Bend` toggle. With **Bend
  Off**, output is proven **100% bit-identical** to stock.

## Status (honest)

- **Tested on an MPC Key 61 (MPC OS 3.11)**: version 0.1.0 runs there, see `tested.json`. It has not been run on other MPC models.
  Watch CPU on dense 6-voice chords with Layer B + Shimmer Reverb; lower **Voices** on `FX` if needed. The MPC's
  processor is several times slower than a PC's and no CPU figure is claimed.
- **PC-verified**: native DSP probe (concert pitch tracking, all 25 formulas, all 6 Core engines, BENT Off bit-identity,
  extreme recursion + bends boundedness, 44.1 / 48 / 96 kHz stability, all 32 factory programs finite, stereo-balanced
  and loudness-leveled), SDK validator (0 errors / 0 warnings), host simulator PASS, preset report PASS, logo check
  PASS, arm32 + arm64 cross-builds, desktop editor snapshot and offline renders of all 8 pages inspected.
- **Not in this version**: no MPE, no desktop (MPC software) layout (the desktop shows the touch pages side by side),
  no hardware-controller CC map. It is an instrument, so it does not run on the MPC Sample.

## Pages (6 function keys, vertical Q-Link columns of 4 on every page)

| Key | Page | What is on it |
|---|---|---|
| F1 | **BYTEZ** | Live **MATH SCOPE** CRT (formula signature wave, 8-bit `D7..D0` data bus, 1–16 bit bar) + backlit **MUTATE** key & `MUTATE AMT` · `FORMULA`: Formula, Var A, Var B, Var C · `CLOCK`: Mode, Rate, Var D, Recurs · `ENGINE`: Core, Bits, Smooth, Volume |
| F2 | **COMPOSE** | `TERM 1`: Op 1, Shift 1, Mult 1, Mask 1 · `TERM 2`: Op 2, Shift 2, Var Link, Mask 2 · `COMBINE`: Join Op, Shift 3, Bit Fold, Stereo Dt · `LOOP`: Loop Mode, Loop Start, Loop Len, Direction |
| F2 again | **LAYER B** | `B FORM`: Formula, Var A, Var B, Level · `B CLOCK`: Role (Mix/XOR/Ring/ByteCV), Ratio, Bits, Pan · `BYTE CV`: Rate, Target, Depth, Slew · `GUIDE` |
| F3 | **FILTER** | `FILTER`: Type, Cutoff, Reso, Flt Env · `SHAPER`: Key Track, Vel Cut, Drive, Fold · `BOTTOM`: Sub Osc, Sub Wave, Hi Cut, DC High · `TONE`: Low, Mid, High, Width |
| F4 | **ENV** | `AMP ENV` ADSR · `MOD ENV` ADSR · `LFO 1` & `LFO 2` (Rate, Shape, Sync, Fade) |
| F4 again | **MOD** | 4-slot Bipolar Modulation Matrix (`SLOT 1`–`SLOT 4`): Source (incl. **ByteCV**), Target, Amount |
| F5 | **FX** | `CHORUS` · tempo-synced `DELAY` · Shimmer `REVERB` · `PLAY` (Voices, Glide, Bend, Vel Level) |
| F6 | **BENT** | Exposed petrol-emerald PCB (`REV GC-98`, Sierpinski mascot): `MOD A` (Xtal Sag, Bit Flip, Addr Short, Rail Starve) · `MOD B` (Bus Leak, Glitch Hold, ALU Chip, **BEND**) |

## Factory Programs (32)

Classic 42, Sierpinski Loom, Arcade Symphony, Byte Rave Song, Arp Steps, XOR Sub Bass, Acid Math Line, Liquid Swarm
Lead, Fractal Silk Pad, Glass Ring Bells, Dub Math Chords, Cyber Choir, Pulse Organ, Bit Cathedral, Float Sine Keys,
Float Harp Arp, Float Space Drift, Polyrhythm Engine, Breakbeat Logic, Pad Slice Machine, Micro Glitch IDM, Wavetable
Micro, Alien Shortwave, XOR Ring Monster, ByteCV Acid Filter, Custom Bit Composer, One-Bit PWM Crunch, plus 5 Bent
programs (`Bent: Starved ROM`, `Bent: Address Short`, `Bent: CMOS Melt`, `Bent: Glitch Latch`, `Bent: Overclock Chaos`).

## Install

1. Copy the folder `GreasyCratez - VST - Bytez` into `VST2 Plugins` at the top of an MPC drive.
2. Requires **MPC OS 3.10.1 or later** with **Preferences → Enhancements (Beta) → Enable Enhancements** and
   **External Plugin Support** switched on.
3. Because Bytez is an **instrument**, it does **not** run on the MPC Sample (which loads effects only).

## Build

```bash
python tools/build_all.py
```

3D hardware plates in `tools/chassis/` are pre-baked with Blender 5.1 (`python tools/panel_paint.py` then
`blender -b -P tools/render_plates.py -- --all`); `build_all.py` never needs Blender.

## Contact

Found a bug? Open an issue with the plugin version, your MPC model and MPC OS version.
Anything else: [support@greasy.wtf](mailto:support@greasy.wtf) · [Discord](https://greasy.wtf/discord) ·
[greasy.wtf/cratez](https://greasy.wtf/cratez).

## Licence

MIT (see [LICENSE](LICENSE)). Copyright (c) 2026 GreasyCratez.
Fonts: Barlow Semi Condensed and Titillium Web (SIL Open Font License, `tools/fonts/`).
All DSP, skins, and presets are original code, written for the public Bytebeat technique (short integer expressions of a time counter); no code was copied from any other instrument.

More plugins: [greasy.wtf/cratez](https://greasy.wtf/cratez) and [mpcplug.com](https://mpcplug.com).
The plugins are free. [Leave a tip](https://ko-fi.com/greazy).
