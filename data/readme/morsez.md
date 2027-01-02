# Morsez

![Morsez](docs/screenshots/morsez.png)

Two percussion lines that never line up, for Akai MPC standalones. Each line has its own sound and its own step
sequencer of four blocks; their lengths and rates are independent, so the groove keeps shifting.

**Status: 0.1.0, tested on an MPC Key 61.** The CPU load on the MPC has not been measured.

## Playing it
- Hold a key: the lines run. The key sets the pitch (**Root Key**, C2 by default, plays the sources as made).
  Velocity counts. **Latch** keeps them running; the next fresh key replaces the notes. Sustain pedal and pitch bend work.
- Several keys: **Arp Order** (As Played, Up, Down, Up+Down, Random, Chord of up to four) picks the note of each step.
- **REALIGN** puts both lines back to step 1. With the MPC playing, the lines sit on the song's grid and Stop ends
  everything. All-notes-off does too.
- **Mod wheel** = crossfade: down is Line 1 only, middle both, up Line 2 only.
- **SEQ** off: that line plays its sound once per key.
- Silent after loading until the first key; picking a preset stops the lines.

## Pages
Q-Links are vertical columns of four. Line 1 is copper, Line 2 is blue, on every page.
- **PLAY:** both lines as step bars (tall = long step, half = short, stub = rest, white = now) round the figure-eight
  crossfade (drag it sideways); source, rate, level and filter per line; crossfade, reverb, compressor, volume; and the
  Line, Flux, Roll, Realign and Latch switches.
- **LINE 1 / LINE 2:** the eight steps of one block and one lane (Velocity, Pitch, Length, Pan, Filter) on Q-Links 1-8.
  Block lengths 1 to 8, all four blocks as a picture, lanes on/off, Flux and its blocks, **ROLL** (writes a new pattern;
  with **LOCK** the step counts stay).
- **SOUND / FEEL:** source, tune, octave, vary, envelope; direction, humanise, dynamics, pan, arp order, root, bend.
- **FX / MASTER:** drive, lo-fi, delay and reverb send per line; chorus, reverb, compressor, width, one LFO
  (targets: Level 1, Level 2, Levels, Filter, Pitch, Pan, Crossfade, Reverb, Delay).

**Flux** changes velocity, pitch, length, pan and filter at random in the armed blocks, new on every cycle. It never
writes into your steps, and at amount 0 you hear exactly what is written.

## Sounds
72 sources, 24 each of Low, Mid and High, all calculated by `tools/make_content.py` (no recordings), in
`Content/sources.wav` (2.6 MB on disk). **Vary** changes pitch, decay and tone a little on every hit.

## Limits
- Lo-Fi is stepped on purpose. Drive is only two-times oversampled.
- Not there: your own samples, per-source start and resonance settings, XY step drawing, copying steps from one line
  to the other, separate high-pass and low-pass per step, convolution reverb.
- Up to eight voices per line (five ring, older ones fade). CPU: 3.7 % of one desktop PC core with both lines busy and
  every effect on (includes the test host); the load on the MPC has not been measured. Memory: the sources and their filtered copies,
  about 11 MB.
- Rates run from 4 bars to 1/64 per step (with dotted and triplet). 40 presets.

## Install
Needs MPC OS 3.10.1 or later with External plugins enabled (Preferences > Enhancements (Beta) > Enable Enhancements
and External Plugin Support). Copy the folder `GreasyCratez - VST - Morsez` into a `VST2 Plugins` folder on a drive. It is
an instrument, so it does not run on the MPC Sample.

## Build and test
`python tools/build_all.py` (MPC SDK 1.2, Pillow, NumPy, Zig; `--content` renders the sources again). Tests:
`python tests/test.py`, `python tests/plugin.py`, `python tests/demos.py`; program levels `python tools/level.py`.
Licence: MIT. Fonts: Jura, Barlow Semi Condensed, Titillium Web (OFL).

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

MIT (see [LICENSE](LICENSE)). Copyright (c) 2026 GreasyCratez.
