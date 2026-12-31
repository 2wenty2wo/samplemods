# Petz 0.1.0 · GreasyCratez

![Petz](docs/screenshots/petz.png)

**A hungry little box that chews what you play into clouds.** Petz keeps the last seconds of the incoming sound (or a take you
record), throws up to 28 grains of it back in either direction at any pitch, and runs them through an envelope, a filter, a
saturator and a reverb, with three LFOs that can move almost every knob.

**Status:** tested on the MPC Key 61 (MPC OS 3.11.0.12). CPU load on an MPC is not measured. Not tried on an MPC Sample.

## Install

Copy `GreasyCratez - VST - Petz/` into a `VST2 Plugins` folder on a drive. The MPC needs **MPC OS 3.10.1 or later** and External
plugins switched on (Preferences → Enhancements (Beta) → Enable Enhancements and External Plugin Support).
On an **MPC Sample** (firmware v1.4.0 or later) it runs as Knob FX: MIDI Config → Dev Enhancements (Beta) → Custom Plug-In
Support, installed through its microSD card in SD Card Access mode.

## Pages

Q-Link columns run top to bottom.

| Page | Column 1 | Column 2 | Column 3 | Column 4 |
|---|---|---|---|---|
| PET | Position, Size, Pitch, Grains | Attack, Release, Filter, LFO 1 Speed | Saturator, Reverb, Tail, Mix | Record, Play, Random, Bypass |
| SHIFT | Spread, Cloud, Detune, Shape | Sustain, Decay, Reso, LFO 1 Type | Diffuse, Shimmer, Tone, Volume | types: Saturator, Filter, Reverb; Reverb On |
| LFO | LFO 1: Speed, Type, Moves, Depth | LFO 2 | LFO 3 | Follower Gain, Attack, Release; LFO Sync |
| SETUP | Length, Memory, Trigger, Arm | Quantise, Scan, Pitch Range, Grain Sync | Overtone wave, Volume, Tune, Fine | Random Amount, LFO 1 to 3 Retrig |
| BENT | Crystal, Stuck Row, Bit Flip, Jam | Sag, Leak, Swap, Bend | | |

The box on PET and SHIFT works by touch: **SHIFT** swaps its twelve knobs to the function in small letters. The Q-Links do not
follow that key; they follow the page.

## Controls

* **Position** where in the memory the grains are taken. **Size** right of centre forward, left of centre backwards, longer to
  either side. **Pitch** up to 1, 2 or 3 octaves each way (Pitch Range). **Grains** left of centre random timing, right of
  centre even; further out is denser.
* **Spread** pans the grains, **Cloud** scatters their positions, **Detune** scatters their pitch, **Shape** the grain's own
  fade.
* **Attack, Decay, Sustain, Release** shape the whole voice. The voice opens with the sound coming in, or with the Play key
  (Trigger).
* **Filter** multimode, low, high, band or comb, with **Reso**. **Saturator** chorus, feedback, distortion, sample rate, bit
  crusher or flanger. **Reverb** large plate, reverse, room or small plate, with **Shimmer**, **Tail** and **Tone**, on the
  grains only or on everything.
* **Memory: Live** always listens. **Takes** keeps one recording: **Record** starts and stops it, **Arm** waits for a sound.
  **Play** holds the voice open. **Clear** empties the memory. **Random** rolls a new setting; Random Amount says how far.
* **LFO.** Tap **LFO Select** to choose which of the three the box shows. Light **LFO Assign**, then turn a knob: that LFO now
  moves that knob. The lamp beside a knob takes the LFO's colour (blue, magenta, violet). The large knob is its depth. The
  type **Follower** makes an LFO follow your playing.
* **Overtone** one oscillator that sings along with the voice.

The lit key marked BYPASS means the effect is **on**; tap it and the lamp goes out: the sound passes untouched.
The wave on the display is a drawing; its pointer and dots follow Position, not the recording.

## Programs

41: chords and pads (11), drums and loops (6), bass and 808 (3), voice (4), movement (6), deep end (5), Bent (5) and Init.

## Knob FX (MPC Sample)

Size, Pitch, Mix; SHIFT: Position, Grains, Reverb. Everything else stays at Init's values.

## Honest notes

* **Left out:** FM radio, microphone, memory card, MIDI, MPE, CV, expression pedal and
  playing several notes. An MPC effect gets no notes, so there is one voice.
* Recordings and the live memory are **not saved** with the project; only the controls are.
* A program that uses Takes ("Take A Bite") is quiet until you press Record and play something.
* Bends are off until **BEND** is up; with it down the sound is bit for bit the stock one.
* At Mix 100 the grains can be up to about 2 dB louder than your playing in some programs; a guard holds them there. With
  Reverb On set to All that guard is off, because the reverb carries your own sound too.
* CPU: about 1.5 % (Init) to 3 % (dearest program) of one core of the build PC. On an MPC it is unmeasured and will be several
  times that.

## How it differs from Dotz, Fogz, Lagz and Grazerz

Dotz is a granular echo built around chance. Fogz holds half a minute and plays it as tape, grains or spectrum. Lagz is three
delays on one clocked memory. Grazerz repeats a tiny slice. Petz is a sampler-like voice: a memory you can record into, one
envelope, a filter, a saturator, a reverb and three assignable LFOs.

## Changes

- 0.1.0: granular voice, five pages, 41 programs.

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
