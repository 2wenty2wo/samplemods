# GreasyCratez Harpz 0.1.1

![Harpz](docs/screenshots/harpz.png)

Standalone instrument • own skin • standard MIDI • version 0.1.1, 23 December 2026

A harp for Akai MPC standalones, built from physics. **Nothing in it is sampled.** Every string is worked out partial by
partial from published measurements of real harp strings: how long and thick each one is, what it is made of, how fast
each overtone dies and why. A finger or a nail plucks it anywhere from the soundboard to the middle.

**What makes it a harp and not a plucked synth**

- **The strings meet the soundboard at an angle.** Their changing tension pulls the board as well, and that adds
  overtones at twice and at sums of the string's own. Hard notes shine, soft notes stay round. That is **Shine**.
- **Nobody damps the other strings.** 47 open strings answer what you play. That is **Halo**, and it follows the tuning.
- **It is played by hand.** Run a finger across 22 strings on the first page. C is red and F is blue, as on every harp.
  Up and down is where along the string you pluck.
- **It has pedals.** Seven of them, one for each letter, flat, natural or sharp. Or choose one of 15 scales: Harpz then
  sets every string the way a harpist would, with two strings on one note where the scale is short. That is the classic
  glissando. Move a pedal while a string rings and the string slides.

## Status (honest)

- **0.1.1, first public release** (2026-12-23). Tested on an MPC Key 61 with MPC OS 3.11. Not tried on a 64-bit (Gen2) MPC.
- **Built and tested on the PC** (2026-12-23): in tune across eight materials from E1 to A6; high partials die before low
  ones, by the published loss law; the tension partials grow with force; harmonics sound an octave up; nothing folds back
  above -48 dB even at the harshest setting; 15 scales on 12 roots contain every note of the scale, none beside it, and strings never cross; runs,
  whispers, cascades, rolls and the touch strings play the right number of strings; fast runs over every
  program never cut off a string that can still be heard; every knob changes the sound; all 50
  programs are finite, bounded, balanced and fall silent; a random stress run at 44.1 / 48 / 96 kHz; SDK validator, host
  simulator, preset report and logo check.
- **What is measured and what is ours.** From published work: string sizes from A2 up, air and bending losses, the first
  body resonances of the Concert and Celtic harps, the angle of the strings, where harpists pluck. Our own estimates: the
  wound bass strings, bronze, steel, silk and glass, how much the soundboard takes from each string, how sharp the body
  resonances are, and the other six harps.
- The 50 programs were written from how the engine works and **levelled by measurement**: -19 dB RMS for a held chord
  where the peaks allow it (at most 0.78). A plucked chord is mostly attack, so the driest programs sit lower. `python tools/build_all.py --wav` writes one WAV per program to `build/demo/`.
- CPU on the PC: the first program with five keys under 1.5 % of one core; four glissandos of 60 strings a second with
  everything on, 3 to 9 %. The MPC's processor is several times slower and no hardware figure is claimed.

## Pages

| Key | Page | What is on it |
|---|---|---|
| 1 | **PLAY** | The harp: 22 strings to touch, seven pedals, and Tuning, Root, Pluck and Harp in the header. The Q-Links are the knobs of the next page |
| 1 again | **KNOBS** | PLUCK: Finger, Place, Technique, Touch Tone. STRING: Ring, Halo, Shine, Let Ring. GLISSANDO: Key Play, Run Speed, Run Length, Chord Roll. AIR: Wind, Echo, Hall, Volume |
| 2 | **STRINGS** | Material (concert set, gut, nylon, carbon, bronze, steel, silk, glass), Gauge, Stiffness, Age; Finger Noise, Pluck Angle, Pitch Glide, Buzz; Touch Curve, Dynamics, Place By Touch, Human; Beating, Bloom, Vibrato, Endless |
| 3 | **HARP** | Eight harps, Body, Size, Tight; String Angle, Knock, Bass, Treble; the Halo's ring, tone and width; the Wind's gusts, height and strings |
| 4 | **GLISS** | Runs: speed, length, curve, end, swell, sync, key up; chord roll and order; whisper; where PLAY's strings start; another technique for hard notes |
| 5 | **TUNING** | Scale, Root, Keys, Fine Tune; the seven pedals; Transpose, Bend, Mod Wheel, Pedal Slide |
| 6 | **SPACE** | Chorus, Echo (in time with the MPC), Hall, Warmth, String Spread, Width, Volume |

Every page is laid out in vertical columns of four for the Q-Links.

## Playing it

- **Place** is the biggest tone control. In the middle the string is round and hollow, near the board it is bright and thin.
- **Technique**: Fingertip, Near Board, Harmonic (an octave up), Twelfth, Fingernail, Damped, Xylophone, Thunder (bass strings
  that hit each other) and Pedal Buzz.
- **Key Play** turns one key into a glissando: Run Up, Run Down, or Run To Key, which falls into the note you play.
  **Whisper** goes back and forth between the held strings. **Cascade** carries a held chord through the octaves.
- **Keys** on TUNING, set to Harp: the white keys are the seven strings of each octave in your scale, so nothing you play
  is wrong. Black keys are the harmonics of the string to their left.
- **Wind** plays the open strings by itself while you hold a key.
- **Let Ring** at 100 never damps a string, like a real harp. At 0 your hand is on the string as soon as you let go.
- Sustain pedal, pitch bend and mod wheel work as usual. The mod wheel can hold Vibrato, Place, Wind, Halo or Buzz.

## Not in this version

No MPE, no user samples (nothing here is sampled), no desktop (MPC software) layout of its own (the desktop shows the touch
pages), no hardware-controller CC map. The touch strings cannot tell when a finger lifts, so touching the very same spot
twice may not pluck again.

## Install

Copy the folder `GreasyCratez - VST - Harpz` into a `VST2 Plugins` folder on a drive of your MPC. The MPC needs MPC OS
3.10.1 or later, and External plugins switched on: Preferences → Enhancements (Beta) → Enable Enhancements and External
Plugin Support. It is an instrument, so it does not run on the MPC Sample.

## Building

`python tools/build_all.py` from this folder (inside the MPC Plugin SDK at `plugins/Harpz`): parameter contract, factory
bank, engine probe, native build, skin, logo check, tile, arm32 + arm64, host simulator, preset report, previews, zip.
The plates in `tools/chassis/` are baked art (Blender 5.x): `python tools/panel_paint.py`, then
`blender -b -P tools/render_plates.py -- --all`. The normal build never runs Blender.

All DSP is our own; no code, tables of sound or samples from anyone else. String sizes and loss figures come from
J. Woodhouse and N. Lynch-Aird, "Choosing strings for plucked musical instruments", Acta Acustica 105 (2019), CC BY 4.0.

## Changes

- **0.1.1** (2026-12-23): the first note after a load no longer fades in; it now starts at its full level.
  The programs were levelled again with that attack in view: 35 of the 50 programs are quieter, by up to 4.7 dB, so hard playing runs into the limiter far less. The knobs are the same.
- **0.1.0** (2026-12-23): first version.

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

MIT, Copyright (c) 2026 GreasyCratez. Fonts: Barlow Semi Condensed, Montserrat and Titillium Web (SIL Open Font License, see
`tools/fonts/`).
