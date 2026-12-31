# Vibez

![Vibez](docs/screenshots/vibez.png)

A lamp, four photocells and four staggered phase stages: the lopsided, throbbing swirl, for standalone Akai MPCs
(and Knob FX on the MPC Sample). An independent take on the late-1960s lamp modulator; not made or endorsed by any
hardware maker.

**Status:** Tested on an MPC Key 61 (MPC OS 3.11).

## Install

Copy the folder `GreasyCratez - VST - Vibez/` into a `VST2 Plugins` folder on a drive. The MPC needs **MPC OS 3.10.1
or later** and External plugins switched on (Preferences > Enhancements (Beta) > Enable Enhancements and External
Plugin Support).

**MPC Sample:** Vibez runs as Knob FX (firmware v1.4.0 or later; MIDI Config > Dev Enhancements (Beta), then Custom
Plug-In Support), installed through the MPC Sample's microSD card in SD Card Access mode.

## Controls

The **console and foot pedal** (the pedal itself):

| Control | What it does |
|---|---|
| SPEED (the treadle) | Swirl speed, 0.5 to 7.6 Hz. Drag it: up is toe down, faster |
| VOLUME | Output of the effect, 7 = unity |
| CHORUS / VIBRATO | Chorus: dry plus shifted. Vibrato: shifted only (pitch wobble) |
| INTENSITY | How hard the lamp is driven, so how far the swirl sweeps |
| POWER SW. | Engage. The red lamp lights when on. Off = your signal, untouched |

**Our additions** (the second box):

| Control | What it does |
|---|---|
| Mix | Untouched signal against the effect |
| Throb | Lamp bias: 0 = smooth and even, 100 = deep, lopsided pulse |
| Drive | Pushes the asymmetric preamp |
| Stereo | A second lamp and cells for the right side, 0 to 180 degrees behind |
| Tone | Dark to bright tilt |
| Sync, Division | Locks one swirl to the MPC tempo (2/1 to 1/16), and to the song position while playing |
| Ramp | How long the treadle takes to reach a new speed |
| Level | Output trim in dB |

The small screen draws the light the photocells follow over one turn; it changes with Throb.

**BENT** page (all off until BEND is up): Flicker (loose bulb), Sticky Cell (one photocell lags), Feedback (stage four
back to stage one), Mains (hum in the lamp), Audio Lamp (your playing flares the bulb), Starve (low supply), Caps
(STOCK / TINY / HUGE stage capacitors), BEND.

## Pages and Q-Links (Key 61, columns)

| Page | Column 1 | Column 2 | Column 3 | Column 4 |
|---|---|---|---|---|
| PEDAL | Speed, Intensity, Mode, Mix | Throb, Drive, Stereo, Tone | Sync, Division, Ramp | Volume, Level, Engage |
| BENT | Flicker, Sticky Cell, Feedback, Mains | Audio Lamp, Starve, Caps, Bend | | |

## Programs

Init, Slow Tide, Deep Water, Smoke Room Keys, Spinning Cabinet, Fuzz Front, Drum Breathing, Quarter Throb, Dub Triplet
Wobble, Wide Lamp Pad, Seasick Sample, Gentle Shimmer, Half Bar Swell, Bent: Loose Bulb, Bent: Sticky Cell,
Bent: Howling Box, Bent: Brownout.

## MPC Sample Knob FX

| | Knob 1 | Knob 2 | Knob 3 |
|---|---|---|---|
| Knobs | Speed | Intens | Mode (left half Chorus, right half Vibrato) |
| Shift | Throb | Drive | Stereo |

With nothing else to set, it starts as **Init**: chorus, 2.2 Hz, Intensity 7, Throb 50 %, Drive 25 %, mono, engaged.
There is no screen for the other controls there.

## CPU and memory

Measured on a Windows PC, not on an MPC: 0.4 % of one core with one lamp, 0.6 % with Stereo and the bends on (44.1 kHz).
No sample or delay buffers: the engine's own state is a few hundred bytes per instance. Skin pictures are about 3 MB.

## Not implemented / our reading

The lamp's and photocells' time constants, the lamp's bias and light law, the preamp curve and the 1 uF / 4.7 k values
have no measured source (see `docs/DESIGN.md`). The original's inductor-free power supply, noise, input impedance and
the heel switch that cancels the effect are not modelled. The oscillator is a plain sine; the original's Speed and
Intensity interaction is not modelled. Not yet compared by ear with a real unit.

## Build

    python tools/build_all.py          tests, skin, native + arm32 + arm64, host_sim, zip
    python tools/stomp3d/bake.py       re-bake the 3D page (needs Blender)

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

MIT, (c) 2026 GreasyCratez. See `LICENSE`.
