# GreasyCratez Orpheuz FX 0.1.0

![Orpheuz FX](docs/screenshots/orpheuz-fx.png)

Effect • own skin

The [Orpheuz](https://github.com/GreasyCratez/Orpheuz) drone machine with a way in. Put it on a track, a program or a return, and its eight voices answer what they hear.
Stereo in, stereo out, no latency.

## What the input does

| | Control | |
|---|---|---|
| Opens the voices | **Follow** | **Listen > Pitch**: a voice opens when it hears its own Tune. **Listen > Level**: all eight open with loudness |
| Bends the voices | **Bend** | The input is audio-rate FM on all eight |
| Goes to the delay | **To Space** | The input runs through the double delay and the distortion with the voices |

With **Total FB** on, the input also comes back round into the voices. **Mix** 0 with **Volume** 0 dB is the untouched input.

## Status

Version 0.1.0. Tested on an MPC Key 61 (MPC OS 3.11.0.12) on 2026-12-28.

- The programs were levelled by measurement, so some may want tuning by ear.
- Finger play on the touch plates could not be tested on the PC.
- CPU: the heaviest program takes about 2 % of one PC core. The MPC is many times slower; no hardware figure is claimed.

## Pages

Each column is four Q-Links, top knob first.

| Key | Page | What is on it |
|---|---|---|
| 1 | **INPUT** | Input, Low Cut, High Cut, To Space; Follow, Voices, Bend, Listen; Duck, Machine, Mix, Volume |
| 2 | **ORPHEUZ** | One column per pair of voices: Tune, Tune, Sharp, Mod. Fast, Source, Latch and the eight plates |
| 3 | **GROUPS** | Hold, Pitch and Source; Total FB, Vibrato, Structure, Latch; the Fast switches |
| 4 | **SPACE** | Hyper LFO; delay times, feedback, mix; delay modulation; distortion |
| 5 | **TUNING** | The eight Tune knobs; Set, Root, Snap, Scale; Spread, Fine, Glide, Drift |
| 6 | **EXTRA** | Bleed, Slow Hand, Warmth, Width; Breath, Speed, Wakes; Sense, Rise, Fall, Focus |

## Good to know

- **Sense** is how easily the voices open. **Rise** and **Fall** are how fast. **Focus** is how close to its Tune a voice listens.
- With **Listen > Pitch**, set the tunings to your song: turn **Root** and **Set** on TUNING.
- **Hold** sounds while something comes in and fades 2 s after it stops. **Wakes** changes that: Always, or With MPC.
- The machine is held to the loudness of the input. **Machine** trims it. **Duck** makes room under loud sounds.
- Touch the eight plates to play voices yourself. **Latch** keeps them.
- An effect gets no MIDI, so pads and keys do not play it. Orpheuz is the instrument for that.

## MPC Sample (Knob FX)

| Knob | Normal | SHIFT |
|---|---|---|
| 1 | Follow | Bend |
| 2 | Feedback | Delay (delay mix) |
| 3 | Mix | Dist (distortion mix) |

Needs firmware 1.4.0 or later: MIDI Config → Dev Enhancements (Beta), then Custom Plug-In Support. Copy the folder to `VST2 Plugins` on the
microSD card in SD Card Access mode. Not tried on an MPC Sample.

## Install

Copy the folder `GreasyCratez - VST - Orpheuz FX` into a `VST2 Plugins` folder on a drive of your MPC. The MPC needs
MPC OS 3.10.1 or later, and External plugins switched on: Preferences → Enhancements (Beta) → Enable Enhancements and
External Plugin Support.

## Building

`python tools/build_all.py` (MPC Plugin SDK 1.2, Pillow, NumPy, Zig). `tools/bake.py` renders the panel again; it needs Blender 5.

## Changes

- **0.1.0** (2026-12-28): first public release.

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

MIT licence, © 2026 GreasyCratez. Fonts: Titillium Web (SIL Open Font License), used for the preview pictures.
