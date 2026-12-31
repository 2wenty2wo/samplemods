# Spirez

![Spirez on the MPC](docs/screenshots/spirez.png)

A stereo reverberant filter for the MPC, in the style of a boutique filter-reverb pedal. Your sound goes through a
set of micro loops (tiny feedback echoes), a resonant low-pass filter, and a long cathedral reverb with a second
filter behind it. Left and right filters can be set by hand in opposite directions, opened by your playing, or swept
by a slow LFO that pans the sound. Stretch halves the pedal's clock: the room gets twice as long, an octave lower and
darker, and the change can glide like a tape slowing down.
Effect, stereo in / out. BENT page: GC-100.

Requires MPC OS 3.10.1 or later with External plugins enabled (Preferences, Enhancements (Beta), Enable Enhancements and
External Plugin Support). It also runs on the MPC Sample as Knob FX (firmware 1.4.0 or later; MIDI Config, Dev
Enhancements (Beta), Custom Plug-In Support), installed through the microSD card.

## Controls

On the pedal:

| Control | What it does |
|---|---|
| Length | Reverb time, 0.6 s to 45 s. Also sets how long the micro loops ring. |
| Frequency | Man: filter cutoff (left side goes up as the right side goes down). Env: how easily your playing opens the filter. LFO: sweep speed, 0.03 to 3 Hz. |
| Mode | Man, Env or LFO: what moves the filters. |
| Mix | Dry to wet. |
| Preset | Live (the knobs) or one of 8 built-in scenes. A scene sets Length, Frequency, Mode, Mix and Filter. |
| Filter | How much of the filter you hear: 0 % is the plain reverb, 100 % is fully filtered. |
| Stretch | Footswitch: half clock. Twice the length, an octave down, darker. |
| Activate | Footswitch: effect on / off. |

Ours (not on the pedal), on the control deck:

| Control | What it does |
|---|---|
| Morph | How long Stretch takes to glide, Instant to 10 s. |
| Reso | Filter resonance. |
| Width | Stereo width of the effect, 0 to 200 %. |
| Lo Cut | High-pass on the effect, Off to 500 Hz, to keep bass and kicks clean. |
| Level | Output level, -12 to +12 dB (parameter 0). |
| Tails | On: the reverb rings out after Activate is switched off. Off: bypass cuts it. |

BENT page (all off until Bend is switched on; with Bend off the sound is bit-for-bit the stock one):
Xtal (clock pulled low), Addr (micro loops read from the wrong place), Jitter (clock wobble), Rot (dead low bits),
Squeal (filters ring and whistle), Starve (the effect sags under loud playing), Matrix (Stock / Cross / Invert the
tank's feedback), Bend.

## Q-Links (vertical columns)

| A - Reverb | B - Scene | C - Filter | D - Ours |
|---|---|---|---|
| Length | Mode | Frequency | Width |
| Mix | Preset | Filter | Lo Cut |
| Morph | | Reso | Level |
| Stretch | | Activate | Tails |

BENT page: Xtal, Addr, Jitter, Rot / Squeal, Starve, Matrix, Bend.

## MPC Sample (Knob FX)

| | Knob 1 | Knob 2 | Knob 3 |
|---|---|---|---|
| Knobs | Length | Freq (Frequency) | Mix |
| SHIFT | Filter | Mode | Stretch |

Shown as `SPIREZ`. These six are the whole interface on the MPC Sample. Not tried on an MPC Sample.

## Programs

21 built in: Init, Stone Chapel, Cathedral Wash, Micro Loop Halo, Tidal Sweep, Slow Panner, Chewy Flange, Pick Bloom,
Quack Hall, Drone Keep, Half Speed Abbey, Tape Slowdown, Dungeon, Glass Hall, Drum Room, Keys Cloud, Send: Wet Only,
and four bent ones (Slow Crystal, Seasick Bells, Whistling Keep, Rotten Mortar).

## How it works, and what is measured

Signal flow: input, three micro feedback delays per side, a resonant low-pass filter, three allpass diffusers, an
eight-line feedback delay network (the reverb), a second resonant low-pass filter, low cut, width, mix. The whole wet
side runs on its own clock; Stretch halves that clock, which is why the pitch, length and tone all move together.
A level governor keeps the effect from getting louder than the playing that feeds it.

No numbers are published for the kind of pedal that inspired it (times, filter range, LFO range), so every value here is
our own reading. Details and sources: [docs/DESIGN.md](docs/DESIGN.md).

Measured on the PC (offline tests, `python tools/run_tests.py`): reverb time follows the Length display (1.3 s shown,
1.2 s measured; 5.3 / 5.3 s; 14 / 15.7 s); every program sits within -4.7 to +0.3 dB of the dry level; the effect
never comes out more than 0.8 dB above its input.

## CPU and memory

About 0.7 % of one core on the development PC (145 times faster than real time). Not measured on an MPC yet; an MPC is
several times slower, so expect a few percent of one core. No allocation, file access or locks while audio runs.

## Not implemented / honest notes

* CPU on the MPC is not measured, and it has not been tried on an MPC Sample.
* No expression pedal input, MIDI control or user-saved scenes. The eight Preset scenes are fixed.
* Stretch is a switch: the Morph knob sets how long it takes to glide.
* The sound is our own design by ear, not a copy of any pedal's code or a measurement of a real unit.

## Look

A pedal as a 3D object on a butcher-block desk, rendered in Blender and drawn from code (`tools/`), with a control
deck beside it. The artwork (our own castle and cloud, the Spirez lettering, the Greasy.wtf mark) is ours.

## Status

0.1.0, tested on an MPC Key 61 (MPC OS 3.11).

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

MIT, see [LICENSE](LICENSE). Fonts under the SIL Open Font License (`tools/fonts/`).

## Changes

* 0.1.0 (2026-12-22): first public release.
