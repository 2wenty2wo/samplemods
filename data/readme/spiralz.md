# Spiralz

A **pitch spiral** for Akai MPC standalones, by GreasyCratez. Two pitch shifters, each with its own delay and
feedback: what comes out goes round again and is transposed again, so notes climb, fall and pile up into spirals.

![Spiralz](docs/screenshots/spiralz.png)

One of the eight tools of the **Lab set** ([Bandz](https://github.com/GreasyCratez/Bandz), [Combz](https://github.com/GreasyCratez/Combz), [Swarmz](https://github.com/GreasyCratez/Swarmz), [Orbitz](https://github.com/GreasyCratez/Orbitz), [Frostz](https://github.com/GreasyCratez/Frostz), Spiralz, [Resonz](https://github.com/GreasyCratez/Resonz), [Shufflez](https://github.com/GreasyCratez/Shufflez)):
our own takes on classic studio sound-design tools, asked for by a member of our Discord. The idea is classic; the
code, numbers and drawings are our own (see [docs/DESIGN.md](docs/DESIGN.md)).

## Controls

Everything is on **one page**: sixteen controls in four Q-Link columns, and an XY pad.

| Column | Controls |
|---|---|
| **1. The voices** | Pitch, Interval, Delay, Feedback |
| **2. Time and motion** | Ratio, Window, Mod Rate, Mod Depth |
| **3. Chance and place** | Rand Rate, Rand Depth, Stereo, Cross |
| **4. The same on every Lab tool** | Wander, Glide, Mix, Level |

- **The XY pad** moves Pitch (left / right) and Interval (up / down). The two knobs and the pad always agree.
- **Pitch** transposes both voices; **Interval** sets them apart: voice A plays at Pitch - Interval/2, voice B at
  Pitch + Interval/2 (semitones).
- **Delay** is voice A's delay (1 ms to 2.97 s); voice B's is Delay x **Ratio**. The shifter adds up to one Window.
- **Feedback** sends each voice round again (100 % is a loop gain of 0.92).
- **Window** is the length of the pitch shifter's window: short is grainy and tight, long is smooth and smeared.
- **Mod Rate / Mod Depth**: a sine moves the pitch by up to 2 semitones, voice B the opposite way to voice A.
- **Rand Rate / Rand Depth**: each voice wanders to its own random offset, up to 2 semitones.
- **Stereo** at 100 % puts voice A (fed by the left input) left and voice B (right input) right; at 0 % both sit in
  the middle and hear the mono sum.
- **Cross** feeds each voice into the other one's delay.
- **Glide** (0 to 30 s): pick another preset and every control morphs to it in the new preset's Glide time. A knob you
  turn by hand is never slowed down.
- **Wander** lets the pad's two controls drift slowly at random.
- **Mix** at 0 % gives back the input untouched. **Level** is the plugin's output.

## Programs

12: Spiral, Rising Stairs, Falling Stairs, Wide Doubler, Fifth Partner, Octave Ladder, Split Ways, Warped Reel,
Insect Cloud, Metal Tube, Slow Canon, Deep Well.

**MPC Sample (Knob FX)**: Pitch / Interval / Mix, SHIFT: Delay / Feedback / Mod Depth.

## Install

Copy the folder `GreasyCratez - VST - Spiralz` into a `VST2 Plugins` folder on a drive of the MPC. Needs **MPC OS
3.10.1 or later** with **Preferences -> Enhancements (Beta) -> Enable Enhancements and External Plugin Support** on. It
is an effect, so it also runs on the **MPC Sample** as Knob FX (firmware 1.4.0 or later; MIDI Config -> Dev
Enhancements (Beta) -> Custom Plug-In Support), installed through the microSD card in SD Card Access mode.

## Status

0.2.1, the first public release, is **tested on an MPC Key 61** (MPC OS 3.11). Also passed on the PC: DSP tests (voice
pitches, delay times, accumulation and Cross, level at no transposition, feedback bounded, every program rendered),
stress test, host simulator, 32-bit and 64-bit MPC builds validated, `logo_check`, `preset_report_check`,
`level_check`, `wet_check` (no FAIL; warnings on Octave Ladder, Insect Cloud and Metal Tube, which build up with
feedback), `knobfx_check`, `preview_ui`.
CPU: about 0.3 % of one PC core; the cost on an MPC has not been measured.
Memory: two delay lines of up to 12 s (about 8 MB at 44.1 / 48 kHz, 16 MB at 96 kHz).

Not implemented: a pitch detector (the window does not follow the note, so a steady tone can sound slightly rough or a
few hertz off with a short Window), an anti-alias filter for large upward transpositions, tempo sync, a choice of
modulation waveform and phase, a BENT page.

Build: `python tools/build_all.py`. Tests: `python tools/run_tests.py`.

## Changes

- **0.2.1** (2026-12-22): first public release. Pale panel with black knobs, one colour per column and its own badge.
  The sound, the controls and their order are those of the unreleased 0.1.0.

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

MIT, (c) 2026 GreasyCratez. Fonts in `tools/fonts/` are under their own free licences, files beside them.
