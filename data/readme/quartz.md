# Quartz (GreasyCratez)

![Quartz](docs/screenshots/quartz.png)

Four-operator FM instrument for Akai MPC standalone, with a full RACK mode and a sine-only COMPACT mode.
Our own design and programs. It has not been compared with any hardware.

**Status: 0.2.2, tested on an MPC Key 61.** The CPU load on the MPC has not been measured.

## What it does

- Four operators, 8 algorithms, feedback on operator 4, 8 operator waves, 64 ratios with fine steps or a fixed frequency.
- Envelope with two decays, EG shift, rate and level scaling, reverb rate, per-operator velocity, breath bias and amp mod.
- LFO (4 waves), pitch envelope, poly or mono with portamento, bend, wheel, breath (channel pressure or CC 2), foot (CC 4).
- Two voices at once (layer or split), echo of the notes (also up or down in pitch), automatic pan, one-key chords.
- CONVERTER clean / late / early. Also: Bright, Attack, Decay, Release, Mutate, low-pass
  filter, chorus, delay, reverb.
- Reads 32-voice four-operator bank files (.syx) from your drive. No factory voices are included.
- 64 programs of our own, basses first.

## Pages

| Button | Page | What is there |
|---|---|---|
| F1 | VOICE | the eight algorithms (tap one), operators on or off with their levels in red, tone, shape, mix, Mutate |
| F2 | EDITOR | all four operators at once: envelope picture, level, frequency, attack, decay; one Q-Link column each |
| F3 | OPERATOR, ENVELOPE | tap an operator, then set it; its envelope drawn as you turn |
| F4 | LFO / PITCH | LFO and pitch envelope |
| F5 | LAYER, PLAY | two voices, echo, pan; mono, wheel, breath, foot, chord |
| F6 | EFFECTS, FILES | converter and effects; bank files |

The LCD shows the voice's name, and for two seconds the setting you turn. Blue print = the voice, rust print = everything else.
The black and white windows look like old computer editors; the envelope pictures show the shape, not true time.

A and B at the top choose which of the two voices the pages edit. RACK is the full instrument; COMPACT is sine only with
no fixed frequency, fine or EG shift. COMPACT covers those controls and keeps their values.

## Your own banks

1. Copy .syx or .sysex files into `Content/Banks` in the plugin folder.
2. On FILES, turn **BANK** to a file. Its first voice plays.
3. Turn **VOICE** for the other 31.

Added files? Turn BANK back to None and it looks again. Updating the plugin replaces that folder, so keep a copy of your files.
The file page still opens a file from any folder.

## Install

Copy the folder `GreasyCratez - VST - Quartz` into a `VST2 Plugins` folder on a drive. The MPC needs MPC OS 3.10.1 or later
and External plugins enabled (Preferences -> Enhancements (Beta) -> Enable Enhancements and External Plugin Support).
It is an instrument, so it does not run on the MPC Sample.

## CPU

On the build PC: at most about 3 % of one core with 16 voices. The MPC is much slower than that PC; the load on the MPC has not been measured.

## Build

`python tools/build_all.py` (needs Pillow; Blender only to re-bake the panels: `tools/panel_paint.py`, `tools/render_all.py`).

MIT licence. Fonts: Barlow Semi Condensed and Titillium Web (SIL OFL).

## Changes

- 0.2.2: a `Banks` folder for your .syx files, and a Bank knob on FILES that picks one. Tested on the MPC Key 61 (MPC OS 3.11.0.12).
- 0.2.1: factory preset volumes evened out, so this plugin matches the other GreasyCratez instruments. Saved projects keep their volume.
- 0.2.0: first public release.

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
