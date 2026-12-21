# GRIDZILLA 1.4 R3 for Akai MPC Sample

Build, play, arrange and mix a full beat on the MPC Sample. GRIDZILLA adds a full-screen Arranger, per-pad effects, live looping and hands-free startup with a prepared SD card.

## 🟢 [Download GRIDZILLA 1.4 R3](https://github.com/ZootedandRebooted/GRIDZILLA-1.4/releases/latest/download/GRIDZILLA-1.4.zip)

**Firmware 1.4.0.8 (`d87ac8c12e9`)** · **[Installation and recovery](INSTALLATION.md)** · [SHA-256 checksum](https://github.com/ZootedandRebooted/GRIDZILLA-1.4/releases/latest/download/GRIDZILLA-1.4-SHA256SUMS.txt) · [Verification results](https://github.com/ZootedandRebooted/GRIDZILLA-1.4/releases/latest/download/GRIDZILLA-1.4-Verification.json)

Choose **GRIDZILLA-1.4.zip** for the compiled app, installer, removal tool and nine Henry Skillz effects.

GitHub’s automatic “Source code” downloads contain only documentation, licenses and images. No application source code is included.

**Latest R3 update** · [Select All in Row](INSTALLATION.md#select-all-in-row) keeps the last note outlined as you scroll. This download also addresses two Daybreak findings affecting plug-ins and preset folders. [Read the upgrade notes](INSTALLATION.md#security-and-row-selection-update).

**Setup changed in R3.** Installation and removal require a trusted Mac or Linux computer and an existing SSH connection to the MPC with a verified host key and administrator access. Leave your current installation in place if you don’t have that connection.

1. [Verify the ZIP](INSTALLATION.md#verify-the-download). Extract it on your computer. Save your work and use a spare card with at least 1 GiB free.
2. [Prepare the SD card](INSTALLATION.md#install) with the computer installer. Start the MPC without the card, then check and activate it from the computer.
3. After the installer confirms activation, power off and insert the prepared card. Later starts are [hands-free](INSTALLATION.md#hands-free-startup). **Decline any SD Autorun prompt.**

[Already on R3?](INSTALLATION.md#upgrading-to-r3) The filename is unchanged. Download this update and follow **both setup steps**. The installer reuses matching banks. Keep the installer on the computer for [removal](INSTALLATION.md#disable-or-remove-automatic-startup).

## What changed in R3

- **[Select All in Row](INSTALLATION.md#select-all-in-row)** · With playback and recording stopped, choose **Select All in Row → Apply** in Pad Bank Tools. Grid closes the menu and outlines every hit on the pad across bars. Reopen Tools for Velocity, Nudge, Length, Transpose MIDI or Tune Pad. Press **Back** to keep the selection without editing.
- **[Plug-ins and presets](INSTALLATION.md#security-and-row-selection-update)** · GRIDZILLA uses verified copies of recognized older effects and refuses unknown SD plug-ins. Use regular folders for Henry Skillz presets. Symbolic links are blocked.
- **[Mixer](INSTALLATION.md#read-the-mixer-levels)** · The physical fader changes the selected pad’s level and keeps Mixer open. Each strip shows its audio peak in dBFS for about 0.6 seconds. The number beside the fader shows the level setting.
- **[Grid scrolling](INSTALLATION.md#scroll-through-grid)** · Turn the wheel quickly in either direction while stopped. The red cursor moves through visible steps and note outlines follow the selection when you change pads. Fast turns can combine wheel movements.
- **[Master inserts](INSTALLATION.md#master-channel)** · New projects start empty. Reopening a project clears a recognized automatic three-effect chain. Edited chains stay in place. An exact manual copy of the default can also match.
- **[Note Repeat in Grid](INSTALLATION.md#set-the-note-repeat-rate)** · Hold NOTE REPEAT and press B2 for **1/16** without changing views. B1 selects 1/8 and B3 selects 1/32.
- **[Startup](INSTALLATION.md#hands-free-startup)** · The MPC checks the installed runtime before launch. GRIDZILLA artwork appears after the MPC logo. The prepared card holds sound banks and user files.

**[Test results](INSTALLATION.md#hardware-test-results)** · On an MPC Sample, Grid kept all 68 B01 notes selected across eight bars. All five notes in bar 1 showed white outlines, including the last hit. No notes changed. Earlier tests confirmed Mixer stayed open during fader moves, one hit read −12.0 dBFS and Grid displayed all 107 accepted cursor steps.

The updated package passed 40 setup checks and 69 startup simulations. Daybreak scanned the previous ZIP. The two fixes passed local tests. A repeat Daybreak scan and a full hardware test of this combined build are pending.

![GRIDZILLA](gridzilla-logo.png)

## Workstation features

| Tool | What you can do |
| --- | --- |
| Pad tracks | Arrange up to 128 individual pad lanes across banks A–H. |
| Grid and Melodic | Edit drum hits and pitched MIDI. Snap notes, copy and paste, undo and redo. |
| Arranger and looping | Build a song from sequences, move sections and loop a passage while you work. |
| Instruments | Browse sound banks and play one-pad chords from triads through 13ths. |
| Mixer and inserts | Adjust faders, mute or solo channels, and add effects to pads or the master. New songs start with four empty Master insert slots. [See how default chains are handled.](INSTALLATION.md#master-channel) |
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

All five shell scripts passed syntax checks and ShellCheck. All 122 internal checksums matched. ClamAV detected no malware in the ZIP or its unpacked files. See [how to verify your download](INSTALLATION.md#verify-the-download) before installation.

[Official GRIDZILLA site](https://zootedandrebooted.github.io/GRIDZILLA/) · [R3 release notes](https://github.com/ZootedandRebooted/GRIDZILLA-1.4/releases/latest) · [Download the R3 ZIP](https://github.com/ZootedandRebooted/GRIDZILLA-1.4/releases/latest/download/GRIDZILLA-1.4.zip)
