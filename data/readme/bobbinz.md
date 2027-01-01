# Bobbinz

![Bobbinz](docs/screenshots/bobbinz.png)

One big knob that re-weaves two seconds of sound. An effect for standalone MPCs (GreasyCratez).

**Status:** 0.1.1. Tested on the MPC Key 61 (MPC OS 3.11.0.12). CPU on an MPC is not measured (about 1.5 % of one PC core at most in the tests). Not affiliated with
or endorsed by any pedal maker.

![PEDAL](docs/skin-preview/Bobbinz%20-%20PEDAL.png)

## What it does

Bobbinz takes two seconds of what goes in and weaves it into a loop of three **strands**: low, middle and high. Every
move of the big knob deals a new loop. There is no undo.

- **Weave** far left is **Reset**: the take is deleted. Just after it is **Record**: a new take starts (at once if
  sound is playing, else on the next sound). Above 5 every new number is a new loop.
- With no take, the first sound above -36 dBFS is taken by itself. So load it on a track and press play.
- **Record** takes again while the old loop plays on. **Auto Rec** does it every 1, 2 or 4 bars.
- **Mode**: **Rhythm** cuts the take to the MPC's 16ths (free running when stopped), with rests, ratchets and
  reversed pieces. **Texture** is a slow cloud of overlapping grains; speed does not stretch it.
- **Pitch**: **Root** keeps to octaves, fifths and fourths of the take itself (no key detection). **Random** is free
  within **Range** semitones.
- **Hold It** is a lock: while it says HELD, turning **Weave** (also to Reset) changes nothing. It makes no sound by
  itself. **Again** is a tap: a new loop without turning the knob. **Again** and **Record** light for a moment.
- **Mix** (100 = loop only, like a unit with no dry path), **Space**, **Tone**, **Output**, **Density**.
- **STRANDS** page: per strand Speed Bias, Reverse, Width, Delay; then Swing, Rate (1/4 to 1/32), Fade, Dry Duck. The
  bead threads show where each strand is. The **Knob** key (the Deal setting) picks what
  turning Weave does: New loops = every move is new; Same loops = a knob position gives the same loop every time, so
  automation replays exactly.
- **BENT** page: Fray, Knot, Slack, Moth, Tangle, Wobble, Snag and the Bend switch (off = bit for bit stock).

37 programs (5 bent).

## Saved with a project, and not

The knobs, the seed and the move count are saved, so the same loop **settings** come back. **The take is not saved**:
after loading a project Bobbinz waits for sound and weaves it with the saved deal. The loop is the same only if the
sound it takes is the same.

## Measured on the PC (not by ear)

The loop is kept as loud as what you play, so every program sits within about 1.5 dB of the track (level check,
pluck and pad; peaks under -1 dBFS). Until the first take is there the track passes as it is, whatever Mix says.
Each instance seeds its own deals, so numbers move a little from run to run.

- Wet check: no FAIL in most runs; a few rows WARN because a random deal has a short burst (up to about 3 dB over
  the input's loudest moment) or because a very quiet input is brought up a few dB.
- Beat check (kick and bass): worst about -3 dB.
- With silent input it keeps playing its take (host_sim warns about this; it is a looper).

## Knob FX (MPC Sample)

Knobs: Weave, Mix, Mode. Shift: Density, Pitch, Record (turn past the middle and back: each flip is one press).
Not tried on an MPC Sample.

## Install

MPC OS 3.10.1 or later. **Preferences > Enhancements (Beta)**: turn on Enable Enhancements and External Plugin
Support. Copy `GreasyCratez - VST - Bobbinz` into `VST2 Plugins` on an MPC drive and restart. On the MPC Sample
(firmware 1.4.0 or later) use SD Card Access mode, then MIDI Config > Dev Enhancements (Beta) > Custom Plug-In Support.

## Build

`python tools/build_all.py` (needs no Blender). The pages are re-baked with `python tools/stomp3d/bake.py` and
`--page=strands`. Tests: `python tools/run_tests.py`.

## Not there

Built-in microphone, external clock input, trigger outputs, record and knob gates (use the Record key and automation).
Code and art are our own (MIT); the fonts carry their own licences in tools/fonts.

## Changes

- 0.1.1: Again and Record spring back after a tap; clearer names on Hold It, Again and Deal.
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

MIT, Copyright (c) 2026 GreasyCratez. Original DSP and artwork. Fonts under the SIL Open Font License, in `tools/fonts/`.
