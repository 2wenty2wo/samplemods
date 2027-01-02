# Dreadz

![Dreadz](docs/screenshots/dreadz.png)

A box of frights for the MPC: steel rulers, a wheel on strings, a spring tank and thirteen more, by lantern light.

**Status:** version 0.2.0. Tested on the MPC Key 61 (MPC OS 3.11.0.12).

## Install
Copy `GreasyCratez - VST - Dreadz` into a `VST2 Plugins` folder on a drive. MPC OS 3.10.1 or later; enable External plugins
(Preferences, Enhancements (Beta), Enable Enhancements and External Plugin Support). Instrument: it does not run on the MPC Sample.

## Playing
- **Pads A01 to A16** (notes 36 to 51): Ruler 1, Ruler 2, Ruler 3, Ruler 4, Wheel, Rods, Spring, Mallet, Bolts, Hinge, Tube,
  Glass, Heart, Plate, Strings, Reeds.
- **Pad B01** (note 52) or the red key: **Jump**. The sound is sucked out, then a scare.
- **Other keys** play the chosen Maker in pitch (C4 = its own pitch). Keys Mode "One Pitched" gives it the whole keyboard.
- **Spring** by touch: soft = scrape, medium = hit, hardest = scream (or fix it with Spring Way).
- **Rulers on screen:** touch to pluck (or bow, with Play on BOW). The ruler's end goes to your finger: drag while it rings and
  the pitch slides (the drop). Hold higher in the strip for more chatter against the edge; rub up and down across it to bow it.
- **Crank on screen:** draw circles on the wheel. Faster = louder, higher, screaming. Stop or lift = silence.
- **Springs on screen:** draw along them to scrape; where you are sets the pitch, speed sets the force.
- Hard pad hits make the shortened rulers chatter, soft ones hum.
- **Creep** plays by itself, slowly and never on the beat. It wakes when you turn the knob, play a note or press play.
  Loading a project does not start it. All notes off, transport stop and **Panic** silence everything.
- The lowest keys of the rulers and the heart fold up an octave (below about 32 Hz).

## Pages
BOX (rulers, crank, Jump), MAKERS (sixteen levels), CREEP (the unseen hand, keys, Jump), SPACE (spring, room, output).
40 programs, levelled to -19 LUFS.

## Good to know
- The wheel, ruler shiver and lantern pictures update ten times a second.
- No MPE.

CPU: about 2 % of one desktop core with twelve voices. CPU load on the MPC is not measured.

## Changes

- 0.2.0: first release.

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

MIT, Copyright (c) 2026 GreasyCratez. Original DSP and artwork. Fonts under the SIL Open Font License, in `tools/panel/kit/fonts/`.
