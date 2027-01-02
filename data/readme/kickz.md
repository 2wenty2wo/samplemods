# Kickz

![Kickz](docs/screenshots/kickz.png)

**Status:** version 0.3.1. Tested on the MPC Key 61 (MPC OS 3.11.0.12).

A very familiar blue pad machine for the MPC. It has 16 pads, 4 knobs, a wheel, a touch screen and a camera. All of them do kicks. There is no snare.

- **64 kicks** in four pad banks: A 808s, B club, C beats, D rude. 16 kick models, from an 808 to an actual foot.
- **Kick tools:** tune, decay, pitch drop and snap, 8 beaters, sub, FM, glide for 808 bass lines.
- **Kick effects:** transient shaper (Attack, Sustain, Shape Speed), Punch, 6 drives, compressor (Squash), crush, EQ with Boom, filter, room with gate, tempo-synced techno rumble, Loud.
- **The unit works.** P1 to P4 turn the four settings that LINK points at, and they follow the Q-Link you touch. MASTER is the volume. The other knob goes from KICK to MORE KICK.
- **Pads setting:** THIS KICK, NOTES (play an 808 as a bass; the first pad, note 36, is the kick's own pitch), 16 LEVELS, 16 KICKS (the whole bank on the pads).
- NOTE REPEAT, 8 patterns with swing, a wheel that picks kicks, and SAMPLE EDIT, which makes a new one.

Pages: KICKZ, SOUND, FX and SPACE show the whole unit with a knob deck beside it; PADS is a close-up for fingers. Q-Links run in columns, top to bottom.

## Honest notes
- One kick at a time: a new hit ends the old one. This is on purpose.
- The camera is a drawing. It always detects a foot.
- REC, SAMPLER, MENU, SHIFT and some other keys play a kick, change it or tell a joke. They do not record or sample.
- The sounds are synthesised here; no samples. The models are written by ear and measurement in the style of the machines, not circuit copies.
- CPU: 0.6 to 1.2 % of one desktop core for the built-in kicks. CPU load on the MPC is not measured.
- A parody, drawn from scratch. Not made by, or connected with, any maker of pad machines.

Needs MPC OS 3.10.1 or later with External Plugin Support on (Preferences, Enhancements). An instrument, so not for the MPC Sample.

Build: `python tools/build_all.py`.

## Changes

- 0.3.1: first release.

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

MIT, Copyright (c) 2026 GreasyCratez. Original DSP and artwork. Fonts: Titillium Web and Barlow Semi Condensed, SIL Open Font License, in `tools/fonts/`.
