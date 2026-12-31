# Echoz

![Echoz](docs/screenshots/echoz.png)

A "spread echo" ambience for Akai MPC standalones, in the style of a compact white spread-echo stompbox (a GreasyCratez
recreation: our own code, and no brand, logo or text of any original anywhere in the plugin). It is neither a delay nor a
reverb: the sound is split into six bands that echo at different, uneven times, each repeat drifting in pitch and
closing its own resonant filter, around a small diffuse space. Play harder and the filtering and movement come forward;
play softly and it settles into a swirling wash. Hold it and the current echo stays.

It is modelled on what published manuals and reviews of such pedals describe. It has not been measured against any real
pedal. Tested on an MPC Key 61 (see Status below).

- uid `Echz`, version 0.1.0, effect (stereo in / stereo out), BENT rev GC-97 (deep sea board, a singing whale in the
  copper).
- Needs MPC OS 3.10.1 or later with External Plugin Support on (Preferences > Enhancements (Beta) > Enable
  Enhancements and External Plugin Support). On the MPC Sample it runs as Knob FX (see below). There is no MIDI in
  or out.

## Controls

The four knobs and the pad on the face (all touchable):

- **E.LEVEL** how loud the echo is; the direct sound always passes.
- **TONE** darker to brighter echo.
- **FEEDBACK** how slowly it dies; near the top it hangs on and swells.
- **S-TIME** spread time: from a slapback "bathtub" to long falling echoes (about 0.9 s).
- **The rubber pad** (touch it) switches the effect on and off. Switched off, the echoes trail away. The CHECK lamp is
  red when on and blinks green while the sound is held.

The deck (ours, not on the pedal): **VOICE** Pedal, Lush (longer space, more drift) or Laser (more resonance and filter
travel); **SENSE** how much your playing drives the filtering; **MOTION** pitch drift; **WIDTH** the echo's stereo
width; **DIRECT** dry level while on; **LO CUT** removes the low end of the echo; **LEVEL** +-12 dB (parameter 0, unity
at noon); **HOLD** press and keep your finger on it, like holding the pedal down; **LATCH** keeps the hold on; the big
**ON** key. THE ECHO FIELD draws where the repeats of each band fall (SPREAD) and how long they last (DECAY).

## Pages and Q-Links (MPC Key 61)

Function keys: **PEDAL**, **BENT**. Q-Links are vertical columns of four, read top to bottom:

| Column | Q-Links | Controls |
|---|---|---|
| A PEDAL | 13, 9, 5, 1 | E.Level, Tone, Feedback, S-Time |
| B FEEL | 14, 10, 6, 2 | Voice, Sense, Motion, Width |
| C OUTPUT | 15, 11, 7, 3 | Direct, Lo Cut, Level, Hold |

Program Mode Q-Links: the same three columns. BENT: 13 / 9 / 5 / 1 = Clock, Skip, Drip, Rust; 14 / 10 / 6 / 2 = Feed,
Leak, Chip, BEND.

## BENT (REV GC-97)

All inert while BEND is down (bit-identical to the stock pedal, tested). Clock: the sample clock runs slow (longer
echoes, held samples). Skip: the taps jump about. Drip: the filters climb toward a squeal. Rust: fewer bits in the
repeats. Feed: the bands leak into each other and the echo climbs. Leak: clock whine and hiss. Chip: Stock / Reverse
(the taps read backwards) / Scatter.

## Programs (20)

Init, Slap Bath, Clean Lead Air, Spread Canyon, Drip Cave, Bubble Bed, Glass Cloud, Dark Water, Never Ending, Laser
Rain, Robot Echo, Vocal Halo, Drum Splash, Keys Shimmer, Wide Soundtrack, Send: Effect Only (Direct 0, for a send),
Bent: Slow Clock, Bent: Squealing Drip, Bent: Skipping Whale, Bent: Backwards Leak.

## MPC Sample (Knob FX)

shortName `ECHOZ`, firmware v1.4.0 or later (MIDI Config > Dev Enhancements (Beta) > Custom Plug-In Support), installed
through the MPC Sample's microSD card in SD Card Access mode. There is no screen for it there: these six are the whole
pedal; everything else stays at program 0's value.

| Knob | Normal | SHIFT |
|---|---|---|
| 1 | E.Level | Tone |
| 2 | Feedback | Voice |
| 3 | S-Time | Motion |

## Install

Copy the folder `GreasyCratez - VST - Echoz` into `VST2 Plugins` on a drive the MPC can see.

## What is measured, and CPU

`tests/dsp_test.cpp` (all pass): bypass and E.Level 0 are bit-exact dry; the echo dies; Feedback, S-Time, Tone, Direct
and Width do what they say; harder playing is brighter; a held echo does not fade over 8 s and dies after release;
Bend Off is bit-identical; every program stays finite and under full scale; a minute of everything at maximum stays
bounded; the same output at any block size; 44.1, 96 and 192 kHz. Levels against bypass (plucked saw and pad): the
default +0.4 / +0.1 dB, programs -2.9 to +1.1 dB; the house wet check passes all 20 programs.

CPU: about 1.5 % of one PC core in the SDK's host simulator. The MPC is slower and has not been measured. Memory: a few
megabytes of delay lines per instance, allocated once when it loads. Nothing is allocated, locked, logged or read from
disk in `process()`; no threads.

## Status

0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12, 2026-12-20; see `tested.json`). Passed on the PC: DSP tests, host
simulator, 32-bit and 64-bit builds validated (0 errors), preset-pick check, logo check, and the Linux checks
(`tools/check_linux.sh`: DSP tests under ASan/UBSan, arm32 import check, native Linux build; no end-to-end test). CPU on
an MPC has not been measured.

## Not implemented / our reading

- The band split, delay times, filter shapes, Lush and Laser voices and every number inside are our reading; the maker
  publishes none.
- The echoes are made from the mono sum of the input (a stereo input's own width passes through the direct sound).
- Press-and-hold and the blinking lamp use features of the MPC skin that have not been confirmed separately on hardware.
- No tap tempo, no MIDI, no expression input (a pedal of this kind has none either).

## Contact

Found a bug? Open an issue with the plugin version, your MPC model and MPC OS version.
Anything else: [support@greasy.wtf](mailto:support@greasy.wtf). New releases and announcements:
[Discord](https://greasy.wtf/discord).
All GreasyCratez plugins: [greasy.wtf/cratez](https://greasy.wtf/cratez) and [mpcplug.com](https://mpcplug.com).
The plugins are free. [Leave a tip](https://ko-fi.com/greazy).

## Licence

MIT licence. Copyright (c) 2026 GreasyCratez. No third-party DSP code; Barlow Semi Condensed, Montserrat and Sedgwick
Ave (OFL) are used for the skin art (licences in tools/fonts).

## Changes

* **0.1.0** (2026-12-20): First release: 3D pedal face, echo deck, BENT page, 20 programs.
