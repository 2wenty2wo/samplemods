# Keyz

![Keyz](docs/screenshots/keyz.png)

![Keyz](docs/skin-preview/Keyz%20-%20PEDAL%20(clean).png)

An electric piano pedal: play guitar or a loop through it and it comes out as tines, reeds, mallets, organ or steel drum,
chords included. No MIDI. Modelled on a nine-voice electric piano pedal.
Stereo effect for Akai MPC standalones and the MPC Sample. By GreasyCratez.

## Controls

| Control | What it does |
|---|---|
| Dry, Keys | level of what you play, and of the keyboard. With both up the sum stays about as loud as the input |
| Voice | the nine instruments below (knob, or touch a key) |
| Ctrl 1, Ctrl 2 | change meaning with the voice; the panel says which |
| Engage | footswitch. Off = the input, bit for bit |
| Strike | ours: how hard the hammers hit. 50 = as the voice comes |
| Level, Tone, Drive, Attack, Chorus, Space, Spread | ours: output trim, dark to bright, grit, fade-in per note, chorus, room, stereo width |

| # | Voice | Ctrl 1 | Ctrl 2 |
|---|---|---|---|
| 1 | Bright Tine | bass an octave below, low notes only | bell |
| 2 | Reed | tremolo depth | tremolo speed |
| 3 | Phase Case | bell and low octave | phaser speed |
| 4 | Marimba | chorus depth | chorus speed |
| 5 | Stage 88 | stereo tremolo depth | tremolo speed |
| 6 | Tri Chorus | chorus depth | chorus speed |
| 7 | Vibes | mallet attack | tremolo speed, 0 = off |
| 8 | Perc Organ | upper drawbars | rotary speed |
| 9 | Steel Drum | chorus depth | chorus speed |

**BENT page** (REV GC-229): Slip (octaves slip), Bleed (keys run together), Crack (dirty contacts), Clock, Hum, Cross (left and right feed
each other), Tines (Stock / Worn / Hot) and the BEND switch. With BEND off the sound is bit-identical to stock.

## Q-Links (columns)

| Bank | Top to bottom |
|---|---|
| 1 | Dry, Keys, Ctrl 1, Ctrl 2 |
| 2 | Voice, Engage |
| 3 | Level, Tone, Strike, Drive |
| 4 | Attack, Chorus, Space, Spread |

## Programs (36)

Init, Studio Tine, Left Hand Bass, Glass Tine, Ballad Tine, Reed Sway, Dry Reed, Growling Reed, Fast Reed, Slow Phase, Fast Phase, Deep Phase, Wood Bars, Chorus Marimba, Hard Mallets, Soft Mallets, Stage Pan, Stage Soul, Club Stage, Wide Three, Lush Three, Small Three, Motor Vibes, Still Vibes, Bright Vibes, Lounge Organ, Gospel Organ, Click Organ, Steel Pan, Beach Pan, Guitar And Keys, Swelling Keys, Bent: Loose Tines, Bent: Dirty Contacts, Bent: Toy Sampler, Bent: Crossed Bars.

## Install

Copy the folder `GreasyCratez - VST - Keyz` into a `VST2 Plugins` folder at the top of an MPC drive. The MPC must
run **MPC OS 3.10.1 or later** with External plugins enabled (**Preferences → Enhancements (Beta) → Enable Enhancements**
and **External Plugin Support**).

## MPC Sample (Knob FX)

Keyz runs on the MPC Sample as a Knob FX (**firmware v1.4.0 or later**; **MIDI Config → Dev Enhancements (Beta)**, then
**Custom Plug-In Support**), installed through the MPC Sample's microSD card in SD Card Access mode. These six knobs
are all there is on the MPC Sample:

| Knob | Normal | SHIFT |
|---|---|---|
| 1 | Voice | Ctrl 2 |
| 2 | Ctrl 1 | Dry |
| 3 | Keys | Strike |

## How it works

A bank of narrow filters splits the input; each band's harmonics are made with algebra from the band itself
(`src/nine_bank.h`), so chords and bends pass straight through. Each new note in a band strikes its own tine or mallet, and the
mallet voices die away by themselves. Then a lopsided pickup curve and that instrument's tremolo, phaser, chorus or rotary
speaker (`src/keyz_engine.h`).

## Status

Checked on a computer: DSP tests, host simulator, loudness against the input. Tested on the MPC Key 61 (MPC OS 3.11.0.12). At most 2.9 % of one PC core in the tests; the MPC is slower and has not been measured.

## Limits

- Strings played softly into each other may not strike a new tine.
- The value text of Ctrl 2 may only refresh when you turn that knob after changing the voice; the sound follows at once.
- Marimba and Steel Drum are quieter on average than what you play, because they die away like the real thing.
- On drums and bass the original low end is replaced, not added to: turn Dry up to keep it.
- One stereo output: no separate dry jack.

## Build

From the SDK root: `python "plugins/Keyz/tools/build_all.py"` (DSP tests, native build, skin, arm32 + arm64, `host_sim`,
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
