# Glidez

![Glidez](docs/screenshots/glidez.png)

An expressive ribbon instrument for Akai MPC standalone hardware, by GreasyCratez.

**Status: 0.1.0, built and tested offline; tested on an MPC Key 61 (MPC OS 3.11).**

## What it does

- A long red playing surface: left to right is pitch (1 to 4 octaves, black stripes are the black notes), front to back
  is the sound. Up to four lights follow the finger and the sounding notes.
- The MPC screen has no pressure, so the press is made for you: **Press From** = Touch (attack and release), Bow (finger
  speed), Swell (grows while held) or Y Too. Pads use velocity, pressure and MPE.
- **Rounding** pulls the pitch to the nearest note (chromatic, or a scale) and keeps your vibrato below 100 %.
- Eight voice models: Bow, Reed, Brass, Voice, Modal (glass, metal, wood), Sum, Spray, FM. Two layers with Morph.
- Filter, six-slot matrix, two shapes, and a recirculator (Room, Long Hall, Echo, Comb, Swirl).
- 48 programs. Program 0, Cello Hand, is a bowed cello that plays well from the pads.
- MPE: per-note pitch bend, pressure (press) and slide (front to back).

Pages: SURFACE, VOICE, SHAPE, MATRIX (two sub-tabs), SPACE, and the MPE settings. Q-Links are vertical columns.

## Limits

- One finger: the MPC touch screen gives one position. Chords come from pads or keys.
- Eight notes; six with a bowed string; five when two layers sound (CPU).
- Reed is a cylindrical bore only. The models are our own small versions, not measured instruments.

## Install

MPC OS 3.10.1 or later. Turn on Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support.
Copy the folder "GreasyCratez - VST - Glidez" into a "VST2 Plugins" folder on a drive. Glidez is an instrument, so it
does not run on the MPC Sample.

## Build

```
python tools/build_all.py
```

The skin's plates are rendered once with Blender (`python tools/panel_paint.py`, then `python tools/render_all.py`).
## CPU

The worst program with all its notes is under 3 % of one core of the build PC; the MPC is slower and was not measured.

## Changes

- **0.1.0** (2026-12-29): first public release.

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

MIT licence, © 2026 GreasyCratez. Fonts under the SIL Open Font License.
