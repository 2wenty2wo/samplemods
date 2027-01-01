# Gold Tube

**A free effect plugin for Akai MPC standalone hardware, by Chris (Cristobal) Dion.**

![Gold Tube](screenshot.png)

A vacuum tube saturator and exciter. One big DRIVE knob goes from a touch of warmth to glowing saturation, and the tube behind the grille lights up the harder you hit it. FLAIR adds an airy presence lift for vocals, and a built-in tube de-esser keeps the sibilance in check.

This repository holds the releases only: the plugin is freeware and its source code is not public.

## Updating to 2.1.5

Both tube engines now run at eight times the sample rate. The delay is 41 samples.

Aliasing-Free · ISO/85 at 44.1 kHz. Beauty and Beast at +6, +12, +18 and +24 dB drive with −12 dBFS input. The +30 dB stress test at −6 dBFS exceeded the reference.

The full ZIP includes the user guide. The SDK ZIP is for Open MPC. Both contain the same plugin and artwork.

## Install

- **Plugin Manager (Open MPC):** find Gold Tube in the list (marked "Closed source") and install it.
- **By hand:** download `gold-tube-2.1.5-mpc.zip` from [the latest release](https://github.com/cristobaldion/gold-tube-mpc/releases/latest), unzip it and copy the folder `Chris (Cristobal) Dion - VST - Gold Tube` into a `VST2 Plugins` folder on one of the MPC's drives.

Needs MPC OS 3.10.1 or later, with Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support turned on. Runs on the MPC X, MPC X SE, MPC Live, MPC Live II, MPC One, MPC One+, MPC Key 61, MPC Key 37, Force, MPC Live III and MPC XL (32-bit and 64-bit builds included).

It also runs on the MPC Sample as Knob FX (firmware 1.4.0 or later; MIDI Config > Dev Enhancements (Beta) > Custom Plug-In Support), installed by hand through the MPC Sample's microSD card: knobs Drive, De-Ess, Output; with Shift: Flair, Engine.

## User guide

The full guide, sound examples and the version history are on the plugin's page: https://www.cristobaldion.com/introducing-gold-tube-pure-vacuum-tube-glow-for-your-mpc/

## Problems and questions

Open an issue in this repository, or use the contact on https://www.cristobaldion.com.

## Licence

Freeware, provided AS IS, without warranty of any kind. See [LICENSE.txt](LICENSE.txt).

"MPC" and "Akai Professional" are trademarks of inMusic Brands, Inc. This plugin is not made or endorsed by inMusic Brands, Inc. All other trademarks belong to their respective owners.
