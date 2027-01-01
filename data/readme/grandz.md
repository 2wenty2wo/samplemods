# GreasyCratez Grandz 0.1.0

![Grandz](docs/screenshots/grandz.png)

Standalone instrument • own skin • standard MIDI • version 0.1.0

An acoustic piano for Akai MPC standalones, built from physics. **Nothing in it is sampled**, so it is small, and every key answers
every speed without steps between recordings.

**What makes it a piano**

- **A felt hammer really hits the string.** Its flight, its weight and the hardness of its felt are worked out while it touches. Play
  harder and the note gets louder *and* brighter by itself, because the felt packs tighter and lets go sooner.
- **Stiff strings, two or three to a note.** Their overtones run sharp, the octaves are stretched, and every note falls fast at
  first and then lingers. The strings of a note are never quite in tune, so the sound moves.
- **A soundboard and the noises around it.** The blow in the wood, the key landing, the damper coming back.
- **Three pedals.** Half pedalling works, sostenuto holds only what was down, and with the dampers up the open strings answer.
- **Play a key again while it rings** and the hammer meets a string that is still moving, as on the real thing.

## Status (honest)

- **Tried on an MPC Key 61** (MPC OS 3.11.0.12). The voicing was set by measurement against published figures, not against recordings.
- **Measured on the PC** (2026-12-23): all 88 keys on the stretch curve to 0.1 cent; overtones on the stiff-string law to
  0.1 cent; softest to loudest 32 to 37 dB with Dynamics at 100 (published: about 33); hammer contact 5.5 to 2.9 ms at A1 and 3.5 to 1.7 ms at C4,
  shorter when louder; middle C is loudest 5 ms after the hammer and has 11, 20 and 26 overtones at a soft, middling and hard stroke; the first note after a load at full level; eighty loud keys into the pedal without overload; every knob
  changes the sound; random stress at 44.1, 48 and 96 kHz.
- **Where it differs from the figures**: the top two octaves have harder, shorter hammer blows; the lowest octaves fade more slowly at first and the
  highest faster; two keys (A4 and D5) still swell for about 80 ms at a middling stroke; dampers in the middle and top take up to 1.35 times as long.
- **What is our own estimate**: string lengths, decay and damper times, the level of every noise, and all pianos other than the
  concert grand. Toy Piano rings like metal bars. Glass Grand and Long Bass do not exist.
- The 64 programs were written from how the engine works and levelled by measurement: the loudest fifth of a second of a chord is at -17 dB, up to
  about 3 dB lower for a dozen punchy ones. Expect some to need tuning once heard.
- **CPU on the PC**: the first program with five keys about 1 % of one core, ten keys with the pedal about 2 %, a hundred keys a second with
  everything on about 7 %. The MPC's processor is several times slower, and no hardware figure is claimed. If it is too
  much, set Detail to Eco on KEYS.

## Pages

| Key | Page | What is on it |
|---|---|---|
| 1 | **PLAY** | The open piano: hammers strike, dampers lift. Tap or slide on the strings to play them; three pedals to touch. Piano A, Piano B, Morph, Hammer; Felt Strip, Resonance, Lid, Room |
| 1 again | **HAMMER** | Hammer, Weight, Strike Point, Bright Touch; Touch Curve, Dynamics, Softest, Human; Knock, Felt Tick, Key Thump, Key Up |
| 2 | **STRINGS** | Ring, Afterglow, High Ring, Uneven; Detune, Beating, Stiffness, Serial No.; Bass Bite, Clang, Bass Length, Loose Bridge |
| 2 again | **BODY** | Board, Board Size, Board Damp, Diffusion; Lid, Mic Distance, Side, Width; Key Spread, Tilt, Bass Keys, Treble Keys |
| 3 | **PEDALS** | Sustain, Sostenuto, Soft Pedal, Pedal Noise; Release, Damper Tone, Dampers, Bass Linger; the open strings |
| 3 again | **PREPARE** | Felt Strip, Mute, Tack, Paper; E-Bow, E-Bow Tone, Harmonic, On Keys |
| 4 | **KEYS** | Transpose, Fine Tune, Stretch, Temperament; Root, Bend, Mod Wheel, Aftertouch; Tap Length, Tap Force, Detail |
| 5 | **COLOUR** | Bass, Middle, Treble, Warmth; Old Tape, Wow, Hiss, Squeeze; Chorus |
| 6 | **SPACE** | Echo (in time with the MPC), Room, Room Kind, Room Walls, Out Width, Volume |

Every page is laid out in vertical columns of four for the Q-Links.

## Playing it

- **Ten pianos**: Concert Grand, Studio Grand, Baby Grand, Tall Upright, Parlour, Felt Upright, Barroom, Toy Piano, Glass Grand, Long Bass.
  **Morph** goes from Piano A to Piano B, and everything between is a piano too.
- **Hammer** is the biggest tone control: new soft felt to the left, old hard felt to the right.
- On the strings, further from the hammers is harder. The screen shows C2 to C7; the keys play all 88.
- **Sustain**, **sostenuto** and **soft** pedals work from MIDI (CC 64, 66, 67), with half pedal on 64 and 67.
- **E-Bow** keeps a held key ringing. Pressing a key harder brings it in, or whatever Aftertouch is set to.
- **Serial No.** gives you another piano from the same workshop: other small faults, same model.

## Not in this version

No MPE, no user samples, no desktop (MPC software) layout of its own (the desktop shows the touch pages), no hardware-controller CC
map. The touch strings cannot tell when a finger lifts, so touching the very same spot twice may not play again; Tap Length decides how
long the key stays down.

## Install

Copy the folder `GreasyCratez - VST - Grandz` into a `VST2 Plugins` folder on a drive of your MPC. The MPC needs MPC OS
3.10.1 or later, and External plugins switched on: Preferences → Enhancements (Beta) → Enable Enhancements and External
Plugin Support. It is an instrument, so it does not run on the MPC Sample.

## Building

`python tools/build_all.py` from this folder (inside the MPC Plugin SDK at `plugins/Grandz`): parameter contract, factory
bank, engine probe, native build, skin, logo check, tile, arm32 + arm64, host simulator, preset report, previews, zip.
The plates in `tools/chassis/` are baked art (Blender 5.x): `python tools/panel_paint.py`, then
`blender -b -P tools/render_plates.py -- --all` and `-- --piano`, then `python tools/render_plates.py`. The normal build never runs Blender.

All DSP is our own; no code or samples from anyone else. The voicing follows figures from published acoustics research on the piano.

## Changes

- **0.1.0** (2026-12-25): first public release.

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

MIT, Copyright (c) 2026 GreasyCratez. Fonts: Barlow, Barlow Semi Condensed and Titillium Web (SIL Open Font License, see
`tools/fonts/`).
