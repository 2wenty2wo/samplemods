# Gusherz 0.1.1 · GreasyCratez

![Gusherz](docs/screenshots/gusherz.png)

A stereo oil can delay. In the 1960s some echo machines had no tape: the sound was written as charge on a spinning disc with a
film of oil, and read again further round. The echoes come back dark, seasick and a little haunted. Gusherz models that: one disc,
one writing brush, two reading heads.

It has a stereo voice and three older mono voices. For a mono echo, choose Voice Modern, Organ or Vintage,
Route Mono and Space 0 (presets **Old Modern**, **Old Organ**, **Old Vintage**).

## Controls

| Column | Knob | What it does |
|---|---|---|
| Time | Time L, Time R | The two echoes. Note values when synced, 30 ms to 1 s in Free |
| | Feedback | Repeats. In stereo each side feeds the other. Full = Endless: it neither fades nor runs away |
| | Tap | Tap the tempo, two taps or more. With Sync on MPC, tapping moves Sync to Tap. Hold = endless while you hold |
| Wobble | Rate, Depth | How fast and how far the disc wobbles. Depth 0 = none |
| | Oil | Smear, ghosts of old turns, a rougher disc |
| | Voice | Gusher (stereo), Modern, Organ (fixed 211 ms, vibrato and swirl), Vintage (grainy, more gain) |
| Color | Tone | Darkest at 0. Past the middle the lows go too |
| | Grit | Clean to mostly dirty |
| | Space | Stereo: narrow to wide, then wash. Mono: Single, Parallel, Series, then wash |
| | Route | Mono, Miso (mono in, stereo out), Stereo |
| Mix | Dry, Wet | Two separate levels. Dry is never coloured |
| | Sync | Free, Tap, MPC (follows the project tempo) |
| | On | Off lets the echoes ring out |

Level (top right) is touch only. Drag the two heads in the oil picture to set the times.
A note too long for the disc (over 1 s) plays at half length, so it stays on the beat.

**BENT** page: turn on BEND first. Slip (loose belt), Drag (loud notes pull the pitch), Leak (drop-outs), Spark (crackle), Flood
(old turns stay), Swap with Gear (backwards, half or double speed).

34 presets. Start with **First Strike** on drums, **Pads Offshore** on chords, **Dub Wellhead** on a snare.

## MPC Sample (Knob FX)

| Knob | Main | Shift |
|---|---|---|
| 1 | Time L | Time R |
| 2 | Feedback | Tone |
| 3 | Wet | Depth |

## Installation

Copy **GreasyCratez - VST - Gusherz** into **VST2 Plugins** on an MPC drive. Use MPC OS 3.10.1 or newer. Under Preferences →
Enhancements (Beta), turn on Enable Enhancements and External Plugin Support. Rescan or restart. Load as an insert.

MPC Sample uses Knob FX on firmware 1.4.0 or newer. Copy via microSD in SD Card Access mode and enable MIDI Config → Dev
Enhancements (Beta) → Custom Plug-In Support.

## Status

0.1.2, tested on an MPC Key 61 (MPC OS 3.11.0.12). CPU load on the MPC is not measured; on a PC it takes
about 2 % of one core. Not tried on an MPC Sample.
There is no MIDI: plugins of this kind get none on the MPC.

Build with `python tools/build_all.py` from this project in the GreasyCratez SDK checkout on Windows.

## Changes

- 0.1.2: the TAP / HOLD key and the left footswitch are now touch pads, so a long press keeps holding until you let go.
- 0.1.1: the TAP / HOLD key and the left footswitch now react to every tap and hold while you press. Tapping with Sync on MPC moves Sync to Tap.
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

MIT, Copyright (c) 2026 GreasyCratez. Original DSP and artwork. Barlow Semi Condensed, Titillium Web and Sedgwick Ave under SIL OFL in
tools/fonts.
