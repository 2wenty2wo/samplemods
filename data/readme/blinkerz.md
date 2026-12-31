# Blinkerz

![Blinkerz](docs/screenshots/blinkerz.png)

A rhythmic filter pedal for Akai MPC standalone, by GreasyCratez: eight resonant filters that blink on and off to
step patterns, on drums, keys, pads and samples. Our own code, patterns and artwork; not made or endorsed by any
hardware maker.

**Status:** Tested on an MPC Key 61 (MPC OS 3.11).

## Signal

The engaged sound is held at or below the level that comes in (Output and Level can still raise it).

input > Drive > eight band-pass filters side by side, each through its own envelope and fader > summed > Mix > Output.
The pattern decides which filter gets a trigger on each step. Sweep LFO moves all eight centres together.

* **Mids:** 200, 300, 450, 675, 1000, 1500, 2200, 3400 Hz. **Bass:** 110 (shelf), 160, 240, 350, 525, 775, 1200, 1800 Hz.
* **Patterns:** 12 per frequency set, our own. Pattern 1 is Steady (all filters open: a fixed filter bank).
* **Envelope:** low = short and choppy, middle = attack and decay alike, higher = long, overlapping; near the top the
  hits swell up and cut off, like reversed sound.

## Pages

**PEDAL:** the pedal (every control touchable) and our deck.
**MORE:** the same pedal and our output, clock and motion controls.
**BENT:** circuit bends on the board.

| Page | Q-Link column 1 | column 2 | column 3 | column 4 |
|---|---|---|---|---|
| PEDAL | Mix, Pattern, Rate, Envelope | Filter 1-4 | Filter 5-8 | Drive, Engage |
| MORE | Output, Level, LFO, Freq | Sync, Division, Swing, Resonance | Sweep, Sweep Rate, Spread | |
| BENT | Stumble, Bit Rot, Addr, Starve | Squeal, Cross, Caps, Bend | | |

### Controls

| Control | What it does |
|---|---|
| Drive | Input gain into a soft clipper |
| Mix | Dry to filtered |
| Output | Output trim; 5 = 0 dB (Init sits a little above, 5.25) |
| LFO, Sweep, Sweep Rate | Slow sine that moves all eight filters; Sweep and Sweep Rate set depth and speed |
| Freq | Bass or Mids filter set |
| Envelope | Shape of each hit |
| Pattern | 1 to 12 |
| Rate | Free step rate, 0.75 to 30 steps a second |
| Sync, Division | Step on the MPC's tempo: 1/4, 1/8, 1/8T, 1/16, 1/16T, 1/32. Locked to the song position while playing |
| Swing | Delays every second step |
| Resonance | Filter Q, about 2 to 12 |
| Spread | Odd filters left, even right; the mono sum does not change |
| Filter 1-8 | Level of each filter |
| Level | Plugin level, +/-12 dB |
| Engage | Footswitch; off is the input, bit for bit |

Without a tempo from the host, SYNC runs at the last tempo seen (120 bpm to begin with). The pattern restarts when the
transport starts.

### BENT

Nothing here does anything until **Bend** is on. **Stumble** reads old steps and double-triggers, **Bit Rot** flips
lamps in the pattern, **Addr** reads the wrong part of the pattern memory, **Starve** sags the supply, **Squeal** pushes
the resonance until it rings, **Cross** lets the output move the filters, **Caps** shifts the whole bank (Big = octave
down, Tiny = octave up).

## Programs

Init, Break Chopper, Slow Bloom, Dub Ladder, Glass Keys, Bass Walker, Reverse Tide, Talking Sweep, Three Against,
Fixed Vowels, Tremolo Pad, Sub Pump, Bent: Stumbling, Bent: Rotten Steps, Bent: Dying Supply, Bent: Howl Box.

## MPC Sample (Knob FX)

| | Knob 1 | Knob 2 | Knob 3 |
|---|---|---|---|
| Knobs | Pattern | Rate | Mix |
| Shift | Envelope | Drive | LFO |

Init is engaged with Pattern 3 and Mix 8, so it moves as soon as it is loaded. Needs MPC Sample firmware 1.4.0 or later
(MIDI Config > Dev Enhancements (Beta), then Custom Plug-In Support), installed on its microSD card in SD Card Access
mode.

## Installing (standalone MPC)

MPC OS 3.10.1 or later. Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support. Copy the
folder `GreasyCratez - VST - Blinkerz` into a `VST2 Plugins` folder on a drive.

## CPU and memory

About 0.6 to 1.4 % of one PC core at 48 kHz across the programs; an MPC core is several times slower. Not measured on an
MPC. No large buffers.

## Not implemented

MIDI control of the filters, tap tempo, expression/CV inputs, the pedal's stereo outputs as two separate jacks,
user-editable patterns.

## Build

`python tools/build_all.py` (needs Pillow and numpy). The 3D plates in `tools/chassis/` and `tools/chassis_more/` are
committed; re-bake them with `python tools/stomp3d/bake.py` and `--page=more` (needs Blender).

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

MIT licence. Copyright (c) 2026 GreasyCratez. No third-party DSP code; Barlow Semi Condensed, Montserrat and Sedgwick
Ave (OFL) are used for the skin art (licences in tools/fonts).
