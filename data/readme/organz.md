# Organz

![Organz](docs/screenshots/organz.png)

A polyphonic nine-voice classic tonewheel and combo organ pedal for Akai MPC standalones. Play guitar, keys, synths or loops through it and it transforms your notes
polyphonically into nine 1960s and classic rock organ registrations with mechanical key click, percussion and rotary
speaker modulation. Effect plugin (stereo in and out). By GreasyCratez.

## Controls

| Control | What it does |
|---|---|
| Dry | untouched input level (0 to 100 %) |
| Organ | organ section level (0 to 100 %) |
| Mod | voice-adaptive modulation speed / depth (rotary chorus/tremolo speed, vibrato, or cathedral chamber shimmer) |
| Click | mechanical key-click, harmonic percussion, or bell-chime transient level on note onsets |
| Voice | 1 Fat & Full, 2 Jazz, 3 Gospel, 4 Classic Rock, 5 Bottom End, 6 Octaves, 7 Cathedral, 8 Combo 60s, 9 Bell Organ |
| Engage | footswitch: off = bit-exact buffered dry bypass (20 ms clickless crossfade) |
| Level, Tone, Drive, Rotary, Attack, Sustain, Spread | output trim, dark-to-bright tilt EQ, ADAA tube preamp grit, stereo rotary horn/rotor blend, swell attack, release sustain, and stereo spread |

Two pages: **PEDAL** (the 3D pedal on oiled butcher-block desk + charcoal/gold control deck) and **BENT** (circuit bends,
REV GC-146: Slip, Bleed, Arc, Clock, Hum, Cross, Wheels, Bend; with Bend off the audio is bit-identical to stock).

## Q-Links (Key 61 / Column Banks)

| Bank | Q-Link 1 to 4, top to bottom |
|---|---|
| 1 (PEDAL) | Dry, Organ, Mod, Click |
| 2 (VOICE) | Voice, Engage |
| 3 (OURS: AMP) | Level, Tone, Drive, Rotary |
| 4 (OURS: MORE) | Attack, Sustain, Spread |
| BENT 1 / 2 | Slip, Bleed, Arc, Clock / Hum, Cross, Wheels, Bend |

## Programs (16)

Init, Full Sanctuary, Late Night Jazz, Sunday Gospel, 60s Rock Spin, Sub Pedal Bass, High Octaves, Stone Cathedral,
Garage Combo 66, Electric Bell Chime, Slow Swell Pad, Dusty Soul Loop, plus four "Bent: ..." programs (Slipping Belt,
Dirty Busbar, Crossed Stops, Worn Generator).

## Install

Copy the folder `GreasyCratez - VST - Organz` into a `VST2 Plugins` folder at the top of an MPC drive. The MPC must
run **MPC OS 3.10.1 or later** with External plugins enabled (**Preferences → Enhancements (Beta) → Enable Enhancements**
and **External Plugin Support**).

## MPC Sample (Knob FX)

Organz runs on the MPC Sample as a Knob FX (**firmware v1.4.0 or later**; **MIDI Config → Dev Enhancements (Beta)**,
then **Custom Plug-In Support**), installed through the MPC Sample's microSD card in SD Card Access mode. These six
knobs are the plugin's entire UI on the MPC Sample:

| Knob | Normal | SHIFT |
|---|---|---|
| 1 | Voice | Mod |
| 2 | Organ | Click |
| 3 | Dry | Drive |

Program 0 (Init) boots engaged with Fat & Full, Dry 50 %, Organ 75 %, Mod 42 %, Click 45 %, Drive 22 %.

## How it works

A 72-band polyphonic ERB complex filter bank (`src/organz_bank.h`) generates all nine tonewheel drawbar harmonics
(`16'`, `5-1/3'`, `8'`, `4'`, `2-2/3'`, `2'`, `1-3/5'`, `1-1/3'`, `1'`) algebraically directly from the live input —
preserving continuous pitch bends, vibrato and dense chords without pitch-quantised latency. Per-band transient onset
detectors feed realistic key click, 2nd/3rd harmonic percussion and bell chimes, followed by an ADAA tube preamp,
800 Hz crossover stereo rotary speaker, cathedral reverb chamber and wet-level governor (`src/organz_engine.h`).

## Status

0.1.0 tested on MPC Key 61 (MPC OS 3.11.0.12) on 2026-12-27.

Measured offline on PC (`tests/dsp_test.cpp`, 48 kHz):

- Bypass: bit-exact dry passthrough (`0.0` sample difference).
- Bend Off: bit-identical to stock across all 9 voices (`0.0` sample difference).
- Worst-case BENT CPU: **2.44 %** of one PC core (48 kHz stereo); the MPC's ARM core is slower and has not been measured yet.

## Limits

- Tracks melodic and chordal instruments cleanly; noisy or heavily distorted input sources blur the upper drawbars.
- One stereo output carrying the Dry/Organ mix (no separate physical Dry jack).
- Real-hardware CPU load and touch ergonomics have not yet been verified on an MPC or MPC Sample.

## Build

From the SDK root: `python "plugins/Organz/tools/build_all.py"` (unit tests, native build, skin, arm32 + arm64,
`host_sim`, validator, zip).

## Changes

- **0.1.0** (2026-12-27) First public release.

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

MIT licence, Copyright (c) 2026 GreasyCratez. Zero third-party DSP code; all code and artwork are original. Fonts in
`tools/fonts/` are under the SIL Open Font License.
