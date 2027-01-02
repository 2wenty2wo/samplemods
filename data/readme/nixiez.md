# Nixiez

![Nixiez](docs/screenshots/nixiez.png)

A tube style synth with nixie read-outs for Akai MPC standalone hardware. Four oscillators that you play as one thick
note, as two notes or as four, FM between them, triode drive, a two pole tube filter that sings at the end of its
travel, a slow optical VCA, two looping envelopes, LFO, vibrato and a four channel modulation matrix. 64 programs in
eight banks of eight (bass, leads, brass and strings, pads, keys, bells, plucks, effects).

**Status:** version 0.1.0. Tested on the MPC Key 61 (MPC OS 3.11.0.12). No tube circuit was measured or modelled part by part.

## Signal

osc 1-4 (BASIC: six waves; PULSE: width; ENSEMBLE: four detuned saws; NOISE) with FM from the next oscillator -> own
attack / decay -> mix -> DRIVE (tube) -> two pole low-pass (CUTOFF, EMPHASIS) -> tube -> optical VCA -> volume.

- MODE: MONO = four oscillators on one key, DUO = two a key, POLY-1 = one a key, going round, POLY-2 = one a key, first free.
- FILTERS: ONE = one filter and VCA for all notes (a new key opens it again). EACH = one per note.
- OSC LINK: in DUO and POLY every note plays oscillator 1's settings (and 2's in DUO). Off: every oscillator keeps its own.

## Pages

NIXIEZ (working panel over four Q-Link columns), OSC (+ TUNE FM), VOICE, VCF (+ EG), LFO, MATRIX (+ POLARITY).
Tap a page key again for its second page.

On page 1 a red key picks a module, a yellow key picks what its one big knob turns. TYPE, MODE, WAVE, SYNC, CYCLE,
SOURCE, MOD and DEST step through their lists. The nixie tubes show the program, or the value of the knob you turn.
Every control of that panel also has a Q-Link on a page.

## Playing

- PREV and NEXT go through the 64 programs. The MPC's preset list has the same 64.
- Mod wheel: vibrato in most programs (matrix channel 1). Aftertouch, velocity and key tracking are matrix sources.
- CV-1 to CV-4 (LFO page) are four spare knobs for the matrix. They stand in for the CV inputs.
- EXT SYNC locks the LFO or vibrato to the MPC's tempo.

## Not implemented

MUTE, CV and gate jacks, the external audio input, MIDI control changes other than mod wheel and sustain pedal,
MPE, effects, a sequencer.

## Install

Needs MPC OS 3.10.1 or later with External plugins enabled: Preferences > Enhancements (Beta) > Enable Enhancements and
External Plugin Support. Copy the folder "GreasyCratez - VST - Nixiez" into a `VST2 Plugins` folder on a drive. It is
an instrument, so it does not run on the MPC Sample.

CPU on the development PC: about 1.8 % of one core at worst with four voices when the PC is quiet (limit 3 %). Not measured on an MPC.

## Build

`python tools/build_all.py` (programs, probe tests, skin, native, arm32, arm64, host test, previews, CPU). The panel
plates are Blender renders: `python tools/make_skin.py --render` after a layout change. Also `python tools/qlink_notes.py`.

## Changes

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

MIT (see [LICENSE](LICENSE)). Copyright (c) 2026 GreasyCratez. Fonts: SIL OFL (`tools/fonts/`).
