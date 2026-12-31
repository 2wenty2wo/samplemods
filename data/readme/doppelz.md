# Doppelz

![Doppelz](docs/screenshots/doppelz.png)

Two footswitches that lay stored sounds over your playing. An effect for standalone MPCs.

**Status:** Tested on an MPC Key 61 (MPC OS 3.11.0.12). Not tried on an MPC Sample or a 64-bit MPC; CPU on the MPC is not measured. The sounds and the behaviour have not been compared with any hardware by ear. Not affiliated with or endorsed by any pedal maker.

## What it does

Your sound passes through untouched (bit for bit with Dry at 100 %, Master at 0 dB and nothing playing). The sounds
are added on top. While a sound plays, the sum is held at -0.5 dBFS at most (nothing changes below about -3 dBFS).

- **Trigger A** (left footswitch) plays from bank 1 or 2, **Trigger B** (right) from bank 3 or 4; the bats choose.
- Five modes: **One-shot** (plays once), **Hold** (loops while held), **Latch** (press starts, press stops),
  **Next** (each press plays the next sound), **Random**. A second press starts the sound again.
- Our own 40 sounds: bank 1 hits, bank 2 risers, bank 3 drones, bank 4 tape tricks and voices.
- **Stop All** ends everything. So does the MPC's transport stop.
- **BANKS** page: each bank's Sound, Mode (Auto = the bank's own), Speed (two octaves each way) and Level.
- **Mode A / Mode B** override the mode for one switch ("Bank" = use the bank's).
- **Blend**: Layer lets both switches sound together, Cut lets one stop the other. **Loop Sync** speeds a loop up or
  down until it lasts a whole number of beats (so its pitch moves).
- **GRAB** page: record your playing into a bank's chosen sound (10 s at most, **not saved with the project**),
  play banks backwards, set the fade on release, mono or stereo.
- **BENT** page: Clock, Bits, Stuck, Jump, Sag, Flip, Echo and the Bend switch (off = the stock sound).

39 programs (5 bent).

## Your own sounds

Make a folder `Doppelz Samples` at the top of the drive that holds `VST2 Plugins`. Name WAV files like this
(nn = bank 01 to 04):

| File | Bank plays |
|---|---|
| `T01.wav` | One-shot |
| `T02HOLDL.wav` | Hold |
| `T03LATCH.wav` | Latch |
| `T04NEXT0.wav` ... `T04NEXT9.wav` | Next |
| `T04RAND0.wav` ... `T04RAND9.wav` | Random |

A bank with your files replaces ours. 16/24/32-bit or float WAV, 16 MB in all. They are read when the plugin opens:
load it again after changing files. There is no file browser, and no OGG.

## Knob FX (MPC Sample)

Knobs: Trigger A, Trigger B, Volume. Shift: Bank A, Bank B, Mode A. Turn a trigger past the middle to press, back to
release. Knob FX has not been tried on an MPC Sample.

## Install

MPC OS 3.10.1 or later. **Preferences > Enhancements (Beta)**: turn on Enable Enhancements and External Plugin
Support. Copy `GreasyCratez - VST - Doppelz` into `VST2 Plugins` on an MPC drive and restart. On the MPC Sample
(firmware 1.4.0 or later) use SD Card Access mode and Custom Plug-In Support.

## Not there

MIDI triggering (MPC effects get none), USB drag and drop, OGG. The footswitches are touch keys, Q-Links or
automation. CPU: about 0.5 % of one PC core; not measured on an MPC.

## Build

`python tools/build_all.py`. `python tools/make_content.py` remakes the sounds; `python tools/stomp3d/bake.py`
(Blender) remakes the 3D pages.

## How it differs from Loopsy, Snipz and Tribal Samplez

Loopsy is a modifier looper, Snipz three tape tracks cut from your playing, Tribal Samplez a drum machine. Doppelz is
a trigger box: two switches, four banks and five play modes over a clean pass-through.

## Changes

- **0.1.0**: two trigger switches, four banks of built-in sounds, your own WAV files, Grab recording, a circuit-bent page and 39 programs.

## Contact

Found a bug? Open an issue here with the plugin version, your MPC model and MPC OS version.
Anything else: [support@greasy.wtf](mailto:support@greasy.wtf). New releases and announcements:
[Discord](https://greasy.wtf/discord). Made something with it? We love being tagged:
[X @GreasyCratez](https://x.com/GreasyCratez) · [Instagram @greasy.wtf](https://instagram.com/greasy.wtf) ·
[Reddit u/GreasyCratez](https://www.reddit.com/user/GreasyCratez/),
or post it in #show-and-tell on [Discord](https://greasy.wtf/discord).
All GreasyCratez plugins: [greasy.wtf/cratez](https://greasy.wtf/cratez) and [mpcplug.com](https://mpcplug.com).
The plugins are free. [Leave a tip](https://ko-fi.com/greazy).

## Licence

MIT, Copyright (c) 2026 GreasyCratez. Fonts in `tools/fonts/`: SIL Open Font License.
