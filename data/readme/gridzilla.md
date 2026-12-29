# GRIDZILLA 1.4 for Akai MPC Sample

Build, play, arrange and mix a full beat on the MPC Sample. GRIDZILLA adds a full-screen Arranger, per-pad effects, live looping and hands-free startup with a prepared SD card.

## 🟢 [Download GRIDZILLA 1.4](https://github.com/ZootedandRebooted/GRIDZILLA-1.4/releases/latest/download/GRIDZILLA-1.4.zip)

**Firmware 1.4.0.8** · **[Installation and recovery](INSTALLATION.md)**

**No Terminal. One ZIP. Drag and drop.**

1. Download and unzip GRIDZILLA-1.4.zip.
2. Drag **autorun.sh**, **GRIDZILLA-Setup**, and **WaveGrid** onto the root of a spare SD card.
3. Eject the card, insert it in the MPC and press **Yes** for the expected Autorun prompt from the official ZIP.
4. Let setup finish. Restart the MPC normally with the card inserted.

All installation checks happen automatically. No extra downloads or manual file checks.

GitHub's automatic “Source code” downloads contain only documentation, licenses and images. No application source code is included.

[Previous computer-assisted R3 release and instructions](INSTALLATION-R3.md) remain available.

## GRIDZILLA features

- **[Select All in Row](INSTALLATION.md#select-all-in-row)** · With playback and recording stopped, choose **Select All in Row → Apply** in Pad Bank Tools. Grid closes the menu and outlines every hit on the pad across bars. Reopen Tools for Velocity, Nudge, Length, Transpose MIDI or Tune Pad. Press **Back** to keep the selection without editing.
- **[Plug-ins and presets](INSTALLATION-R3.md#security-and-row-selection-update)** · GRIDZILLA uses verified copies of recognized older effects and refuses unknown SD plug-ins. Use regular folders for effect presets. Symbolic links are blocked.
- **[Mixer](INSTALLATION.md#read-the-mixer-levels)** · The physical fader changes the selected pad’s level and keeps Mixer open. Each strip shows its audio peak in dBFS for about 0.6 seconds. The number beside the fader shows the level setting.
- **[Grid scrolling](INSTALLATION.md#scroll-through-grid)** · Turn the wheel quickly in either direction while stopped. The red cursor moves through visible steps and note outlines follow the selection when you change pads. Fast turns can combine wheel movements.
- **[Master inserts](INSTALLATION.md#master-channel)** · New projects start empty. Reopening a project clears a recognized automatic three-effect chain. Edited chains stay in place. An exact manual copy of the default can also match.
- **[Note Repeat in Grid](INSTALLATION.md#set-the-note-repeat-rate)** · Hold NOTE REPEAT and press B2 for **1/16** without changing views. B1 selects 1/8 and B3 selects 1/32.
- **[Startup](INSTALLATION.md#hands-free-startup)** · The MPC checks the installed runtime before launch. GRIDZILLA artwork appears after the MPC logo. The prepared card holds sound banks and user files.

**[Test results](INSTALLATION.md#hardware-test-results)** · On an MPC Sample, Grid kept all 68 B01 notes selected across eight bars. All five notes in bar 1 showed white outlines, including the last hit. No notes changed. Earlier tests confirmed Mixer stayed open during fader moves, one hit read −12.0 dBFS and Grid displayed all 107 accepted cursor steps.

These earlier R3 results are documented in the [previous test guide](INSTALLATION-R3.md#hardware-test-results).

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
| Live articulation | Audition built-in original patterns without committing, then apply the chosen picture. [Articulations guide](INSTALLATION.md#articulation-gallery). |

## New Mixer, Arranger and Articulation Preview

GRIDZILLA includes 196 original articulation presets and a purple picture gallery. The artwork represents each preset’s programmed timing, strength and pitch movement; these illustrations are rendered previews, not hardware captures.

| Full-screen Arranger | Mixer |
| --- | --- |
| ![Full-screen Arranger with larger color-coded pad lanes](screens/arranger.png) | ![Mixer with rounded channels, level meters and centered controls](screens/mixer.png) |
| Insert folders | Articulation Preview |
| ![Insert picker with only FX and Articulation](screens/insert-folders.png) | ![Purple picture-only Articulation gallery](screens/articulation-preview.png) |

Use the physical fader to adjust the selected channel. In Articulation, highlight a picture to hear an automatic preview while stopped. During sequence playback, the focused pad uses the highlighted preset without committing it. Click the encoder to apply it or press **Back** to restore the original. See the [illustrated Mixer and Articulation guide](MIXER-GUIDE.md).

## Gridzilla gallery

Explore the Grid, Arranger, Mixer, insert slots, Melodic editor and instruments.

| Grid | Arranger |
| --- | --- |
| ![Grid](grid.png) | ![Arranger](arranger.png) |
| Mixer | Inserts |
| [View the current full-screen mixer](screens/mixer.png) | ![Inserts](inserts.png) |
| Melodic | Instruments |
| ![Melodic](melodic.png) | ![Instruments](instruments.png) |

## Using insert effects

Open **SHIFT + PAD 5 → pad or MASTER → Inserts**. Turn the three knobs to edit the displayed controls. The middle soft button changes pages and the right button toggles bypass.

Third-party DSP attribution and MIT license terms are included in [HENRY-FX-NOTICE.txt](HENRY-FX-NOTICE.txt). Roboto Mono notices and license are also included in the download.

## Installation support

The installer verifies the files and banks automatically. Download only from the official GRIDZILLA GitHub release. If setup stops, keep the installation result file for support. The previous release and documentation are retained.

[Official GRIDZILLA site](https://zootedandrebooted.github.io/GRIDZILLA/) · [Latest release notes](https://github.com/ZootedandRebooted/GRIDZILLA-1.4/releases/latest) · [Download GRIDZILLA](https://github.com/ZootedandRebooted/GRIDZILLA-1.4/releases/latest/download/GRIDZILLA-1.4.zip)
