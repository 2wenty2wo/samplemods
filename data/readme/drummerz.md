# Drummerz

![Drummerz](docs/screenshots/drummerz.png)

A drummer for people who cannot program drums. Instrument for standalone Akai MPC. Eight modelled pieces (no samples).

**Status:** version 0.2.0. Tested on the MPC Key 61 (MPC OS 3.11.0.12).

## Install

Copy `GreasyCratez - VST - Drummerz` into a `VST2 Plugins` folder on a drive. MPC OS 3.10.1 or later; enable External plugins
(Preferences, Enhancements (Beta), Enable Enhancements and External Plugin Support). Instrument: it does not run on the MPC Sample.

## Play

- **Tap a piece in the tray** and it jumps onto the grid and starts. **Drag** it: to the right is busier, up is harder.
  Drag it back to the tray to silence it. Tapping an empty square moves the last piece you touched. Pieces snap to squares.
- **Your hand plays too.** Touching a drum (tray or grid) strikes it: higher in the square is harder, off centre is the rim.
  **Hold still on a drum** (0.4 s) and it rolls; slide up for harder, right for faster, left for slower. Lifting ends the roll.
- **Pads:** press a held pad harder (or raise the mod wheel) and it rolls.
- **Play** holds the beat running. It also runs whenever the MPC plays, locked to its tempo and position. Stopping the
  MPC, Panic, or All Notes Off silences it.
- **Dice** changes the optional hits (the number is saved with the project). **Fill** and **Break** act while held
  (Break drops kick, snare and toms). **Fills** adds one by itself every 2 to 16 bars.
- **Style** (12): Boom Bap, Trap, House, Lo-Fi, Drill, Reggaeton, Corrido, Rock, Funk, DnB, Afrobeats, Jersey Club.
  **Kit** (6): Studio, Dusty, Eight-Oh, Nine-Oh, Rock Room, Hand Drums.
- **Swing** delays off-beats, **Drunk** drags hits late (snare most), **Human** varies strength and time.
- **Pads** from bank A play the drums by hand. **Q-Links:** PLAY 12 controls, PIECES every piece's Busy and Hard, MIX
  levels, Tune, Room, Punch, Output. 33 programs.

## Good to know

- Rolling by a held finger starts only after the screen has sent one lift since loading.
- Every drum's place on the grid is also two knobs on the PIECES page.
- No playhead or flashing pieces. Every style is one bar of 16ths (rolls in Trap and Drill), varied by bar and dice.
- Drums are synthesised: modelled, not recorded. No MIDI out (the MPC takes none from plugins), so the beat cannot be
  recorded as notes.

## Changes

- 0.2.0: first release.

## Build

`python tools/build_all.py`. CPU: about 1 % of one PC core on the busiest beat (host_sim average 0.15 % of a block).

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
