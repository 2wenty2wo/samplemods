# SONTEQ

**A free effect plugin for Akai MPC standalone hardware, by Chris (Cristobal) Dion.**

![SONTEQ](screenshot.png)

A five-band stereo mastering EQ for fine moves: a 50/100 Hz low shelf, a 10 kHz air shelf and three overlapping bells with continuous gain and shape. Built from a circuit model whose bands interact as in hardware, it follows that model within 0.03 dB up to 20 kHz, at about 2 % CPU on an MPC X.

This repository holds the releases only: the plugin is freeware and its source code is not public.

## Install

- **Plugin Manager (Open MPC):** find SONTEQ in the list (marked "Closed source") and install it.
- **By hand:** download `sonteq-1.0.1-mpc-sdk.zip` from [the latest release](https://github.com/cristobaldion/sonteq-mpc/releases/latest), unzip it and copy the folder `Chris (Cristobal) Dion - VST - SONTEQ` into a `VST2 Plugins` folder on one of the MPC's drives.

Needs MPC OS 3.10.1 or later, with Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support turned on. Runs on the MPC X, MPC X SE, MPC Live, MPC Live II, MPC One, MPC One+, MPC Key 61, MPC Key 37, Force, MPC Live III and MPC XL (32-bit and 64-bit builds included).

It also runs on the MPC Sample as Knob FX (firmware 1.4.0 or later; MIDI Config > Dev Enhancements (Beta) > Custom Plug-In Support), installed by hand through the MPC Sample's microSD card: knobs Low, Mid, High; with Shift: Low bell, Mid Hz, Hi bell.

## User guide

The full guide, sound examples and the version history are on the plugin's page: https://www.cristobaldion.com/sonteq-a-five-band-stereo-mastering-eq-for-the-mpc-free/

## Problems and questions

Open an issue in this repository, or use the contact on https://www.cristobaldion.com.

## Licence

Freeware, provided AS IS, without warranty of any kind. See [LICENSE.txt](LICENSE.txt).

"MPC" and "Akai Professional" are trademarks of inMusic Brands, Inc. This plugin is not made or endorsed by inMusic Brands, Inc. All other trademarks belong to their respective owners.
