# GreasyCratez Handz 0.2.0

![Handz](docs/screenshots/handz.png)

A modelled hand-percussion table for Akai MPC standalone: twenty-five instruments, four seats, four real strokes each.
Nothing is sampled. By GreasyCratez. MIT.

## Status (honest)

- **Tested on an MPC Key 61 (MPC OS 3.11.0.12).**
- The figures under "Measured on a PC" were measured on a PC.
- Not implemented: no MPE, no user samples.

## Play
- **Pads (notes 36 to 51):** column = seat A B C D, row from the bottom = Low, Open, Slap, Ghost.
- **Screen:** PLAY shows the four instruments from above. Middle = low, towards the edge = open, the rim or a fast flick
  outwards = slap, the small button beside it = ghost.
- **Keys:** from note 52 up, the Keys Seat in tune (note 60 = the seat's own pitch).
- **Press:** channel or poly aftertouch, or the mod wheel, leans on the head and bends it up (tabla, talking drum, udu most).
- **The circle:** 24 grooves. Start Off, Key (note 35 or 34 starts and stops) or With Song; song tempo or its own.

## Your own pads
On PADS, tap a sound, then hit the pad you want: the two swap. A wait ends after 10 s; Reset All puts them back.
The pads are saved in the project and in `pads.dat` in the plugin folder. They change incoming notes only, not the
screen or the circle. Notes 34 and 35 are never learnt.

## Pages
| Key | Page | What is there |
|---|---|---|
| PLAY | PLAY | the table, the four instruments, Skin, Ring, Press, Room |
| PLAY (2nd) | SEATS | tune, ring, level, pan per seat |
| SKIN | SKIN | skin, spot, damp, body per seat |
| SKIN (2nd) | PRESS | pressure, roll and flam, hands, keys |
| CIRCLE | CIRCLE | pattern, density, swing, feel, fill, players, mutes |
| TABLE | TABLE | sympathy, thump, wood, width, close and room mics |
| COLOUR | COLOUR | drive, tone, squeeze, tape |
| COLOUR (2nd) | SPACE | room, echo, output |
| F6 | PADS | move a sound to another pad |

64 programs. Program 0 "Warm Circle" plays a tumbao when you press note 35.

## Measured on a PC (tests/probe.cpp)
- All 100 instrument strokes are audible; each instrument's four differ in spectrum, ring or attack.
- Modes within 1 cent of the table (talking drum 31 cents, from its tension dip); tabla harmonics within 1 cent.
- Full pressure: conga +3, tabla low +7, talking drum +12, udu +10.9 semitones (73 to 137 Hz).
- Grooves within 0.4 ms of their microtiming.
- One stroke at velocity 100 (program 0, squeeze off) peaks 0.36 to 0.52 and stays clear of the peak catcher, which only works
  when many strokes pile up. The four strokes of an instrument are within about 6 dB of each other (A-weighted).
- Slaps of the hand drums put most of their first 60 ms between 1 and 6 kHz; conga, quinto, tumba and bongo open tones have
  the 01 mode strongest, the 11 about 6 dB under it, the 21 about 11 to 14.
- Programs: -19.4 to -24 dB RMS over three seconds of groove, except Echo Hands (-27) and Snap And Box (-25).
- CPU on the PC: about 1 % of one core, worst 3 %. Not measured on an MPC.

## Good to know

Most mode ratios, decay times and contact times are estimates. Patterns marked "Style" are the least sure.

## Install

Copy the folder `GreasyCratez - VST - Handz` into a `VST2 Plugins` folder on a drive of your MPC. The MPC needs MPC OS
3.10.1 or later, and External plugins switched on: Preferences → Enhancements (Beta) → Enable Enhancements and External
Plugin Support. It is an instrument, so it does not run on the MPC Sample's own firmware.

## MPC Sample with Melodee

![Handz on the MPC Sample](docs/screenshots/handz-mpc-sample.png)

A screen for [Melodee](https://github.com/keremimo/melodee-sample), the community firmware by keremimo. Made for Handz 0.2.0.

1. Download [Handz-Panel-0.1.0.zip](https://github.com/GreasyCratez/Handz/raw/main/mpc-sample/Handz-Panel-0.1.0.zip) and unzip it.
2. Copy the `Handz Panel` folder to `Melodee/Plugin Screens/` on the card.
3. Open a Handz track, then Stage > PANEL.

K1 to K3 turn the lit row, the wheel picks the row, \- and + change the page. The touch drums and the PADS page are not on it.
**Not yet run on an MPC Sample.** It was tested on a PC in a stand-in for Melodee. The panel kit is by Kerem Kilic (Ellic Studio), MIT.

## Build
`python tools/build_all.py`. The plates and instrument pictures are checked in; to re-bake them:
`python tools/panel_paint.py`, then Blender with `tools/render_plates.py -- --all` and `-- --drums`, then
`python tools/render_plates.py`.

## Changes

- **0.2.0** (2026-12-28): the PADS page (your own pads).
- **0.1.0** (2026-12-23): first public release.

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

MIT, Copyright (c) 2026 GreasyCratez. Fonts: Barlow Semi Condensed and Titillium Web (SIL Open Font License, see
`tools/fonts/`).
