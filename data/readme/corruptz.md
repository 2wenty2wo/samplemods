# Corruptz

![Corruptz](docs/screenshots/corruptz.png)

A monophonic three-voice PLL harmonizer for the MPC, modelled on the EarthQuaker Devices Data Corrupter pedal. Your
input becomes a square-wave fuzz; a phase-locked oscillator plays one of eight harmonics above it (with glide or a
laser vibrato); a subharmonic plays one to three octaves below it; a three-voice mixer blends them. Play single notes.
Effect, stereo in / out (the inputs are summed; the effect is mono, copied to both sides). BENT page: GC-56.

Requires MPC OS 3.10.1 or later with External plugins enabled (Preferences, Enhancements (Beta), Enable Enhancements and
External Plugin Support). It also runs on the MPC Sample as Knob FX (firmware 1.4.0 or later; MIDI Config, Dev
Enhancements (Beta), Custom Plug-In Support), installed through the microSD card.

## Controls

PEDAL page (the pedal as a 3D object on a wooden desk, with a control deck beside it):

- **Voice Mixer**: **Square** (the fuzz in your octave), **Subharmonic**, **Oscillator** (each voice's volume).
- **Level**: master volume (noon = 0 dB, up to +12 dB).
- **Subharmonic**: the eight-position **Sub Program** rotary (-1 Oct, -1 5th, -2 Oct, -2 M3, -2 5th, -2 m7, -3 Oct,
  -3 M2) and the **Root** toggle: **Unison** (a steady division of the square fuzz, no modulation) or **Oscillator** (a
  division of the Master Oscillator: it follows the glide / vibrato and rings against it).
- **Frequency Modulator**: the **Glide / Vibrato** toggle and **Rate** (glide 1.2 s to 1 ms, the fast end ripples into
  the pedal's "phase shifting"; vibrato 0.25 to 16 Hz).
- **Master Oscillator**: the eight-position **Osc Program** rotary (Unison, +1 Oct, +1 5th, +2 Oct, +2 M3, +2 5th,
  +2 m7, +3 Oct) and the three-position **Root** knob (Unison, -1 Oct, -2 Oct: the octave the loop tracks from).
- **Footswitch** (Engage) and its lamp.

The tables print which row each rotary is on, and a dot marks the chosen Root. The knobs, toggles and footswitch on the
pedal can be touched. The deck beside it is ours: it holds the four Q-Link columns with every control's live value,
**A** and **B** and **C** repeating the pedal's controls and **D** adding **Mix** (dry blend; the pedal has none),
**Sensitivity** (the gate's threshold, -30 to -66 dB), **Depth** (vibrato depth, 0 to 12 semitones) and **Tone** (a
low-pass, fully up = open).

BENT page (circuit bends on the PLL board, all inert while **Bend** is down): **Slip** (the loop loses lock: octave
lurches), **Jitter** (noise on the VCO's control line), **Leak** (a leaky loop-filter cap: droop and snap every cycle),
**XOR** (the square XORed with the oscillator, ring modulation), **Starve** (a starved supply: thin pulses, sputter),
**Latch** (a stuck tracker latch: the pitch steps, sample and hold), **Counter** (Stock / Odd: the divider skips even
harmonics / Chaos: a random harmonic each note), **Bend**.

## Q-Links (Key 61, vertical columns)

| Tab | A | B | C | D |
|---|---|---|---|---|
| PEDAL | Square, Subharmonic, Sub Program, Sub Root | Oscillator, Glide / Vibrato, Rate, Engage | Level, Osc Program, Osc Root | Mix, Sensitivity, Depth, Tone |
| BENT | Slip, Jitter, Leak, XOR | Starve, Latch, Counter, Bend | | |

Program Mode Q-Links follow the PEDAL columns.

## MPC Sample (Knob FX)

| Knob | Normal | SHIFT |
|---|---|---|
| 1 | Harmony (Osc Program) | Sub (Sub Program) |
| 2 | Rate | Sub Lvl (Subharmonic) |
| 3 | Mix | Mode (Glide / Vibrato) |

Program 0 on the MPC Sample (Init): engaged, Level 0 dB, Square 45 %, Subharmonic 60 % at -1 Oct from the fuzz,
Oscillator 60 % at +1 5th from Unison root, Glide at about 24 ms, Mix 100 %, gate -48 dB, Tone 10.6 kHz.

## Programs

Init, Octave Down Fuzz, Power Fifths, Laser Lead, Slow Glide Bass, Phase Shifter, Doomsday Clock, Singularity, Seventh
Heaven, Major Third Choir, Sub Rumble, Ringing Wires, Soft Synth Blend, Retro Sci-Fi, and five "Bent:" programs (Lost
Lock, Stuck Latch, Odd Counter, Chaos Counter, Starved PLL): 19 in all. Level-matched by the family's level check:
defaults +2.1 dB (pluck) / +0.6 dB (pad) against the dry signal, every program between -2.1 and +2.3 dB.

## How it works, and what is measured

See `docs/DESIGN.md` (sources, the photo-vs-ours table, every "our reading"). In short: a comparator with hysteresis
turns the input into the square voice; its rising edges, timed to a fraction of a sample, give the pitch; a divider
picks the root; a sampled phase-locked loop with frequency aiding runs a VCO at N x the root; the subharmonic divides
either the square or the VCO. Every square is band-limited (polyBLEP at the exact edge time).

Measured offline by `tests/dsp_test.cpp`: Master Oscillator pitch within 0.001 % for all 24 program / root pairs;
Subharmonic within 0.001 % for all 8 programs; tracking from 41 Hz to 1046 Hz; the oscillator's edge wanders 0.0023 of an
input cycle over 1.5 s (it is locked, not just in tune); glide slow and fast; vibrato swing as set; the gate closes;
Mix 0 = the dry signal; Engage off = the input untouched; Bend off bit-identical to stock whatever the bend knobs say;
every program finite and not silent; random settings every block for 25 s stay finite.

## CPU and memory

About 0.15 % of one PC core (650 x real time at 48 kHz), 0.2 % in the MPC host simulator (PC figures; the MPC is
slower and has not been measured). A few kilobytes per instance. Nothing is allocated, locked, logged or read from disk
in `process()`; transcendental functions run only every 16 samples.

## Not implemented / honest notes

- Monophonic, like the pedal: chords and sloppy playing give chaos (the manual says the same).
- The pedal's analog PLL is modelled as an ideal sampled loop; its exact capture range, glide curve, vibrato depth and
  the shape of its "phase shifting" at fast Rate are our reading (the manual gives no numbers).
- The pedal has no dry blend, gate control, vibrato depth or tone control; Mix, Sensitivity, Depth and Tone are ours.
- The lamp's colour (red) is our reading: the reference photo shows it unlit.
- Flexi-Switch momentary use (hold the footswitch) is not modelled: the footswitch latches. Hold-to-engage on the MPC
  would need a momentary pad.

## Look

Skin 0.2.0: the same face as 0.1.x, now a 3D object on a butcher-block desk: the black textured die-cast box with the
upper two thirds printed white, the four black panels (Voice Mixer with its arrow into Level, Subharmonic, Frequency
Modulator, Master Oscillator), white knurled knobs with spun-aluminium tops, the two white fluted program rotaries in
their rings of numbered discs beside the octave / interval tables, the big black fluted Level knob, the mini toggles, the
Root knob, the jacks on the top edge, the lamp and the round footswitch. Our spin where the maker's identity stands: the
isometric maze becomes a skyline of record crates drawn in the same white maze lines, with two rows slipped sideways like
a corrupted scan; "Corruptz" in a drawn calligraphic hand where the pedal's name sits; the Greasy.wtf mark in place of
the maker's line. The control deck beside the pedal is ours, in the same black box, white print and black panels. No
maker name, logo or product name on the skin. Previews in `docs/skin-preview/`; the plates are baked by
`tools/render_pedal.py` / `tools/render_deck.py` (Blender) and checked in, so a build needs no Blender.

## Status

Tested on the MPC Key 61 (MPC OS 3.10.1.12), 2026-12-10.

0.1.1 (2026-12-10): skin only: the status LEDs glow when on and stay dark when off, so a footswitch's state reads at a glance (`tools/led_glow.py`). Built and tested offline 2026-12-10 (validator 0 errors / 0 warnings, host_sim PASS, Q-Links unchanged).

0.1.0 built and tested offline 2026-12-09 (`python tools/build_all.py`: DSP tests, validator 0 errors / 0 warnings,
native + arm32 + arm64, host_sim PASS, level check, Knob FX check).

## Contact

Found a bug? Open an issue here with the plugin version, your MPC model and MPC OS version.
Anything else: [support@greasy.wtf](mailto:support@greasy.wtf). New releases and announcements:
[Discord](https://greasy.wtf/discord). Made something with it? We love being tagged:
[X @GreasyCratez](https://x.com/GreasyCratez) · [Instagram @greasy.wtf](https://instagram.com/greasy.wtf),
or post it in #show-and-tell on [Discord](https://greasy.wtf/discord).
All GreasyCratez plugins: [greasy.wtf/cratez](https://greasy.wtf/cratez) and [mpcplug.com](https://mpcplug.com).
The plugins are free. [Leave a tip](https://ko-fi.com/greazy).

## Licence

MIT licence. Copyright (c) 2026 GreasyCratez. No third-party DSP code. Fonts used for the skin art (OFL, licences in
`tools/fonts`): Barlow Semi Condensed, Archivo Black, Montserrat, Sedgwick Ave. "Data Corrupter" and "EarthQuaker
Devices" are trademarks of their owner, named here only to say what this plugin is modelled on; this plugin is not
affiliated with or endorsed by them.

## Changes

* **0.2.0** (2026-12-18): Skin only: the pedal is now a 3D object (a path-traced black textured box with real knobs, toggles, jacks and footswitch) on a butcher-block desk, with a control deck beside it that carries the Q-Link columns and live values. Sound, parameters, Q-Link map and behaviour unchanged. Built and checked offline; tested on the MPC Key 61 (MPC OS 3.11.0.12), 2026-12-19.
* **0.1.3** (2026-12-14): Skin only: the Greasy.wtf mark on the panel and the BENT board. Sound, parameters and behaviour unchanged.
* **0.1.2** (2026-12-12): Picking a preset in the MPC's PRESET menu now moves the knobs on the screen to the preset's values. Before, the sound changed but the knobs kept showing the old settings. Sound and parameters unchanged.
* **0.1.1** (2026-12-10): first public release. Skin only versus 0.1.0: the status LEDs glow when on and stay dark when off.
