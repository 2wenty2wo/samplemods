# Braidz 0.1.0 · GreasyCratez

![Braidz](docs/screenshots/braidz.png)

A three-path effect that blends parallel treatments of the same sound with one control.

Start with **Soft Current** on a held chord. Tap a padlock to keep one lane. **Blender** changes each unlocked lane to a different recipe. **Undo** recalls the previous triplet once. A manual recipe edit clears Undo. The current triplet and pending Undo are saved in plugin state. All three locked leaves everything unchanged. Blender preserves mix, SHAPE settings and routing.

**Wire Choir** emphasizes the resonant filter. **Blue Hour** tracks one note at a time with pulse and saw oscillators. For chords use Drive and Rect or Reso to process incoming audio directly. **Empty Platform** brings in a long echo with BENT enabled.

SHAPE controls envelope timing, gate and pitch glide. Body Cut removes bass before drive. Octave switches affect the tracked oscillators. Reso sets resonance in Reso mode. Space takes its input from the source or either processed lane before the gain controls. Time is a base delay. Mist uses 42%, Orbit 100/75% left/right, Rain 100% with a secondary tap and Dusk 119% with a dark swell.

BENT adds Sag on pulse duty, Fray on Rect, Smear on echoes, Slip on tracking, Swap on stereo feedback, Dust on tail resolution and Series or Split routing. Tracking can lose quiet, complex or low notes. The synth does not separate individual pitches in a chord. There are 64 recipe combinations and no external patch import.

Knob FX main Mix / Body / Edge. Shift Space / Time / Space Recipe. Full Blender controls require the touch UI.

## Installation and testing

Copy **GreasyCratez - VST - Braidz** into **VST2 Plugins** on an MPC drive. Use MPC OS 3.10.1 or newer. Under Preferences → Enhancements (Beta), turn on Enable Enhancements and External Plugin Support. Rescan or restart. Load as an insert.

MPC Sample uses Knob FX on firmware 1.4.0 or newer. Copy via microSD in SD Card Access mode and enable MIDI Config → Dev Enhancements (Beta) → Custom Plug-In Support.

Build with python tools/build_all.py from this project in the GreasyCratez SDK checkout on Windows. 0.1.0 tested on MPC Key 61 (MPC OS 3.11.0.12) on 2026-12-27. Roughly 1% of PC block time in the simulator. MPC CPU has not been measured.

## MPC Sample (Knob FX)

| Knob | Main | Shift |
|---|---|---|
| 1 | Mix | Space |
| 2 | Body | Time |
| 3 | Edge | Rcp C |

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

MIT, Copyright (c) 2026 GreasyCratez. Original DSP. Barlow Semi Condensed and Sedgwick Ave under SIL OFL in tools/fonts.
