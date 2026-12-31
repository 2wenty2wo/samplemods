# Sixteenz (GreasyCratez) 0.1.0

![Sixteenz](docs/screenshots/sixteenz.png)

A sixteen-second memory delay and looper effect, **always recording, one clock that is
length, pitch and grit at once, a click pattern, and layers that fade as you add more**. A second mode, BARS, is a loop
counted in bars at the MPC's tempo.

**Status:** 0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12). CPU load on the MPC is not measured. Not tried on an MPC Sample.

## Against our other loopers
- **Loopsy**: a looper you arm and play. Sixteenz's MEMORY mode has nothing to arm; it is always recording.
- **Knotz**: rearranges what it recorded. Sixteenz never reorders; its one clock bends time and pitch together.
- **Snipz**: chops and captures slices. Sixteenz keeps one long circular memory and lets layers decay in it.

## Pages
- **MEMORY**: Coarse (delay length), Fine (clock: length, pitch and bandwidth, stored sound included), Feedback, Blend,
  Speed and Depth (sweep), Clix Rate and Level, Slow/Fast, Reverse, Infinite (hold), Effect, Output, Repeat, Sync
  (Coarse becomes a note length at the MPC's tempo).
- **BARS**: Length 1/2 to 32 bars or Free, Tempo (MPC or own), Record, Play, Undo, Clear, Continuous/Single, Count In,
  Fine Mode (Tempo keeps the pitch), Reverse.
- **MORE**: Tone, Low Keep, Duck, Width, 12/8 bit, Mono/Stereo memory, Clix To Mem, Clear.
- **BENT**: seven circuit bends and the Bend switch (off: stock).

Infinite holds the memory at unity. Effect off (bypass) keeps recording. A project loads with an empty memory.
39 programs; the BARS ones are silent until you press Record.

## Loops, randomness, limits
- **Loops and the delay memory are not saved** with the project.
- Randomness in the bends is seeded and repeats after a reset; it is not saved.
- BARS keys: Record from Stopped starts a new recording. Record or Play during an overdub goes back to playing and keeps
  the loop and the new layer. Play during a recording ends the loop. Cancelling a count-in changes nothing.
- **Undo** takes back the last overdub pass first; pressed again it brings back the loop that the last new recording or
  Clear replaced (and once more swaps them back). Only one replaced loop is held, and only until you close the project.
- A loop longer than about 64 s cannot keep both: the first overdub on it gives the replaced loop up.
- Changing tempo, pitch or direction never rewrites the loop; only a new recording or an overdub does.
- Clicks fade in with Blend: at Blend 0 there are none and the sound is the dry signal. This is our choice.
- Memory use is at most about 24 MB. At 48 kHz a bar loop longer than about 117 s is cut short.
- Clock rates, filter corners and level laws are our own.

## Knob FX (MPC Sample)
Knobs: Coarse, Feedback, Blend. Shift: Fine, Infinite, Reverse. In BARS, turning a key control past the middle presses it.

## Install
Copy `GreasyCratez - VST - Sixteenz` into a `VST2 Plugins` folder on a drive. The MPC needs MPC OS 3.10.1 or later with
Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support. On an MPC Sample (firmware 1.4.0 or
later) it runs as Knob FX: MIDI Config > Dev Enhancements (Beta) > Custom Plug-In Support, installed through the microSD
card in SD Card Access mode.

## CPU
About 1 % of one core of a busy PC at worst (host simulator average 0.6 % per block). Not measured on an MPC.

## Build
`python tools/build_all.py` (the 3D page is baked separately: `python tools/stomp3d/bake.py`, needs Blender).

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
