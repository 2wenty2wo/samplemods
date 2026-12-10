# Toxitron OS packages

This repository contains a Custom OS package that is still in BETA for Akai MPC Sample firmware 1.3.0.12.

## Download

Use [toxitron.zip](toxitron.zip).

## Install

1. Back up the existing contents of the SD card.
2. Extract the ZIP on a computer.
3. Copy the complete `autorun` folder to the root of the SD card.
4. Keep every file inside `autorun`, including `autorun.check`, `autorun.json`, and the runtime libraries.
5. Safely eject the card, insert it into the MPC Sample, and power on.

The MPC should show the normal operating environment after the CustomLogo animation and boot sound.

See [docs/INSTALLATION.md](docs/INSTALLATION.md) for rollback and troubleshooting. See [docs/USAGE.md](docs/USAGE.md) for controls.

The detailed [Grid and GrainTek guide](docs/GRID_AND_GRAINTEK_GUIDE.md) covers navigation, note editing, quantize, playback, and GrainTek operation.

For the full effect workflow, see the [GrainTek 0.2.3 guide](docs/GRAINTEK_GUIDE.md).

Watch the [Toxitron firmware demo](Toxitron-firmware-demo.gif) for the verified virtual-MPC workflow.

The [quick firmware demo](docs/DEMO.md) walks through the complete boot, AB-1, GrainTek, and stock-page workflow with example screens.

This package was tested in the virtual MPC environment. Physical MPC compatibility and audio output remain to be confirmed on hardware.
