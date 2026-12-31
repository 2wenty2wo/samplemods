# Whirlz

![Whirlz](docs/screenshots/whirlz.png)

A rotary speaker cabinet for Akai MPC standalone hardware, by GreasyCratez: a spinning treble horn and a spinning
bass drum behind two microphones, with a valve preamp in front. Effect plugin, version 0.1.0, with the sound and
behaviour of a classic two-rotor cabinet, laid out like a compact pedal.

**Status:** Tested on an MPC Key 61 (MPC OS 3.11).

## Install

Copy the folder `GreasyCratez - VST - Whirlz` into a `VST2 Plugins` folder on a drive. The MPC needs MPC OS 3.10.1
or later, with External plugins enabled (Preferences → Enhancements (Beta) → Enable Enhancements and External Plugin
Support). On an MPC Sample it runs as Knob FX (firmware v1.4.0 or later; MIDI Config → Dev Enhancements (Beta), then
Custom Plug-In Support), installed through the microSD card in SD Card Access mode.

## What moves

The sound splits at 800 Hz. The highs go to the horn, the lows to the drum. Each has its own motor, turns the
opposite way and has its own weight: at Ramp = Med the horn takes about 1 s to speed up and 1.6 s to slow down, the
drum 4.5 s and 5.5 s. As a rotor turns, its pitch (Doppler), level and brightness change. The cabinet walls and the
back wall send reflections to the microphones.

## Controls

| Control | What it does |
|---|---|
| Speed | the horn's fast speed, 300 to 500 rpm (400 = stock); the drum follows |
| Volume | level of the cabinet |
| Mic | FRONT or REAR: microphones at the front, or behind the open back (duller, less swing) |
| Ramp | SLOW, MED, FAST: how quickly the motors change speed |
| Mic Distance | close (deep swing) to far (more room, less swing) |
| Horn Level | how loud the horn is |
| Preamp Drive | the valve preamp, clean to dirty, with the level held steady |
| Dry | untouched input beside the cabinet |
| SLOW/FAST footswitch | swaps slow and fast (from Brake it goes to fast) |
| ON footswitch | engage / bypass (bypass is the input, bit for bit) |

Our own controls:

| Control | What it does |
|---|---|
| Rotor | SLOW, FAST, BRAKE (coast to a stop) |
| Drum Level | how loud the drum is |
| Spread | angle between the two microphones; 0 = one place (mono) |
| Slow Speed | the horn's slow speed, 30 to 90 rpm (48 = stock) |
| Tone | darker or brighter |
| Sync, Division | lock the fast speed to the MPC tempo (1/4 to 1/16, with triplets); without a tempo it runs free |
| Level | output level, -12 to +12 dB |

## Pages and Q-Links (MPC Key 61 and other 16 Q-Link machines, columns)

Tabs: **PEDAL** (the pedal and our control deck), **MORE**, **BENT**.

PEDAL page:

| Column | Q-Link top → bottom |
|---|---|
| 1 MOTION | Rotor, Speed, Ramp, Mic Distance |
| 2 SOUND | Horn Level, Drum Level, Preamp Drive, Dry |
| 3 CABINET | Volume, Mic, Spread, Engage |

MORE page: column 1 Slow Speed, Tone, Level; column 2 Division, Sync.
BENT page: column 1 Slip, Wobble, Rub, Starve; column 2 Xover, Overrev, Motor, Bend.

## BENT

Circuit-bent extras. With **Bend** off the sound is bit for bit the stock cabinet.

| Control | The mod |
|---|---|
| Slip | a slack belt: speeds wander and stall |
| Wobble | a rotor knocked off centre: long pitch bends |
| Rub | the drum touches its baffle: a scrape once a turn, only while there is sound |
| Starve | a starved valve: sag, gating, spit |
| Xover | a swapped crossover capacitor: more goes to the slow drum |
| Overrev | motors far over speed: the swirl becomes a buzz |
| Motor | Stock, Same (both turn the same way on one speed), Chase (speed follows your playing) |

## Programs

Init, Full Tilt, Sunday Drift, Kit In The Booth, Back Panel Grit, Keys Halo, Low Tumble, Glass Top, Locked Eighths,
Sample Shimmer, Parked Cabinet, Narrow Mono, Bent: Loose Belt, Bent: Overrev, Bent: Flat Battery, Bent: Tail Chaser.

## MPC Sample (Knob FX)

| Knob | Normal | SHIFT |
|---|---|---|
| 1 | Rotor (slow / fast / brake) | Speed |
| 2 | Preamp Drive | Mic Distance |
| 3 | Dry | Ramp |

Program 0 (Init) on the MPC Sample: Rotor Slow, Drive 25 %, Dry Off; SHIFT: Speed 400 rpm, Mic Distance 30 %
(62 cm), Ramp Med. Turn knob 1 to go fast.

## CPU and memory

About 1 % of one PC core on the heaviest program in our test. Not measured on an MPC. Delay memory is about 32 KB per
instance.

## Not implemented, and our reading

No manual figures were copied for the circuit: the model is behavioural. Our reading: SPEED sets the fast speed;
VOLUME is the cabinet's level; DRY runs beside the cabinet; what "rear" mics do; the ramp times at Slow and Fast; the
reflections. Not modelled: individual cabinet resonances, motor noise, wind noise, separate horn and drum speed
switches. The script lettering is our own, not the pedal's, and the knob caps are simpler than the real ones.

## Build

`python tools/build_all.py` (tests, native, arm32, arm64, validator, host simulator, skin). The 3D pictures are
baked by `tools/stomp3d/bake.py` (Blender) and checked in under `tools/chassis/` and `tools/chassis_more/`.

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

MIT licence. Copyright (c) 2026 GreasyCratez. No third-party DSP code. Montserrat, Barlow Semi Condensed and Sedgwick
Ave (OFL) are used for the skin art (licences in tools/fonts).
