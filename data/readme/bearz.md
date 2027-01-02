# GreasyCratez Bearz 0.1.0

![Bearz](docs/screenshots/bearz.png)

Standalone instrument • fourteen modelled drums, bass and lead • 16 step sequencer • own skin • standard MIDI

An analog-style drum computer. Every sound is made in real time; there are no samples. Play the drums from the pads, or let the built-in sequencer run with the song.

**Status:** version 0.1.0. Tested on the MPC Key 61 (MPC OS 3.11.0.12).

## Quick start

1. Play pads A01 to A16: BD1 BD2 SD RS, CY OH HH CL, CP LTC MTC HTC, CB MA BASS LEAD.
2. On GROOVE set **Run** to With Song, then press Play on the MPC. **On** runs without the song.
3. On STEPS pick a drum at the bottom and turn the sixteen step knobs.

## Pages

- **BEARZ**: the machine's front. Small knobs for every drum, sixteen buttons with lamps, and four Q-Link columns.
  The left buttons choose what the sixteen buttons do: play, switch steps, or mute.
- **STEPS**: one beat in each column. Layers: Accent, Flam, Bend, Data (sound of the step), Note (bass and lead).
  Second page **GROOVE**: track length, shuffle and shift, pattern, part A / B, chain, scale, keyboard.
- **KICKS**, second page **SNARE** (snare, clap, rimshot)
- **METAL**, second page **TOMS** (each one a tom or a conga)
- **SYNTHS**: bass and lead
- **LEVEL**, second pages **PAN** and **MUTE**

## Sequencer

16 patterns, each with an A and a B part of 16 steps. Every track has its own length (1 to 16), shuffle and shift. Three
accent levels, 16 flams (not on clap, bass, lead), bends on both kicks, snare and toms. Patterns are saved with the project.
"Stock" puts the factory pattern back. Pattern 16 is empty.

If MPC automation is set to write, step knobs are recorded like any other knob. Leave it on Read while you edit steps.

## Kits

32 kits. A kit changes the sounds and picks a pattern. It does not change your patterns or stop the sequencer.

## Good to know

- No roll button: use Note Repeat on the MPC. No knob recording: use MPC automation.
- No MIDI, sync or CV output. Plugins cannot send MIDI to the MPC.

## Install

Needs MPC OS 3.10.1 or later with External plugins enabled: Preferences > Enhancements (Beta) > Enable Enhancements and
External Plugin Support. Copy the folder "GreasyCratez - VST - Bearz" into a `VST2 Plugins` folder on a drive. It is an
instrument, so it does not run on the MPC Sample.

CPU on the development PC: about 1.4 % of one core with a busy kit, 2.9 % at worst. Not measured on an MPC.

## Build

`python tools/build_all.py` (kits, sound tests, skin, native, arm32, arm64, host test, previews, Q-Link check). The panel
plates are Blender renders: `python tools/build_all.py --render` after a layout change.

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

MIT (see [LICENSE](LICENSE)). Copyright (c) 2026 GreasyCratez. Fonts: SIL OFL (`tools/fonts/`) and DejaVu Sans Mono
(`tools/panel/kit/fonts/LICENSE-DejaVu.txt`).
