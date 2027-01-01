# Consolez

![Consolez](docs/screenshots/consolez.png)

A polyphonic nine-voice console organ, prog keyboard and shimmer texture pedal for Akai MPC standalones. Play guitar,
keys, synths or loops through it and it transforms your notes polyphonically into nine distinct console organs, phased
rock rigs, tape flutes, resonant swells and shimmering ambient layers. Effect plugin (stereo in and out). By
GreasyCratez.

## Controls

| Control | What it does |
|---|---|
| Dry | untouched input level (0 to 100 %) |
| Organ | organ / keyboard voice level (0 to 100 %) |
| Mod | voice-adaptive modulation (rotary/chorus speed, shimmer wash, 4-stage phaser, tape vibrato, resonant sweep, or ring-mod depth) |
| Click | voice-adaptive transient / character control (key click, harmonic percussion, shimmer octave decay, drawbar overdrive, or bell chime) |
| Voice | 1 Tone Wheel, 2 Prog, 3 Compact, 4 Shimmer, 5 Heavy Rock, 6 Tape Flutes, 7 Deep Swell, 8 Soul Perc, 9 Space Reed |
| Engage | footswitch: off = bit-exact buffered dry bypass (20 ms clickless crossfade) |
| Level, Tone, Drive, Space, Attack, Sustain, Spread | output trim, dark-to-bright tilt EQ, ADAA tube preamp grit, stereo hall/shimmer ambience, swell attack, release sustain, and stereo spread |

Two pages: **PEDAL** (the 3D walnut-brown pedal on oiled butcher-block desk + espresso/cream control deck) and **BENT**
(circuit bends, REV GC-147: Sag, Ghost, Flutter, Clock, Ring, Burn, Cap, Bend; with Bend off the audio is bit-identical
to stock).

## Q-Links (Key 61 / Column Banks)

| Bank | Q-Link 1 to 4, top to bottom |
|---|---|
| 1 (PEDAL) | Dry, Organ, Mod, Click |
| 2 (VOICE) | Voice, Engage |
| 3 (OURS: TONE) | Level, Tone, Drive, Space |
| 4 (OURS: MORE) | Attack, Sustain, Spread |
| BENT 1 / 2 | Sag, Ghost, Flutter, Clock / Ring, Burn, Cap, Bend |

## Programs (21)

Init, Vintage Console, Prog Arena Spin, Sunset Combo, Ambient Shimmer, Overdriven Rock, Vintage Flutes,
Heavy Swell Filter, Soul Gospel Perc, Space Age Chime, Dusty Sample Organ, Slow Shimmer Pad, four "Bent: ..."
programs (Rail Sag, Ghost Halo, Transformer Burn, Alien Console), Tent Revival, Submarine Pedals, Glass Balcony,
Cracked Valve, and Morning Swell.

## Install

Copy the folder `GreasyCratez - VST - Consolez` into a `VST2 Plugins` folder at the top of an MPC drive. The MPC must
run **MPC OS 3.10.1 or later** with External plugins enabled (**Preferences → Enhancements (Beta) → Enable Enhancements**
and **External Plugin Support**).

## MPC Sample (Knob FX)

Consolez runs on the MPC Sample as a Knob FX (**firmware v1.4.0 or later**; **MIDI Config → Dev Enhancements (Beta)**,
then **Custom Plug-In Support**), installed through the MPC Sample's microSD card in SD Card Access mode. These six
knobs are the plugin's entire UI on the MPC Sample:

| Knob | Normal | SHIFT |
|---|---|---|
| 1 | Voice | Mod |
| 2 | Organ | Click |
| 3 | Dry | Drive |

Program 0 (Init) boots engaged with Tone Wheel, Dry 50 %, Organ 75 %, Mod 45 %, Click 48 %, Drive 28 %.

## How it works

A 72-band polyphonic ERB complex filter bank (`src/consolez_bank.h`) produces all nine algebraic drawbar harmonics plus
a dedicated octave-up shimmer bus directly from the live audio — tracking bends, vibrato and chords continuously. Voice-
specific engines (`src/consolez_engine.h`) add an 800 Hz rotary speaker (Prog), 4-stage analog phaser + dual-drawbar
drive (Heavy Rock), airy tape flute voicing (Tape Flutes), sweeping resonant LPF (Deep Swell), ring-modulated reed chime
(Space Reed), and a 4-line Shimmer FDN reverb. No heap allocation, locks, I/O or per-sample transcendental calls in `process()`.

## Status

**Tested on an MPC Key 61** (MPC OS 3.11.0.12) on 2026-12-27. Not tried on a 32-bit MPC or on an MPC Sample.

Measured offline on PC (`tests/dsp_test.cpp`, 48 kHz):

- Bypass: bit-exact dry passthrough (`0.0` sample difference).
- Bend Off: bit-identical to stock across all 9 voices (`0.0` sample difference).
- Worst-case BENT CPU: **2.81 %** of one PC core (48 kHz stereo); the MPC's ARM core is slower and has not been measured on hardware.

## Limits

- Melodic instruments, guitar and synths produce the cleanest harmonic partials; dense percussive mixes excite all bands.
- One stereo output carrying the Dry/Organ mix (no separate physical Dry jack).
- Voice voicings and control curves are our own design, not compared by ear with any hardware pedal.

## Changes

- **0.1.0** (2026-12-27): first public release.

## Build

From the SDK root: `python "plugins/Consolez/tools/build_all.py"` (unit tests, native build, skin, arm32 + arm64,
`host_sim`, validator, zip).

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
