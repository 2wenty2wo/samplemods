# GRIDZILLA 1.4 R3 for Akai MPC Sample

Build, play, arrange and mix a full beat on the MPC Sample. GRIDZILLA adds a full-screen Arranger, per-pad effects, live looping and standalone startup from your SD card.

## 🟢 [Download GRIDZILLA 1.4 R3](https://github.com/ZootedandRebooted/GRIDZILLA-1.4/releases/latest/download/GRIDZILLA-1.4.zip)

**Firmware 1.4.0.8 (`d87ac8c12e9`)** · **[Installation and recovery](INSTALLATION.md)** · [SHA-256 checksum](https://github.com/ZootedandRebooted/GRIDZILLA-1.4/releases/latest/download/GRIDZILLA-1.4-SHA256SUMS.txt) · [Verification results](https://github.com/ZootedandRebooted/GRIDZILLA-1.4/releases/latest/download/GRIDZILLA-1.4-Verification.json)

Choose **GRIDZILLA-1.4.zip** for the compiled app, installer, removal tool and nine Henry Skillz effects.

GitHub’s automatic “Source code” downloads contain only documentation, licenses and images. No application source code is included.

**[Hands-free startup](INSTALLATION.md#hands-free-startup)** · Approve Autorun once during setup. After installation succeeds, leave the card inserted and power on. No further button presses are needed. If another app has an `autorun.sh` at the top of the card, use a separate card or back up that script first. Moving it disables that app’s automatic startup.

**[Tested on an MPC Sample](INSTALLATION.md#hardware-test-results)** · R3 started hands-free at 20 seconds. Audio was ready at about 26 seconds. All 16 Bank A sounds in the 909 Crisp kit responded to MIDI. The player also confirmed pad response and audible sound. A 36-hit beat at 100 BPM played without clipping or dropped frames in the stereo USB recording.

> [!IMPORTANT]
> Back up your SD card, leave at least **1 GiB free** and use a spare card for the first install. The updated computer installer passed 14 checks on simulated cards. Clean-card setup and full recovery with this update remain untested on hardware.

![GRIDZILLA](gridzilla-logo.png)

## What changed in R3

- The updated Mac and Linux installer detects competing startup scripts and offers a verified backup. If R3 already starts hands-free, you can keep your current installation.
- The launcher skips a second start when GRIDZILLA is already running.
- The installer checks the launcher and setup files before copying them. The runtime also checks bank checksum fields and preset folder paths.
- Upgrades keep earlier releases on the card. All 69 compiled files and 30 sound banks in R3 match the December 11 build.

**Upgrading to R3?** Follow the [upgrade steps](INSTALLATION.md#upgrading-to-r3). Keep the supplied `Articulation-Live-1274fb3d-r2` folder. R3 still uses it for the live mixer.

## Workstation features

| Tool | What you can do |
| --- | --- |
| Pad tracks | Arrange up to 128 individual pad lanes across banks A–H. |
| Grid and Melodic | Edit drum hits and pitched MIDI. Snap notes, copy and paste, undo and redo. |
| Arranger and looping | Build a song from sequences, move sections and loop a passage while you work. |
| Instruments | Browse sound banks and play one-pad chords from triads through 13ths. |
| Mixer and inserts | Adjust faders, mute or solo channels, and add effects to pads or the master. New songs start with four empty Master insert slots. Saved projects keep their effects. |
| FX automation | Record moves live or place Flex Beat on/off points on individual pads. |
| Live articulation | Hear a preset before applying it with a [compatible catalog](INSTALLATION.md#optional-articulation-catalog). |

## New Mixer, Arranger and Articulation Preview

R3 includes live articulation preview. Some labels in these illustrations may differ from the display on your MPC.

| Full-screen Arranger | Mixer |
| --- | --- |
| ![Full-screen Arranger with larger color-coded pad lanes](screens/arranger.png) | ![Mixer with rounded channels, level meters and centered controls](screens/mixer.png) |
| Insert folders | Articulation Preview |
| ![Insert picker with only FX and Articulation](screens/insert-folders.png) | ![Articulation browser with Preview above the right button](screens/articulation-preview.png) |

Use the physical fader to adjust the selected channel. In Articulation, play the focused pad to hear the highlighted preset. Click the encoder to apply it or press **Back** to restore the original. See the [illustrated Mixer and Articulation guide](MIXER-GUIDE.md).

## Gridzilla gallery

Explore the Grid, Arranger, Mixer, insert slots, Melodic editor and instruments.

| Grid | Arranger |
| --- | --- |
| ![Grid](grid.png) | ![Arranger](arranger.png) |
| Mixer | Inserts |
| [View the current full-screen mixer](screens/mixer.png) | ![Inserts](inserts.png) |
| Melodic | Instruments |
| ![Melodic](melodic.png) | ![Instruments](instruments.png) |

## Henry Skillz plugins

Open **SHIFT + PAD 5 → pad or MASTER → Inserts**. Turn the three knobs to edit the displayed controls. The middle soft button changes pages and the right button toggles bypass.

Seven images below are MPC screen captures. Saturator and Bass Focus use rendered previews.

| Heat | Pump | Bus Compressor |
| --- | --- | --- |
| ![HS Heat](hs-heat.png) | ![HS Pump](hs-pump.png) | ![HS Bus Compressor](hs-bus-compressor.png) |
| Channel Strip | Para EQ | Tube Strip |
| ![HS Channel Strip](hs-channel-strip.png) | ![HS Para EQ](hs-para-eq.png) | ![HS Tube Strip](hs-tube-strip.png) |
| Bass Focus | Crush | Saturator |
| ![HS Bass Focus](hs-bass-focus.png) | ![HS Crush](hs-crush.png) | ![HS Saturator](hs-saturator.png) |

Henry Skillz's DSP is credited under its included MIT notice. Roboto Mono notices and license are also included in the download.

## Verification

All 14 shell scripts passed syntax checks and ShellCheck. All 113 internal checksums matched. ClamAV detected no malware in the ZIP or its unpacked files. See [how to verify your download](INSTALLATION.md#verify-the-download) before installation.

[Official GRIDZILLA site](https://zootedandrebooted.github.io/GRIDZILLA/) · [R3 release notes](https://github.com/ZootedandRebooted/GRIDZILLA-1.4/releases/latest) · [Download the R3 ZIP](https://github.com/ZootedandRebooted/GRIDZILLA-1.4/releases/latest/download/GRIDZILLA-1.4.zip)
