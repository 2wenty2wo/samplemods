# Pipez

![Pipez](docs/screenshots/pipez.png)

A church organ for the MPC standalone, by GreasyCratez. Twenty-four stops on Great, Swell and Pedal, played from an
oak console whose drawknobs pull out when a stop is on, with a case of pewter pipes that glow as they speak.

## Install
1. Copy the folder `GreasyCratez - VST - Pipez` into a `VST2 Plugins` folder on your MPC drive.
2. The MPC needs OS 3.10.1 or later, with Preferences, Enhancements (Beta), "Enable Enhancements and External Plugin
   Support" switched on.

It is an instrument, so it does not run on the MPC Sample.

## Pages
| Page | What is there |
|---|---|
| PLAY | The pipe case; Volume, Swell, Crescendo, Church; both tremulants, Zimbelstern, Swell-Great coupler |
| STOPS | Great (8 stops) and Swell (8 stops) drawknobs |
| PEDAL | Pedal (8 stops), couplers |
| VOICE | Chiff, wind noise, wind sag, tuning drift; tremulant; which manual the keys play, pedal mode; temperament |
| CHURCH | The church, swell box, bass / treble, warmth |

## Playing it
- **Keys Play** chooses Great or Swell. **Pedal Keys**: *Bass Note* (the lowest held key also plays the pedal), *Split*
  (keys below the Split Point play only the pedal) or *Off*.
- MIDI channel 1 is the chosen manual, channel 2 the Swell, channel 3 the Pedal.
- Mod wheel or CC 11 moves the swell pedal. CC 64 holds notes. Pitch bend is two semitones.
- **Crescendo** adds stops one by one, soft ones first.
- 48 programs are ready-made registrations.

## How it sounds and what it costs
Every pipe family is modelled (no samples): spectra per footage and octave, mixtures that break back, formants for the
reeds, chiff, wind that sags, two tremulants, four temperaments, a stone church reverb. Host-simulator CPU on a PC is
about 1 % of one core. **CPU on the MPC has not been measured.**

## Not done / not tested
0.1.0 tested on MPC Key 61 (MPC OS 3.11.0.12) on 2026-12-27. No MPE (a real organ has no touch response). The desktop (VST3) skin was checked with snapshots on a PC only. No sampled pipes.

## Changes

- **0.1.0** (2026-12-27) First public release.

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
MIT, Copyright (c) 2026 GreasyCratez. Fonts in `tools/fonts/` are OFL. All art and DSP are our own.
