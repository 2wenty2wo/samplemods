# GRIDZILLA | A complete beatmaking workstation on the MPC Sample

Keep the pad-first feel of the MPC Sample and bring MPC Live III–style production tools to it. Build, play, arrange and mix a whole beat on the hardware, without a computer in the session.

[Official Gridzilla site](https://zootedandrebooted.github.io/GRIDZILLA/)

## 🟢 [DOWNLOAD GRIDZILLA FOR FIRMWARE 1.4](https://github.com/ZootedandRebooted/GRIDZILLA-1.4/releases/download/v1.4.0/GRIDZILLA-1.4.zip)

> [!TIP]
> **Firmware 1.4 is ready.** The download includes the automatic-startup installer and all nine Henry Skillz effects.
> [Open the 1.4 repository](https://github.com/ZootedandRebooted/GRIDZILLA-1.4) · [Read the 1.4 installation guide](https://github.com/ZootedandRebooted/GRIDZILLA-1.4/blob/main/INSTALLATION.md)

![GRIDZILLA](gridzilla-logo.png)

**Gridzilla for Akai MPC Sample firmware 1.4.0.8 (d87ac8c12e9), with standalone automatic startup.**

Download the compiled package from [Releases](https://github.com/ZootedandRebooted/GRIDZILLA-1.4/releases/latest). Install once, restart with the SD card inserted, and Gridzilla loads automatically—no Mac connection and no recurring Autorun confirmation.

## Workstation features

- **Up to 128 pad tracks:** Arrange up to 128 pad lanes across banks A–H. These are individual pad lanes, not 128 independent drum programs.
- **Advanced step editing and piano roll:** Edit drum hits in Grid and pitched MIDI in Melodic. Snap notes to the grid, copy and paste notes, and use Undo/Redo.
- **Full-song Arranger and live looping:** Build a song from sequences, edit the timeline and loop a section live while you work.
- **Plugin instruments and one-pad chords:** Play virtual instruments, browse instrument banks and perform chords from triads through 13ths.
- **Live mixing and per-pad inserts:** Mix while the beat plays with pad and master inserts, faders, meters, mute/solo and nine bundled Henry Skillz effects.
- **FX and Flex Beat automation:** Record FX moves live or place individual Flex Beat on/off points where you want them in the song.
- **Live articulation preview:** Highlight a roll, repeat or rudiment and play the pad to hear it. Apply it to keep it, or back out to restore the original. The compatible preset catalog is supplied separately.

The download includes the standalone startup installer and removal tool. New songs start with empty master insert slots.

**Installation requires one initial Autorun Yes confirmation.** That installer removes itself from the SD root after success. Later restarts need no confirmation. Enable Developer Mode and Custom Plug-In Support before installation. Read the [installation and recovery guide](INSTALLATION.md).

This repository contains documentation and images. Release downloads contain compiled runtime files and the scripts needed to install and launch them. **Application source code is not included.** GitHub's automatically generated “Source code” archives contain only this documentation repository; download `GRIDZILLA-1.4.zip` for the application.

## New Mixer, Arranger and Articulation Preview

The December 11 public ZIP matches the tested MPC build, including live articulation preview. Screens below illustrate the controls; some labels may reflect an earlier test build.

| Full-screen Arranger | Mixer |
| --- | --- |
| ![Full-screen Arranger with larger color-coded pad lanes](screens/arranger.png) | ![Mixer with rounded channels, level meters and centered controls](screens/mixer.png) |
| Insert folders | Articulation Preview |
| ![Insert picker with only FX and Articulation](screens/insert-folders.png) | ![Articulation browser with Preview above the right button](screens/articulation-preview.png) |

The physical fader adjusts the selected channel. In Articulation, play the focused pad to hear the highlighted preset; click the encoder to apply, or back out to restore the original. See the [illustrated Mixer and Articulation guide](MIXER-GUIDE.md).

## Gridzilla gallery

These screens show the interfaces carried forward from the firmware 1.3 release into the current public 1.4 download.

| Grid | Arranger |
| --- | --- |
| ![Grid](grid.png) | ![Arranger](arranger.png) |
| Mixer | Inserts |
| [View the current full-screen mixer](screens/mixer.png) | ![Inserts](inserts.png) |
| Melodic | Instruments |
| ![Melodic](melodic.png) | ![Instruments](instruments.png) |

## Henry Skillz plugins

Open **SHIFT + PAD 5 → pad or MASTER → Inserts**. The three knobs edit the displayed controls; the middle soft button changes pages and the right button toggles bypass.

These HS images come from the existing Gridzilla integration: seven MPC screen captures, plus the Saturator and Bass Focus rendered editor frames. They show the editors carried forward into 1.4.

| Heat | Pump | Bus Compressor |
| --- | --- | --- |
| ![HS Heat](hs-heat.png) | ![HS Pump](hs-pump.png) | ![HS Bus Compressor](hs-bus-compressor.png) |
| Channel Strip | Para EQ | Tube Strip |
| ![HS Channel Strip](hs-channel-strip.png) | ![HS Para EQ](hs-para-eq.png) | ![HS Tube Strip](hs-tube-strip.png) |
| Bass Focus | Crush | Saturator |
| ![HS Bass Focus](hs-bass-focus.png) | ![HS Crush](hs-crush.png) | ![HS Saturator](hs-saturator.png) |

Henry Skillz's DSP is credited under its included MIT notice. Roboto Mono notices and license are also included in the download.

## Verification

The 1.4 runtime passed native MPC qualification covering editing, Undo/Redo, save/reload, instruments, routing, Flex Beat, all nine Henry effects, audio checks and orderly shutdown. Standalone automatic startup was verified through full restarts, including a physical restart disconnected from the Mac. Checksums accompany the downloadable package.

The previous firmware 1.3 release remains available in the [original GRIDZILLA repository](https://github.com/ZootedandRebooted/GRIDZILLA).
