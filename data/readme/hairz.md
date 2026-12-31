# Hairz

![Hairz](docs/screenshots/hairz.png)

The round two-transistor fuzz of the sixties, for Akai MPC standalone, by GreasyCratez. The classic circuit, solved as a circuit rather than imitated with a curve, with five transistor sets. Stereo effect.
And yes, it has hair.

**Status: 0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12).**

## Needs

MPC OS 3.10.1 or later, with External plugins enabled (Preferences → Enhancements (Beta) → Enable Enhancements and
External Plugin Support). Copy the folder `GreasyCratez - VST - Hairz` into a `VST2 Plugins` folder on a drive.

On an **MPC Sample** it runs as Knob FX (firmware 1.4.0 or later; MIDI Config → Dev Enhancements (Beta), then Custom
Plug-In Support), installed through the microSD card in SD Card Access mode (SDK `docs/knob-fx.md`).

| MPC Sample | Knob 1 | Knob 2 | Knob 3 |
|---|---|---|---|
| plain | Fuzz | Guitar | Volume |
| SHIFT | Type | Tone | Blend |

It loads as **Init**: Ge '66, Fuzz at 3:00, Volume at noon, guitar full up, engaged. You hear fuzz straight away.

## The page

Left: the pedal. Volume and Fuzz are the two eyes, the footswitch is on the nose. Right: our control deck.

| Q-Link column | Controls |
|---|---|
| Play | Fuzz, Volume, Guitar Vol, Type |
| Shape | Pickup, Bass, Tone, Clean |
| Guts | Bias, Battery, Gate, Output |

* **Fuzz**: most of the action is in the last third, as on the real one.
* **Guitar Vol** is the guitar's own volume knob, and the most useful control here. The pedal's input is only a few
  kilo-ohms, so rolling the guitar back does not just turn it down: the fuzz melts into a clean, bright tone. Play it.
* **Type**: `Ge '66` warm and woolly, `Ge Hot` loose, `Si '69` brighter and tighter, `Si '71` fierce, `Hybrid` one of each.
  The screen draws what each set does to a sine: bright = guitar at 10, faint = guitar at 5.5.
* **Pickup**: what is plugged in. *Line* is a synth or a sample; *Full coil* is a guitar pickup, softer and rounder. If your
  recording already came through a pickup, turn it down.
* **Bass** swaps the input capacitor. **Tone** tilts the result; *Flat* is the pedal as built (it has no tone knob).
* **Clean** puts the clean low end back under the fuzz: for bass, kick and keys.
* **Bias** goes from fat to torn velcro. **Battery** goes from fresh to dying.
* **Gate** quietens noisy samples between hits.
* **BENT** page: Blow Dry (heat), Static, Split End (octave), Cowlick (feedback), Comb, Shed (drop-outs), Part (the
  transistors as fitted, swapped, or the second one backwards), Bend. With Bend off the sound is exactly the stock pedal's.

## Programs

Init, Woolly Sixties, Rolled Off Clean, Greasy Quiff, Moon Mullet, Buzz Cut, Edge of Tangle, Bass Beard, Drum Stubble,
Keys Comb Over, Dying Battery, Velcro, and four bent ones: Hair Dryer, Split Ends, Fine Comb, Cat Hairball.

## CPU

About 2.5 % of one core of a desktop PC (Ryzen 7 5800X3D), stereo, worst case. Not measured on an MPC; expect several
times that there. It solves the circuit four times per sample, so it is one of the heavier pedals of the family.

## Not there / honest limits

* A model, not a clone: no real unit was measured and none was recorded for comparison. Some part values are our reading.
* Guitar Vol, Pickup, Bass, Tone, Clean, Bias, Battery and Gate are ours. The original has Volume and Fuzz.
* One note or a power chord at a time is what this circuit likes. Full chords turn to gravel, as they do on the real one.
* Latency is reported as 0; the resampling filters add a few samples.

## Build

    python tools/build_all.py

## Changes

* **0.1.0** (2026-12-23): first version.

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

Licence: MIT (`LICENSE`). Fonts: Barlow, Montserrat, Archivo Black, Sedgwick Ave (OFL, `tools/fonts/`).
