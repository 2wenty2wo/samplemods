# GreasyCratez Glimmerz 0.1.0

![Glimmerz](docs/screenshots/glimmerz.png)

Standalone instrument • own skin • standard MIDI

A scanning-wave synthesizer for Akai MPC standalones, in the manner of the late-1990s knob synths. A wave here is not one
shape but a **row of sixteen frames**, and everything can move the place where it is read: envelopes, an LFO, a noise
generator, the wheel, pressure, even the arpeggiator. **Two layers** of two scanning oscillators, each layer with its own
resonant filter, three envelopes, LFO and noise. **Five live macros** (Scan, Bright, Shimmer, Wash, Wild) move the whole
sound, a **32-pattern arpeggiator** plays it, an insert effect and a reverb finish it. The display shows both layers'
waves and the line where the newest note is reading them.

The engine, the 24 waves, the 32 patterns, the 56 programs and the panel are our own; the idea is the classic one.

## Status (honest)

- **Built and tested on the PC** (2026-12-26) and **tested on an MPC Key 61** (MPC OS 3.11.0.12, 2026-12-27): engine probe (A4 plays at 440.000 Hz; the roughest wave is -56 dB between
  its harmonics; every wave changes along its row; the filter falls 23 dB an octave in Low 24; all 11 sources reach scan,
  pitch and filter; the five key modes; all 32 patterns sound and end, with timing, swing, song lock and Hold checked;
  display limits; played-again notes do not pop; a random stress run at 44.1 / 48 / 96 kHz; every program finite, under
  full scale, balanced and silent after release), SDK validator, host simulator, preset report, logo check, native + arm32
  + arm64 builds, previews of all pages looked at, and every
  Q-Link turned over its range while keys were played (`tools/qlink_notes.py`): the sound and the value text follow.
- The programs were written from how the engine works and **levelled by measurement**. Expect to tune some by ear.
- CPU on the PC: eight voices, both layers and effects about 2 % of one core. The MPC is many times slower; no hardware
  figure is claimed. If the CPU meter climbs: lower **Voices** (PLAY) or play one layer (**Key Mode** Only A).
- The waves take 16 MB of memory, shared by every instance, and about 0.15 s to build on the PC when the first instance
  loads. The MPC will take longer (not measured).

## Pages

| Key | Page | What is on it |
|---|---|---|
| 1 | **GLIMMERZ** | Both layers' waves, live. Scan, Bright, Shimmer, Wash; Wild, Blend A-B, Key Mode (Layer, Split, Touch, Only A, Only B), Split Key; Arp, Pattern, Rate, Range |
| 2 | **LAYER A / A FILTER / A MOD** | Press again for the next one. Two waves with Frame, Semi, Fine; what moves the frames; balance, level, pan; the filter and its envelope; loudness; mod envelope, LFO, noise, pitch |
| 3 | **LAYER B / B FILTER / B MOD** | The same for layer B |
| 4 | **ARP** | The pattern as a picture with its steps; gate, swing, accent, Arp Scan; Hold, which layer it plays, an added note, chance |
| 5 | **FX** | An insert (15 types), a space (hall, room, plate, gated, echoes), width, low / mid / high, volume |
| 6 | **PLAY** | Voices, glide, bend, octave; wheel and pressure; drift, phase, stepped or smooth frames, grain |

Every page is laid out in vertical columns of four for the Q-Links.

## Playing it

- **Scan** is the knob to reach for: it slides all four oscillators along their frames.
- **Wild** does nothing until you patch it: choose *Wild Knob* as a source on any Scan, Pitch or Filter page.
- **Arp Scan** lets a pattern move the frames as well as the notes. In the pattern's picture that is the coral line.
- **Arp Plays Layer A** leaves layer B under your fingers: a pattern over a held pad from one chord.
- **Touch** (Key Mode) plays layer A when you play softly and brings in B when you play hard.

## Not in this version

No MPE. No samples or ROM waves from any instrument: the waves are built from formulas when the plugin loads. No user
waves or patterns, two layers (not four), no BENT page, no hardware-controller CC map, no desktop layout (the desktop
shows the touch pages).

## Install

Copy the folder `GreasyCratez - VST - Glimmerz` into a `VST2 Plugins` folder on a drive of your MPC. The MPC needs
MPC OS 3.10.1 or later, and External plugins switched on: Preferences → Enhancements (Beta) → Enable Enhancements and
External Plugin Support. It is an instrument, so it does not run on the MPC Sample.

## Building

`python tools/build_all.py` from this folder (inside the MPC Plugin SDK at `plugins/Glimmerz`): parameter contract,
factory bank, engine probe, native build, skin, logo check, tile, arm32 + arm64, host simulator, preset report,
previews, zip. The panel plates in `tools/chassis/` are baked art: `python tools/panel_paint.py`, then
`blender -b -P tools/render_plates.py -- --page <PAGE>` for each page (Blender 5.x); the normal build never runs Blender.

All DSP and all waves are our own; no code, tables or samples from anyone else.

## Changes

- **0.1.0**: first public release.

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

MIT, Copyright (c) 2026 GreasyCratez. Fonts: Barlow Semi Condensed and Titillium Web (SIL Open Font License, see
`tools/fonts/`).
