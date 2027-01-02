# Tracerz (GreasyCratez)

![Tracerz](docs/screenshots/tracerz.png)

A resonant multimode filter with five things moving its cutoff: LFO (or audio-rate oscillator), wandering random,
envelope follower, a hand strip and an 8-step line. Effect.

**Status:** version 0.1.0. Tested on the MPC Key 61 (MPC OS 3.11.0.12). CPU load on an MPC is not measured. Not tried on an MPC Sample.

## Controls
- **CITY**: the pedal (knobs, toggles, footswitch) and a deck in Q-Link columns: Cutoff, Resonance, Mode, Output /
  LFO Depth, LFO Speed, Random Depth, Random Speed / Random Lag, Follow Depth, Follow Time, Follow Sens /
  Gain, Hand, Mix, Engage. The Hand road under the deck is a touch strip.
- **MOVE**: eight steps, step depth, rate, glide, Hand Glide, LFO and Random sync, Width, Low Keep.
- **BENT**: Wrong Turn, Blackout, Potholes, Last Stop, Sirens, Rush Hour, Pirate Radio, Bend. Bend off changes nothing.
- 30 programs and 4 "Bent:" programs. Knob FX: Cutoff, Reso, Random; shift Random Speed, Follow Depth, Mode.

## Limits
- Four programs are thin on purpose (high-pass or band-pass, named HP / BP): Bell Depot BP, Radio Tunnel HP, Linear
  Sparks HP, Thin Rooftops HP. Every other program keeps drums, 808 and bass within 6 dB.
- Only Last Bus Singing sings by itself; the others fall below -50 dB within 2 s of silence or -70 dB input. It also
  lifts very quiet input a lot (about 26 dB).
- **Low Keep** (MOVE page) puts the input's lows (under about 200 Hz) back beside the filtered sound.
- 15 samples (0.3 ms) of delay, also with Engage off; not reported to the host.
- CPU on the build PC, best of 8: 1.8-2.1 % of one core (first program), 2.2-2.8 % with everything on (two runs). Expect several times
  that on an MPC; not measured there.
- Step and sync timing needs the MPC's tempo.

## Install
Copy the folder `GreasyCratez - VST - Tracerz` into a `VST2 Plugins` folder on a drive. MPC OS 3.10.1 or later, with
Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support. On an MPC Sample it is a Knob FX
(firmware 1.4.0 or later; MIDI Config > Dev Enhancements (Beta) > Custom Plug-In Support), installed through its microSD
card in SD Card Access mode.

## Build
`python tools/build_all.py` (the 3D pages are baked by `tools/stomp3d/bake.py`, which needs Blender). MIT licence.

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
