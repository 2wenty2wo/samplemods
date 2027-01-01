# Lowendz

![Lowendz](docs/screenshots/lowendz.png)

A polyphonic nine-voice bass transformation pedal for Akai MPC standalones. Play guitar, keys, synths or loops through it and it transforms your notes down by one or two octaves (or
custom chromatic intervals) into nine punchy electric, fretless, upright, synth, acid and CMOS divider basses. Effect
plugin (stereo in and out). By GreasyCratez.

## Controls

| Control | What it does |
|---|---|
| Dry | untouched input level (0 to 100 %) |
| Effect | bass voice level (0 to 100 %) |
| Ctrl 1 | voice-adaptive control (Punch Bass: sub-2-octave mix; Baritone: chromatic pitch -12 to 0 semitones; Fretless: mwah growl; Sub Synth: 4-zone octave/5th split; Virtual: body density; Bowed: upper harmonics; Split Bass: bass sub mix below F#3; Acid Bass: resonant filter envelope depth; Flip-Flop: -2 octave divider mix) |
| Ctrl 2 | voice-adaptive control (Punch Bass: bass tone; Baritone: tremolo into ring-mod; Fretless: stereo chorus; Sub Synth: low-pass envelope range; Virtual: scale length; Bowed: bow swell attack; Split Bass: upper-register auto-wah; Acid Bass: envelope decay speed; Flip-Flop: warm low-pass cutoff) |
| Voice | 1 Punch Bass, 2 Baritone, 3 Fretless, 4 Sub Synth, 5 Virtual, 6 Bowed, 7 Split Bass, 8 Acid Bass, 9 Flip-Flop |
| Engage | footswitch: off = bit-exact buffered dry bypass (20 ms clickless crossfade) |
| Level, Tone, Comp, Drive, Tight, Punch, Spread | output trim, bass amp tilt EQ, smooth optical bass compressor, ADAA tube bass amp drive, Tight sub high-pass cleanup (20 to 120 Hz), pick/pluck transient Punch, and upper-bass Spread (everything below 140 Hz stays strictly mono) |

Two pages: **PEDAL** (the 3D black/teal pedal on oiled butcher-block desk + charcoal/teal control deck) and **BENT**
(circuit bends, REV GC-148: Slip, Fuzz, Clock, Growl, Starve, Hum, Divider, Bend; with Bend off the audio is bit-identical
to stock).

## Q-Links (Key 61 / Column Banks)

| Bank | Q-Link 1 to 4, top to bottom |
|---|---|
| 1 (PEDAL) | Dry, Effect, Ctrl 1, Ctrl 2 |
| 2 (VOICE) | Voice, Engage |
| 3 (OURS: AMP) | Level, Tone, Comp, Drive |
| 4 (OURS: MORE) | Tight, Punch, Spread |
| BENT 1 / 2 | Slip, Fuzz, Clock, Growl / Starve, Hum, Divider, Bend |

## Programs (16)

Init, Motown Punch, Spaghetti Baritone, Fretless Mwah, Pedal Sub Synth, Long-Scale Virtual, Bowed Upright, Split Funk
Auto-Wah, Acid Squelch Line, CMOS Octave Divider, Deep Boom Sub, Guitar & Bass Duo, plus four "Bent: ..." programs
(Slipping Sub, CMOS Fuzz Wall, 8-Bit Acid, Dying Cell).

## Install

Copy the folder `GreasyCratez - VST - Lowendz` into a `VST2 Plugins` folder at the top of an MPC drive. The MPC must
run **MPC OS 3.10.1 or later** with External plugins enabled (**Preferences → Enhancements (Beta) → Enable Enhancements**
and **External Plugin Support**).

## MPC Sample (Knob FX)

Lowendz runs on the MPC Sample as a Knob FX (**firmware v1.4.0 or later**; **MIDI Config → Dev Enhancements (Beta)**,
then **Custom Plug-In Support**), installed through the MPC Sample's microSD card in SD Card Access mode. These six
knobs are the plugin's entire UI on the MPC Sample:

| Knob | Normal | SHIFT |
|---|---|---|
| 1 | Voice | Ctrl 1 |
| 2 | Effect | Ctrl 2 |
| 3 | Dry | Drive |

Program 0 (Init) boots engaged with Punch Bass, Dry 40 %, Effect 80 %, Ctrl 1 28 %, Ctrl 2 52 %, Drive 18 %.

## How it works

A 60-band polyphonic ERB-PS2 algebraic sub-octave bank (`src/lowendz_bank.h`) derives `-1` octave (`0.5x`), `-2` octave
(`0.25x`), and sub-fifth (`0.75x`) signals directly from complex filter-bank outputs with continuous phase tracking —
preserving slides, bends and chords cleanly. Voice-specific engines (`src/lowendz_engine.h`) add a Hann-windowed
chromatic `-12..0 st` shifter + tremolo/ring-mod (Baritone), F#3 (185 Hz) Split Bass crossover with upper-register
auto-wah, 24 dB resonant Acid Bass filter, ADAA CMOS Flip-Flop octave fuzz, optical bass compressor, 20–120 Hz Tight HPF,
and mono-below-140 Hz Spread.

## Status

0.1.1 tested on MPC Key 61 (MPC OS 3.11.0.12) on 2026-12-27.

Fixed in 0.1.1:

- **Hiss on hard notes**: Punch followed the waveform of low notes instead of only their attack. It now lifts the attack only.
- **Clicks on Baritone**: the pitch shifter's crossfade window was upside down, so it clicked about 17 times a second.

Measured offline on PC (`tests/dsp_test.cpp`, 48 kHz):

- Bypass: bit-exact dry passthrough (`0.0` sample difference).
- Bend Off: bit-identical to stock across all 9 voices (`0.0` sample difference).
- Sub-octave generation: Punch Bass on 110 Hz input achieves `55 Hz / 110 Hz` energy ratio **5.11**.
- Punch adds no noise above 2.5 kHz on hard notes (0.1.0: up to 19 dB); Baritone's worst noise there is -55 dB (0.1.0: -23 dB).
- Worst-case BENT CPU: **2.68 %** of one PC core (48 kHz stereo); the MPC's ARM core is slower and has not been measured yet.

## Limits

- Lowest notes on Baritone or -2 octave Sub Synth can dip below 30 Hz; use the **Tight** HPF knob (default 30 Hz) to keep
  club/studio mixes controlled.
- One stereo output carrying the Dry/Effect mix (no separate physical Dry jack).
- Real-hardware CPU load and touch ergonomics have not yet been verified on an MPC or MPC Sample.

## Build

From the SDK root: `python "plugins/Lowendz/tools/build_all.py"` (unit tests, native build, skin, arm32 + arm64,
`host_sim`, validator, zip).

## Changes

- **0.1.1** (2026-12-27) First public release.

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

MIT licence, Copyright (c) 2026 GreasyCratez. Zero third-party DSP code; all code and artwork are original. Fonts in
`tools/fonts/` are under the SIL Open Font License.
