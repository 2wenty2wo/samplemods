# 436C Comp

**A free effect plugin for Akai MPC standalone hardware, by Chris (Cristobal) Dion.**

![436C Comp](screenshot.png)

A stereo variable-mu tube compressor inspired by a 1950s feedback compressor amplifier: a very soft knee and a ratio that rises from about 2:1 to 4:1 as you push it, with a touch of tube colour. Adds attack, a side-chain filter and M/S processing. Levels vocals, glues a drum bus or squashes a parallel send.

This repository holds the releases only: the plugin is freeware and its source code is not public.

## Updating to 2.2.3

The detector and tube stages now run with improved filtering to reduce foldback in Clean and Dirty. The delay is 39 samples.

Aliasing-Free · ISO/85 at 44.1 kHz. Clean and Dirty at threshold settings 8, 10, 12 and 16 with −12 dBFS input.

The full ZIP includes the user guide. The SDK ZIP is for Open MPC. Both contain the same plugin and artwork.

## Install

- **Plugin Manager (Open MPC):** find 436C Comp in the list (marked "Closed source") and install it.
- **By hand:** download `436c-comp-2.2.3-mpc.zip` from [the latest release](https://github.com/cristobaldion/436c-comp-mpc/releases/latest), unzip it and copy the folder `Chris (Cristobal) Dion - VST - 436C Comp` into a `VST2 Plugins` folder on one of the MPC's drives.

Needs MPC OS 3.10.1 or later, with Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support turned on. Runs on the MPC X, MPC X SE, MPC Live, MPC Live II, MPC One, MPC One+, MPC Key 61, MPC Key 37, Force, MPC Live III and MPC XL (32-bit and 64-bit builds included).

It also runs on the MPC Sample as Knob FX (firmware 1.4.0 or later; MIDI Config > Dev Enhancements (Beta) > Custom Plug-In Support), installed by hand through the MPC Sample's microSD card: knobs Thresh, Release, Volume; with Shift: Input, Attack, Mix.

## User guide

The full guide, sound examples and the version history are on the plugin's page: https://www.cristobaldion.com/introducing-436c-comp-the-poor-mans-fairchild-now-on-your-mpc/

## Problems and questions

Open an issue in this repository, or use the contact on https://www.cristobaldion.com.

## Licence

Freeware, provided AS IS, without warranty of any kind. See [LICENSE.txt](LICENSE.txt).

"MPC" and "Akai Professional" are trademarks of inMusic Brands, Inc. This plugin is not made or endorsed by inMusic Brands, Inc. All other trademarks belong to their respective owners.
