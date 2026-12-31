# Wallz (GreasyCratez)

![Wallz](docs/screenshots/wallz.png)

A sympathetic string resonator for Akai MPC standalone: five strings (twelve in Chromatic) running on their own
variable clock, rung by whatever you play into them. Original code and artwork (MIT).

Status: 0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12). Not tried on an MPC Sample or a 64-bit MPC; processor load on an MPC is not measured.

Needs MPC OS 3.10.1 or later, with Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support.

## Pages
- **PEDAL**: the pedal (TUNE, MIX, DRIVE, DAMPING, DECAY, LFO RATE, LFO AMOUNT; MORPH/STRUM, MODE, WAVE and OCTAVE
  buttons; AUX and ENGAGE footswitches) and a deck with four Q-Link columns, Level, and the strings (drag the bridge to tune).
- **MORE**: Key, Tuning, Fine, Quantize; Strum Time, Grid, Trails; LFO Shape, Skew, Sync; Body, Low Cut.
- **MORPH**: where the Aux footswitch glides to (Aux Mode = Morph), Rise and Fall, and what the LFO reaches.
- **BENT**: seven circuit bends and the Bend switch (off = the stock pedal, bit for bit).

## Playing it
- **Mode**: Single (a note and four of its harmonics), Thirds (neutral thirds), Fifths (pure fifths, 702 cents),
  Chromatic (all twelve semitones, damped after the strings, harder limiter). Each string sits an octave above Tune.
- **Tune** moves the string clock over four octaves (C1 to C5). Low settings are darker and grainier.
- **Damping** goes from muted to metallic. **Decay** goes from a thud to endless (the top of the knob).
- **Aux** in Strum mode picks the strings by itself; Grid repeats the strum on the MPC's beat.
- **Mix** is equal-power, and a governor keeps the strings no louder than what went in.

## MPC Sample (Knob FX)
| Knob | Parameter | SHIFT + knob | Parameter |
|---|---|---|---|
| 1 | Tune | 1 | Mode |
| 2 | Decay | 2 | Damping |
| 3 | Mix | 3 | Drive |

Install through the MPC Sample's microSD card in SD Card Access mode (firmware v1.4.0 or later; MIDI Config >
Dev Enhancements (Beta), then Custom Plug-In Support). Loaded there it plays the Init sound with these six knobs.

## Not in it
No pedal preset slots, no CV/expression or MIDI jacks (the MPC's own automation and Q-Links do that job). No Sounds mode
tile (effect).

## Build
`python tools/build_all.py`. The 3D pages are baked separately (`python tools/stomp3d/bake.py`, `--page=more`,
`--page=morph`; needs Blender). Tests: `python tools/run_tests.py`.

## Changes

- **0.1.0**: first version.

## Loudness
wet_check: 0 FAIL, worst strings +1.5 dB over the input (22 rows WARN: between +1 and +2.5 dB at some moment).
The reason is the same for all of them: a resonator has to bloom. A held or ringing note that matches the strings is
allowed to swell up to 3 dB over the input's loudest 0.4 s, so that the sympathy is heard and not flattened away.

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

MIT, Copyright (c) 2026 GreasyCratez. Original DSP and artwork. Bundled fonts in tools/fonts are under the SIL OFL.
