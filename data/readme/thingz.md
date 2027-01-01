# GreasyCratez Thingz 0.1.1

![Thingz](docs/screenshots/thingz.png)

Standalone instrument • own skin • standard MIDI

Six square-wave oscillators in a sparkle-blue box. A toggle and a pitch knob for each, one supply you can starve,
a low-pass and a volume. The first oscillator is very slow: it is the pulse of the box.

## Status (honest)

- Tested on the MPC Key 61 (MPC OS 3.11.0.12).
- The pitch ranges, the starve curve and the filter are our own choices.
- CPU: host_sim on the PC reports under 1 % of a block. The MPC's processor is several times slower; no hardware figure.
- Needs MPC OS 3.10.1 or later with **Preferences → Enhancements (Beta) → Enable Enhancements and External Plugin
  Support**. An instrument: it does not run on the MPC Sample. No MPE, no BENT page, no desktop-software layout.

## Playing it

1. Silent on load until **Power** is on or a key is held. (A project saved with Power on drones again when it loads.)
2. **Power** drones without keys. All-notes-off and transport stop do **not** switch it off; the switch does.
3. With Power off, a held key or pad drones. Keys move all six oscillators around C3 (note 60) while **Key Track**
   is on. One pitch at a time, last key wins, with **Glide**.
4. **Key Hold** keeps the drone after you let go. End it with the same key again, Key Hold off, all-notes-off or
   transport stop.
5. Sustain pedal holds; pitch bend is ±2 semitones; velocity is not used.

## Controls

| Page | Q-Link columns (top to bottom) |
|---|---|
| DRONE | Pitch 1 to 4 • Pitch 5, Pitch 6, Starve, Low-pass • Volume, Drift, Cross-talk, Width • Power, Key Hold, Key Track, Glide |
| VOICE | Osc 1, 2, 3, Snap • Osc 4, 5, 6, Root • Attack, Release, LFO Pitch, LFO Level • Duty, Body, Room, Room Size |

The box on DRONE also has the six oscillator toggles, the power toggle and a copy of nine knobs.

- **Pitch 1**: 0.3 to 60 Hz. **Pitch 2 to 6**: 30 Hz to 2.5 kHz. Keys transpose all six.
- **Starve**: 100 % is a full supply. Lower: pitch sags, pulse skews and jitters, level falls, hiss rises, the
  oscillators drop out and sputter.
- **Cross-talk**: the oscillators nudge each other. **LFO Pitch / Level**: how much oscillator 1 bends and chops the rest.
- **Width** spreads the oscillators; 0 is mono.
- **Snap** pulls pitches 2 to 6 to semitones or a scale from **Root**.

32 programs, levelled by measurement. Program 1 is silent until played; no program switches Power on.

## Build

    python tools/build_all.py                 skin, libraries, checks, zip
    python tools/level.py                     after a sound change
    python tools/stomp3d/bake.py [--page=voice]     the 3D pages (Blender)

The oscillator anti-aliasing is the usual polyBLEP method, written here.

## Changes

- 0.1.1: factory preset volumes evened out, so this plugin matches the other GreasyCratez instruments. Saved projects keep their volume. Tested on the MPC Key 61 (MPC OS 3.11.0.12).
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

MIT, see [LICENSE](LICENSE). Fonts are under the SIL Open Font License (see tools/fonts).
