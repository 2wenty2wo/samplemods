# Clampz

A **compressor you can see**, for Akai MPC standalones, by GreasyCratez. Your sound runs left to right between two flat
contour lines: it goes in wide, gets squeezed in the middle and comes out level. Pick one of six compression styles
and the same sixteen controls keep doing the same jobs.

![Clampz](docs/screenshots/clampz.png)

The sound, the drawing and the six styles are our own; no third-party code or artwork is used.

## Reading the picture

| You see | It means |
|---|---|
| Gap at the left | **Input**: how loud you push into the compressor |
| Gap in the middle | **Squeeze**: a smaller gap = a lower threshold. It also closes further, live, while the sound is being turned down |
| The **cut** number under the picture | how much is being taken off right now |
| Gap at the right | **Output** |
| The thin dark bars | your sound, moving through. Wide bars that come out even = compression |
| Left text | the cut in dB, the largest in the last third of a second |
| Right text | the real ratio, attack and release you have set |

You can also drag the picture: the left end is Input, the middle is Squeeze, the right end is Output.

## Controls

Everything is on **one page**. Each Q-Link column is one job.

| Column | Controls |
|---|---|
| **1. The four you play** | Input, Squeeze, Output, Style |
| **2. How it grabs** | Attack, Release, Ratio, Bass Safe |
| **3. How it comes out** | Low, Mid, High, Mix |
| **4. Switches** | Auto Gain, Lookahead, Limit, Hear Cut |

- **Attack / Release / Ratio** start at *Natural*: what the style does by itself. Turn left for faster or softer, right
  for slower or harder. So a style change always makes sense, wherever the knobs are.
- **Bass Safe** stops low notes from triggering the squeeze, so a kick does not pull everything else down.
- **Auto Gain** holds the loudness where it was, so you hear the compression and not just "louder".
- **Lookahead** sees hits 2 ms early (the sound is 2 ms late while it is on).
- **Limit** stops peaks at the end. Off, a safety stop remains at +12 dBFS.
- **Hear Cut** plays only what is being taken away. The quickest way to learn what each knob does.

## Styles

Turn the Style knob or tap one of the six keys. The display turns a soft shade of the style's colour.

| Style | Ratio | Attack / release | Good for |
|---|---|---|---|
| Clean | 4:1 | 2.5 / 110 ms | anything; no added colour |
| Glue | 2.5:1 | 18 / 160 ms | drum bus, whole mix |
| Punch | 5:1 | 26 / 80 ms | snares and kicks: the hit gets through |
| Smooth | 3.5:1 | 12 / 90 ms, then slow | vocals, bass |
| Tube | 6:1 | 14 / 320 ms | warm; leans in harder the more you push |
| Smash | 20:1 | 0.35 / 55 ms | destroying room mics; blend with Mix |

They are characters designed by ear and by measurement, not models of named hardware.

## Programs

14: Easy Does It, Drum Bus Glue, Snap The Snare, Kick Stays Big, Vocal Up Front, Bass Leveler, Warm Keys, Dusty Sample,
Parallel Smash, Room Explodes, Pump It, Master Polish, Loud And Flat, Barely There. All sit within 1 dB of the
unprocessed sound on our plucked and sustained test signals.

**MPC Sample (Knob FX)**: Squeeze / Style / Mix, SHIFT: Attack / Release / Bass Safe.

## Install

Copy the folder `GreasyCratez - VST - Clampz` into a `VST2 Plugins` folder on a drive of the MPC. Needs **MPC OS 3.10.1
or later** with **Preferences -> Enhancements (Beta) -> Enable Enhancements and External Plugin Support** on. It is an
effect, so it also runs on the **MPC Sample** as Knob FX (firmware 1.4.0 or later; MIDI Config -> Dev Enhancements
(Beta) -> Custom Plug-In Support), installed through the microSD card in SD Card Access mode.

## Status

0.2.1 (2026-12-20). Tested on an MPC Key 61 (MPC OS 3.11.0.12, 2026-12-20; see `tested.json`). Version 0.2.1 only
changed the compressor picture (the fixed-neck hump removed, so Input / Squeeze / Output join with flush S-curves); DSP
and parameters are unchanged. Passed on the PC: DSP tests, stress test, screen test, host simulator (20 / 0 / 0),
32-bit and 64-bit MPC builds validated (0 errors, 0 warnings), `logo_check`, `preset_report_check`, `preview_ui`.
CPU: about 0.30 % of one PC core; the cost on an MPC, and of redrawing the live picture there, has not been measured.
Memory: the moving picture is made of film strips that unpack to about 76 MB (4.5 MB on disk); expect a longer first
load than a plain skin. Linux checks (`tools/check_linux.sh`: DSP tests under ASan/UBSan, arm32 import check, native Linux build) passed; there is no end-to-end test.

There is no sidechain input: an MPC effect plugin gets only the track's own sound.

Build: `python tools/build_all.py`. Tests: `python tools/run_tests.py`.

## Contact

Found a bug? Open an issue here with the plugin version, your MPC model and MPC OS version.
Anything else: [support@greasy.wtf](mailto:support@greasy.wtf). New releases and announcements:
[Discord](https://greasy.wtf/discord).
All GreasyCratez plugins: [greasy.wtf/cratez](https://greasy.wtf/cratez) and [mpcplug.com](https://mpcplug.com).
The plugins are free. [Leave a tip](https://ko-fi.com/greazy).

## Licence

MIT, (c) 2026 GreasyCratez. Fonts in `tools/fonts/` are under their own free licences, files beside them.
