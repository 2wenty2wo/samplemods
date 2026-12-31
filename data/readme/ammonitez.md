# Ammonitez 0.1.0 · GreasyCratez

![Ammonitez](docs/screenshots/ammonitez.png)

**An automatic glitcher.** It always records. When you play louder than **Threshold** it takes a piece of what you played,
winds through it back and forth, and bends, stutters and wears it out. The sound and the drawings are original to this plugin.

**Status:** tested on the MPC Key 61 (MPC OS 3.11.0.12). CPU load on an MPC is not measured. Not tried on an MPC Sample.

## Install

Copy `GreasyCratez - VST - Ammonitez/` into a `VST2 Plugins` folder on a drive. The MPC needs **MPC OS 3.10.1 or later**
and External plugins switched on (Preferences → Enhancements (Beta) → Enable Enhancements and External Plugin Support).
On an **MPC Sample** (firmware v1.4.0 or later) it runs as Knob FX: MIDI Config → Dev Enhancements (Beta) → Custom
Plug-In Support, installed through its microSD card in SD Card Access mode.

## Controls

* **Window** how much of the tape loops: 2 to 8 of the eight lamps. **Seek** slides the window along the tape.
* **Mode** the window stays (Fixed), travels (Sweep) or lands somewhere new at each pass (Random).
* **Rate** 48, 24 or 12 kHz: longer tape, darker and grittier sound. Turn it while a loop plays to change its pitch.
* **Glitch** stutters, jumps, gaps and turns. **Bend** slides the pitch, up to six octaves down or up.
* **Erode** each pass leaves the tape a little worse. **Fade** how long the loop lives; full is for ever.
* **Threshold** what starts a grab: -60 is Open (anything), 0 only the **Grab** key. **Input**, **Blend**, **Output**.
* **Direction** forward, reverse, both ways. **Bend Lock** whole octaves only. **Freeze** hold this loop, let nothing new in.
* **More, Tape:** length (1 ms to 1 s at 48 kHz, 4 s at 12 kHz), **Sync** to the MPC's tempo, **Grab From** the hit or just
  before it, **Auto Grab** on the beat in place of hits.
* **More, Motion:** **Sweep Time**, **Roam** (how far Sweep and Random go), **Bend Shape**, **Speed**.
* **More, Sound:** **Erode Type** bits, wear or both, **Tone**, **Width**, **Duck** (the dry sound steps back for the loop).
* **Bent** (off unless **Bend** is up): Splice, Magnet, Stretch, Pinch, Crosstalk, Address, Leak.

## Pages and Q-Links

Q-Link columns run top to bottom.

| Page | Column 1 | Column 2 | Column 3 | Column 4 |
|---|---|---|---|---|
| PEDAL | Window, Seek, Mode, Rate | Glitch, Bend, Erode, Fade | Threshold, Input, Blend, Output | Direction, Bend Lock, Freeze, Bypass |
| MORE | Tape, Sync, Grab From, Auto Grab | Sweep Time, Roam, Bend Shape, Speed | Erode Type, Tone, Width, Duck | |
| BENT | Splice, Magnet, Stretch, Pinch | Crosstalk, Address, Leak, Bend | | |

The pedal's own knobs and switches can be touched too; they are the same controls as the deck.

## Programs

40 programs: Init, **Beat** (8), **Laser** (5), **Shell** (5), **Keys** (6), **Wear** (3), **Bass** (3), **Play** (3),
**Bent** (6).

## Knob FX (MPC Sample)

| | Knob 1 | Knob 2 | Knob 3 |
|---|---|---|---|
| Main | Window | Glitch | Blend |
| SHIFT | Bend | Erode | Fade |

Everything else stays at Init's values.

## Honest notes

* The lamps show Window and Seek. They do not move with Sweep or Random.
* A very short tape makes a tone. The fastest whirl is held to about 1.7 kHz.
* At 88.2 or 96 kHz the tape runs at half the host rate.
* A held loop of a hard attack is louder than the note it came from once that note has died away. Lower **Blend** or raise
  **Duck**.
* **Width** moves the right side along the tape, so on held bass it can thin the sound in mono.
* Left out: relay bypass, the jacks and the 9 V supply. There is no MIDI: effects get none on the MPC.
* CPU: about 0.5 to 1 % of one core of the build PC, 2 to 4 % with everything on; on an MPC it is unmeasured and will be several times that.
  Memory 2.3 MB per instance.

## Changes

- 0.1.0: the glitcher, three pages, 40 programs.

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
