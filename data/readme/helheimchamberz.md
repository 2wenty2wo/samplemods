# HelheimChamberz

![HelheimChamberz](docs/screenshots/helheimchamberz.png)

A true stereo studio reverb for standalone MPCs, with banks and programs as keys on the left. GreasyCratez GC-236.

Independent work, not made or endorsed by the maker of any other reverb. It was written from published feature descriptions of studio
reverbs of this kind: no code, program names, artwork, impulse responses or captures of another product are in it.

**Status:** version 0.1.0. Tested on the MPC Key 61 (MPC OS 3.11.0.12). CPU load on an MPC is not measured. Not tried on an MPC Sample.

## Using it

- **Bank** (Halls, Plates, Rooms, Chambers, Ambience, Spaces) and **Program** (1 to 6). Rest the knob for a moment and the program loads
  into all the other controls; **Mix** stays where you put it. A project load, or a pick in the MPC's preset menu, keeps what it brings.
- **Reverb Time** 0.2 to 30 s, **Size**, **Predelay** 0 to 500 ms, **Diffusion**, **Density**.
- **Early / Reverb**: 100 : 0 is only the early reflections, 50 : 50 both in full, 0 : 100 only the tail. **Early Level** down to Off.
- **Roll-off** takes the top off what goes into the reverb. **Modulation** moves the tail slowly.
- **Low RT** and **High RT** multiply the decay time below **Low Xover** and above **High Xover**.
- For a send, turn Mix to 100 %.

## Programs (36)

| Bank | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Halls | Amber Hall | Long Gallery | Civic Hall | Small Recital | Deep Stage | Singers Hall |
| Plates | Silver Sheet | Vocal Sheet | Snare Sheet | Dark Foil | Long Foil | Tight Tin |
| Rooms | Studio Room | Wood Room | Drum Room | Tiled Bath | Living Space | Dry Booth |
| Chambers | Echo Chamber | Stone Chamber | Brick Chamber | Vocal Chamber | Stairwell | Cellar |
| Ambience | Close Air | Drum Air | Voice Air | Wide Air | Mix Glue | Short Slap |
| Spaces | Cathedral Nave | Warehouse | Road Tunnel | Wide Canyon | Endless Vault | Frozen Sky |

## Install

Copy `GreasyCratez - VST - HelheimChamberz` into a folder named `VST2 Plugins` on a drive of the MPC. It needs **MPC OS 3.10.1 or later** and
Preferences > Enhancements (Beta) > **Enable Enhancements** and **External Plugin Support**.

**MPC Sample** (firmware 1.4.0 or later; MIDI Config > Dev Enhancements (Beta), then Custom Plug-In Support): runs as a Knob FX.

| | Knob 1 | Knob 2 | Knob 3 |
|---|---|---|---|
| Knobs | Time | Size | Mix |
| Shift | Bank | Program | Predelay |

## What it does not do

No predelay sync to tempo, no width control, no level meters, no user programs (save a project or an MPC preset instead). The
reverb runs at up to 96 kHz. CPU: about 1 to 2 % of one desktop core; not measured on an MPC.

## Build

    python tools/build_all.py          tests, skin, native + arm32 + arm64, host_sim, previews
    python tools/run_tests.py          engine and recall tests only
    python tools/run_tests.py calibrate    level the 36 programs again after a sound change

MIT licence. Fonts in tools/fonts carry their own OFL licences.

## Changes

- 0.1.0: first release.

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

MIT, Copyright (c) 2026 GreasyCratez. Original DSP and artwork. Fonts under the SIL Open Font License, in `tools/fonts/`.
