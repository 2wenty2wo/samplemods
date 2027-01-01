# GreasyCratez Softkeyz 0.1.0

![Softkeyz](docs/screenshots/softkeyz.png)

Standalone instrument • own skin • standard MIDI

A hybrid synthesizer for Akai MPC standalones, in the manner of the digital workstations of the mid-1980s: grainy
digital waves into a warm filter. Every voice has **three oscillators** that read 40 short waves, one resonant four-pole
filter, **four envelopes** with three levels and four times each, and **three LFOs**. Fifteen sources can be patched,
two at a time, to every oscillator's pitch and level and to the filter. The wide amber display shows the sound from left
to right: waves, levels, filter, loudness, each over the Q-Link column that turns it.

The engine, the 40 waves, the 56 programs and the panel are our own; the idea is the classic one.

## Status (honest)

0.1.0 tested on MPC Key 61 (MPC OS 3.11.0.12) on 2026-12-27.
- **Built and tested on the PC** (2026-12-26): engine probe (A4 plays at 440.000 Hz; a clean saw is -91 dB or better
  between its harmonics; Sync, AM; the filter falls 23 dB an octave, Resonance lifts the cutoff by 15 dB and never sings
  by itself; envelope times are durations; levels may go below zero; Full Cycle; the LFO's fade; all 15 sources reach
  pitch, level, filter and pan; display limits; played-again notes do not pop; a random stress run at 44.1 / 48 / 96 kHz;
  every program finite, under full scale, balanced and silent after release), SDK validator, host simulator, preset
  report, logo check, native + arm32 + arm64 builds, previews of all pages looked at, and every
  Q-Link turned over its range while keys were played (`tools/qlink_notes.py`): the sound and the value text follow.
- The programs were written from how the engine works and **levelled by measurement**. Expect to tune some by ear.
- CPU on the PC: eight voices about 1.7 % of one core. The MPC is many times slower; no hardware figure is claimed. If
  the CPU meter climbs, lower **Voices** (PLAY).

## Pages

| Key | Page | What is on it |
|---|---|---|
| 1 | **SOFTKEYZ** | The display; the three waves and Grit; the three volumes and Drive; Cutoff, Resonance, Envelope, Keys; loudness Attack, Decay, Sustain, Release |
| 2 | **OSC 1 / 2 / 3** | Press again for the next one. Wave, Octave, Semi, Fine; two sources each for pitch and level |
| 3 | **FILTER** | The filter; its two sources; voice level and pan; Sync, AM, Grit, Drift |
| 4 | **ENV 1 / 2 / 3 / 4** | Three levels, four times, velocity, key decay, mode (Normal, Full Cycle, Loop). Envelope 4 is the loudness |
| 5 | **LFO 1-2 / LFO 3** | Rate, shape, sync, reset; the depth's start, delay and end; Human |
| 6 | **FX / PLAY** | Chorus, delay, reverb, drive, low, high, volume; voices, glide, bend, octave, wheel, spread |

Every page is laid out in vertical columns of four for the Q-Links.

## Playing it

- **Grit** (first page) goes from clean waves to raw 8-bit ones. At 100 the high notes are plainly rough; that is the point.
- **Envelope times are lengths.** Time 1 is how long the way to Level 1 takes, however far it is.
- **Levels below zero** on envelopes 1-3 pull a pitch or the filter down before it comes up.
- **AM and Sync** use oscillator 1 to shape oscillator 2: turn oscillator 1's own volume down to hear only the result.
- **Mode Loop** on an envelope makes it a fourth LFO with your own shape.

## Not in this version

No MPE. No samples or ROM waves from any instrument: the waves are built from formulas when the plugin loads. No
sequencer (the MPC has one), no import of old sound files, no BENT page, no hardware-controller CC map, no desktop layout
(the desktop shows the touch pages).

## Install

Copy the folder `GreasyCratez - VST - Softkeyz` into a `VST2 Plugins` folder on a drive of your MPC. The MPC needs
MPC OS 3.10.1 or later, and External plugins switched on: Preferences → Enhancements (Beta) → Enable Enhancements and
External Plugin Support. It is an instrument, so it does not run on the MPC Sample.

## Building

`python tools/build_all.py` from this folder (inside the MPC Plugin SDK at `plugins/Softkeyz`): parameter contract,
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
