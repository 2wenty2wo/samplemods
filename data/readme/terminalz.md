# Terminalz

![Terminalz](docs/screenshots/terminalz.png)

A vector and wave-sequencing synthesizer for Akai MPC standalone, in the manner of the early-1990s digital workstations.

**Status: 0.1.0, tested on an MPC Key 61.** The CPU load on the MPC has not been measured.

## What it does
- Two parts (layer or split), 8 notes each. Each part: 1, 2 or 4 oscillators placed in a diamond, A B C D.
- Each oscillator plays one of 104 waves or a wave sequence: up to 32 steps, each with wave, tune, level, duration and
  crossfade, a loop (forward, back and forth, backward) and repeats. 32 built in, 8 of your own.
- Mix envelope of five points with loop, plus joystick and modulation.
- 24 dB low-pass without resonance, plus an exciter. Two effect processors. 48 performances.

## Pages (function keys)
1. **TERMINALZ**: the front panel (joystick, display, six soft keys, cursor, INC / DEC, dial, keypad, COMPARE, EXIT, JUMP)
   over four Q-Link columns. Sub-tabs: PERF (parts and zones), PITCH.
2. **WAVES** 1 / 2: wave, level and tune of A to D.
3. **WAVE SEQ**: the sequence drawn to time and its step editor; SEQ CLOCK: tempo, start step.
4. **VECTOR** 1 / 2: mix envelope and its points.
5. **FILTER** / AMP / ENV1 for each part.
6. **FX**.

## How to
- Display: cursor keys move the frame; INC, DEC, the dial or a typed number plus ENTER change the field. JUMP swaps the part.
- Change a built-in wave sequence: WAVE SEQ page, COPY TO RAM, then edit the copy. Your 8 sequences are saved in the project.
- Sync to the MPC: SEQ CLOCK, Tempo From = MPC. Run From = Bar ties the steps to the song position.

## Honest limits
- Not a copy: waves, sequences, performances and effects are our own; level, time and cutoff scales are estimates.
- One filter per voice (both parts have their own), 32 steps a sequence, 2 parts, 16 effect types.
- No velocity zones, alternate scales or hard sync.
- FX Bus of a part does something only with FX Routing = Parallel.
- A performance picked on the display may not change the name in the MPC's preset menu.
- How the joystick pad, the display highlight and the moving dot look on an MPC has not been seen.

## CPU
About 2 % of one desktop core with the heaviest built-in performance, under 3 % with two parts of four wave sequences each.
The load on the MPC has not been measured.

## Install
Copy the built `GreasyCratez - VST - Terminalz` folder into a `VST2 Plugins` folder on a drive. Needs MPC OS 3.10.1 or later
with External plugins enabled (Preferences → Enhancements (Beta)). It is an instrument: it does not run on the MPC Sample.

## Build
`python tools/build_all.py` (SDK 1.2, Pillow, NumPy, Zig). The plates in `tools/chassis/` come from
`tools/render_plates.py` (Blender 5).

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

MIT (see [LICENSE](LICENSE)). Copyright (c) 2026 GreasyCratez.
