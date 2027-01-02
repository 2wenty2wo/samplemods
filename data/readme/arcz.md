# Arcz

![Arcz](docs/screenshots/arcz.png)

A mono synth voice made by an electric arc: 49 sounds in 7 banks (Bass, Lead, Pluck, Drum, Metal, Static, Spark), six
notched sliders, seven accent modes and a sixteen-pad spark kit. GreasyCratez, version 0.1.0, instrument.

**Status:** version 0.1.0. Tested on the MPC Key 61 (MPC OS 3.11.0.12).

## Pages

- **PANEL**: the voice module (touch its sliders, knobs, TRIG, ACC, CLUTCH, ALT) and four Q-Link columns: Voice, Arc, Sound, Tone.
- **ACCENT**: accent mode, time, level, shape; how it is played; CV amounts.
- **KIT**: the sixteen pads (notes 36..51) and kit tune, level, hat choke.
- **SETUP**: tuning, glide, bend, width, room, output, ALT, CLUTCH, PANIC.

## Playing

Mono, last key wins. Trigger: Trig, Gate, Loop, Osc, On/Off. Osc keeps ringing until all notes off, stop or PANIC.
Mod wheel and pressure can drive the CV knobs (CV Source). Pitch bend 0..12 semitones. Kit mode by Key Mode or MIDI
channel 10. 42 programs. CPU (one PC core): 1 to 1.7 % mono, 2.2 to 3.3 % with four kit voices, depending on how busy the PC was.

## Installing

Copy `GreasyCratez - VST - Arcz` into a `VST2 Plugins` folder on a drive. Needs MPC OS 3.10.1 or later with
Preferences -> Enhancements (Beta) -> Enable Enhancements and External Plugin Support. It is an instrument: it does not
run on the MPC Sample.

## Building

`python tools/build_all.py`. Skin plates: `python tools/make_skin.py --render` (Blender). MIT.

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

MIT, Copyright (c) 2026 GreasyCratez. Original DSP and artwork. Fonts under the SIL Open Font License, in `tools/fonts/`.
