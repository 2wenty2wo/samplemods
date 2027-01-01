# GreasyCratez Flutez 0.3.0

![Flutez](docs/screenshots/flutez.png)

Physical-modelling flute instrument for Akai MPC standalone hardware, sister to **Saxz**.

Seven distinct acoustic flutes from one modelled air-jet waveguide engine:
- **Concert Flute** — open silver cylindrical bore, full even + odd harmonics, silver key clacks
- **Alto Flute** — wide-bore silver cylinder in G, darker velvety low-register formants
- **Pan Flute** — stopped (closed-bottom) quarter-wave cane pipes, odd harmonics only, rim chuff and sympathetic neighbour-pipe bleed
- **Shakuhachi** — thick root-end bamboo with *utaguchi* notch, deep **Meri / Kari** pitch-and-timbre tilt, raw *muraiki* breath bursts
- **Bansuri** — thin-walled Indian bamboo transverse flute, warm woody fundamental and smooth **meend** glides
- **Ney** — oblique end-blown cane reed flute, ghostly whispered *dem* low register to vocal/reedy overblow harmonics
- **Tin Whistle** — fixed fipple/duct windway, crisp percussive **chiff**, bright glassy tone, Irish **Cut / Tap / Roll** ornaments

## Pages (6 function keys, vertical Q-Link columns)

1. **PLAY** / **KNOBS** (+ **MPE** sub-tab): PLAY is a flute you can play.
   - **Holes**: touch one and it sounds, slide to slur to the next, higher up is harder breath, wiggle for finger vibrato, let go and it stops. The note is written under each hole. Notes from the keys and pads light the same holes; a note outside the scale lights the two it lies between.
   - **Mouth**: sets the tone. Up is brighter, down is darker (Angle), right jumps to the next register (Overblow). It stays where you leave it.
   - **Key, Scale, Octave** of the holes: tap the arrows. "Flute's Own" gives each flute its own scale. Programs leave these three alone.
   - Seven flute buttons, Solo / Legato / Poly. KNOBS has the sixteen main controls.
2. **JET** / **BORE**: embouchure, *meri/kari*, harmonic focus, whisper, air tone, breath burst, open↔stopped bore morph, material override, key clack, pan bleed.
3. **PLAYER** / **KEYS**: attack/tongue/chiff/scoop, ADSR/fall, musical ornaments (`Cut`, `Tap`, `Roll`, `Meend`, `Kari Flick`, `Pan Brush`, `Trill`), vibrato & flutter tongue, ensemble (1–4 players), MPE & sing-growl.
4. **COLOR**: preamp warmth, EQ, 3-band grit, squeeze, wah, vowel talk filter.
5. **MOTION**: tremolo, chorus/ensemble, phaser, tempo sync.
6. **LO-FI** / **SPACE**: tape/record/sampler lo-fi, tempo echo, acoustic room/hall reverb, output & width.

## MPE

Full MPE support with fixed wind roles:
- **Per-note Pitch Bend**
- **Press** → Breath pressure
- **Slide** → Embouchure Angle (*Meri* ↔ *Kari*)
- Without MPE, aftertouch adds breath; pressure of one pad moves only that pad's note.

## Wind controllers, pedals and ornaments

- **Breath controller (CC 2)**: once it has moved, it is the breath: silent at 0, full at the top. "Reset All Controllers" (CC 121) gives the breath back to key velocity.
- **Expression pedal (CC 11)** scales the breath, so softer is also darker.
- **Ornaments** play notes of the Key and Scale set on PLAY. Depth up to 66 takes the next note of the scale, above that the one after it. **Trill** goes on while the key is held; Speed sets how fast.

## Installing on MPC Standalone

Requires **MPC OS 3.10.1 or later** with External Plugins enabled (**Preferences → Enhancements (Beta) → Enable Enhancements** and **External Plugin Support**). Does not run on the MPC Sample (effects only).

Copy `build/GreasyCratez - VST - Flutez/` into the `VST2 Plugins` folder on an MPC drive (or install over the network in developer mode). Find it under **Sounds → Plugins**.

## Status

Tested on an MPC Key 61 (MPC OS 3.11.0.12).

- **Tone per note**: the harmonics of the concert flute follow real recordings (a public CC0 orchestral set) from C4 to C7: rich low notes, nearly pure high ones. The other six flutes have no recordings behind them; they are set from what is known about those instruments.
- **Breath changes the tone**, not only the level: soft is round, hard is edgy.
- Breath controller, expression pedal, pressure per pad, trill and ornaments in key. Silver Concert plays one note at a time (Legato); Voices has Poly for chords.
- All 434 tested notes sound the right note. If the MPC does not report that a finger has lifted, a touched note ends 1.5 s after the last movement.
- MPC CPU is not measured. On a PC: about 1.6 % of a core for one player, 3.1 % for four.

## Changes

- **0.3.0** (2026-12-28): first public release.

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

MIT, Copyright (c) 2026 GreasyCratez. See [LICENSE](LICENSE). Waveguide methods from published acoustic research (McIntyre, Schumacher & Woodhouse 1983; Fletcher & Rossing; J. O. Smith); the DSP code and 3D models are our own. Fonts are SIL Open Font License (OFL).
