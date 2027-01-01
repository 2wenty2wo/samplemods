# Keytarz

![Keytarz](docs/screenshots/keytarz.png)

An 8-voice synth for Akai MPC standalone in the manner of an early-1980s strap-on DCO synth: two oscillators built
from four footages, **one filter shared by all voices**, three six-stage envelopes, chorus, chord memory and a step
sequencer.

Status: tested on the MPC Key 61 (MPC OS 3.11.0.12).

## Pages (function keys)
1. **KEYTARZ**: the front panel and the numbered table. Tap a number: the display shows it and its value; DOWN / UP
   change it. The number keys pick a parameter too (first digit, then second, within 2 s); with **PROG** lit they pick a
   program instead (bank, then number: 11 to 88). Below: four Q-Link columns.
2. **DCO** I / II: octave, wave, level, footages, interval, detune, noise.
3. **FILTER**: cutoff, resonance, envelope amount, tracking, polarity, trigger, chorus, LFO (MG).
4. **DEG** 1 / 2 / 3: the six-stage envelopes with their shape drawn. 1 = oscillator 1, 2 = oscillator 2 (Double mode
   only), 3 = filter and noise.
5. **SEQ**: Write, Step, Clear, Start/Stop, Poly / Chord, Hold, 32 steps shown, speed or MPC clock.
6. **FX**: things the original never had (delay, FM, drift, velocity, spread, drive), all off by default.

Q-Links are vertical columns of four on every page. In Program mode they are those of page 1.

## Playing
- **Double** (number 18) plays both oscillators on 4 voices; **Whole** plays oscillator 1 on 8.
- **One filter:** with Trigger Single, a new note does not restart the filter envelope until all keys are up.
- **Chord memory:** hold a chord, press CHORD; one key then plays it. Hold belongs to Poly: Chord switches it off.
- **Sequencer:** press WRITE and play. STEP with keys held ties a step; STEP with no key held is a rest. START/STOP while writing steps back one. 256 events.
  With CLOCK on MPC it runs only while the MPC plays.
- Mod wheel adds pitch LFO; pressure adds filter LFO; pedal and pitch bend work. No MPE.

64 programs, numbered 11 to 88, with their own names. The sequence and chord are saved in the project.

## Honest limits
Envelope times below the slowest setting, LFO rate and delay, chorus rate and depth and the envelope depth are
estimates: no source gave them. A program picked with PROG may not update the name in the MPC's preset menu.
The filter is a generic 4-pole design, not a model of the original chip. See `docs/ACCURACY.md`.

## Install
Copy the built `GreasyCratez - VST - Keytarz` folder into a `VST2 Plugins` folder on a drive. Needs MPC OS 3.10.1 or
later with External plugins enabled (Preferences → Enhancements (Beta)). It is an instrument: it does not run on the
MPC Sample.

## CPU
About 2 % of one desktop core with the heaviest program; not measured on an MPC.

## Build
`python tools/build_all.py` (SDK 1.2, Pillow, NumPy, Zig).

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

MIT, see [LICENSE](LICENSE). Fonts: SIL Open Font License.
