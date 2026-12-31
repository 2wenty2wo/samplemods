# Stairz (GreasyCratez)

![Stairz](docs/screenshots/stairz.png)

Two pitch lines climbing a staircase of up to sixteen steps, in time with the MPC. Version 0.1.0.

**Status:** 0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12). CPU load on the MPC is not measured. Not tried on an MPC Sample.

An insert effect only. The shifter, timings and curves are our own.

## How close it is to Tralalaz
Very close: both step a pitch shifter through a scale at the MPC's tempo. Use Tralalaz for its eight voice modes,
touch keys and footswitch effects. **New in Stairz:** 16 steps; **two** pitch lines; alternate lines that swap in every
N passes; each step's own length, mix, feedback and glide; random per lane that knows why it changed (every pass, or
on Roll); a clock that moves one step for each attack you play.

## The look
A wide red pedal: a blue character window (the scale's name and a block per step
in use), one large black Scale knob with a silver cap, four white knobs (Rate, Line 1, Line 2, Mix), Roll and Restart,
three footswitches on a white base under a torn mountain ridge. The deck beside it holds the Q-Link columns, top to
bottom: **Main four** (Rate, Line 1, Line 2, Mix), **Pattern** (Scale, Steps, Direction, Clock), **Sound** (Glide,
Feedback, Tone, Level). The drawing and lettering are our own.

## Use
- **Rate** (note values), **Steps** 1 to 16, **Direction** Forward, Reverse, Back+Forth, Random, Stumble.
- **Clock**: Tempo (the MPC's, on its grid while it plays), Play (each new attack moves one step), Button (Step only).
- **Line 1 / Line 2**: -12 to +12 semitones (Line 2 also Off), snapped to **Scale** (15; Detune makes the travel +-2
  semitones). The interval is from the note you play; the plugin does not know your key or track your notes.
- **Glide**, with Glide Type Smooth or Steps (through the scale). **Feedback** (repeats climb, 80 ms apart),
  **Tone**, **Level**, **Mix**.
  A step with its own pitch sounds even when the line's knob is Off.
- **LINES** page: 16 faders, one lane at a time (lane keys at the top). "Main" follows the knob; an alternate fader
  on "Same" keeps the normal note.
- **RANDOM** page: Off / Pass / Roll and a chance per lane, Alt Every, Sense (attack detector), Width.
- **Pause**, **Step**, **Restart**, **Roll**, **Engage** on the pedal. Bypass rewinds to step 1.
- **BENT** page: Shuffle, Stuck, Drag, Sour, Torn, Flip, Hiccup; Bend switches them all in.
- MPC Sample Knob FX: Rate, Scale, Mix; shift Steps, Glide, Feedback.
- 30 programs, 4 of them bent.

## Limits
- **Latency**: the shifted sound of an attack arrives 22 to 24 ms late (the dry is not delayed).
- Time-domain shifter: a held chord wobbles up to 2.2 dB in level (an octave down is the worst) and chords can sound
  grainy. A second attack within 70 ms of the first is not detected, and may be doubled or lost when shifted.
- Play clock: soft, slurred notes may not count; raise Sense.
- The fader pages' Q-Links follow the lane shown. Pause, Step, Restart, Roll and Engage are not on Q-Links.
- What random rolled is not saved with the project (the stored steps are).
- No MIDI, CV, footswitch assigns or pedal presets (effects get none). Tap tempo: left out, the MPC's tempo is used.
- CPU: 0.5 % of one core of the build PC; MPC CPU not measured.

## Build
`python tools/build_all.py` (skin bake: `python tools/stomp3d/bake.py`, `--page=lines`, `--page=random`; needs
Blender). Install needs MPC OS 3.10.1+ with External plugins enabled (Preferences > Enhancements (Beta) > Enable
Enhancements and External Plugin Support). On the MPC Sample: firmware 1.4.0+ with MIDI Config > Dev Enhancements
(Beta) > Custom Plug-In Support. MIT licence.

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
