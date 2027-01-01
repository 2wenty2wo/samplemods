# Honkz

![Honkz](docs/screenshots/honkz.png)

A brass octave fuzz for bass, by GreasyCratez. A clean bass path with its own volume sits beside an octave fuzz that runs
through fixed resonant filters until it honks like a horn section.

**Status:** 0.1.0. Tested on the MPC Key 61 (MPC OS 3.11.0.12). The sound is our own design
from the published behaviour of an early-1970s bass fuzz; it has not been compared with that pedal.

## Controls

| Control | What it does |
|---|---|
| Brass Vol | level of the fuzz |
| Sensitivity | how hard the fuzz is driven; low settings sputter and die as notes fade |
| Bass Vol | level of the clean bass (7.5 = the input unchanged) |
| Brass 1 / 2 | 1: more treble bite (peak near 3.2 kHz). 2: more midrange (near 700 Hz) |
| Harmonic 1 / 2 | 1: strong octave, higher harmonics. 2: less octave, lower and fuller |
| Engage | the footswitch |
| Master | output level |
| Gate (ours) | closes the fuzz between notes |
| Tone (ours) | darker or brighter fuzz; middle = flat |
| Low Keep (ours) | holds the lows below 120 Hz at least at this level, however low Bass Vol is |
| Octave (ours) | how much the fuzz doubles; middle = our reading of the circuit |
| Mix (ours) | dry against the whole pedal |

Pages: PEDAL, MORE (our extras), BENT (Dent, Spit, Plunger, Squawk, Sub, Sag, Diode and the Bend switch).
30 programs (bass first, then 808, kick, synth bass, drums) and 6 "Bent:" programs.

MPC Sample (Knob FX): knobs Brass Vol, Sensitivity, Bass Vol; shift knobs Brass, Harmonic, Mix.

## Needs

MPC OS 3.10.1 or later, with External plugins enabled (Preferences > Enhancements (Beta)). On an MPC Sample (firmware
1.4.0 or later) it runs as Knob FX.

## Limits

- The fuzz path is mono, like a mono pedal; the clean path stays stereo.
- At the highest notes and full Sensitivity some aliasing remains (a 5 kHz sine: about -28 dB); on bass it is far lower.

## Build

    python tools/build_all.py                 everything, checks included
    python tools/stomp3d/bake.py [--page=more]   re-render the pages (needs Blender)

MIT licence. Fonts (SIL OFL): Titillium Web, Barlow Semi Condensed, Archivo Black, Sedgwick Ave.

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
