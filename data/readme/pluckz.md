# Pluckz — World Plucked Strings for Akai MPC

![Pluckz](docs/screenshots/pluckz.png)

**Manufacturer:** GreasyCratez  
**Kind:** Instrument (`0 in / 2 out`, MPE enabled)  
**UID:** `Plkz`  
**Version:** `0.2.1`  
**License:** MIT (see below)

**Pluckz** is a physically modelled world plucked-strings instrument for Akai MPC standalone hardware (no samples). It brings **twelve acoustic plucked instruments** from East Asia, South Asia, the Middle East, the Mediterranean, West Africa, the Andes, and Eastern Europe into one playable MPC instrument with curved buzzing bridges (*jawari* / *sawari*), drum-skin slap, 13 sympathetic *taraf* strings, *chikari* / *tanpura* drones, 16 world scales & microtonal maqams, idiomatic tremolo rolls, glissandos, touch-screen strings, and full MPE expression.

## Twelve Instruments

1. **Koto** (Japan) — 13-string paulownia zither, silk tone, *oshide* pitch bends
2. **Shamisen** (Japan) — 3-string taut drum-skin lute, *bachi* skin slap & *sawari* buzz
3. **Guzheng** (China) — 21-string bridged zither, crystal *guazou* glissandos & *yaozhi* tremolo
4. **Pipa** (China) — 4-string pear lute, crisp snap & 5-finger *lunzhi* roll
5. **Oud** (Middle East) — fretless ribbed-bowl lute, warm rosettes & quarter-tone maqam slides
6. **Bouzouki** (Greece) — 4-course octave steel bowl lute, bright shimmer & tremolo
7. **Sitar** (India) — playable gourd lute with curved *jawari* bridge, *meend* bends, *chikari* drone & 13 *taraf* sympathetic strings
8. **Sarod** (India) — fretless steel-fingerboard goatskin lute, singing slides & *taraf* resonance
9. **Kora** (West Africa) — 21-string calabash harp-lute, warm gourd thump & cascades
10. **Saz / Bağlama** (Turkey) — long-neck Anatolian lute, octave steel courses & microtones
11. **Charango** (Andes) — 5-course compact bowl lute, sparkling re-entrant strums
12. **Balalaika** (Russia) — 3-string triangular spruce lute, crisp wood & rapid tremolo

## Pages & Vertical Q-Links (6 Function Keys)

Every page is laid out in vertical Q-Link columns of four (top to bottom):

- **F1 — `PLAY` / `KNOBS` / `MPE`:** Brush/drag across 8 live vibrating strings over a close-up of the chosen instrument (all twelve have their own), tap 8 left pads (scale degrees I–VI + `CHIKARI` drone + `GLISS` cascade), pick the scale in the header, switch the keys' mode (`NOTES`, `SCALE`, `GLISS`, `CHORD`), or press F1 again for the 16 primary Q-Link knobs (which remain active while `PLAY` is open). Tap the **MPE** button to configure MPE zone/channels/bend range.
- **F2 — `INSTR`:** portrait of the instrument, twelve instrument buttons, and `Instrument`, `Strings`, `Courses`, and `Pick Style`.
- **F3 — `STRINGS` / `BRIDGE`:** String materials (Silk, Tetoron, Gut, Nylon, Steel, Bronze, Sitar Wire, Brass), doubled/octave courses, pluck edge/place/noise, tension bloom, palm mute; *jawari*/*sawari* bridge buzz, drum-skin slap, nail click, *meend* bend range/glide (only from a key that is still held)/scoop, microtonal blend, and vibrato.
- **F4 — `TARAF`:** 13 sympathetic strings tuned to `Key` + `Scale` (16 scales including Hirajoshi, In-sen, Kumoi, D Pentatonic, Ragas Yaman/Bhairav/Kafi/Bhupali, and microtonal Maqams Hijaz/Bayati/Rast/Saba) + 3-string Chikari/Tanpura drone.
- **F5 — `PLAYING`:** 5 idiomatic tremolo styles (*Lunzhi*, *Yaozhi*, *Rash*, *Bouzouki*, *Jhala*) in Off/Auto/Press/Hold modes, 4-direction scale glissando, humanize, transpose, and mod wheel routing.
- **F6 — `BODY` / `SPACE`:** 12 eight-mode resonant acoustic body models with 3D body portrait, mic placement, low/high EQ, warmth, air, stereo ambient echo, and 4-line FDN temple hall.

## MPE Expression

Pluckz supports MPE with fixed expressive mapping:
- **Per-note Pitch Bend:** continuous *meend* (up to ±12 st), *oshide* bends, and fretless slides per note.
- **Per-note Pressure:** drives Tremolo/Roll (`Trem Mode = Press`) and dynamic *jawari* buzz.
- **Per-note Slide (CC74):** sweeps pluck position continuously from warm neck to crisp bridge.

Turn MPE on for the track in the MPC's MPE settings (or open Pluckz's **MPE** sub-page via its top-right MPE button).

## Installation & Compatibility

- Copy `GreasyCratez - VST - Pluckz/` into the `VST2 Plugins` folder on your MPC drive.
- Requires **MPC OS 3.10.1 or later** with **Preferences → Enhancements (Beta) → Enable Enhancements** and **External Plugin Support** turned on.
- **Instruments do not run on the MPC Sample** (effects only).
- Find Pluckz in **Sounds → Plugins** (its Sounds mode tile shows the instrument artwork with `PLUCKZ` and the MPC's MPE badge; Main mode Track Edit shows the matching round crimson-and-rosewood icon).

## How real is it (0.2.0)

Each note is played on the string it would be played on: the table in `tools/instruments.py` holds every instrument's tuning, string length, gauge, winding and material. Stiffness, losses and pluck follow from that by formula, so the tone changes along the neck and from string to string. **Strings** at the instrument's own setting uses its real mixed set (bronze basses on the sitar, nylon E strings on the balalaika); any other choice restrings it completely.

- Choosing an instrument also sets its strings, courses, plectrum, pick place, buzz, skin, click and release. **Sustain 58, Stiffness 22, Age 24, Microtone 100** are the real instrument.
- **Octave Pair** follows the real courses: only the low pairs of the bouzouki are in octaves, the saz has a low string beside its highest.
- The same key again plucks the same string again. Koto, guzheng, kora and sitar ring on after a key is let go; the fretted lutes stop.
- Jawari Buzz at 0 is a flat bridge, no buzz at all.
- Not modelled: strings cutting each other off when two notes would need the same string, fret noise, and the buzz of the koto's bridges.
- Body resonances are estimates guided by published figures (koto: air 85 Hz, first plate mode 100 Hz), **not measurements of particular instruments, and the sound has not been compared with recordings yet**.

## Status & Verification

- Tuning test (`tests/lab.cpp`, `tests/analyse.py`): twelve instruments, four notes each over the whole range, all within 6 cents at 44.1 and 48 kHz.
- Changing a program while notes ring does not click.
- Tested on an MPC Key 61 (MPC OS 3.11.0.12). CPU on the MPC is not measured.

## Changes

- **0.2.1**: factory preset volumes evened out, so this plugin matches the other GreasyCratez instruments. Saved projects keep their volume. Tested on the MPC Key 61 (MPC OS 3.11.0.12).
- **0.2.0** (2026-12-28): first public release.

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

MIT, Copyright (c) 2026 GreasyCratez. See [LICENSE](LICENSE). Fonts are SIL Open Font License (OFL).
