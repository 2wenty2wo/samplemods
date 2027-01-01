# GreasyCratez Malletz 0.1.1

![Malletz](docs/screenshots/malletz.png)

Standalone instrument • own skin • MPE • version 0.1.1, 23 December 2026

A mallet synthesizer for Akai MPC standalones: marimba, xylophone, vibraphone, balafon, log drum, bamboo, glockenspiel, celeste,
kalimba, music box, steel pan, gong chime, tubular bell, glass and stone. Nothing is sampled. Every note is a bar that vibrates, and
a mallet that pushes it for a few thousandths of a second.

**Any bar can turn into any other.** Pick Bar A and Bar B and turn **Morph**: the bar itself changes, so half way is one
instrument nobody has built, not two playing at once. Morph can follow your touch or the keyboard.

**Real rolls.** Hold a key or a chord and press into the keys: two hands roll it, faster and louder the harder you press. Every stroke lands
on a bar that is still moving, so no two are alike.

**Weave.** Hold a chord and two players share it, each filling the steps the other leaves out, the way village xylophone music is played.

**The bars are on the screen.** Tap them, or slide across for a run. The middle of a bar is round, its ends are thin.

## Status (honest)

- **Tested on an MPC Key 61 (MPC OS 3.11.0.12).** The figures below were measured on a PC on 23 December 2026.
- **Engine probe:** all fifteen bars in tune within 2 cents from C3 to C6; a harder mallet is always brighter while the loudness
  stays the same within 1 dB; the bow holds a level note for as long as the key is down; the buzz speaks when played hard and not when
  played softly; rolls and Weave play the right number of strokes, in time with the song to 0.4 ms; MPE bends each note by itself; the
  screen's bars strike, slide and re-strike; turning a knob on a ringing chord does not click; every knob changes the sound; a random
  stress run at 44.1 / 48 / 96 kHz stays finite and bounded. The same probe passes under the address and undefined-behaviour
  sanitizers on Linux.
- **SDK checks:** validator 0 errors / 0 warnings, host simulator 29 passed / 0 warnings / 0 failures (MPE included), preset report PASS,
  logo check PASS, arm32 + arm64 builds, page previews 0 problems, all eight pages looked at in the desktop editor's snapshots.
- **The 66 programs** were written from how the engine works and levelled by measurement (-19 dB RMS for a held chord where peaks allow,
  peaks about 0.70 at most). Expect some to want tuning to taste.
- **What is estimated:** the overtone ratios of marimba, xylophone, vibraphone and free bars are published acoustics. Ring times, the
  other bars and the village tunings are our own estimates.
- **CPU on the PC:** the first program with four keys 0.5 to 0.8 % of one core on a quiet PC, the heaviest setting tried (24 bowed, buzzing, rolling bars and
  every effect) 3.5 to 5.1 %; up to 13 % while the PC was busy with other work. The MPC's processor is several times slower and no hardware figure is claimed.
- Worth watching on an MPC: the pictures of the bars unpack to 13 MB. They are changed at most twelve times a second, and not at all
  for two seconds after a load.

## Pages

| Key | Page | What is on it |
|---|---|---|
| 1 | **PLAY** | The bars. Bar A, Bar B, Morph, Mallet (yarn to brass); Strike Point, Ring, Motor, Room |
| 2 | **BAR** | OVERTONES: level, ring, tuning, Dead Stroke. MALLET: weight, stick, how much touch hardens it, level. MORPH by touch and by key, Human, point by touch. BOW: amount, swell, grit, edge |
| 2 again | **TUBE** | The tuned tube under each bar; the buzzing membrane; the wooden box and the rattle; the motor's speed, sync and fans |
| 3 | **ROLL** | Off, Press or Hold; Hands, Ripple, Together, Rain or Bounce; speed or tempo; swell, looseness; Flam, Ripple, Hand Damp, Release; Touch Curve, Dynamics, Mod Wheel, Bend |
| 4 | **WEAVE** | Twelve patterns, rate, octaves; the partner's part, voice, shift and drift; swing, accent, rests, latch; level, mallet and place on the stage |
| 5 | **KEYS** | Equal, Just, Seven Equal, Slendro, Pelog and Mbira tunings; key, transpose; Age, Serial No., Key Spread, the screen's octave; Halo, a soft pad behind the bars |
| 6 | **COLOUR** | Drive, tone, Squeeze; chorus (five kinds); lo-fi: tape and an old sampler |
| 6 again | **SPACE** | Echo in time with the MPC, room, volume, width |

Every page is laid out in vertical columns of four for the Q-Links. Brass tabs mark the tubes, the motor and the second player.

## Playing it

- **Mallet** is the first knob to reach for: yarn is all wood and air, brass is all edge. Hard playing hardens it (BAR, Touch).
- **Roll** starts on Press. A light press starts the roll. For keys without aftertouch set it to Hold.
- **Release** at 100 lets every bar ring, as a marimba does. For a vibraphone turn it down and use the sustain pedal.
- **Tube Tune** off the note is quieter to drive but the bar sings longer. That trade is real, makers fight over it.
- **Buzz** needs the tubes and a firm hand. Buzz Point says how firm.
- **Bow** with Mallet Level at 0 is a bowed vibraphone. With both up, the bar is struck and then sings.
- **Weave** with Partner on Gaps splits one line between two players. Follow with some Partner Drift slides out of step and back.
- **Slendro** and **Pelog** put every key on the nearest note of the scale, so you cannot play a wrong one.
- **Mod wheel**: the motor, or Morph, Mallet, Roll Speed or Bow (ROLL page).
- **MPE** (button on PLAY): each note bends by itself, Press rolls it, Slide moves the mallet along the bar. Without MPE, aftertouch
  rolls all held keys and CC74 moves the mallet.

## Not in this version

No loading of your own samples or tuning files, no pattern editor, no desktop (MPC software) layout of its own (the desktop shows
the touch pages), no hardware-controller CC map. The screen strikes at one loudness: the MPC does not tell a plugin how hard you tap.

## Install

Copy the folder `GreasyCratez - VST - Malletz` into a `VST2 Plugins` folder on a drive of your MPC. The MPC needs MPC OS
3.10.1 or later, and External plugins switched on: Preferences → Enhancements (Beta) → Enable Enhancements and External
Plugin Support. It is an instrument, so it does not run on the MPC Sample.

## Building

`python tools/build_all.py` from this folder (inside the MPC Plugin SDK at `plugins/Malletz`): parameter contract, factory
bank, engine probe, native build, skin, logo check, tile, arm32 + arm64, host simulator, preset report, previews, zip.
The plates and bars in `tools/chassis/` are baked art (Blender 5.x): `python tools/panel_paint.py`, then
`blender -b -P tools/render_plates.py -- --all --bars`, then `python tools/render_plates.py`. The normal build never runs Blender.

All DSP is our own; no code, tables or samples from anyone else.

## Changes

- **0.1.1** (2026-12-23): the first note after a load no longer fades in; it now starts at its full level.
  The programs were levelled again with that attack in view: 45 of the 66 programs are quieter, by up to 9.6 dB, so hard playing runs into the limiter far less. The knobs are the same.
- **0.1.0** (2026-12-23): first version.

0.1.1 is the first public release.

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
