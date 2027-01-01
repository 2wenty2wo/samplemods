# Monoz 0.1.0

![Monoz](docs/screenshots/monoz.png)

A monophonic bass and lead synthesizer for Akai MPC standalones, by GreasyCratez.

Two oscillators with sub-oscillators, a feedback mixer, **two filter sockets that take any of seven filter
circuits**, a colour stage you can put before, between or after the filters, three envelopes, two LFOs, an
arpeggiator, a 16-step sequencer, a bucket-brigade-style delay and a plate reverb, with our own unstable
Russian-style filter among the circuits. No samples, no code and no artwork from any other product.

![SYNTH page](docs/skin-preview/panel/TUI-1-SYNTH.png)
![GUTS page](docs/skin-preview/panel/TUI-5-GUTS.png)

**Status: 0.1.0, first public release.** Built and measured on a PC (see "What was checked") and tested on an MPC
Key 61 (MPC OS 3.11.0.12) on 2026-12-20 (`tested.json`). Not tried on a 64-bit (Gen2) MPC or in the MPC desktop
software. After that Key 61 test two filter circuits and one program were renamed (text only, see Changes); the sound,
parameters and Q-Link map are the ones that were tested.

## Requirements

- MPC OS **3.10.1 or later**, with External plugins switched on: Preferences → Enhancements (Beta) → Enable
  Enhancements and External Plugin Support.
- It is an instrument, so it does **not** run on the MPC Sample (which loads effects only).
- Copy the folder `GreasyCratez - VST - Monoz` into a folder named `VST2 Plugins` on a drive of the MPC.

## Signal path

```
OSC A (saw, pulse, sync) ─┐
SUB A (one octave down)  ─┤
OSC B (saw, tri, pulse)  ─┼─ MIXER ─ [COLOR pre] ─ FILTER SOCKETS ─ [COLOR post] ─ AMP ─ DRIVE ─ EQ ─ DELAY ─ REVERB
SUB B (two octaves down) ─┤     ▲          (F1 · F1>F2 · F2>F1 · parallel, COLOR mid between them)   │
NOISE                    ─┘     └────────────────────── FEEDBACK ───────────────────────────────────┘
```

The voice runs at twice the sample rate and is brought down with a half-band filter (alias rejection measured at
−110 dB), so driving the filters and the colour stage does not fold junk back into the bass.

## The filter circuits

Each socket (Filter 1, Filter 2) takes any of these. They are modelled as circuits, not as textbook filters: the
stages saturate, resonance costs bass where the real circuit loses it, the self-oscillation is a clipped sine, and
hitting them hard from the mixer changes the tone.

| Circuit | What it is |
|---|---|
| Crisp 24 | 4-pole transconductance ladder, bright and tight; loses bass as resonance rises; self-oscillates |
| Round 24 | the same ladder with softer stages and a darker, rounder top |
| Driven 24 | the ladder with a hot input and bass compensation: growls, keeps its low end |
| Cascade 12 | 2-pole tap of the chip-style cascade: open, buzzy; does not self-oscillate |
| Cascade 24 | 4-pole tap of the same cascade: self-oscillates |
| Russian LP | our unstable slew-limited 2-pole filter, low-pass: it sags, snarls and howls with Scream |
| Russian BP | the same circuit, band-pass |

**Overload**, **Scream** and **Starve** (TONE and GUTS pages) are the Russian circuit's bad behaviour. Starve also
sags the supply of the whole voice.

## The colour stage

Tape, Tube, Diode, Fold, Fuzz or Crush, with Amount and Tone, placed **Pre** (before the filters), **Mid**
(between them, when they are in series) or **Post**.

## Pages

Every page is four blocks; each block's column of four knobs is one Q-Link bank, read top to bottom.

| Key | Page | What is on it |
|---|---|---|
| F1 | SYNTH | Oscillator A, Oscillator B, Mixer (subs, noise, feedback), Filter 1 |
| F1 again | TONE | Filter 2 + routing + balance, Color, Unstable, Play (glide, bend, pressure, velocity) |
| F2 | ENV | Filter envelope, Amp envelope, Mod envelope (delay, repeat, destination), LFO 2 |
| F2 again | MOD | The classic bus: three sources (direct or through the wheel) to five destinations; LFO 1; keys |
| F3 | GUTS | The board: filter sockets, wiring, colour circuit, oscillator and envelope models, trims, jumpers |
| F4 | SEQ | 16 steps (rest, tie, ±24 semitones from the held key), length, clock, gate, arpeggiator, hold |
| F5 | FX | Delay, Reverb, Output (low, high, drive, level) |

Lists (the red windows with arrows): drag up or down, turn their Q-Link, or double-tap for the large editor.

## Programs

24 built-in programs, levelled by measurement: Greasy Bass, Round Mound, Soviet Scream, Cascade Growl, Acid Tape,
Wobble Works, Rubber Sync, Fifth Avenue, Sub Zero, Parallel Lines, Tube Tenor, Fuzz Hornet, Wow Bass, Fold Bell,
Clang Mod, Arp Glass, Crushed Velvet, PWM Solo, Thump Kick, Repeat Offender, Drone Reactor, Starved Lead,
Noise Tide, Init Saw.

## What was checked (on a PC, 2026-12-19)

- `python tools/build_all.py`: clean. Native, arm32 and arm64 built; SDK validator 0 errors, 0 warnings.
- `tests/dsp_test.cpp` (measured, not listened to): tuning (A4 = 440.00 Hz), aliasing (C7 saw worst alias
  −67 dB), filter slopes (24.5 and 12.2 dB/oct), bass loss with resonance, self-oscillation onset and pitch,
  key tracking, envelopes without clicks, glide, note priority, sequencer, arpeggiator, host clock, every program
  at 44.1 and 48 kHz, 44.1 to 96 kHz, 25 s of random playing and knob turning.
- SDK host simulator: PASS (19 passed, 0 warnings, 0 failures); state round trip of all 131 parameters.
- Preset report check: PASS. Logo check: PASS. Desktop editor snapshot of all 7 pages: ok.

## Honest limits

- **Tested on one MPC (a Key 61) only.** The sound has been measured, not judged by a listening panel.
  Self-oscillation pitch is within 4 % at 1 kHz and up to 8 % flat at 4 kHz with full resonance.
- **CPU on the MPC is not measured.** On the PC one voice takes about 1.6 % of a core (worst block 5 %). The
  MPC's ARM cores are several times slower, so no hardware CPU figure is claimed; the 32-bit MPCs (Live, X, One) are
  the ones to check first.
- The sequencer is one 16-step pattern, not two 32-step ones. No sequence recording from the keys: set steps with
  the knobs.
- No resonator / multi-band EQ effect, only a low and a high shelf. No MPE. No BENT page yet.
- The GUTS wiring picture follows Routing and Color Pos through film-strip images bound to a parameter; that kind
  of live picture has not been confirmed on the hardware by us. If it stays still, the lists beside it still work.
- Identity (uid `Mnoz`, parameter ids and order) is permanent from this release: new parameters are only added at the end.

## Build

```
python tools/build_all.py
```

Needs Akai's MPC Plugin SDK (this folder in `<sdk>/plugins/Monoz`, or `MPC_SDK` set), Python with Pillow and numpy.

## Changes

- **0.1.0**: first public release. Two filter sockets with seven circuits, colour stage, GUTS board page, arpeggiator,
  16-step sequencer, 24 programs. Compared with the build tested on the Key 61, the two cascade filter circuits are
  now named **Cascade 12 / Cascade 24** in the list (and the program **Cascade Growl**): text only, no sound change.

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

MIT (see LICENSE), Copyright (c) 2026 GreasyCratez. Fonts: Titillium Web, SIL Open Font License (`tools/fonts/`). All DSP is our own; the Russian
filter is our own design. Nothing is copied from any other instrument.
