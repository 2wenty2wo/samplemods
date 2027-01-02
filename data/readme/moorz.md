# Moorz

![Moorz](docs/screenshots/moorz.png)

A fragile, sad pad synth for Akai MPC standalones: three layers of a tube synth that is failing slowly, through a
one-knob filter, cassette wear, a synced delay, a long reverb and a compressor, with four pump keys and a shimmer key.
All sound is calculated by the plugin (no samples).

**Status: 0.1.1, tested on an MPC Key 61 (MPC OS 3.11.0.12).** The CPU load on the MPC has not been measured.

## Playing it
- **Keys from F0 up** (note 29; MPC naming, middle C = C3) play, 8 voices.
- **Silent keys:** C0, C#0, D0, D#0 (notes 24 to 27) pump: **Dip, Swell, Stumble, Reverse**. E0 (28) is **Sparkle**
  (hold it to keep it going). All five are also touch buttons. On a 61-key MPC shift the octave down to reach them.
  They do nothing until something is playing.
- **LOW**: two detuned saw / pulse oscillators and a sine through a driven valve. **Starve** makes its supply sag and
  cut out at random (4 to 12 times a second), more when loud; the mod wheel adds more.
- **FAR**: a choir across water (saws, three vowel filters, slow chorus).
- **STRAY**: wandering notes, taken only from the chord you hold and its higher octaves. **Stray Amt** adds rests,
  leaps and uneven timing.
- **Sound** picks one of 16 characters for all three layers. Each layer has a fader, Tune (+-12 st), Fine and Zero.
- **Filter:** left takes the highs, right takes the lows, middle open. **Expression** = level (also CC 11; channel
  pressure swells it a little).
- Delay follows the MPC tempo. **Pump Sync** repeats **Sync Shape** in time.
- Velocity, pitch bend and sustain pedal work. No MPE.
- Silent after loading until the first key. All-notes-off ends everything, tails too, within the release (1.5 s at
  most).

## Pages
A mottled, cracked olive panel with cream print. Q-Links are vertical columns of four.
- **PLAY:** the moor (the moon follows Filter; the water, ripples and pond skaters follow Low, Far and Stray), the four
  pump keys and Sparkle, then Layers (Sound, Low, Far, Stray), Character and Out.
- **LAYERS:** Low, Far and Stray (the small "0" keys reset a layer's tune), and the voice (attack, release, velocity, bend).
- **SPACE:** delay, reverb, cassette, main.
- **MOTION:** pump, sparkle, motion, and the same keys.

## Limits
- **Picking a program or loading a project cuts the sound** (20 ms fade); play again.
- The 16 sounds are our own; layers cannot be mixed between sounds.
- 36 programs, within 0.3 dB of each other on a held four-note chord. Short or starved playing differs more.
- CPU: about 2 % of one PC core with 8 notes on all layers (busy PC). The load on the MPC has not been measured. About 2.5 MB of memory.

## Install
Needs MPC OS 3.10.1 or later, with External plugins enabled (Preferences > Enhancements (Beta) > Enable
Enhancements and External Plugin Support). Copy the folder `GreasyCratez - VST - Moorz` into a `VST2 Plugins` folder on
a drive. It is an instrument, so it does not run on the MPC Sample.

## Build and test
`python tools/build_all.py` (MPC SDK 1.2, Pillow, NumPy, Zig). Demo sounds: `python tests/demos.py`; program levels:
`python tools/level.py`. Licence: MIT.

## Changes

- 0.1.1: fixes a fault that could cut the sound off until you picked another preset.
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

MIT (see [LICENSE](LICENSE)). Copyright (c) 2026 GreasyCratez.
