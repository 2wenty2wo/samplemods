# Rotorz

![Rotorz](docs/screenshots/rotorz.png)

A real rotary speaker cabinet for any instrument on Akai MPC standalone hardware, by GreasyCratez. Not a pedal version
of the sound: the whole wooden box is modelled, from the valve amplifier in its foot to the microphones and the room.
Effect plugin, version 0.1.0, modelled on the classic two-rotor cabinets made for tonewheel organs.

**Status:** Tested on an MPC Key 61 (MPC OS 3.11).

## Install

Copy the folder `GreasyCratez - VST - Rotorz` into a folder named `VST2 Plugins` on your MPC's drive. The MPC needs MPC OS
3.10.1 or later, with External plugins switched on (Preferences → Enhancements (Beta) → Enable Enhancements and External
Plugin Support). On an MPC Sample it runs as Knob FX (firmware v1.4.0 or later; MIDI Config → Dev Enhancements (Beta),
then Custom Plug-In Support); copy it to the microSD card in SD Card Access mode.

Put it as an insert on any instrument track: organ, electric piano, strings, a synth, drums, a sample, a voice.

## What it does

Your track is summed to one signal, as the real box does, and goes through a valve power amp and an 800 Hz crossover. The
highs blow into a spinning horn, the lows into a spinning drum that turns the other way. Each rotor has its own motor and
its own weight: the horn changes speed in about a second, the heavy drum takes five. The plugin works out where each
rotor is and which way it faces about 1400 times a second. The change in distance bends the pitch (Doppler), the change
in angle opens and closes the tone, and the sound that bounces off the inside of the box arrives late and bent the other
way. Two microphones and a room listen to all of it.

## Pages and Q-Links (columns, top knob = top control)

| Page | Column | Q-Links, top to bottom |
|---|---|---|
| CABINET | Play | Rotor (Slow / Brake / Fast), Drive, Horn / Drum, Mix |
| | Mics | Distance (5 to 200 cm), Spread (0 = mono, 180), Type (Dynamic, Condenser, Ribbon), Place (Louvres, Open Back) |
| | Room | Room, Size, Drum Width, Level |
| INSIDE | Amp | Amp (Tube, Solid State, Clean), Bias (Cold to Hot), Sag, Input (L + R, Left, Right) |
| | Box | Cabinet (Tall, Low Boy, Stage, Foam Drum), Horn Tone, Drum Tone, Doppler |
| MOTORS | Speeds | Slow (48 rpm), Fast (405 rpm), Drum Ratio, Belt Wander |
| | Weight | Horn Rise, Horn Fall, Drum Rise, Drum Fall |
| | Rotors | Horn Motor, Drum Motor, Drum Fast (Spins Up, Stays Slow), Motor Noise |
| | Auto | Auto, Sensitivity, Fast Sync (Free, MPC), Division |
| BENT | Left | Tear, Wire, Shaft, Variac |
| | Right | Bearing, Cap, Wiring, Bend |

- **Tap the horn or the drum** in the cabinet's picture to park that rotor.
- **Auto** changes the speed for you: Play Hard goes fast on loud notes; 1, 2 or 4 Bars swap slow and fast with the song.
- **Fast Sync** locks the fast speed to the MPC's tempo. Without a tempo the Fast knob counts.
- **Mix at 0 %** is your track, bit for bit.

## BENT

With **Bend** off nothing on this page is heard, bit for bit.

| Control | The mod |
|---|---|
| Tear | a torn bass cone: it rattles on loud notes |
| Wire | a loose ring on the horn: the highs drop out once a turn |
| Shaft | crooked shafts: uneven, seasick turning |
| Variac | far too much mains on the motors: up to 14 times the speed, a growl |
| Bearing | a dry bearing: it squeals once a turn, only while you play |
| Cap | a swapped crossover capacitor: the drum gets the middle too |
| Wiring | Stock, Swap (highs to the drum, lows to the horn), Phase (the horn wired the wrong way round) |

## Programs

Init, Sunday Chorale, Full Tremolo, Gospel Lift, Roadhouse Growl, Electric Piano Drift, Foam Drum Shimmer, Strings In The
Hall, Drum Kit Spin, Beat Locked, Two Bar Switch, Bass Tumbler, Stage Left, Slow Drum Fast Horn, Parked, Worn Motel Box,
Vocal Halo, Bent: Snapped Belt, Bent: Mains Surge, Bent: Blown Woofer, Bent: Crossed Wires. Levels are matched by
measurement.

## MPC Sample (Knob FX)

| Knob | Normal | SHIFT |
|---|---|---|
| 1 | Rotor (slow / brake / fast) | Mic Distance |
| 2 | Drive | Horn / Drum |
| 3 | Mix | Room |

## CPU

About 1 % of one PC core, at rest almost nothing. Not measured on an MPC.

## What is modelled, and what is not

Measured on this build: 48 / 405 rpm on the horn, 41 / 344 on the drum; nine tenths of a speed change in 0.9 s up and
1.0 s down (horn), 5.4 s up and 4.7 s down (drum); the Doppler of the horn's direct sound matches the theory (40 cents at
fast speed). The walls, microphones, box tuning and the amplifier are our own model, set by reading and by measurement,
not copied from a unit we owned. Not modelled: single wooden panels resonating, the horn's second (dummy) bell as a sound
source, wind on the microphones. See `docs/DESIGN.md`.

## Build

`python tools/build_all.py` (tests, native, arm32, arm64, validator, host simulator, skin). The 3D pictures are baked
with Blender (`tools/panel_paint.py`, `render_plates.py`, `render_scenes.py`, `bake_parts.py`) and checked in under
`tools/chassis/`.

## Changes

* **0.1.0** (2026-12-23): first release.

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

MIT licence. Copyright (c) 2026 GreasyCratez. No third-party DSP code. Barlow Semi Condensed, Titillium Web and Sedgwick
Ave (OFL) are used for the skin art (licences in tools/fonts).
