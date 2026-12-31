# Twentyz FX

![Twentyz FX](docs/screenshots/twentyz-fx.png)

**Status:** 0.2.0, tested on an MPC Key 61 (MPC OS 3.11.0.12). CPU load on the MPC is not measured. Not tried on an MPC Sample.

GreasyCratez 0.2.0 · standalone MPC · stereo insert effect · MIT

Run audio into the two resonant filters and an input-driven amplifier. Start with Open Sweep. The stereo input feeds the detector separately from the audible path. Low Cut and High Cut change the detector band. Select Band under Audio In to hear that band. Open keeps audio passing, Gate uses triggered EG 2, Follow uses the detector envelope. Turn Track Mix up on a clean single-note line to blend in both oscillators. Pitch detection uses left-channel crossings. It can jump octaves or lose lock on noisy input, chords, right-only material or transients. No MIDI is required or received.

Try Kick Talk for a low-frequency envelope sweep, Chopped Room for MG gating, Narrow Radio for mono drive, Singing Bass for tracking and Edge Return for resonance with feedback.

MPC Sample Knob FX uses LP Cut, LP Peak, Mix. SHIFT gives HP Cut, Drive, Env Amt. Firmware 1.4.0 or later is required. Enable MIDI Config > Dev Enhancements (Beta) > Custom Plug-In Support. Use SD Card Access mode to put the plugin folder under VST2 Plugins on the microSD card.

## Play and patch

On Panel turn the sixteen dials directly or with the Q-Links, one column at a time. The patch field on the right shows the first four routings live: a coloured cord runs from the source to its destination, and a lit ring on a destination means its internal connection is in use. Change them on Patch. The high-pass feeds the low-pass. Increasing Peak can start a strong oscillation. Start at a low monitoring level when using Return. MG and envelope time knobs show positions from 0 to 10. A star in a routing display means the internal connection is in use.

F5 opens Patch. Tap a socket to plug the source into its column. Each destination has its own cord colour, the same one Panel shows. Tap Restore in that column to reconnect the internal source. Pitch, HP Freq and LP Freq need their corresponding depth turned up. Total feeds the three MG controls. Gain adds to the amplifier control. Mod VCA is a separate modulation amplifier with EG 1 as its normal control.

Press F5 again for Utilities. S/H normally samples pink noise at the leading edge of the MG pulse. Change the source and clock separately. Trigger affects both envelopes. EG1 Trig overrides EG 1 alone. Ext Sig mixes a signal into the filters. Utility gates use positive thresholds. The two banks remember one selection per destination in the saved project.

## The panel

0.2.0 is a new skin, the sound and the parameters are those of 0.1.0. The panel, knobs, jacks, plugs and cords are rendered in Blender from code, with the same tools as our Twentyz instrument.  The normal build uses the saved bakes and does not need Blender. The input trim and CV Adjust dials that Panel used to repeat are on their own pages, where they have Q-Links.

## Scope and tests

An original approximation of an early semi-modular synth filter section. The resonant high-pass combines high and band responses for the shallow low-frequency rolloff. Both nonlinear stages run at twice the sample rate with a simple midpoint and average. The calibration, timing, return path and patch voltage scaling are estimates. No component matching against hardware has been done. The matrices expose a curated subset of routings. No undo, virtual cables, full jack-level emulation or later filter revision.

Built with the MPC SDK. Uses its polynomial oscillator edge correction, original DSP, the house MIT preset helper and Barlow Semi Condensed under OFL. The native host simulation is a PC check only. Expected average CPU on this PC is around 1.2% of one core. MPC CPU load is not measured.

Run `python tools/build_all.py` from this project. The generated skins override ui.json. tests/sweep.cpp exercises three rates, all programs, parameter sweeps, feedback stress and patch recall. Compile with the framework include path and -DEFFECT=1.

Install the whole built folder inside VST2 Plugins on a drive with MPC OS 3.10.1 or later. Enable Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support, then restart the MPC app after saving. Keep a single labelled or unlabelled copy on a drive.

## Changes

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

MIT, Copyright (c) 2026 GreasyCratez. Original DSP and artwork. Fonts under the SIL Open Font License, in `tools/fonts/`.
