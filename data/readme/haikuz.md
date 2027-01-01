# GreasyCratez Haikuz 0.1.0

![Haikuz](docs/screenshots/haikuz.png)

Standalone instrument • own skin • standard MIDI

A Japanese poetry synthesizer for Akai MPC standalones, in the manner of the recital trainers of the 1980s and 90s: a beige
case, a red display, small flat sliders and two rows of round keys. **Seventeen small-memory tones** (koto, shamisen,
shakuhachi, sho, chorus and more) and **fifteen drums**, **eight Japanese scales** with their own tuning, shake, slide and
trill, automatic chords, and a sequencer that is a haiku: **three lines of 5, 7 and 5 syllables** with a breath after each.

The engine, tones, verses, 40 programs and panel are our own. Nothing is sampled.

## Status (honest)

- **Tested on an MPC Key 61.**
- **Checked on the PC** (2026-12-28): engine probe (every tone in tune and within 1 dB of the others, scales, both
  tunings, chords, trill, slide, poem timing and its place in the song, the verse writer, all 31 keys on the screen, every
  sound knob changes the sound, random stress run at 44.1 / 48 / 96 kHz, every program finite and silent after release),
  SDK validator, host simulator, preset report, native + arm32 + arm64 builds, every page looked at, every Q-Link turned.
- The programs were levelled by measurement.
- CPU on the PC: twelve voices with effects take 2 to 4 % of one core. The MPC is many times slower; no hardware figure is
  claimed. If the CPU meter climbs, lower **Voices** (PLAY) or switch **Tone 2** off (SOUND).

## Pages

| Key | Page | What is on it |
|---|---|---|
| 1 | **HAIKUZ** | Tone, Ring, Bright, Volume; Shake, Slide Up, Trill; Key, Scale, Tuning, Keys; Poem, Rate, Auto Chord, Hall |
| 2 | **SOUND** | Attack, Strike, Touch; Body, Grain, Wear, Spread; a filter with a sweep; a second tone |
| 3 | **PLAY** | Voices, glide, bend, octave; how Shake, Slide, Trill and chords behave; wheel and pressure |
| 4 | **POEM** | The poem on the display; gate, swing, line order, Muse, Human, Accent, Verse |
| 5 | **LINE I / II / III** | Press again for the next line. Its syllables, and its own tone, shift, cut and breath |
| 6 | **SPACE** | Echo, hall, ensemble, the small speaker, low, high, width |

Every page is laid out in vertical columns of four for the Q-Links. The round keys play by touch on pages 1, 2, 3 and 6.

## Playing it

- **Write a poem:** set **Poem** to *With MPC*, press Play, then turn **Verse** (POEM page). Each of the 99 numbers writes a new poem.
- **By Key** plays the poem from the key you hold, in that key's pitch.
- **Cut** ends a line the way a cutting word does: a drum, a bell, a clapper, a slide, a trill, a shake or an octave.
- **Keys:** *White Keys* puts the scale on the white keys, so there are no wrong notes. *Snap* moves wrong notes to the nearest right one.
- **Key** uses the old numbers of the trade: 1 is A, 4 is C. W keys lie below 1.
- **Tuning** *Shigin* has the low second and sixth measured on the old machines. Choose *Equal* to play with other instruments.
- **Drums** is the last Tone: fifteen drums from C1 upwards.
- A tapped key cannot tell when your finger leaves. **Touch Hold** (PLAY) sets how long it sounds.

## Not in this version

No MPE. No record and playback of your own playing: the MPC does that. No desktop layout of its own (the desktop shows the
touch pages).

## Install

Copy the folder `GreasyCratez - VST - Haikuz` into a `VST2 Plugins` folder on a drive of your MPC. The MPC needs
MPC OS 3.10.1 or later, and External plugins switched on: Preferences → Enhancements (Beta) → Enable Enhancements and
External Plugin Support. It is an instrument, so it does not run on the MPC Sample.

## Building

`python tools/build_all.py` from this folder (inside the MPC Plugin SDK at `plugins/Haikuz`). The panel plates in
`tools/chassis/` are baked art: `python tools/panel_paint.py`, then `blender -b -P tools/render_plates.py -- --page <PAGE>`
for each page and `-- --caps` (Blender 5.x); the normal build never runs Blender.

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

MIT, Copyright (c) 2026 GreasyCratez. Fonts: Titillium Web, Barlow Semi Condensed and a small subset of Noto Sans CJK, all
under the SIL Open Font License 1.1 (see `tools/fonts/`).
