# ECHO-Loop

A stereo phrase looper for Akai MPC (standalone, VST2), by BIG1990, in the ECHO-16 look.

## Controls
- Four footswitch-style buttons: **Stop**, **Rec**, **Play**, **Overdub**. First Record then Play sets the loop length (up to 30 s). Record again starts a fresh loop.
- **Level**, **Speed** (half / normal / double), **Decay** (how much of the old loop survives each overdub pass), **Reverse**, **Output**. Dry audio always passes through.
- 6 presets.

## Install
Needs MPC OS 3.10.1 or later with External plugin support on (Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support).
Unzip the hardware zip from `releases/` and copy the `BIG1990 - VST - ...` folder into a `VST2 Plugins` folder on a drive, or install it with the MPC Plugin SDK's `mpc_remote.py`. Then restart the MPC.
Effects also run on the MPC Sample as Knob FX (firmware 1.4.0 or later), through its microSD card.

Built with the MPC Plugin SDK. MIT license.
