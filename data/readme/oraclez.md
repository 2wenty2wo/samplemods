# Oraclez

![Oraclez](docs/screenshots/oraclez.png)

A five-voice polysynth for Akai MPC standalone hardware, of the late seventies programmable kind: two oscillators with
hard sync, **poly-mod** at audio rate in every voice, wheel-mod, a four pole low-pass that sings on its own, unison with
chord memory, and a VINTAGE knob for drift. 64 programs in eight banks of eight.

Version 0.2.1. Tested on the MPC Key 61 (MPC OS 3.11.0.12). It is our own
reading of published descriptions: nobody has compared it with any instrument.

## Signal

osc A (saw, pulse, sync) + osc B (saw, triangle, pulse; low frequency; keyboard off) + noise -> low-pass (envelope,
keyboard off / half / full) -> amplifier (envelope). Poly-mod: filter envelope and osc B to A frequency, A pulse width,
filter. Wheel-mod: LFO / noise mix to A and B frequency, both pulse widths, filter, by the mod wheel or INITIAL.
REV '78 / '80 changes the filter's saturation, bass and envelope curves.

## Pages

ORACLEZ (working panel: poly-mod, both oscillators, mixer, a live signal picture, REV and the eight program keys, over
four Q-Link columns: POLY-MOD, FILTER, FILTER ENV, AMPLIFIER), OSC, MOD, FILTER, PLAY.

On page 1 the upper panel is touch only (B Freq and the two poly-mod amounts are also on Q-Links there); every one of
its controls has a Q-Link on a later page.

## Playing

- Program keys: set BANK (PLAY page), press 1 to 8. The red read-out shows bank and program. The MPC's preset list has the same 64.
- UNISON: all five voices on the last key. Hold two to five keys and switch it on: one key then plays the chord.
- RELEASE off: fast release; the sustain pedal then gives the release you set. RELEASE on: the pedal holds notes.
- Mod wheel: wheel-mod depth. Pitch wheel: BEND, 1 to 12 semitones.

## Not implemented

No arpeggiator or sequencer (the original has none), no effects, no MPE, no aftertouch, no alternative tunings.
Unison has last-note priority only.

## Install

Needs MPC OS 3.10.1 or later with External plugins enabled: Preferences > Enhancements (Beta) > Enable Enhancements and
External Plugin Support. Copy the folder "GreasyCratez - VST - Oraclez" into a `VST2 Plugins` folder on a drive. It is
an instrument, so it does not run on the MPC Sample.

CPU on the development PC: about 2.8 to 3.1 % of one core at worst with five voices (limit 3 %; higher when the PC is busy). Not measured on an MPC.

## Build

`python tools/build_all.py` (programs, probe tests, skin, native, arm32, arm64, host test, previews, CPU). The panel
plates are Blender renders: `python tools/make_skin.py --render` after a layout change. Also `python tools/qlink_notes.py`.

## Changes

- 0.2.1: first public release. Factory preset volumes evened out, to match the other GreasyCratez instruments. The program keys follow the same levels.
- 0.2.0: not published. New panel: slate black with white outlined sections, dark switches with a lamp in the cap, red-brown walnut and
  a cream name plate. Sound, parameters, programs and Q-Links are unchanged.
- 0.1.0: first version, not published.

## Contact

Found a bug? Open an issue here with the plugin version, your MPC model and MPC OS version.
Anything else: [support@greasy.wtf](mailto:support@greasy.wtf). New releases and announcements:
[Discord](https://greasy.wtf/discord). Made something with it? We love being tagged:
[X @GreasyCratez](https://x.com/GreasyCratez) · [Instagram @greasy.wtf](https://instagram.com/greasy.wtf) ·
[Reddit u/GreasyCratez](https://www.reddit.com/user/GreasyCratez/),
or post it in #show-and-tell on [Discord](https://greasy.wtf/discord).
All GreasyCratez plugins: greasy.wtf/cratez and mpcplug.com.
The plugins are free. [Leave a tip](https://ko-fi.com/greazy).

## Licence

MIT (see [LICENSE](LICENSE)). Copyright (c) 2026 GreasyCratez. Fonts: SIL OFL (`tools/fonts/`).
