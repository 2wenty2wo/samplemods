# Soloz

![Soloz](docs/screenshots/soloz.png)

![Soloz](docs/skin-preview/Soloz%20-%20PEDAL%20(clean).png)

Two one-note synthesizer pedals in one box: the guitar one and the bass one, eleven synths each. The left footswitch (or
the GUITAR / BASS key) picks the pedal, and the whole face changes from yellow to blue. Modelled on a pair of mono synth
pedals. Stereo effect for Akai MPC standalones and the MPC Sample. By GreasyCratez.

## Controls

| Control | What it does |
|---|---|
| Dry, Synth | level of what you play, and of the synthesizer |
| Sens | how easily a note triggers; on some types it also opens the sweep |
| Model | Guitar or Bass |
| Type | the eleven synths below (knob, or touch a key) |
| Ctrl, Exp | change meaning with the type; Exp is what the expression pedal does on the original |
| Engage | footswitch. Off = the input, bit for bit |
| Cutoff, Reso, Glide, Level, Drive, Release, Width | ours. Cutoff and Reso at Stock = as the type comes. Width cancels out in mono |

| # | Guitar | Ctrl | Exp | Bass | Ctrl | Exp |
|---|---|---|---|---|---|---|
| 1 | Nu Wave | cutoff | pitch wobble | Laser | attack and decay | cutoff |
| 2 | Unison | level of the fifth | cutoff | X-Fade | decay | cutoff |
| 3 | Blast | resonance | sweep range | Acid | resonance and depth | decay |
| 4 | Twin | decay | sweep depth | Cosmic | decay | pitch wobble |
| 5 | Bass | decay and depth | cutoff | Sub | octave below | cutoff |
| 6 | XOX | decay | cutoff | Growl | decay | sweep depth |
| 7 | Wub | wobble speed | cutoff | Wub | wobble speed | cutoff |
| 8 | Tinker | cutoff | added note, half steps | Unison | decay | cutoff |
| 9 | Lair | decay and range | cutoff | Twin | attack and decay | sweep depth |
| 10 | Ghost | warble depth | warble speed | Spectre | cutoff | added note, half steps |
| 11 | Blister | detune (noon = none) | added note, half steps | Oblivion | warble speed | resonance |

**BENT page** (REV GC-230): Divide (the counter miscounts), Drift, Starve (flat battery), Clock, Bleed, Glitch,
Chip (Stock / Fold / Ring) and the BEND switch. With BEND off the sound is bit-identical to stock.

## Q-Links (columns)

| Bank | Top to bottom |
|---|---|
| 1 | Dry, Synth, Sens, Ctrl |
| 2 | Type, Model, Engage |
| 3 | Exp, Cutoff, Reso, Glide |
| 4 | Level, Drive, Release, Width |

## Programs (34)

Init, G: Nu Wave, G: Unison Fifth, G: Blast, G: Twin Throat, G: Octave Bass, G: XOX, G: Wub, G: Tinker Bells, G: Lair, G: Ghost, G: Blister Fifth, G: Stacked Octaves, G: Slow Ghost, G: Acid Guitar, B: Laser, B: X-Fade, B: Acid, B: Cosmic, B: Sub, B: Growl, B: Wub, B: Unison, B: Twin, B: Spectre Octave, B: Oblivion, B: Bass Plus Sub, B: Slow Laser, B: Rubber Bass, B: Half Dry Growl, Bent: Miscount, Bent: Flat Battery, Bent: Fold And Crush, Bent: Chatter.

## Install

Copy the folder `GreasyCratez - VST - Soloz` into a `VST2 Plugins` folder at the top of an MPC drive. The MPC must
run **MPC OS 3.10.1 or later** with External plugins enabled (**Preferences → Enhancements (Beta) → Enable Enhancements**
and **External Plugin Support**).

## MPC Sample (Knob FX)

Soloz runs on the MPC Sample as a Knob FX (**firmware v1.4.0 or later**; **MIDI Config → Dev Enhancements (Beta)**, then
**Custom Plug-In Support**), installed through the MPC Sample's microSD card in SD Card Access mode. These six knobs
are all there is on the MPC Sample:

| Knob | Normal | SHIFT |
|---|---|---|
| 1 | Type | Model |
| 2 | Ctrl | Exp |
| 3 | Synth | Sens |

## How it works

A pitch tracker (`src/mono_core.h`) finds the note, its level and each new pick. It plays up to five anti-aliased oscillators
through one or two ladder filters with an envelope that every note restarts (`src/soloz_engine.h`; `recipe()` lists every type).

## Status

Checked on a computer: DSP tests (77 of 77 guitar and bass notes found once and in tune, 24 ms on
average), host simulator, loudness against the input. Tested on the MPC Key 61 (MPC OS 3.11.0.12). At most 1.2 % of one PC core in the tests; the MPC is slower and has not been measured.

## Limits

- One note at a time. A chord gives one of its notes, or jumps between them, like the pedals it is modelled on.
- The lowest bass notes take about 50 ms to start. The lowest note in the test is the G on the third
  fret of the E string (49 Hz); lower notes start later and can be a little off at first.
- The value text of Exp may only refresh when you turn that knob after changing Model or Type; the sound follows at once.
- The Type name shows both pedals, guitar / bass; the keys show only the chosen one.
- One stereo output: no separate dry jack.

## Build

From the SDK root: `python "plugins/Soloz/tools/build_all.py"` (DSP tests, native build, skin, arm32 + arm64, `host_sim`,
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
