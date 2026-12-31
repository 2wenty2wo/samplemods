# Snipz

![Snipz](docs/screenshots/snipz.png)

Three short tape tracks of the same moment, cut three ways. Capture up to 20 seconds, then give each tape its own
window, speed, band-pass, place and grain.

**Status:** 0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12). CPU load on the MPC is not measured. Not tried on an MPC Sample.

**Recordings are not saved with the project.** A loaded project starts with empty tapes and passes your audio.

## Using it

- **Capture** starts and stops a recording; it plays at once and stops by itself at 20 s. Changing **Lap** while
  recording also stops it: the take stays on the tape you started on.
- **Lap** (1 2 3) picks the tape that the pedal knobs and the deck show. TRACKS and SHAPE show all three.
- **Mode**: *Replica* records every Replica tape at once. *Multiply* records only the chosen tape; the next Capture
  overdubs what you hear (cut and speed baked in, then speed and window return to normal) with your playing on top.
  Making a second tape Multiply switches all three.
- Per tape: **Start**, **End**, **Mod** (left jumps, right glides, noon still), **Level**, **Speed** (-12 to +12
  semitones), **Band** (20 Hz to 5 kHz, or off), **Res**, **Pan**, **Grain**.
- All tapes: **Age** (left worn, right worn with hiss and crackle; the dry sound stays clean), **Mix** (noon both;
  right fades your input out, also from what is recorded, so capture first), **Density** (grains, 330 to 30 ms).
- **Auto** (on in Init only): the first sound you make is captured for 4 s, so Init answers at once. Auto then
  switches itself off, so a saved project does not record again when it opens, and erasing does not bring it back.
  Picking Init or switching Auto on arms it again.
- Ours: **Sync** (takes round to whole bars of the MPC tempo), **Fade** (seam cross-fade), **Low Cut**, **Duck**.
- **BENT** page: Slip, Peel, Bleed, Drag, Weak Erase, Jam, Flip, and the Bend switch (off = exactly the stock sound).

28 programs (4 bent), 62 parameters. Knob FX on the MPC Sample: Capture (turn past the middle and back: each crossing
is one press), Speed, Mix; shift Start, End, Grain. On the Sample they act on tape 1.

## Not there

SHIFT and double presses (every function is its own control), hold-to-erase, a knob pickup option, a
true-bypass gesture (Engage instead), MIDI.

## How it differs from Loopsy, Fogz and Tapewormz

Loopsy is one layered loop with modifiers, Fogz one long memory with grains and erosion. Snipz is three short separate
tapes with their own cuts, recorded together or piled up one at a time. Its Age is one plain knob, not a tape machine.

## Installing

MPC OS 3.10.1 or later, with External plugins enabled (Preferences > Enhancements (Beta) > Enable Enhancements and
External Plugin Support). Copy `GreasyCratez - VST - Snipz` into a `VST2 Plugins` folder on a drive. On an MPC Sample
(firmware 1.4.0 or later) it runs as Knob FX: see the SDK's `docs/knob-fx.md`.

## CPU and memory

About 3 % of one desktop core with three tapes, grains and recording (best of 5, PC busy). About 18 to 20 MB
an instance. Not measured on an MPC.

## Building

`python tools/build_all.py`. The 3D pages are baked separately: `python tools/stomp3d/bake.py`, then with
`--page=tracks`, `--page=shape`, `--page=more` (needs Blender). Tests: `python tools/run_tests.py`; demos: `--demo`,
then `python tools/spectro.py`.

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

MIT, Copyright (c) 2026 GreasyCratez. Original DSP and artwork. Fonts under the SIL Open Font License, in `tools/fonts/`.
