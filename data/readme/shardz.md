# Shardz

![Shardz](docs/screenshots/shardz.png)

One sound broken into sixteen pieces, for Akai MPC standalones: load a WAV, cut it into 1 to 16 slices, and play them
from the pads or as a melody.

**Status: 0.1.1, tested on an MPC Key 61 (MPC OS 3.11.0.12).** The CPU load on the MPC has not been measured.

## Playing it
- **Slice Keys** (default): note 36 (pad A01) is slice 1, the next pad slice 2, and so on; past the last slice it starts
  again. **Pitch Keys**: keys play a melody (note 60 = as recorded) over the soloed slices, or all of them, walking
  In Order, No Repeat or Random.
- **Playback:** One-Shot plays the slice to its end (letting go does not cut it). Continuous loops it while held.
  Evolving plays it, then the next backwards and forwards, then the one after, while held.
- **PLAY page:** the waveform with its slice numbers, effect dots and sixteen levels (drag across it to pick a slice), the
  keys, then slicing, sample and shape knobs.
- **SLICE page:** pick a slice, then set its volume, pitch (+-12, cents), pan, auto pan, crush, echo, reverb, EQ low, mid,
  high, filter, edges, reverse, lock, FX on, mute, solo.
- **LEVELS:** all sixteen volumes; tap LEVELS again for the sixteen mutes.
- **RANDOM FX** changes the effects of unlocked slices (you choose which on the FX page), never the pitch.
- **MOTION:** arpeggiator, Pulse (rhythmic volume) and BPM Sync. BPM Sync changes speed, **so the pitch changes too**.
- Pitch bend (+-2 semitones), sustain pedal, velocity and all-notes-off work. No MPE. Silent until the first key.

## Sounds, files, capture
- Seven built-in sounds, made by `tools/make_content.py` (no recordings): Break Loop, Vocal Chop, Chord Stabs, Pluck
  Riff, Bell Line, Bass Walk, Glass Air. 4 s each at 120 bpm.
- **FILE page:** tap through your drives to a WAV (8 to 32 bit or float, mono or stereo). First 30 s are used; files
  with over 64 MB of audio, and broken ones, are refused. A folder called `Shardz Samples` on the drive is listed
  first. The path is saved with the project; a file that has gone is named on screen. **Keep: My File** (default) keeps
  your file and its cut when you change preset.
- **CAPTURE** records what you hear into `Shardz Captures/Shardz Capture 001.wav` on the drive the sound came from
  (16 bit stereo, 60 s at most, never overwriting). Load it into the MPC from there. Loading another sound ends it.
  Captures of built-in sounds go to the plugin's drive.

**Without a touch screen:** put WAV files in `Content/Banks` inside the plugin folder. On FILE, turn **Bank** (the top knob of
the second Q-Link column; it is not drawn on the screen) to a file, and it loads at once. Added files? Turn the knob back to
None and it looks again. Updating the plugin replaces that folder, so keep a copy of your files.

## Limits
- Audio is not stored in the project, only the path. No drag and drop, no undo, no Slice Grid, no time stretch.
- The waveform is drawn from 64 live stretches; slices are cut with Start, End, Slicing and each slice's edge knobs, not
  by dragging. Before the plugin has reported (about 2 s after a load) it shows the built-in sound cut in eight.
- A slice number marks the slice to the nearest 1/32 of the width.
- 16 voices. CPU: about 3.6 % of one desktop PC core with 16 voices and every slice effect (was 4.6 %, same PC,
  back to back; includes the test host); the load on the MPC has not been measured. Memory: about 2 times the sound's size, at most about 22 MB for a 30 s stereo file.
- 34 programs, all on the built-in sounds.
- Crush is stepped by nature. A new Echo Time is cross-faded to (50 ms), it does not bend like tape.

## Install
Needs MPC OS 3.10.1 or later with External plugins enabled (Preferences > Enhancements (Beta) > Enable Enhancements
and External Plugin Support). Copy the folder `GreasyCratez - VST - Shardz` into a `VST2 Plugins` folder on a drive. It is
an instrument, so it does not run on the MPC Sample.

## Build and test
`python tools/build_all.py` (MPC SDK 1.2, Pillow, NumPy, Zig). Tests: `python tests/test.py`, `python tests/demos.py`, `python tests/clicks.py`;
program levels `python tools/level.py`. Licence: MIT.

## Changes

- 0.1.1: a `Banks` folder inside the plugin folder, with a Bank knob on FILE, so your files load without a touch screen.
  Tested on the MPC Key 61 (MPC OS 3.11.0.12).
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

MIT (see [LICENSE](LICENSE)). Copyright (c) 2026 GreasyCratez.
