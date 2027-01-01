# Mathz

![Mathz](docs/screenshots/mathz.png)

A music calculator in an insert slot, for Akai MPC standalones. It follows the project's tempo, so most answers are there
before you touch anything. Your sound passes through unchanged.

## Pages

| Key | Page | What it tells you |
|---|---|---|
| F1 | TEMPO | Tap tempo, half, double, round, a click. One beat and one bar in ms |
| F2 | DELAY | All 21 note values, 1/1 to 1/64, straight, dotted and triplet, in ms, hertz or samples |
| F2 | NOTE | One note, large. How late swing plays. How long the song lasts |
| F2 | REVERB | Pre-delay and decay for a hall, two rooms and a tight space that end on the beat |
| F3 | LENGTH | Sample length in ms, samples and tempo, and what it takes to fit the project |
| F3 | STRETCH | From an old tempo to a new one: stretch, change, or transpose. Turn semitones to get the tempo |
| F4 | NOTES | Note to frequency, 16 temperaments, any tuning. Tap a note to hear it |
| F4 | HERTZ | Frequency to the closest note and cents. LISTEN plays it |
| F5 | FRAMES | Adds and subtracts timecode or frames at ten frame rates, drop frame included, with a paper roll |
| F6 | CALC | A number pad. SEND TO puts the result in the tempo, sample length or frequency |

Press F2, F3 or F4 again for its next page. Every knob is on the Q-Links, in columns of four.

## Good to know

- **Follow MPC**: turn the tempo, tap or send a number and it lets go. Press FOLLOW MPC to go back.
- **CALC works left to right**, like a desk calculator: 12 + 3 x 4 = 60. Nine digits. C clears, C again tears off the paper.
- **FRAMES**: 1000 is 10 seconds. Or use the letters: 90 M is 1 hour 30. Set TYPE IN to Frames to enter a frame count.
- **Frame rate change**: Keep Time keeps the moment (00:00:36:24 at 30 becomes 00:00:36:20 at 25). Keep Digits keeps the numbers.
- **Meantone and Pythagorean** use the usual keyboard, E flat to G sharp. Cents are counted from the tuning note.
- **MPC Sample** (Knob FX): Tempo, Note, Hertz, and with SHIFT Fine, Click, Follow. The Note knob shows its time in ms.

## Status

0.1.0. Tested on the MPC Key 61 (MPC OS 3.11.0.12). Its CPU use there is not measured.
Not here: a history longer than the paper roll, and copying it out.

## Install

Copy `GreasyCratez - VST - Mathz` into a `VST2 Plugins` folder on a drive. Needs MPC OS 3.10.1 or later, with Preferences >
Enhancements (Beta) > Enable Enhancements and External Plugin Support on. Add it as an insert effect on any track.

## Build

`python tools/build_all.py` in this folder (needs Akai's MPC Plugin SDK two folders up). The sums are in `src/mathz_calc.h`,
their known answers in `tests/mathz_test.cpp`.

## Changes

- 0.1.0: first release.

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

MIT, Copyright (c) 2026 GreasyCratez. Original DSP and artwork. Fonts under the SIL Open Font License, in `tools/panel/kit/fonts/`.
