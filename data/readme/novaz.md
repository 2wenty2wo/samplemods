# Novaz

![Novaz](docs/screenshots/novaz.png)

An octave reverb pedal with eight moods and a Stretch switch, for Akai MPC standalones, by GreasyCratez.
It is our own take on a published octave reverb pedal: our own code, drawing and lettering; not made or endorsed by
any hardware maker. It has not been compared with any hardware by ear.

**Status:** Tested on an MPC Key 61 (MPC OS 3.11.0.12). Not tried on an MPC Sample or a 64-bit MPC; CPU on the MPC is not measured. It has not been compared with any hardware by ear.

## Install
Copy `GreasyCratez - VST - Novaz/` into a `VST2 Plugins` folder on a drive. The MPC needs **MPC OS 3.10.1 or later**
and External plugins switched on (Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support).
**MPC Sample:** runs as Knob FX (firmware v1.4.0 or later; MIDI Config > Dev Enhancements (Beta), then Custom Plug-In
Support), installed through the microSD card in SD Card Access mode. Knobs: Length, Mode, Mix; shift: Depth, Tone, Stretch.

## Modes
| Mode | Sound |
|---|---|
| Abyss | a very large reverb, no pitch |
| Shimmer | an octave up climbing in the tail |
| Sub | an octave below |
| Sub Shimmer | both octaves |
| Astral | both octaves and repeating echoes that bloom into the tail |
| Ascend | each pass of the tail goes higher |
| Descend | each pass goes lower |
| Cosmos | fifths stacking, with echoes |

## Controls
**PEDAL:** Length (0.8 to 25 s nominal), Mode, Tone (centre flat), Mix; Depth and Rate (the tank's chorus), Stretch,
Bend Time; Preset (1 to 8, one stored setting per mode; picking one moves the knobs), Expression and Exp Target (a
knob standing in for the expression pedal), Activate. **Stretch**, the left footswitch: a tap switches it on or off at
once (the reverb becomes twice as long); keep your finger on it and it stretches only while you hold, gliding over Bend
Time, the pitch dropping an octave on the way in and climbing back on the way out (MORE > Bend Up reverses it). The
Stretch key beside the pedal simply switches it on and off.
**MORE:** Output, Dry, Width, Duck, Pre-delay, Low Cut, Size, Voice Level, Stretch bend, Bypass (Tails or Full), Freeze.
**BENT:** circuit bends; Bend off leaves the sound exactly as it was.

## Differences from the pedal
- The press-and-hold footswitch needs the touch screen to report the release; it has not been tried on an MPC.
- No expression or CV input: the Expression control stands in. No preset saving on the pedal itself: use MPC programs
  and projects.

## CPU
About 1 to 2.5 % of one core of the build PC; not measured on an MPC.

## Build
`python tools/build_all.py` (needs only Pillow and numpy). The 3D pages are baked with `python tools/stomp3d/bake.py`
(and `--page=more`), which needs Blender. MIT; fonts are OFL (see `tools/fonts/`).

## Changes

- **0.1.0**: eight modes, the Stretch switch, a second page of extras and a circuit-bent page.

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

MIT, Copyright (c) 2026 GreasyCratez. Fonts in `tools/fonts/`: SIL Open Font License.
