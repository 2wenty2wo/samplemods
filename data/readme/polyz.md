# GreasyCratez Polyz 1.6.2

![Polyz](docs/screenshots/polyz.png)

Standalone instrument • own skin • standard MIDI • 20 December 2026

A polyphonic synthesizer for Akai MPC standalones with no computer attached:

- three oscillator models: **Trio VCO**, **Duo VCO** and **DCO**
- an **oscillator colour** stage on every voice: bit depth, sample rate, distortion and 15 era "machines"
- five filter types (Ladder, Cascade, State Variable, Sallen-Key and a gritty **Russian** op-amp filter) plus a high-pass
- two envelopes, two LFOs, vibrato and an 8-slot modulation matrix
- chorus, phaser, delay and plate reverb
- 100 factory programs and an Init patch

## Status (honest)

- **Tested on an MPC Key 61 (MPC OS 3.11.0.12) on 2026-12-20 with 1.6.2** (`tested.json`). Not tried on a 64-bit (Gen2)
  MPC or in the MPC desktop software.
- **Built and tested on the PC** (2026-12-20): SDK validator 0 errors (1 warning: eight list boxes use 16 px text so
  the longest choice fits), host simulator 19 passed / 0 warnings / 0 failures, preset report PASS, logo check PASS,
  OSC page, colour stage and Russian filter tests PASS, the colour and filter tests again under the Linux address and
  undefined-behaviour sanitizers, previews of every page looked at.
- The files in this release are rebuilt from the published source. Compared with the build that was tested on the
  MPC, only the licence line, the internal version number and an unused author text differ, and all 101 programs
  render bit for bit the same on the PC.

## Not in this version

- No oversampling: the quality setting is fixed at its lightest ("Draft"), so very high notes alias a bit.
- No oscilloscope, on-screen keyboard or preset browser of its own. Presets come from the MPC's preset list; save your
  own with the MPC.
- No MPE, no sample or wavetable import, no desktop (MPC software) layout.
- In the mod matrix a pitch destination moves only one semitone at 100 %. Use Pitch Mod (24 semitones) for drops and
  sweeps.
- **Polyz is an instrument, so it does not run on the MPC Sample.** That model loads effects only.

## Install

1. Copy the whole **GreasyCratez - VST - Polyz** folder into **VST2 Plugins** at the top of a drive.
2. The MPC must run **MPC OS 3.10.1 or later**, with Preferences → Enhancements (Beta) → **Enable Enhancements** and
   **External Plugin Support** switched on. Restart with the drive in, then add Polyz to a plugin track.

Upgrading from a test build that had another name: remove the old folder from the drive first. The plugin id is the
same, so saved projects keep their settings.

## Screens and Q-Links

The panel is one charcoal face between walnut end cheeks: the signal path along the top, then every page as four
sections of four controls. The stages of the page you are on light up in the signal path. It is a map only: the F-keys
change pages.

![FILTER page](docs/skin-preview/06_filter.png)

Eleven pages on the six function keys. Press a key again for its second page:

| Key | Pages |
| --- | --- |
| F1 | MAIN |
| F2 | OSC (one page that changes with the oscillator model) · COLOR |
| F3 | FILTER · AMP |
| F4 | ENV · LFO |
| F5 | MTX 1-4 · MTX 5-8 |
| F6 | FX 1 · FX 2 |

Each section is one Q-Link bank. Section 1 (top left) is the top row of Q-Links, section 2 (top right) the next, then
bottom left, bottom right. On the Key 61 the four knobs, top to bottom, turn the section's controls left to right.
Touching a control puts its section on the knobs. List boxes: drag up or down, or turn the Q-Link; double-tap for the
MPC's large editor.

| Page | Section 1 | Section 2 | Section 3 | Section 4 |
| --- | --- | --- | --- | --- |
| MAIN | Voice Mode, Voices, Unison, Detune | Glide, Glide Mode, Spread, Analog | Transpose, Fine, Bend Up, Bend Down | Vibrato, Vib Rate, Key Reset, Volume |
| OSC · Trio VCO | Osc 1 Waveform, Range, Sync 2>1, Level | Osc 2 Waveform, Range, Tune, Level | Osc 3 Waveform, Range, Tune, Level | Osc Model, FM 3>1, Osc 3 Track, Noise |
| OSC · Duo VCO | Shape 1, Range 1, X-Mod 2>1, Sync 2>1 | Shape 2, Range 2, Tune 2, Ring Mod | Osc 1<>2, Noise, Noise Colour, Feedback | Osc Model, Shape Mod, Shape Depth, Key Reset |
| OSC · DCO | Saw, Pulse, Pulse Width, Sub | Sub Type, Range, Noise, Noise Colour | PWM Source, PWM Depth, Pitch Mod, Pitch Depth | Osc Model, Feedback, Drive, Analog |
| COLOR | Machine, Amount, Age, Level | Bits, Sample Rate, Clock, Output Filter | Distortion Type, Distortion, Rate Mod, Rate Depth | Apply to: Osc 1, Osc 2, Osc 3 / Ring, Noise |
| FILTER | Cutoff, Resonance, Env 2, Key Track | Model, Mode, LP-N-HP, Drive | Russian filter: Overload, Scream, Starve, Growl | HPF Cutoff, HPF Peak, Filter FM, Velocity |
| AMP | Noise, Noise Colour, Feedback, Drive | Pitch Mod / Depth, Shape Mod / Depth | Velocity, Pan, Amp Mod / Depth | Filter Mod 1 Source / Depth, Mod 2 Source / Depth |
| ENV | Env 1 A D S R | Env 2 A D S R | Env 1 Velocity, Key Follow, Model | Env 2 Velocity, Key Follow, Model |
| LFO | LFO 1 Waveform, Rate, Sync Rate | LFO 2 Waveform, Rate, Sync Rate | LFO 1 Tempo Sync, Restart, Phase, Fade In | LFO 2 Tempo Sync, Restart, Phase, Fade In |
| MTX 1-4 / 5-8 | one slot per section: Source, Via, Destination, Amount | | | |
| FX 1 | Chorus On, Rate, Depth, Mix | Phaser On, Rate, Depth, Feedback | Chorus Mode, Phaser Mix | |
| FX 2 | Delay On, Time, Feedback, Mix | Plate On, Decay, Size, Mix | Tempo Sync, Sync Time, Tone, Ping-Pong | Plate Damping, Pre-delay |

**The OSC page.** Its knobs follow the oscillator model you choose. The MPC fixes which parameter each Q-Link turns on
a page, so this is done with 15 extra parameters, **Osc 1.1 … Osc 4.4** (section.knob; section 4 knob 1 is Osc Model
itself). Each stands for one control of the current model and stays in step with it. In the MPC's Q-Link list they show
as "Osc 1.1" and so on, and automation recorded on them follows whichever model is chosen when it plays back.

**Program-mode Q-Links** (knobs banked to the plugin rather than the screen), from the top row down:

| Row | Knobs |
| --- | --- |
| Top | Cutoff, Resonance, Env 2 > Cutoff, Drive |
| 3rd | Env 1 Attack, Decay, Sustain, Release |
| 2nd | Env 2 Attack, Decay, Sustain, Release |
| Bottom | Glide, Vibrato, LFO 1 Rate, Volume |

## Russian filter

The fifth filter model (FILTER page, **Model** = Russian) is a 12 dB filter in the manner of an early-1980s Soviet
design known for its dirt: no capacitors, two op-amps as the integrators, and their own slew limit sets the cutoff. The
model follows that behaviour, not a schematic:

- the distortion grows with the cutoff and with the level, so an open filter is rougher than a closed one;
- the resonance pulls its own pitch down as it gets louder;
- everything stops hard at the supply rails, so high resonance clips instead of ringing cleanly.

Modes: Low 1 = 12 dB low-pass, Low 2 = a brighter low-pass with some band-pass mixed in, Band, High.

Its four options sit in the **RUSSIAN FILTER** section. Moving one while another model is selected switches **Model** to
Russian. Turning one down to zero or off does not switch, and neither does loading a preset or project.

| Control | What it does |
| --- | --- |
| **Overload** (switch) | Drives the input into asymmetric clipping before the filter. Thick and fuzzy; the level is compensated. |
| **Scream** (switch) | Lets the damping go below zero at the top of the Resonance knob: an unstable howl. |
| **Starve** (knob) | Lowers the supply: more grit, less headroom, a choked tone at the top. |
| **Growl** (knob) | The band-pass output modulates the cutoff at audio rate: a rasp on low notes, a metallic edge higher up. |

With Scream on and Resonance at the top the filter is loud. The model is original code from the behaviour described
above; it uses no circuit simulation code or measurements of a real unit and has not been compared with hardware.

Programs that use it: BASS Iron Works, BASS Back Alley Acid, BASS Tractor Pull, LEAD Red Siren, LEAD Breadline Growl,
PAD Cold Harbour, KEYS Rusty Harpsichord, POLY Factory Stab, PLUCK Rubber Glove, BRASS Cold War Fanfare,
SEQ Vowel Machine.

## Oscillator colour

A sound converter for each oscillator of each voice, between the oscillators and the mixer, so before the drive, the
high-pass and the filter. The voices do not crush each other, and the filter comes after the crushing.

Pick a **Machine** and it sets everything. The knobs then trim it: **Bits**, **Sample Rate** and **Output Filter** show
the resulting figure, with the machine's own value in the centre (left = more crushed, right = cleaner). **Custom** is a
clean converter to crush by hand. With Machine on **Off** the stage does nothing.

| Machine | What it does |
| --- | --- |
| Valve 58 | analog, tube curve, dark |
| Modular 70 | analog, transistor curve |
| Tape Keys 72 | analog, tape curve, 7 kHz, flutter and hiss |
| Skylight 79 | 8-bit, 24 kHz that follows the key, tracking filter |
| Wavescan 82 | 8-bit, 128 steps per cycle, no filter |
| Glass 83 | 12-bit floating point, 49 kHz |
| Arcade 83 | 4-bit, 22 kHz |
| Desert 84 | 8-bit, 29.4 kHz |
| Compand 84 | companded 8-bit, 27.7 kHz |
| Toy 85 | 8-bit, 9.4 kHz |
| Rack 86 | 12-bit, 40 kHz that follows the key |
| Dozen 87 | 12-bit, 26 kHz, no filter |
| Linear 87 | 16-bit, 32 kHz |
| Sixty 88 | non-linear 12-bit, 40 kHz |
| Handheld 89 | 4-bit, 32 steps per cycle, no filter |

The figures are approximations from published numbers and general knowledge, not measurements of any instrument, and
Polyz always plays its own oscillators: no samples or ROMs.

- **Clock**: *Fixed* keeps one sample rate for all notes (out-of-tune aliasing), *Key Track* moves the rate with the
  note (the grit stays in tune), *Machine* does what that machine does.
- **Type / Distortion**: the machine's own curve, or tube, tape, transistor, diode, hard clip, wavefold.
- **Age**: hiss, clock jitter and converter error. **Amount**: clean to coloured. **Rate Mod / Depth**: sweeps the rate
  from any modulation source.
- **Apply to**: which sources are coloured, for example a crushed Osc 1 under a clean Osc 2. Osc 3 / Ring is the ring
  modulator in Duo VCO; in DCO only Osc 1 and Noise do anything.

Programs made with it: BASS Dusty Crate, BASS Glass Elevator, BASS Organ Grinder, BASS Cartridge, LEAD Corner Store
Chip, LEAD Duct Tape Solo, LEAD Reed Section, LEAD Tape Flute, PAD Old Sampler Choir, PAD Wavetable Fog, PAD Worn
Cassette, KEYS Digital Ballad, KEYS Chapel Drawbars, KEYS Toy Piano Room, KEYS Felt Upright, POLY Orchestra Hit, POLY
Sample Pack Jazz, PLUCK Arcade Coin, BRASS Compressed Horns, STRING Rack Quartet, STRING Tape Ensemble, SEQ Wave
Stepper, DRUM Crate Snare, FX Dying Battery.

## Factory programs

Init (a plain patch to start from) and 100 sounds. Every name starts with its kind, because the MPC shows one flat
list. The mod wheel and pressure do something on all of the 100. SEQ sounds move in time with the MPC's tempo while you
hold a chord.

| Kind | Sounds |
| --- | --- |
| BASS (18) | Slow Creep, Basement Sub, Iron Works, Back Alley Acid, Silver Box, Dusty Crate, Two Speed Reese, Hydraulic, Knuckle Pluck, Rubber Sole, Glass Elevator, Organ Grinder, Tube Throat, Tractor Pull, Cartridge, Slap Back Alley, Long Coat Boom, Wide Load |
| LEAD (14) | Velvet Hammer, Whistle Stop, Red Siren, Hard Sync, Corner Store Chip, Duct Tape Solo, Candle Wax, Seven Strings, Fifth Floor, Night Nurse, Bent Antenna, Breadline Growl, Reed Section, Tape Flute |
| PAD (14) | Silk Robe Hour, Bathhouse Steam, Old Sampler Choir, Cold Harbour, Wide PWM, Sunday Organ Loft, Wavetable Fog, Swamp Phase, Glass Table, Closing Filter, Rising Damp, Worn Cassette, Suspended Fourth, Deep Freeze |
| KEYS (11) | Suitcase Tines, Reed Bite, Digital Ballad, Chapel Drawbars, Click Organ, Funk Clav, Rusty Harpsichord, Toy Piano Room, Vibes At Dusk, Felt Upright, Church Bells |
| POLY (10) | Saturday Chords, House Minor, Deep House Organ, Orchestra Hit, Factory Stab, Rave Siren Chord, Dub Chord, Sample Pack Jazz, Neon Pulse, Octave Strut |
| PLUCK (9) | Wet Pavement, Kalimba Tin, Nylon Corner, Koto Wire, Arcade Coin, Marimba Mile, Rubber Glove, Trance Ticket, Harp Ladder |
| BRASS (5) | Parade Float, Muted Corner, Compressed Horns, Cold War Fanfare, Slow French |
| STRING (5) | Machine Room, Rack Quartet, Solo Cello, Tape Ensemble, Pizz Section |
| SEQ (6) | Eighth Gate, Dice Roll, Saw Tooth Pump, Vowel Machine, Wave Stepper, Ratchet Bass |
| DRUM (4) | Trunk Kick, Crate Snare, Tin Hat, Synth Tom |
| FX (4) | Launch Riser, Laser Parking, Dying Battery, Night Wind |

## CPU

**Polyz is not a light plugin.** The 32-bit MPCs have small processors. To save CPU the MPC build has no oversampling,
updates modulation every 32 samples, uses a cheaper mode in the Ladder and Cascade filters, and has a **hard pool of 6
voices** on every MPC, including notes still releasing and unison voices. A patch that asks for 8 voices plays 6, and a
4-voice unison patch plays one note at a time.

These are **estimates, not readings from an MPC**. On a Windows PC, holding a 6-voice chord, the factory programs took
1.3 to 1.6 % of one core on average and 3.0 to 3.8 % for the heaviest (*KEYS Felt Upright*). By the usual rule of
thumb (a 32-bit MPC core is 15 to 25 times slower) that is about **20 to 40 % of one core on average and 45 to 95 % for
the heaviest**, and the worst moments of the heaviest sounds could reach all of it. 64-bit MPCs should have more room.
Use one heavy instance at a time on a 32-bit MPC.

If you hear crackles or the CPU meter climbs:

- turn off effects you don't need;
- prefer the **State Variable** filter, the cheapest one;
- switch off colour for oscillators you don't need under **Apply to**, or set Machine to **Off**;
- play fewer notes at once, and keep the audio buffer at 128 or higher.

## Build

    python tools/build_all.py

needs the MPC Plugin SDK 1.2 two folders up (or `MPC_SDK`), Pillow and NumPy. It builds native + arm32 + arm64, draws
the skin (`tools/make_skin.py`), runs the host simulator, the OSC page test and the preset report check. The result is
`build/GreasyCratez - VST - Polyz/`.

The sound engine is in `engine/`, the plugin in `src/Polyz.cpp`, the factory programs in `presets/factory_bank.py`
(`python presets/build_presets.py` writes `engine/FactoryPresets.h`). `tools/audit_bank.py` plays every program on the
built plugin and checks its level; `tools/bench.cpp` measures CPU on a computer. Parameter order, parameter id strings
and the plugin id `GcPm` never change: add new parameters at the end.

## Changes

- **1.6.2** (2026-12-20): first public release, under the name Polyz. 100 factory programs, six voices, oscillator
  colour, the Russian filter and the eleven-page panel.
- **1.6.1** (2026-12-20, not released): 6 voices on 32-bit MPCs (was 4).
- **1.6.0** (2026-12-19, not released): new factory bank, Init + 100 sounds. Fixed a rare full-volume burst when a note
  started with the Ladder or Cascade filter.
- **1.5.0 / 1.5.1** (2026-12-19, not released): the Russian filter and the new panel.
- **1.4.0** (2026-12-19, not released): oscillator colour.
- **1.0.0 to 1.3.0** (2026-12, not released): the MPC build, the OSC page that follows the model, preset knobs.

## Contact

Found a bug? Open an issue here with the plugin version, your MPC model and MPC OS version.
Anything else: [support@greasy.wtf](mailto:support@greasy.wtf). New releases and announcements:
[Discord](https://greasy.wtf/discord). Made something with it? We love being tagged:
[X @GreasyCratez](https://x.com/GreasyCratez) · [Instagram @greasy.wtf](https://instagram.com/greasy.wtf) ·
[Reddit u/GreasyCratez](https://www.reddit.com/user/GreasyCratez/),
or post it in #show-and-tell on [Discord](https://greasy.wtf/discord).
All GreasyCratez plugins: [greasy.wtf/cratez](https://greasy.wtf/cratez) and [mpcplug.com](https://mpcplug.com).
The plugins are free. [Leave a tip](https://ko-fi.com/greazy).

## Licence and credits

MIT (see [LICENSE](LICENSE)), Copyright (c) 2026 GreasyCratez: plugin code, sound engine, presets and artwork.

- Built on the MPC Plugin SDK framework by inMusic (MIT). Akai and inMusic do not test, review or support third-party
  plugins.
- The plate reverb follows the figure-eight tank topology in Jon Dattorro's paper "Effect Design, Part 1:
  Reverberator and Other Filters" (J. Audio Eng. Soc., 1997), written from the paper's description.
- Filter and oversampling methods from the published literature: zero-delay-feedback and topology-preserving forms (V.
  Zavalishin; the linearised method popularised by Teemu Voipio) and half-band filters after Valenzuela and
  Constantinides, with the coefficient formulas also used in Laurent de Soras' HIIR library (WTFPL).
- Pink noise filter by Paul Kellet (public domain).
- Font: Titillium Web (SIL Open Font License, `tools/fonts/OFL.txt`).
- No JUCE or other third-party library is used.
- Not affiliated with or endorsed by the maker of any synthesizer or sampler.
