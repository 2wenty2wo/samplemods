# VOXTRON

An 8/12/16/20-band vocoder for Akai MPC (standalone, VST2), by BIG1990, built on Voxman by Stampman3000 (MIT). Formant shift, sibilance clarity, built-in string and chord carriers, ensemble chorus, and pitch-follow carriers with Glide and Snap.

**VOXTRON Send** (in `voxtron-send/`) streams a synth, pad or bass track to VOXTRON as the carrier over one of four buses, with a Thru/Mute track-out switch. Built on Voxboy by Stampman3000 (MIT).
See `UPSTREAM-AUTHORS` for the original credits and licence.

## Install
Needs MPC OS 3.10.1 or later with External plugin support on (Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support).
Unzip the hardware zip from `releases/` and copy the `BIG1990 - VST - ...` folder into a `VST2 Plugins` folder on a drive, or install it with the MPC Plugin SDK's `mpc_remote.py`. Then restart the MPC.
Effects also run on the MPC Sample as Knob FX (firmware 1.4.0 or later), through its microSD card.

Built with the MPC Plugin SDK. MIT license.
