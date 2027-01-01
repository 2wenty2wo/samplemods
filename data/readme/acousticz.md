# GreasyCratez Acousticz 0.2.0

![Acousticz](docs/screenshots/acousticz.png)

An acoustic guitar you play by chords, for Akai MPC standalones. One pad is a whole strumming hand. Fourteen bodies, from Dreadnought,
Jumbo and Classical to Banjo, Resonator, Oil Drum, Glass, Tea Kettle and Icebox; steel, bronze, nylon, gut, flatwound, silk and piano wire; six or
twelve strings; ten tunings, capo, slide bar; a small room. Forty programs.

## Playing the keyboard by hand

The four **KEYS** buttons at the top of PLAY say what a key is. They are touch buttons (no Q-Link), saved with the project, and choosing another
program leaves them alone. With CHORD, STRINGS or NOTES no pattern or song runs: a key sounds at once, and every key plays.

| KEYS | What a key does |
|---|---|
| PADS | the sixteen pads below, repeated over the keyboard: chords that start the strumming or picking pattern, single strokes, single notes. This is how it always worked, and how it starts |
| CHORD | the chord in the box beside the buttons, with **this key as its root**, moving up the neck as you go up. E2 to C5 play exactly at their pitch; beyond that they move by octaves. Touch the box to choose the chord, or tap a chord pad on the screen to use its kind. *In Key* gives each key the chord that belongs to Key and Scale (HAND page) |
| STRINGS | the keys are the strings of one chord. **From C3 up**: C D E F G A are the six strings, low to high; a black key between two of them plays both; Bb strums up, B strums down. Each octave higher is the same chord further up the neck. **Below C3**, C to G choose chords 1 to 8 (and pluck its bass note), G# and A are the two low strings, Bb and B strokes |
| NOTES | every key is its own note |

Notes are named as on the MPC (note 36 = C2, note 48 = C3). A sustain pedal holds what you play in these three modes; so does **Hold** on the HAND page.

## Playing it on an MPC

Load the plugin on a track, open a pad or keyboard screen, and hold **one** pad:

| Notes (from C2, note 36) | What they do |
|---|---|
| 1 to 8 | the eight chords. Hold one: the strumming hand keeps going, in time with the MPC |
| 9, 10 | one down stroke, one up stroke of the chord you last chose |
| 11, 12 | a muted chuck, the bass note |
| 13 to 16 | single strings of the chord |

The same sixteen repeat all over the keyboard. **Play** chooses what a held chord does: *Strum* (one stroke), *Pattern* (the STRUM page),
*Picking* (the PICK page), *Notes* (an ordinary polyphonic instrument), *Lead* (one line with hammer-ons and vibrato).
**Keys** can also read real chords you play, or give every white key a chord of the scale.

The strumming hand has sixteen steps: Down, Up, Chuck, Bass, Pinch, each with an accent. Turn **Strumming** for a ready pattern, then
change any step. The picking hand is a six-string tab grid. The **Song** lane changes the chords for you, so one held pad is a whole song.
PLAY has eight chord pads and the strings, drawn near life size on a 7 inch MPC (49 mm from low E to high E), and nothing else: hold a chord
with one hand and brush the strings with the other. Press the same function key again for KNOBS. The Q-Links do the same sixteen things on both pages.

## Status (honest)

- **0.2.1** (2026-12-25). Tested on an MPC Key 61 with MPC OS 3.11. Not tried on a 64-bit (Gen2) MPC.
- The programs were written from how the engine works and levelled by measurement.
- Tests (`tests/`): single notes within 1 cent from E2 to E5, strums on the beat at any block size, silence after loading, every program sounds, stays in range and ends, random use at 44.1 / 48 / 96 kHz with blocks of 1 to 512, no memory allocation while playing. Host simulator: no failures.
- CPU on the PC, one core: about 2 % typical. An MPC is several times slower; no CPU figure has been taken on the hardware.


## Good to know

- **Instrument.** It does not run on the MPC Sample.
- No MPE: the strumming hand decides what each string does.
- Keep the MPC's own Arpeggiator and Note Repeat off: the plugin has its own patterns.

## Where the sound comes from

Everything is written for this family (MIT). No samples, no captured impulses, no code copied. What we read to get there:

- strings: the digital waveguide literature from CCRMA ([RealSimple](https://ccrma.stanford.edu/realsimple/faust_strings/)) and Faust's [physmodels](https://faustlibraries.grame.fr/libs/physmodels) library
- guitar bodies: [mode coupling in the guitar](https://www.ioa.org.uk/system/files/publications/BE%20RICHARDSON%20INVESTIGATIONS%20OF%20MODE%20COUPLING%20IN%20THE%20GUITAR.pdf) (Richardson) and UNSW's [guitar acoustics pages](https://www.phys.unsw.edu.au/music/guitaracoustics/modes.html)

## Install

Copy the folder `GreasyCratez - VST - Acousticz` into the `VST2 Plugins` folder of a drive in your MPC. Needs MPC OS 3.10.1 or later and
Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support. 

## Build

`python tools/build_all.py` inside the MPC Plugin SDK 1.2 (`<sdk>/plugins/Acousticz`): tests, both ARM builds, skin, host simulator, previews, zip.
The `gz_*` files are shared by Acousticz, Electricz and Ampz. MIT, copyright 2026 GreasyCratez. Fonts: Barlow and Titillium Web (OFL).

## Changes

- **0.2.1** (2026-12-25): the chord list of the KEYS buttons shows its names on screen again (it was blank). Sound and saved projects are unchanged.
- **0.2.0** (2026-12-23): first public release; adds the KEYS buttons for playing by hand (CHORD, STRINGS, NOTES).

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

MIT, Copyright (c) 2026 GreasyCratez. Fonts: Barlow Semi Condensed and Titillium Web (SIL Open Font License, see
`tools/fonts/`).
