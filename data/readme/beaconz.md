# Beaconz

![Beaconz](docs/screenshots/beaconz.png)

An ambient machine by GreasyCratez for Akai MPC standalone. Four decks, each a tape loop or a made-up radio; six step
lanes that move them; a beam knob that bends all four; shimmer room, tape echo, grain cloud and chorus/phaser.

**Status: 0.1.2, tested on an MPC Key 61 (MPC OS 3.11.0.12).** The CPU load on the MPC has not been measured.

## Install
Needs MPC OS 3.10.1 or later, with External plugins switched on (Preferences → Enhancements (Beta) → Enable
Enhancements and External Plugin Support). Copy the folder `GreasyCratez - VST - Beaconz` into a
`VST2 Plugins` folder on a drive. It is an instrument: it does not run on the MPC Sample.

## Use
It is silent after loading. Hold a pad or key, or switch LATCH on. STOP, all-notes-off and the MPC's Stop end it and
the tails die away. A project saved with LATCH on waits for one key or touch before it sounds again.

- **PLAY**: the radar with the four decks around it (name, Tape or Radio; the dot lights when the beam is on that
  deck). Q-Link column 1: the four macros. Column 2: beam mode, amount, burst, coherence.
- **DECKS**: four deck strips, one Q-Link column each: pitch, dial, filter, level. Keys for Tape/Radio, S, M, Pitch Lock.
- **BEAM**: beam, macros, scale, root, keys, glide. **DECK EDIT / SENDS**: everything for one deck at a time.
- **LANES**: the 16 steps of one lane, four per column. **LANE SETUP**: its deck, target, depth, time, length.
- **SPACE / MASTER**: the four effects, drive, degrade, width, level keeper, free echo.
- **FILES**: your own WAV on any deck (first 20 s; a `Beaconz Samples` folder is shown first).

LATCH, STOP and RANDOMISE are at the top of PLAY and DECKS. The waveforms are pictures of the built-in loops; a deck
with your own file shows a neutral wave. Touch keys (on/off and one-shot) have no Q-Link.

Keys (mode Move Pitch) transpose every deck without Pitch Lock; note 60 is as recorded. 34 programs.

**Without a touch screen:** put WAV files in `Content/Banks` inside the plugin folder. On FILES, choose the deck with **Load To**
(second Q-Link), then turn **Bank** (first Q-Link; it is not drawn on the screen) to a file, and it loads at once. Added files?
Turn the knob back to None and it looks again. Updating the plugin replaces that folder, so keep a copy of your files.

## Limits
- Own files: WAV only, first 20 seconds, only the path is saved with the project. "My File" with no file is silent.
- Sample memory: about 29 MB built in, about 7 MB more per 20 s / 48 kHz file, about 65 MB at most per instance.
- The cloud plays at most 10 grains. There is no oversampling on the drive.
- The CPU load on the MPC has not been measured.
- The 24 loops and 16 stations are made by `tools/make_content.py` and the engine; no recordings, no real speech, no
  real call signs.

## How it differs from our other plugins
- **Mixtapez** plays three worn tracks (oscillator, recording, own WAV). Beaconz has four decks, a radio receiver
  model, step lanes over the decks and one macro that bends all of them.
- **Dronez** is a self-moving drone synth that makes its tone with oscillators. Beaconz plays loops and stations.
- **Spoolz** is a tape keyboard played note by note. Beaconz runs on its own while a key is held.

## Build and test
`python tools/build_all.py` (SDK 1.2, Python with NumPy and Pillow, Zig). Tests: `python tests/test.py`,
`python tests/choices.py`, `python tests/demos.py`. Licence: MIT (`LICENSE`). Fonts: Titillium Web (SIL OFL), DejaVu Sans Mono
(`tools/fonts/LICENSE-DejaVu.txt`).

## Changes

- 0.1.2: a `Banks` folder inside the plugin folder, with a Bank knob on FILES, so your loops load without a touch screen.
  Tested on the MPC Key 61 (MPC OS 3.11.0.12).
- 0.1.1: factory preset volumes evened out, so this plugin matches the other GreasyCratez instruments. Saved projects keep their volume.
- 0.1.0: first public release.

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

MIT (see [LICENSE](LICENSE)). Copyright (c) 2026 GreasyCratez.
