# Duskz

![Duskz](docs/screenshots/duskz.png)

A one-voice synth that records itself, for Akai MPC standalones: two-operator FM, an eight-stage overdrive, a splice
looper (160 s), a tape echo and a very large reverb, played with four touch pads.

**Status: 0.2.0, tested on an MPC Key 61.** The CPU load on the MPC has not been measured.

## Playing it
- Keys play steps of the **Scale** from **Root** (middle C is the root; **Index** shifts up to 3 octaves). *Chromatic*
  gives normal keys. One voice, last key wins.
- Velocity sets the level; once you press, pressure takes over (**Press To** can send it elsewhere). The mod wheel goes
  to **Wheel To** (Drive by default). Pitch bend and sustain pedal work. No MPE.
- **Touch strips** (the eight copper contacts on the left, on every page): tap one to hold a note, tap it again to
  stop. They step up the scale from the root, left to right; one at a time. They follow Scale, Root, Index and the
  TOUCH pads (with SWELL on, the note carries on until SWELL is off). No pressure; a loaded project starts silent.
- **SWELL** holds the note after you let go. **STAC** repeats it with a decay (**Stac Rate / Sync**, **Cycle**, **Stac
  Blend**). **DRIVE** overdrives and doubles the FM depth. **INVERT** lets seven settings drift; off snaps them back.
- **LOOP** page: **Record** makes a new splice and plays it, **Overdub** adds layers, **Play** off stops, **Clear
  Splice / Clear All** (touch only, on purpose). **Scroll** picks the splice; **Start, End, Speed** (+-1 octave),
  **Travel** (left jumps, right glides) and **Blend** work on it. **Routing** can print the echo into the loop.
- **Screens**: an etched board on wood. PLAY has the four touch discs, the wave and echo / space knobs and the looper
  keys; Root, Scale, Index and Glide are on the LOOP page under TUNING. Each framed column is one Q-Link bank.
- Silent after loading until the first key. All-notes-off ends the note, the loop and the echo / reverb tails.

## Limits
- **Recorded loops are not saved with the project** (nor with a preset). Loading another program keeps them in memory.
- 16 splices, 160 s in all, mono. The recording is taken from the synth only: there is no audio input on an MPC.
- Above about 80 % **Repeat** feeds itself until turned down or all-notes-off.
- Echo level and the loudness of single notes vary a few dB with echo time (comb effect).
- 37 programs; the "Rec:" ones are made to be recorded over.
- Memory: about 16 MB for the looper, taken when the plugin loads. CPU: under 3 % of one PC core at its busiest (busy
  PC). The load on the MPC has not been measured.

## Install
Needs MPC OS 3.10.1 or later, with External plugins enabled (Preferences > Enhancements (Beta) > Enable
Enhancements and External Plugin Support). Copy the folder `GreasyCratez - VST - Duskz` into a `VST2 Plugins` folder on
a drive. It is an instrument, so it does not run on the MPC Sample.

## Build and test
`python tools/build_all.py` (MPC SDK 1.2, Pillow, NumPy, Zig). Tests: `python tests/test.py`, `python tests/plugin.py`,
`python tests/demos.py`; program levels `python tools/level.py`. Licence: MIT.

## Changes

- 0.2.0: first public release.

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
