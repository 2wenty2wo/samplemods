# Alloyz 0.1.0 · GreasyCratez

![Alloyz](docs/screenshots/alloyz.png)

A ring modulator and frequency shifter with pitch tracking, feedback and stereo spread.

30 presets. Start with **Tin Roof** on percussion. Balance sweeps between downshift, ring and upshift. The display illustrates a fixed 440 Hz input with a 137 Hz carrier. Double changes one sideband only. Fine compresses tuning around 137 Hz. Track follows a clean single note relative to A3. Negative settings invert the movement. Glide smooths tracking. For drums and chords leave Track at zero.

**Bell Wire** adds pitch tracking and FM. Ratio links modulator speed to carrier tuning. **Counterweight** combines inverse tracking with envelope motion. Sense follows playing strength while Depth and Wave control the LFO. **Slow Rivets** uses slow shifting and stereo detuning.

On BENT, Drift wanders, Skew upsets quadrature, Bleed lets the carrier through, Step quantizes pitch and Spread detunes the channels. Raise Feedback to hear Fold and Loop. The quadrature network has frequency-dependent phase and finite sideband rejection. Extreme shifts and FM can alias. No MIDI or step recorder.

Knob FX main Mix / Freq / Balance. Shift FM / Track / Feedback.

## Installation and testing

Copy **GreasyCratez - VST - Alloyz** into **VST2 Plugins** on an MPC drive. Use MPC OS 3.10.1 or newer. Under Preferences → Enhancements (Beta), turn on Enable Enhancements and External Plugin Support. Rescan or restart. Load as an insert.

MPC Sample uses Knob FX on firmware 1.4.0 or newer. Copy via microSD in SD Card Access mode and enable MIDI Config → Dev Enhancements (Beta) → Custom Plug-In Support.

Build with python tools/build_all.py from this project in the GreasyCratez SDK checkout on Windows. 0.1.0 tested on MPC Key 61 (MPC OS 3.11.0.12) on 2026-12-27. Roughly 1% of PC block time in the simulator. MPC CPU has not been measured.

## MPC Sample (Knob FX)

| Knob | Main | Shift |
|---|---|---|
| 1 | Mix | FM |
| 2 | Freq | Track |
| 3 | Balance | Fdbk |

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

MIT, Copyright (c) 2026 GreasyCratez. Original DSP. Barlow Semi Condensed, Titillium Web and Sedgwick Ave under SIL OFL in tools/fonts.
