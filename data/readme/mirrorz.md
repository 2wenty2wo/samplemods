# Mirrorz 0.1.1 · GreasyCratez

![Mirrorz](docs/screenshots/mirrorz.png)

A two-voice mirrored pitch shifter for Akai MPC standalone hardware: one voice goes up and one goes down by the same
interval. It is laggy, warbly and dark on purpose.

**Status:** 0.1.1, tested on an MPC Key 61 (MPC OS 3.11.0.12). Not tried on an MPC Sample or in the MPC desktop software.
CPU load on the MPC has not been measured.

## Controls

| Control | What it does |
|---|---|
| Mix | 0 = dry only, 100 = the two voices only |
| Amount | The interval, up and down alike. Detune and Flutter: up to a half step each way. Shift: 13 steps, unison to an octave |
| Mode | Detune, Flutter, Shift. Tap the toggle on the pedal to step through, or tap the words on the deck |
| Voices | Lower only, both, upper only |
| Animate | Detune and Shift: a hard hit pushes the voices apart, then they fall back. Flutter: a random wobble. High = broken |
| Attack, Release, Sense | Ours: how fast the push comes and goes, and where it starts (dB). Middle = the plain pedal |
| Glide | Ours: slide between Shift steps |
| Width | Ours: upper voice to the left, lower to the right, at the same loudness. A mono mix has the voices 3 dB quieter at full |
| Low Keep | Ours: lows below this stay unshifted |
| Tone | Ours: darker or brighter voices |
| Hold | Ours: keeps the push of Animate (the pitch), not the sound. The biggest push since you pressed it stays until you switch it off. Flutter: stops the wobble. With Animate at 0 there is nothing to hold |
| Shift Free | Ours: Shift without the semitone steps. The key reads SHIFT ONLY in the other modes |
| Engage | Off = your input, untouched |
| Level | Output trim |

**BENT** page: turn on BEND first. Blind (second head lifted), Stuck (ramp jams), Crack (one voice crooked and quiet),
Starve (grainy, sags), Flip (bends upside down), Loop (voices fed back, bounded), Bits (Full / 8 / 5).

The voices sit 0.9 dB under unity and a ceiling stops peaks at full scale, so Mix never adds much level. Octave Twins
reads +1.0 dB over the input on a plucked note (the limit; two voices and the lows kept).

31 presets, 4 of them bent. Eight classic starting points: Silvered Glass,
Funhouse Floor, Warped Pane, Fourth Wall, Sagging Image, Slow Dance Hall, Leaning Twin, Falling Chandelier.

## MPC Sample (Knob FX)

| Knob | Main | Shift |
|---|---|---|
| 1 | Amount | Mode |
| 2 | Animate | Voices |
| 3 | Mix | Width |

## Installation

Copy **GreasyCratez - VST - Mirrorz** into **VST2 Plugins** on an MPC drive. Use MPC OS 3.10.1 or newer. Under
Preferences → Enhancements (Beta), turn on Enable Enhancements and External Plugin Support. Rescan or restart. Load as
an insert.

MPC Sample uses Knob FX on firmware 1.4.0 or newer. Copy via microSD in SD Card Access mode and enable MIDI Config →
Dev Enhancements (Beta) → Custom Plug-In Support.

## Left out

It is stereo in and out. There is no expression control, and plugin effects get no MIDI.

## Build

`python tools/build_all.py` in the GreasyCratez SDK checkout.

## Changes

- 0.1.1: Hold also works when you press it before you play. The Shift key shows when it does nothing.
- 0.1.0: first release.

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

MIT, see [LICENSE](LICENSE). Original DSP and artwork. Fonts under the SIL Open Font License (`tools/fonts/`).
