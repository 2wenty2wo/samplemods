# MPL-1

**A free effect plugin for Akai MPC standalone hardware, by Chris (Cristobal) Dion.**

![MPL-1](screenshot.png)

A clean look-ahead brickwall limiter that gets loud without the sound of a limiter working: always oversampled (2x or 4x), smooth gain changes, dual-stage release, bass hold and a true-peak stage. An early-digital display with bar meters and a LOUDNESS MATCH mode lets you hear what the limiting does at the same loudness.

This repository holds the releases only: the plugin is freeware and its source code is not public.

## Install

- **Plugin Manager (Open MPC):** find MPL-1 in the list (marked "Closed source") and install it.
- **By hand:** download `mpl-1-1.9.0-mpc-sdk.zip` from [the latest release](https://github.com/cristobaldion/mpl-1-mpc/releases/latest), unzip it and copy the folder `Chris (Cristobal) Dion - VST - MPL-1` into a `VST2 Plugins` folder on one of the MPC's drives.

Needs MPC OS 3.10.1 or later, with Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support turned on. Runs on the MPC X, MPC X SE, MPC Live, MPC Live II, MPC One, MPC One+, MPC Key 61, MPC Key 37, Force, MPC Live III and MPC XL (32-bit and 64-bit builds included).

It also runs on the MPC Sample as Knob FX (firmware 1.4.0 or later; MIDI Config > Dev Enhancements (Beta) > Custom Plug-In Support), installed by hand through the MPC Sample's microSD card: knobs Thresh, Attack, Release; with Shift: Gain, Hold, Link.

## User guide

The full guide, sound examples and the version history are on the plugin's page: https://www.cristobaldion.com/mpl-1-a-clean-loud-precision-limiter-for-the-mpc-free/

## Problems and questions

Open an issue in this repository, or use the contact on https://www.cristobaldion.com.

## Licence

Freeware, provided AS IS, without warranty of any kind. See [LICENSE.txt](LICENSE.txt).

"MPC" and "Akai Professional" are trademarks of inMusic Brands, Inc. This plugin is not made or endorsed by inMusic Brands, Inc. All other trademarks belong to their respective owners.
