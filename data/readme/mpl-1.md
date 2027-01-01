# MPL-1

**A free effect plugin for standalone MPC, by Chris (Cristobal) Dion.**

![MPL-1 controls and meters](screenshot.png)

A stereo limiter with fully linked gain and adaptive release, input trim, 4× peak shaping and optional True Peak control. Use Matched to compare the kick and bass at similar loudness, or Maximize to bring the whole mix forward. The sample ceiling is fixed at −0.5 dBFS.

This repository contains closed-source freeware releases.

## Updating to 1.13.3

The revised peak detector reduces high-frequency artifacts during limiting. Both True Peak settings retain the 68-sample delay.

Aliasing-Free · ISO/85 at 44.1 kHz. 2, 3, 6 and 10 dB above threshold at −6 dBFS input with True Peak on and off.

The full ZIP includes the user guide. The SDK ZIP is for Open MPC. Both contain the same plugin and artwork.

## Install

- In Open MPC’s Plugin Manager, find MPL-1 under closed-source plugins and check the version before installing.
- To install manually, download `mpl-1-1.13.3-mpc.zip` from [the release](https://github.com/cristobaldion/mpl-1-mpc/releases/tag/v1.13.3), unzip it and copy `Chris (Cristobal) Dion - VST - MPL-1` into `VST2 Plugins` at the root of an MPC drive. Restart the MPC and choose MPL-1 from External Plugins.

Use MPC OS 3.10.1 or later. In Preferences → Enhancements (Beta), turn on Enable Enhancements and External Plugin Support. The ZIP includes 32-bit and 64-bit builds for MPC X, X SE, Live, Live II, One, One+, Key 61, Key 37, Force, Live III and XL.

For Knob FX on MPC Sample use firmware 1.4.0 or later. Turn on MIDI Config → Dev Enhancements (Beta) → Custom Plug-In Support and install on the microSD card through SD Card Access mode. Knobs 1 and 2 control Threshold and Input Trim. Hold Shift for Gain and True Peak.

## User guide

[Download the full ZIP with the user guide.](https://github.com/cristobaldion/mpl-1-mpc/releases/download/v1.13.2/mpl-1-1.13.3-mpc.zip)

## Problems and questions

Open an issue here or contact [Chris at www.cristobaldion.com](https://www.cristobaldion.com/).

## Licence

Freeware, provided AS IS, without warranty of any kind. See [LICENSE.txt](LICENSE.txt).

MPC and Akai Professional are trademarks of inMusic Brands, Inc. This independent plugin has no affiliation with inMusic Brands, Inc.
