# Drift Room · GreasyCratez 0.2.0

![Drift Room](docs/screenshots/drift-room.png)

A short stereo delay that uses its own signal to set resonances in motion.

## Play

Try **Tin Ceiling** on a snare. Hold Feed steady and move Cycle a little to move the ringing pitches. **Shiver** responds to how hard you play. Feed and Trim can drive the loop into sustained oscillation, so start low.

**PEDAL** has Cycle from 35 to 80 ms, Feed for regeneration and Mix for dry/wet. Rate runs from 0.5 to 10 Hz. Sway sets pitch movement. Self Mod uses audio from the input and the previous return to move the read position. Width offsets right delay and modulation phase. Tone filters each pass from 1.4 to 16 kHz. Reso is filter emphasis and Trim calibrates loop gain.

**BENT** pushes self modulation with Kink, increases regeneration with Spill, adds Grit and slow Drift, blends stereo returns with Leak, and darkens the filter with Rust. Loop selects regular, inverted or crossed feedback.

Level sets output. Tap Active for bypass. Bend engages the BENT settings. Turn up a bend to hear it. On the pedal, the lamp in the door shows ACTIVE and the lamp in the window shows BEND. Q-Links run vertically, one deck column at a time. Double-tap a knob for a larger view.

## Install

Copy **GreasyCratez - VST - Drift Room** into **VST2 Plugins** on an MPC drive. Use MPC OS 3.10.1 or later. Under Preferences → Enhancements (Beta), turn on Enable Enhancements and External Plugin Support. Rescan or restart, then load as an external insert.

MPC Sample uses the microSD card in SD Card Access mode. On firmware 1.4.0 or newer, enable MIDI Config → Dev Enhancements (Beta) → Custom Plug-In Support. Knob FX main / Shift assignments are Cycle, Feed, Mix / Rate, Sway, Self. Touch pages are for full MPCs.

## Look

0.2.0 is a new skin only; the sound, parameters and presets are those of 0.1.0. A low bone box carries an empty room that starts to bend towards the right, with the first two deck columns' main knobs on either side. The moss steel deck has every control and a small picture of the loop filter: what each repeat keeps at the chosen TONE (drawn at the default Reso).

## Status

0.2.0 tested on MPC Key 61 (MPC OS 3.11.0.12) on 2026-12-27.

## Scope

The model uses fractional interpolation, a smoothed audio sidechain, a two-pole state-variable low-pass and saturation. Stereo offset and response curves are design choices. Minimum and maximum at zero modulation and width were within one sample of 35 and 80 ms. Delay storage is 64 KiB at 44.1 kHz.

No hardware captures or circuit measurements. Switches latch. No external expression, MIDI, physical tap or hold gestures. Native host and level tests passed, both ARM builds validated. MPC CPU has not been measured.

## MPC Sample (Knob FX)

| Knob | Main | Shift |
|---|---|---|
| 1 | Cycle | Rate |
| 2 | Feed | Sway |
| 3 | Mix | Self |

## Changes

- **0.2.0** (2026-12-27) First public release.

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

MIT, copyright (c) 2026 GreasyCratez. Original DSP using the MIT MPC SDK and house preset reporter. Skin drawn and rendered from code in `tools/`. Font licences accompany the source.
