# Kilnz

![Kilnz](docs/screenshots/kilnz.png)

A stereo heat box for Akai MPC, by GreasyCratez: eight drive circuits, a multimode filter and equaliser, a gate, seven
digital effects in a choice of orders, an envelope and two LFOs. Effect, stereo in / out. All DSP and artwork is our own.

**Status:** 0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12). See CPU below before using everything at once.

## Page 1 (HEAT): the machine and its Q-Link box

Left, the machine, every control live: Main Volume; Active (bypass); the big Character selector (Clean Boost, Saturation,
Glow, Mid Push, Crunch, Distortion, Fuzz, High Gain); Drive, Level, Mix; the four knobs under the screen (Env > Freq,
LFO1 > Freq, Freq Pan, Dirt); EQ Low and High; Frequency, Resonance, the arrow keys (filter type) and Bypass (filter on /
off); Navigation (the order of the blocks); YES / NO (the digital blocks in or out); the gear (2x or 4x oversampling).
The FLOW / HEAT / FX / MOD keys show which page you are on (the MPC's page format has no page buttons; use the function
keys).

Right, four Q-Link columns, top to bottom:

| Column 1 | Column 2 | Column 3 | Column 4 |
|---|---|---|---|
| Drive | Frequency | EQ Low | Env > Freq |
| Circuit | Resonance | EQ High | LFO1 > Freq |
| Level | Filter Type | Gate | Freq Pan |
| Mix | Filter on | Volume | Dirt |

## Other pages

| Key | Page | Columns |
|---|---|---|
| F2 | FLOW | Order, FX Blocks, Quality, Active. Gate threshold, hold, release, range. Bits, Warble, Compressor, Bass Focus. Chorus, Delay, Reverb |
| F3 | FX 1 | Bits (rate, depth, filter, mix). Warble (depth, speed, base, width; noise, noise HPF, stereo, mix). Bass Focus |
| F3 again | FX 2 | Compressor (and on / off). Chorus. Chorus on / off, Order, FX Blocks, Quality |
| F3 again | FX 3 | Delay (time in 128th notes, ping pong, width, feedback, HPF, LPF, mix, on / off). Reverb (and on / off) |
| F4 | MOD envelope | Envelope (AR, AD, Follow), listening filter, amounts to cutoff, two envelope destinations, both LFOs' second destinations |
| F4 again | MOD LFO | LFO 1 and LFO 2: speed, multiplier, wave, start; mode, fade, first destination |
| F5 | BENT | our addition, a circuit-bent board: Starve, Leak, Hum, Cold Joint, Lost Clock, Overheat, Diodes, and Bend |

36 programs: Init, 31 by use, 4 bent ones. Delay times and tempo-locked LFOs follow the MPC's tempo (120 if it gives none).

## Knob FX (MPC Sample)

| Knob | 1 | 2 | 3 |
|---|---|---|---|
| plain | Drive | Circuit | Freq |
| SHIFT | Mix | Reso | High |

## Install

Copy the folder `GreasyCratez - VST - Kilnz` into a `VST2 Plugins` folder at the top of an MPC drive. The MPC must run
MPC OS 3.10.1 or later with External plugins enabled (Preferences → Enhancements (Beta) → Enable Enhancements and External
Plugin Support). On an **MPC Sample** it runs as a Knob FX (firmware 1.4.0 or later; MIDI Config → Dev Enhancements
(Beta), then Custom Plug-In Support), installed through its microSD card in SD Card Access mode.

## Build

`python tools/build_all.py` (tests, skin, native + arm32 + arm64, host_sim, zip). The 3D plates in `tools/chassis/` are
checked in; to bake them again: `blender -b -P tools/render_box.py -- --page=face` (also flow, fx1, fx2, fx3, env, lfo).

## CPU

Kilnz is heavier than most of these effects. The aim is 3 % of one core of the test PC or less, and with everything on it
can go over that:

| Setting | Share of one PC core |
|---|---|
| Init (drive section only), 2x | 1.1 to 1.7 % |
| Every block on, 2x | 2.3 to 3.1 % |
| Every block on, 4x | 3.4 to 4.4 % |

The MPC's ARM core is several times slower than the PC core, and CPU load on the MPC has not been measured. If a project
struggles, use 2x instead of 4x and switch off the blocks you do not need.

## Limits

- Peak Hunter is up to 2.2 dB over the input on a sustained pad.
- Not tried on an MPC Sample or in the MPC desktop software.

## Changes

- 0.1.0: first release.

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

MIT, see [LICENSE](LICENSE). Fonts under the SIL Open Font License and the DejaVu licence (`tools/fonts/`).
