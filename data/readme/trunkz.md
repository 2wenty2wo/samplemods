# Trunkz

![Trunkz](docs/screenshots/trunkz.png)

The preamp of a suitcase electric piano in a small travelling trunk: bass and treble, a little bark, and the stereo
"vibrato" that walks the sound from left to right with two lamps. For standalone Akai MPCs (and Knob FX on the MPC
Sample). Modelled on a classic discrete 80 W suitcase preamp, with a cleaner later op-amp preamp voicing and an early
mono tremolo as other settings. Our own code and artwork; not made or endorsed by any hardware maker.

**Status:** 0.1.0, tested on the MPC Key 61 (MPC OS 3.11.0.12) on 2026-12-27.

## Install

Copy the folder `GreasyCratez - VST - Trunkz/` into a `VST2 Plugins` folder on a drive. The MPC needs **MPC OS 3.10.1
or later** and External plugins switched on (Preferences > Enhancements (Beta) > Enable Enhancements and External
Plugin Support).

**MPC Sample:** Trunkz runs as Knob FX (firmware v1.4.0 or later; MIDI Config > Dev Enhancements (Beta), then Custom
Plug-In Support), installed through the MPC Sample's microSD card in SD Card Access mode.

## Controls

The **control plate**:

| Control | What it does |
|---|---|
| TREBLE / BASS (one dual knob: outer / inner) | Tone, flat at 5. Touch the left half for Treble, the right half for Bass |
| SPEED / INTENSITY (dual knob) | Vibrato rate (1 to 12 Hz) and depth |
| VOLUME | Output of the preamp, 7 = unity |
| CIRCUIT | **Lamp**: warm discrete preamp, two lamps, the level stays steady. **Slide**: cleaner and brighter, the level dips as it moves. **Mono**: the first version, a square-ish tremolo, thin and a bit dirty |
| VIBRATO (footswitch) | Movement on / off. The L and R lamps are lit when it is on (they do not blink) |
| POWER | Engage. Off = your signal, untouched |

**Our additions:**

| Control | What it does |
|---|---|
| Bark | How hard the preamp is driven |
| Mids | +-7 dB around 700 Hz |
| Sparkle | A bell at 2.9 kHz and a high lift |
| Width | 100 = ping-pong; 0 = both sides move together (survives a mono mix) |
| Cabinet | Blends in a small open-back 4 x 12 pair (filters, no samples) |
| Shape | Round to square movement |
| Sync, Division | One turn per division of the MPC tempo (2/1 to 1/16), locked to the song position while playing |
| Key | A hit restarts the movement from the same side |
| Noise | Old-unit hiss and hum, off by default |
| Mix, Level | Dry / effect, and output trim in dB |

**BENT** page (nothing does anything until BEND is up): Hop, Stuck Cell, Loose Bulb, Audio Lamp, Mains, Starve, Caps,
BEND.

## Pages and Q-Links (Key 61, columns)

| Page | Column 1 | Column 2 | Column 3 |
|---|---|---|---|
| PEDAL | Speed, Intensity, Volume, Circuit | Bass, Treble, Bark, Vibrato | Mids, Sparkle, Width, Cabinet |
| MORE | Shape, Key, Sync, Division | Mix, Noise, Level, Engage | |
| BENT | Hop, Stuck Cell, Loose Bulb, Audio Lamp | Mains, Starve, Caps, Bend | |

## Programs

Init, Late Night Ballad, Seventies Soul, Fusion Bark, Glass Eighties, Hard Panned Slide, Mono Sixties, Pad Carousel,
Synced Quarters, Drum Chopper, Every Hit Starts Left, Amp Room Guitar, Just The Preamp, Attic Trunk,
Bent: Kangaroo Hop, Bent: Loose Bulb, Bent: Stuck Side, Bent: Flat Battery, Porch Shimmer, Deep Night Pulse,
Dirty Stage Grand.

## MPC Sample (Knob FX)

| | Knob 1 | Knob 2 | Knob 3 |
|---|---|---|---|
| Knobs | Speed | Intens | Bark |
| Shift | Bass | Treble | Circuit (Lamp, Slide, Mono across the turn) |

Everything else stays as in **Init**: Lamp circuit, vibrato on at 4.2 Hz, Intensity 6, Bass and Treble flat, Volume 7,
Bark 25 %, full width, round, free-running, no cabinet, no noise, engaged.

## CPU and memory

Measured on a Windows PC, not on an MPC: about 1.5 % of one core at 44.1 kHz with everything on (dsp_test, best of 8 short runs). No sample or
delay buffers. Skin pictures are about 7 MB.

## Not implemented / our reading

The lamp and photocell numbers, the EQ points, the speed range, the Slide and Mono voicings, Sparkle and the cabinet are
our own reading. It has not been compared with a real unit by ear, and has not been tried on an MPC Sample.

## Tests

`python tools/build_all.py` builds and tests everything.

## Changes

* **0.1.0** (2026-12-27): first public release.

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

MIT, Copyright (c) 2026 GreasyCratez. Font licences are in `tools/fonts/`.
