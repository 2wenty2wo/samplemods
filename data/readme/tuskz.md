# Tuskz (GreasyCratez)

![Tuskz](docs/screenshots/tuskz.png)

A woolly, gated bass fuzz for the MPC. The low end is kept; **Pinch** thins the fuzz from a square wave to a sliver, and the
more it is turned the more a fading or softly played note gates to silence; **Wool** goes from barely dirty to a solid wall. Effect.

**Status:** version 0.2.0. Tested on the MPC Key 61 (MPC OS 3.11.0.12). CPU load on an MPC is not measured. Not tried on an MPC Sample.

## Controls
- **PEDAL** (Q-Link columns): Wool, Pinch, EQ, Output / Clean Low, Split, Mix, Engage / Sputter, Gate Feel, Shag, Cabinet.
- **MORE**: Input, Tight, Hair, Octave Ghost / Cabinet, Cab Voice, Noise Gate, Engage.
- **BENT**: Cold Toes, Loose Tooth, Moth Holes, Blowhole / Ice Age, Stampede, Static Fur, Bend. Bend off changes nothing.
- 30 programs and 4 "Bent:" programs. Knob FX: Wool, Pinch, Mix; shift EQ, Clean Low, Gate Feel.

## Limits
- One note at a time behaves best (it is a fuzz): chords turn to gravel.
- 12 samples (0.25 ms) of delay, also with Engage off; not reported to the host.
- CPU on the build PC: about 2 % of one core with a mono input, about 1.5 times that stereo. Expect several times that on an MPC; not
  measured there.
- A note below about -56 dB is gated. With Pinch high a much louder note can gate too (that is Pinch at work; lower
  Pinch, raise Wool or play harder).

## Install
Copy the folder `GreasyCratez - VST - Tuskz` into a `VST2 Plugins` folder on a drive. MPC OS 3.10.1 or later, with
Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support. On an MPC Sample it is a Knob FX
(firmware 1.4.0 or later; MIDI Config > Dev Enhancements (Beta) > Custom Plug-In Support), installed through its microSD
card in SD Card Access mode.

## Build
`python tools/build_all.py` (the 3D pages are baked by `tools/stomp3d/bake.py`, which needs Blender). MIT licence.

## Changes

- 0.2.0: first release.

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
