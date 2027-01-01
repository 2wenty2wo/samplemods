# Spherez

![Spherez](docs/screenshots/spherez.png)

A six-voice wavetable synth for Akai MPC standalones. Every voice (A to F) travels its own way through a ball of 27
waves arranged 3 x 3 x 3, which wraps round in all three directions.

**Status: 0.1.0, tested on an MPC Key 61.** The CPU load on the MPC has not been measured.

## Playing it
- **MIDI Mode**: *Chord* (default) sounds while a key is held; *Drone* starts with your first key, then holds, and
  keys move the chord. It is silent after loading, a program change or a project load; all-notes-off (the MPC may send
  it on stop) fades it out until the next key. The **mod wheel** adds up to 1.5 waves of Depth;
  *Poly* gives each key one voice (six at most).
- **SPHERE**: Browse (a path through all 27), Depth, Latitude, Longitude, Disperse (voices move apart), WT Spread
  (voices use neighbouring spheres). Touch the ball to steer longitude and latitude.
- **VOICES** (A-B, C-D, E-F): level, pan, transpose, fine, position offsets, On.
- **LOCK AND VCA** (under VOICES): Lock (the voice keeps its place and pitch) and LFO > VCA for all six.
- **MOVE** (A-B, C-D, E-F, ALL): six LFOs (ratios /64 to x128 of the MPC tempo or a free rate, 25 shapes, phase, Shape / Gate / Trigger),
  what each LFO moves, the play modes (Drone, Note, Keyboard, Gate, Gate Sus).

The panel is our own drawing of a black module: silver rails, white wiring, the lit ring and ball in the
middle. The lamps and sliders above the ring show each voice; change them on the VOICES pages.
- **CHORD**: 26 spreads, scales (none, major, harmonic minor, semitones), detune, glide, attack, release, space.
- **OWN WAVES**: copy WAV files to a folder `Spherez Waves` at the top of the drive (two examples come with the
  plugin), or to `Content/Banks` inside the plugin folder (an update replaces it, keep a copy), press Rescan Files, turn Sphere to Own Wave.
- 36 programs; 14 built-in spheres made by code.

## Not there
No audio input on an MPC, so no recording of a sphere (use a WAV file). No CV jacks (the LFO To menu stands in).
No per-wave effects (they act on all 27). No user preset slots, no monitor or tuning tone, no switching off single
spheres, no LFO output level. Octave is -3 to +3, not 18 octaves. No MPE.

## CPU
Under 1 % of one PC core with six moving voices (measured on a busy PC). The load on the MPC has not been measured.

## Install
Needs MPC OS 3.10.1 or later, with External plugins enabled (Preferences > Enhancements (Beta) > Enable
Enhancements and External Plugin Support). Copy the folder `GreasyCratez - VST - Spherez` into a `VST2 Plugins` folder on
a drive. It is an instrument, so it does not run on the MPC Sample.

## Build
`python tools/build_all.py` (MPC SDK 1.2, Pillow, NumPy, Zig). Licence: MIT.

## Changes

- 0.1.1: also finds your WAV files in `Content/Banks` in the plugin folder. Tested on the MPC Key 61 (MPC OS 3.11.0.12).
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
