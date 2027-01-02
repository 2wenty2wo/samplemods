# Spurz: a spaghetti western that plays itself

![Spurz](docs/screenshots/spurz.png)

Hold one key and a scene plays its own piece of western music in that key, at your project's tempo, under a painted widescreen
picture. Eight scenes, each with its own tune. All sound is calculated; there are no samples. Every melody was written for this
plugin.

**Status:** version 0.1.0. Tested on the MPC Key 61 (MPC OS 3.11.0.12).

## Scenes
The Ride (gallop, twang guitar, whip), Desert Noon (whistle, far bell), The Saloon (tack piano, banjo), Work Day (anvil, guitar,
jaw harp), The Stranger (low strings, harmonica, spurs), The Duel (watch, trumpet, choir), Shootout (drums, shouting men,
ricochets), Sunset (wide strings, wordless singer, guitar).

## Keys
| Keys (MIDI note) | What they do |
|---|---|
| 0-34 and 52-59 | start the scene in that key (a major or minor third in a held chord turns it major or minor) |
| 35 | play the ending, then stop |
| 36-51 (pads) | sixteen one-shots: hooves (2), whip, gunshot, ricochet, bell, spurs, anvil, watch, jaw harp, whinny, hawk, wind, men shout, glass, door |
| 60 and up | your own melody in the scene's lead voice, kept to its scale (can be switched off) |

Let go and the piece stops; **Hold** keeps it going and **Autoplay** runs it with no key. When the MPC transport plays, the bars lock
to it and transport stop silences everything. **Play Mode: Instrument** turns the keys into one chosen instrument.

## Pages
- **SCENE**: the picture and 16 Q-Links: Scene, Tension (thin to full), Key, Output / Rhythm, Guitar, Lead, Choir / Low, Scenery,
  Space, Dust / Tempo Feel, Melody voice, Heat, Ending.
- **PARTS**: level, variation (A, B, C) and mute for six parts.
- **PLAY**: play mode, instrument, hold, autoplay, stop, keys in scale, velocity, bend, glide, pad map.
- **SPACE**: room size, reverb, spring, canyon echo, tremolo, tone, width, dust, heat.

40 programs, five for each scene. The picture moves only while a piece plays.

## Install
Copy the folder `GreasyCratez - VST - Spurz` to a `VST2 Plugins` folder on a drive. Needs MPC OS 3.10.1 or later, with
Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support. Instruments do not run on the MPC Sample.

## Build and test
`python tools/build_all.py`. The tests are in `tests/probe.cpp`; `python tools/qlink_sweep.py` turns every Q-Link while a scene plays.

## Not done
No loading of your own sounds, no MPE. The instruments are models and sound like relatives of the real ones, not like recordings.
CPU and frame rate on an MPC are not measured.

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

MIT, Copyright (c) 2027 GreasyCratez. See [LICENSE](LICENSE). Fonts: Rye and Titillium Web, SIL Open Font License (`tools/fonts/`).
