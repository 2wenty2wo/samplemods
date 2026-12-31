# Bigfuzz

![Bigfuzz](docs/screenshots/bigfuzz.png)

A thick, sustaining fuzz for Akai MPC standalone, by GreasyCratez. A classic four-transistor sustain circuit
modelled stage by stage, with five component sets on one switch. Stereo effect.

**Status:** Tested on an MPC Key 61 (MPC OS 3.11). Independent work: not made or endorsed by any hardware maker.

## Needs

MPC OS 3.10.1 or later, with External plugins enabled (Preferences → Enhancements (Beta) → Enable Enhancements and
External Plugin Support). Copy the folder `GreasyCratez - VST - Bigfuzz` into a `VST2 Plugins` folder on a drive.

On an **MPC Sample** it runs as Knob FX (firmware 1.4.0 or later; MIDI Config → Dev Enhancements (Beta), then Custom
Plug-In Support), installed through the microSD card in SD Card Access mode (SDK `docs/knob-fx.md`).

| MPC Sample | Knob 1 | Knob 2 | Knob 3 |
|---|---|---|---|
| plain | Sustain | Tone | Volume |
| SHIFT | Era | Mids | Blend |

It loads as **Init**: the '00 circuit, Sustain 1:30, Tone and Volume at noon, engaged. You hear fuzz straight away.

## The page

Left: the pedal (Volume, Tone, Sustain, footswitch, status light). Right: our control deck.

| Q-Link column | Controls |
|---|---|
| Play | Sustain, Tone, Volume, Era |
| Shape | Mids, Bass, Gate, Clean Blend |
| More | Bias Starve, Tone Stack (in / flat), Output Trim, Engage |

* **Era** `'69 '73 '78 '94 '00`: the component sets. '78 is the op-amp version with its own tone network. The screen
  draws the chosen tone network's curve (bright: Tone at noon; faint: both ends) and where its scoop sits.
* **Mids** fills the scoop. **Tone Stack flat** lifts the tone network out.
* **Bass** changes the coupling capacitors: tight to huge. Centre = as built.
* **Gate** quietens noisy samples between hits.
* **Clean Blend** swaps the fuzz's low end for the clean signal's: for bass and kick.
* **Bias Starve** starves the second clipper: gated, sputtering.
* **BENT** page: Howl, Doubler, Finger, Cold Joint, Ripple, Leak, Diodes (Si / Ge / LED), Bend. With Bend off the sound
  is exactly the stock pedal's.

A fuzz evens out levels: hard hits come down and quiet material comes up (that is the sustain). The default and every
program sit within the family's level window against bypass: on a test pluck and a held chord, no program is more than
6.5 dB below or 2.5 dB above the dry signal.

## Programs

Init, Wall of Dusk, Snow Lead, Garage Grunge, Army Blanket, Drum Crusher, Sub Grind, Tight Riff, Keys in Fur,
Flat Out Honk, Sputter Battery, Cellar Doom, and four bent ones: Cold Cave, Octave Yeti, Snow Howl, Ripple Frost.

## CPU

About 2 % of one core of a desktop PC (Ryzen 7 5800X3D), stereo, worst program. Not measured on an MPC; expect several
times that there.

## Not there / honest limits

* A model, not a clone: several component values are our reading (see `docs/DESIGN.md`); no real unit was measured.
* Published tone values differ between sources and between real units; `docs/DESIGN.md` says which we took. With them,
  '94 has the shallow, high scoop (1.7 kHz) and '00 the deep one (1.1 kHz).
* Latency is reported as 0; the resampling filters add a few samples.

## Build

    python tools/build_all.py

## Changes

* **0.1.0** (2026-12-23): first release.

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

MIT licence. Copyright (c) 2026 GreasyCratez (`LICENSE`). Fonts: Barlow, Montserrat, Archivo Black, Sedgwick Ave (OFL, `tools/fonts/`).
