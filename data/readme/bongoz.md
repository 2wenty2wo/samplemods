# Bongoz

![Bongoz](docs/screenshots/bongoz.png)

Your playing shakes a little percussion box. An MPC insert effect by GreasyCratez.

**Status:** version 0.1.0. Tested on the MPC Key 61 (MPC OS 3.11.0.12). CPU load on an MPC is not measured. Not tried on an MPC Sample.

It takes its idea from the percussion-and-tone boxes sold to guitarists around 1970: whatever you play sets off
bongo, brush, tambourine and clave, a string bass follows your notes an octave down, and a few keys colour the dry
sound. The drawing, sound code and lettering are our own.

## Using it
- **BOX**: the box and its four Q-Link columns (levels, drums, voices, feel). Keys go down when on.
  Drum keys go Off, On (plays on every note: the "1968" way), Follow (low hits play bongo, bright hits brush and
  tambourine, hard hits add clave). CANCEL lifts every key. The rocker is Engage.
- **FOLLOW**: fills, fill grid, lag, repeat sync, tune, decay, spread, bright-from, clave-from, tone, engage.
- **BENT**: Leak, Ghost, Stick, Cross, Sag, Warp, Caps, and the BEND toggle that switches them in.
- **Sensitivity** sets how soft a note still counts. Quiet track: turn it up.
- 35 programs. MPC Sample Knob FX: Perc, Bass, Treble; shift: Sens, Tune, Fills.

## Limits
- One-note bass: on chords the string bass follows what the detector can find.
- Slow swells (pads) do not fire the drums.
- Keys on the drawn box are 48 px wide; the Q-Link deck beside them has larger copies.

## Install
Copy `GreasyCratez - VST - Bongoz` to a `VST2 Plugins` folder. MPC OS 3.10.1 or later, with Preferences >
Enhancements (Beta) > Enable Enhancements and External Plugin Support. On an MPC Sample (v1.4.0 or later,
Custom Plug-In Support) it runs as Knob FX, installed through the microSD card.

## Build
`python tools/build_all.py`. The page art is baked with `python tools/stomp3d/bake.py` (Blender).

**Low Keep** (FOLLOW page, default 75 %) puts the lows back under Color Tones and Wow-Wow, so 808s and bass keep their weight; 0 is thin, as an old box.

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
