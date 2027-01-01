# Stringz

![Stringz](docs/screenshots/stringz.png)

A polyphonic nine-voice string ensemble and string synthesizer pedal for Akai MPC standalones. Play guitar, keys, synths or loops through it and it transforms your notes
polyphonically into nine orchestral string sections, vintage string machines and infinite freeze pads. Effect plugin
(stereo in and out). By GreasyCratez.

## Controls

| Control | What it does |
|---|---|
| Dry | untouched input level (0 to 100 %) |
| Effect | string ensemble level (0 to 100 %) |
| Ctrl 1 | voice-adaptive control (Symphonic: sub-octave mix on low notes; Poly 80s: 5-step octave selector; PCM: tone tilt; Floppy: blend balance; Ensemble: stereo chorus mix; Analog Str: 4-stage phaser depth; Freeze voices: freeze swell depth) |
| Ctrl 2 | voice-adaptive control (Symphonic / PCM / Floppy / Analog Str: tone/brightness; Poly 80s: filter envelope sweep; Ensemble: chorus rate; Freeze voices: auto-freeze hold decay time) |
| Voice | 1 Symphonic, 2 Poly 80s, 3 PCM, 4 Floppy, 5 Ensemble, 6 Analog Str, 7 Orch Freeze, 8 Synth Freeze, 9 Vox Freeze |
| Engage | footswitch: off = bit-exact buffered dry bypass (20 ms clickless crossfade) |
| Level, Tone, Ensemble, Attack, Space, Spread, Hold | output trim, dark-to-bright tilt EQ, 3-phase BBD string ensemble depth, bow swell speed, string-hall ambience, stereo width, and manual Freeze Hold latch |

Two pages: **PEDAL** (the 3D pedal on oiled butcher-block desk + charcoal/cream-gold control deck) and **BENT**
(circuit bends, REV GC-145: Rosin, Drift, Clock, Ghost, Starve, Flutter, Voicing, Bend; with Bend off the audio is
bit-identical to stock).

## Q-Links (Key 61 / Column Banks)

| Bank | Q-Link 1 to 4, top to bottom |
|---|---|
| 1 (PEDAL) | Dry, Effect, Ctrl 1, Ctrl 2 |
| 2 (VOICE) | Voice, Engage |
| 3 (OURS: BOW) | Level, Tone, Ensemble, Attack |
| 4 (OURS: MORE) | Space, Spread, Hold |
| BENT 1 / 2 | Rosin, Drift, Clock, Ghost / Starve, Flutter, Voicing, Bend |

## Programs (17)

Init, Grand Symphonic, Neon 80s Pad, Studio PCM Lush, Optical Disc, Phased Ensemble, Analog Brass Swell,
Auto Orch Drone, Synth Cloud Hold, Cathedral Choir Pad, Tight Pizzicato, Lo-Fi Sample Glue, Cinematic Sub Bed,
plus four "Bent: ..." programs (Sawed Rosin, Haunted Disc, 8-Bit Shimmer, Dying Bow).

## Install

Copy the folder `GreasyCratez - VST - Stringz` into a `VST2 Plugins` folder at the top of an MPC drive. The MPC must
run **MPC OS 3.10.1 or later** with External plugins enabled (**Preferences → Enhancements (Beta) → Enable Enhancements**
and **External Plugin Support**).

## MPC Sample (Knob FX)

Stringz runs on the MPC Sample as a Knob FX (**firmware v1.4.0 or later**; **MIDI Config → Dev Enhancements (Beta)**,
then **Custom Plug-In Support**), installed through the MPC Sample's microSD card in SD Card Access mode. These six
knobs are the plugin's entire UI on the MPC Sample:

| Knob | Normal | SHIFT |
|---|---|---|
| 1 | Voice | Ctrl 1 |
| 2 | Effect | Ctrl 2 |
| 3 | Dry | Attack |

Program 0 (Init) boots engaged with Symphonic, Dry 50 %, Effect 75 %, Ctrl 1 55 %, Ctrl 2 42 %, Attack 63 ms.

## How it works

A 76-band polyphonic ERB complex filter bank (`src/stringz_bank.h`) derives pure algebraic octave harmonics and
sub-octave body directly from the input signal — with no note-detection latency and no pitch-quantised steps, so vibrato,
bends and full chords track continuously. Per-voice formant sculpting, a 4-stage analog phaser, a bipolar filter envelope,
a classic 3-phase BBD string-ensemble chorus, a 4-line string-hall reverb, and a dual-grain auto/manual infinite freeze
cloud run in `src/stringz_engine.h`. No heap allocation, locks, I/O or per-sample transcendental calls in `process()`.

## Status

0.1.0 tested on MPC Key 61 (MPC OS 3.11.0.12) on 2026-12-27.

Measured offline on PC (`tests/dsp_test.cpp`, 48 kHz):

- Bypass: bit-exact dry passthrough (`0.0` sample difference).
- Bend Off: bit-identical to stock across all 9 voices (`0.0` sample difference).
- Auto Freeze (voices 7–9): holds sustained harmonic cloud (`RMS 0.0644` at 2–3 s after input stops) and smoothly re-triggers on new phrases.
- Worst-case BENT CPU: **2.12 %** of one PC core (48 kHz stereo); the MPC's ARM core is slower and has not been measured yet.

## Limits

- Works best on pitched instruments (guitar, keys, synths, vocals, melodic samples); broadband noise or heavy drum loops
  excite all bands at once.
- One stereo output carrying the Dry/Effect mix (no separate physical Dry jack).
- Real-hardware CPU load and touch ergonomics have not yet been verified on an MPC or MPC Sample.

## Build

From the SDK root: `python "plugins/Stringz/tools/build_all.py"` (unit tests, native build, skin, arm32 + arm64,
`host_sim`, validator, zip).

## Changes

- **0.1.0** (2026-12-27) First public release.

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

MIT licence, Copyright (c) 2026 GreasyCratez. Zero third-party DSP code; all code and artwork are original. Fonts in
`tools/fonts/` are under the SIL Open Font License.
