# Anchorz

![Anchorz](docs/screenshots/anchorz.png)

A two-band bass compressor with a warm valve stage, by GreasyCratez. The lows and highs are squeezed separately, so a slap
does not pull the bass down with it.

**Status:** 0.1.1. Tested on the MPC Key 61 (MPC OS 3.11.0.12). The sound is our own design
from published figures; it has not been compared with any pedal.

## Controls

| Control | What it does |
|---|---|
| Gain | level into the compressor, 0 to +16 dB |
| Threshold | where squeezing starts; left = most |
| Ratio | 1:1 up to a limiter |
| Attack / Release | how fast it grabs (2-50 ms) and lets go (100-750 ms); the high band is quicker |
| Volume | output level |
| Split | where lows and highs part (100-900 Hz) |
| Link | 0 = bands apart, 100 = both take the stronger squeeze |
| Low / High Squeeze | how hard each band is squeezed (5 = as the main knobs) |
| Low / High Level | level of each band |
| Valve | soft valve colour; 0 = clean |
| Blend | dry against squeezed |
| Auto Level | makes up the level lost |
| Engage | the footswitch |

MORE page: Knee, Detector (Peak / RMS), Sidechain (ignore lows), Stereo Link.
BENT page: Overboard, Chatter, Crossed, Cold Valve, Drift, Seasick, Sag and the Bend switch.
30 programs (bass first, then 808, kick, synth bass, drums) and 6 "Bent:" programs.
There is no gain-reduction meter.

MPC Sample (Knob FX): knobs Threshold, Ratio, Gain; shift knobs Low Squeeze, High Squeeze, Blend.

## Needs

MPC OS 3.10.1 or later, with External plugins enabled (Preferences > Enhancements (Beta) > Enable Enhancements and
External Plugin Support). On an MPC Sample (firmware 1.4.0 or later) it runs as Knob FX.

## Build

    python tools/build_all.py                    everything, checks included
    python tools/stomp3d/bake.py [--page=more]   re-render the pages (needs Blender)

MIT licence. Fonts (SIL OFL): Titillium Web, Barlow Semi Condensed, Archivo Black, Sedgwick Ave.

## Changes

- 0.1.1: first release.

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
