# Synthz

![Synthz](docs/screenshots/synthz.png)

![Synthz](docs/skin-preview/Synthz%20-%20PEDAL%20(clean).png)

A synthesizer pedal: play guitar, keys or a loop through it and every note of every chord becomes a synthesizer. Nine
synths, no MIDI. Modelled on a nine-voice synthesizer pedal.
Stereo effect for Akai MPC standalones and the MPC Sample. By GreasyCratez.

## Controls

| Control | What it does |
|---|---|
| Dry, Synth | level of what you play, and of the synthesizer. With both up the sum stays about as loud as the input |
| Voice | the nine instruments below (knob, or touch a key) |
| Ctrl 1, Ctrl 2 | change meaning with the voice; the panel says which |
| Engage | footswitch. Off = the input, bit for bit |
| Reso | ours: resonance of the voice's filter. 30 = as the voice comes |
| Level, Tone, Drive, Attack, Chorus, Space, Spread | ours: output trim, dark to bright, grit, fade-in per note, chorus, room, stereo width |

| # | Voice | Ctrl 1 | Ctrl 2 |
|---|---|---|---|
| 1 | Fat Poly | tone | octave: -1, 0, +1, +2 |
| 2 | Fifths | filter sweep time | second oscillator, 8 intervals |
| 3 | Vibe Synth | filter and overtones | vibrato |
| 4 | Glide Lead | level of a gliding one-note lead (Synth = the chord synth) | glide time |
| 5 | Mini Sweep | left of noon sweeps up, right sweeps down; further = slower | octave |
| 6 | Fuzz Solo | tone | octave |
| 7 | Moon Bass | filter sweep time | octave: -2, -1, 0 (one note at a time) |
| 8 | Strings | tone | attack |
| 9 | Six Voice | tone | ensemble depth |

**BENT page** (REV GC-228): Slip (octaves slip), Bleed (notes leak into their neighbours), Drift (will not stay in tune), Clock, Hum, Cross
(left and right feed each other), Rails (Stock / Sag / Hot) and the BEND switch. With BEND off the sound is bit-identical to stock.

## Q-Links (columns)

| Bank | Top to bottom |
|---|---|
| 1 | Dry, Synth, Ctrl 1, Ctrl 2 |
| 2 | Voice, Engage |
| 3 | Level, Tone, Reso, Drive |
| 4 | Attack, Chorus, Space, Spread |

## Programs (34)

Init, Brass Wall, Low Fat Chords, Glass Poly, Fifth Gear, Octave Pluck, Organ Fifths, Quick Zap, Seasick Poly, Slow Bloom, Power Harmonics, Gliding Solo, Trombone Lead, Chord And Lead, Toy Sweep, Backward Sweep, Small Sweep High, Square Solo, Octave Fuzz, Sub Fuzz, Pedal Bass, Deep Space Bass, Funk Bass, String Machine, Slow Strings, Guitar And Strings, Warm Six, Ensemble Six, Dust Pad, Loop To Synth, Bent: Slipping Divider, Bent: Flat Battery, Bent: Cheap Clock, Bent: Crossed Voices.

## Install

Copy the folder `GreasyCratez - VST - Synthz` into a `VST2 Plugins` folder at the top of an MPC drive. The MPC must
run **MPC OS 3.10.1 or later** with External plugins enabled (**Preferences → Enhancements (Beta) → Enable Enhancements**
and **External Plugin Support**).

## MPC Sample (Knob FX)

Synthz runs on the MPC Sample as a Knob FX (**firmware v1.4.0 or later**; **MIDI Config → Dev Enhancements (Beta)**, then
**Custom Plug-In Support**), installed through the MPC Sample's microSD card in SD Card Access mode. These six knobs
are all there is on the MPC Sample:

| Knob | Normal | SHIFT |
|---|---|---|
| 1 | Voice | Ctrl 2 |
| 2 | Ctrl 1 | Dry |
| 3 | Synth | Reso |

## How it works

A bank of narrow filters splits the input; each band's harmonics are made with algebra from the band itself
(`src/nine_bank.h`), so chords, bends and vibrato pass straight through. Then a four-pole ladder filter per side, swept by an
envelope that each new attack restarts (`src/synthz_engine.h`). Glide Lead and Moon Bass also follow single notes with a pitch
tracker and real oscillators (`src/mono_core.h`).

## Status

Checked on a computer: DSP tests, host simulator, loudness against the input. Tested on the MPC Key 61 (MPC OS 3.11.0.12). At most 3.6 % of one PC core in the tests; the MPC is slower and has not been measured.

## Limits

- Very low notes (under about 60 Hz) take about 50 ms to lock on Moon Bass and Glide Lead; others take about 25 ms.
- The value text of Ctrl 1 and Ctrl 2 may only refresh when you turn that knob after changing the voice; the sound follows at once.
- Noisy or very distorted input blurs the upper harmonics.
- On drums and bass the original low end is replaced, not added to: turn Dry up to keep it.
- One stereo output: no separate dry jack.

## Build

From the SDK root: `python "plugins/Synthz/tools/build_all.py"` (DSP tests, native build, skin, arm32 + arm64, `host_sim`,
validator, zip). The pedal picture is baked: `python tools/face_paint.py`, then `blender -b -P tools/render_pedal.py`.

## Changes

- **0.1.0** first release.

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
