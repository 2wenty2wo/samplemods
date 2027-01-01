# Barkz

![Barkz](docs/screenshots/barkz.png)

A vintage bass amp in a grey box, for Akai MPC standalone, by GreasyCratez. One **Character** knob sweeps through the decades
of valve bass amps: a huge scooped seventies stack, a round studio flip-top, crunch, then full distortion. Effect, version 0.1.0, MIT.

**Status:** 0.1.0. Tested on the MPC Key 61 (MPC OS 3.11.0.12). The sound is our own
design from the published behaviour of this kind of pedal; it has not been compared with one. Not affiliated with or endorsed by
any pedal maker. It is the sister of Growlz, which is the brighter, clankier black one.

![PEDAL](docs/skin-preview/Barkz%20-%20PEDAL.png)

## Controls

| Control | What it does |
|---|---|
| Drive | how hard the amp is pushed; playing harder adds dirt too |
| Character | 0 = seventies stack, 50 = flip-top, 75 = crunch, 100 = roar. It changes the tone, the breakup and the gain together |
| Blend | Clean = your string, Amp = all amp. At Clean the EQ and Level still work |
| Level | output, 0 dB in the middle |
| Low / Mid / High | 125 Hz, 500 Hz, 3.2 kHz, 12 dB up or down; flat in the middle |
| Bite | more presence, and very low rumble removed |
| Speaker | the smooth 10-inch bass cabinet; turn it off when a real or other cabinet follows |
| +10 dB | in = normal level, out = 10 dB less |
| -20 dB | in = 20 dB less |
| Engage | the footswitch; off = the input, untouched |
| Input, Low Keep, Sag, Gate | ours: level in, clean lows kept under 110 Hz, how far the supply gives way, noise gate on the amp |

The phantom power button on the picture does nothing. Turning Drive or Character keeps the loudness about the same.

**BENT** (off = no change at all): Cold Bias, Cone Rattle, Hum Leak, Howl, Arcing, Bad Rectifier, Era Drift.

36 programs: 32 for bass, 808, kick, synth bass, drums and keys, and 4 bent ones, all at one loudness.
MPC Sample (Knob FX): Character, Drive, Blend; with SHIFT Low, Mid, High.

## Install

Needs MPC OS 3.10.1 or later. Turn on Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support. Copy
the folder `GreasyCratez - VST - Barkz` into `VST2 Plugins` on a drive, then use it as an insert effect.
On an MPC Sample: firmware v1.4.0 or later, MIDI Config > Dev Enhancements (Beta), then Custom Plug-In Support; copy the folder
to the microSD card in SD Card Access mode.

## Good to know

- One output, so the +10 dB and -20 dB switches add up (on a real DI box they belong to different sockets).
- Very low notes lose a few dB at 31 Hz with a partial Blend and Bite on; switch Bite off or raise Low Keep for a low B.
- CPU: about 2 % of one PC core in our test; not measured on an MPC.

Build: `python tools/build_all.py` with Akai's MPC Plugin SDK. Fonts: Jura, Barlow, Montserrat, Titillium (OFL).

## Changes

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

MIT, Copyright (c) 2026 GreasyCratez. Original DSP and artwork. Fonts under the SIL Open Font License, in `tools/fonts/`.
