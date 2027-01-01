# GreasyCratez Thereminz 0.1.0

![Thereminz](docs/screenshots/thereminz.png)

Standalone instrument • own skin • standard MIDI

A theremin for Akai MPC standalones that you play in the air on the screen: closer to the rod is higher, further up is louder, and
when you lift your finger the note fades. First it sings like a classic theremin. Then it gets strange: three ghost hands, gestures
that loop, and trouble in the air.

Modelled on the look and the working principle of a wooden concert theremin. Our own design and our own code. No samples.

## Status (honest)

**Tested on an MPC Key 61.** The figures below are from a PC.

- Pitch: at most 0.5 cent off with Pull at 100, by finger and by key, at 44.1, 48 and 96 kHz.
- No clicks from leaps, lifts, keys or knobs thrown from end to end (measured above 9 kHz). Aliasing below -90 dB at C7 in plain use, below -60 dB with everything at full.
- Loops stay in time for five minutes and after song jumps. A gesture is saved in the project.
- 28 programs, all within 0.2 dB of each other, no peak above 0.54.
- CPU on the PC: about 1 % of one core with nothing played, about 2 to 2.7 % for the heaviest program. Other programs were running: disturbed runs showed up to 5.9 %. The MPC's processor is several times slower; no hardware figure is claimed.
- Does not run on the MPC Sample (that one takes effects only).

## How to play it

1. **Touch the air** between the loop and the rod. Right is higher, up is louder. Lift, and it fades.
2. **Pull** draws your hand to the notes of the scale. 0 is free, 100 stands only on the notes.
3. **Keys and pads** move the same hand. Legato keys glide; the wheel adds vibrato, pressure adds volume.
4. **HOLD** keeps the note when you let go.
5. **REC** records your hand into the next free ghost; it stops by itself at the loop's length, or when you press it again. Then add another (three at most; the fourth writes over the oldest).

## Pages

| Key | Page | What is on it |
|---|---|---|
| 1 | **PLAY** | The instrument. Q-Links: Pitch Hand, Volume Hand, Glide, Hold / Pull, Vibrato, Waveform, Brightness. The four knobs on the cabinet are the second column |
| 2 | **HANDS** | PITCH: Pull, Scale (12), Key, Tune. REACH: Low Note, Range, Field Curve, Glide. VIBRATO: Depth, Rate, Delay, Human. VOLUME: Open, Close, Swell, Tremble |
| 3 | **SOUND** | TONE: Waveform, Brightness, Taper, Coupling. THROAT: Voice, Vowel, Breath, Sub. TUBE: Drive, Bias, Cabinet (Line, Wood, Horn, Radio), Mix |
| 4 | **GHOSTS** | Three ghosts: Hand (Off, Interval, Mirror, Late, Orbit), Reach, Level, Pan |
| 4 again | **FIELD** | LOOP: Play, Length, Level, Shift. WEATHER: Weather, Spark, Feedback, Ring. The score, REC, CLEAR |
| 5 | **SPACE** | Echo in time, Hall with Shimmer, Ensemble, Wow, Glow, Tone, Volume, Width, Low Cut |
| 6 | **SETUP** | KEYS: Legato or Slide, Octave, Velocity, Bend. MOVES: what pressure and the wheel do |

## Not in this version

No MPE, one voice (plus three ghosts), no MIDI out (an MPC plugin cannot send any). The MPC sends one finger, so pitch and volume share it.
No layout of its own for the MPC desktop software (it shows the touch pages).

## Install

Copy `GreasyCratez - VST - Thereminz` into a folder called `VST2 Plugins` on a drive of the MPC. Needs MPC OS 3.10.1 or later, with Preferences →
Enhancements (Beta) → Enable Enhancements and External Plugin Support on.

## Build

`python tools/build_all.py` (parameters, programs, tests, skin, all targets). The plates come from Blender: `tools/panel_paint.py`, then
`tools/render_play.py` and `tools/render_plates.py`.

## Changes

- 0.1.0: first public release.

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

MIT, Copyright (c) 2026 GreasyCratez. Fonts: Barlow Semi Condensed and Titillium Web (SIL Open Font License, see
`tools/fonts/`).
