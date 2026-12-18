# Model 1081 EQ

**A free effect plugin for Akai MPC standalone hardware, by Chris (Cristobal) Dion.**

![Model 1081 EQ](screenshot.png)

A four-band console EQ with high- and low-pass filters, computed from a circuit model of published reissue drawings of a classic British console module with inductor presence bands. Every band, filter and switch of the drawings is in the model, with a round VU meter on a console-style panel. It stops computing on silence.

This repository holds the releases only: the plugin is freeware and its source code is not public.

## Install

- **Plugin Manager (Open MPC):** find Model 1081 EQ in the list (marked "Closed source") and install it.
- **By hand:** download `model-1081-eq-1.0.2-mpc-sdk.zip` from [the latest release](https://github.com/cristobaldion/model-1081-eq-mpc/releases/latest), unzip it and copy the folder `Chris (Cristobal) Dion - VST - Model 1081 EQ` into a `VST2 Plugins` folder on one of the MPC's drives.

Needs MPC OS 3.10.1 or later, with Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support turned on. Runs on the MPC X, MPC X SE, MPC Live, MPC Live II, MPC One, MPC One+, MPC Key 61, MPC Key 37, Force, MPC Live III and MPC XL (32-bit and 64-bit builds included).

It also runs on the MPC Sample as Knob FX (firmware 1.4.0 or later; MIDI Config > Dev Enhancements (Beta) > Custom Plug-In Support), installed by hand through the MPC Sample's microSD card: knobs HF, HM, LF; with Shift: LM, HM Frq, HP.

## User guide

The full guide, sound examples and the version history are on the plugin's page: https://www.cristobaldion.com/model-1081-eq-a-circuit-derived-console-eq-for-the-mpc-free/

## Problems and questions

Open an issue in this repository, or use the contact on https://www.cristobaldion.com.

## Licence

Freeware, provided AS IS, without warranty of any kind. See [LICENSE.txt](LICENSE.txt).

"MPC" and "Akai Professional" are trademarks of inMusic Brands, Inc. This plugin is not made or endorsed by inMusic Brands, Inc. All other trademarks belong to their respective owners.
