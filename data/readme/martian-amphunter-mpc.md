# Martian AmpHunter

A Neural Amp Modeler player for Akai MPC (standalone, VST2), by BIG1990. It runs `.nam` amp captures plus a cab impulse response (`.wav`), with a noise gate and a 3-band tone stack.

- Drop your own `.nam` files in `Content/Models` and `.wav` IRs in `Content/IRs`. The plugin ships with some of each.
- Version 1.2.2. Hardware zip in `releases/`.

## Install
Needs MPC OS 3.10.1 or later with External plugin support on (Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support).
Unzip the hardware zip from `releases/` and copy the `BIG1990 - VST - Martian AmpHunter` folder into a `VST2 Plugins` folder on a drive, or install it with the MPC Plugin SDK's `mpc_remote.py`. Then restart the MPC. It also runs on the MPC Sample as Knob FX (firmware 1.4.0 or later), through its microSD card.

The NAM engine is Neural Amp Modeler Core by Steven Atkinson (MIT). Built with the MPC Plugin SDK. MIT license.
