# Gilded Echo · GreasyCratez 0.2.0

![Gilded Echo](docs/screenshots/gilded-echo.png)

A stereo delay with two independent clocks for shifting the timing and pitch of repeats.

![PEDAL page](docs/skin-preview/Gilded%20Echo%20-%20PEDAL%20(clean).png)

## Play

Try **Left Turn** on a sparse rimshot. Switch Path to Parallel for simultaneous taps or Series for a second echo fed from the left. Ping Pong folds the input to mono and sends the first tap left.

**PEDAL** gives each side a time from 80 to 1200 ms, regeneration (Feed), a quarter, dotted eighth or eighth division, and Mod depth. Divisions multiply free time too. Clock on MPC replaces both Time values with the beat. Effective time is bounded to 40–1200 ms. Tone tilts repeats and Mix blends both lines with dry.

**MOTION** sets independent rates and sine, square or random modulation. Phase offsets periodic waves on the right by 0, 90 or 180 degrees. Match rates for a fixed relationship. Random draws independent levels. Trails lets echoes ring when Active goes off.

**BENT** adds high frequency loss (Wear), Jitter, saturating Drive, Smear, channel Bleed and write attenuation (Starve). Poles reverses feedback polarity on one side.

Level sets output. Tap Active for bypass. Bend engages the BENT settings. Turn up a bend to hear it. Q-Links run vertically. Double-tap rotary controls for a larger view. Where available, MPC clock falls back to 120 BPM without tempo data.

The PEDAL page is a cinema front with its control deck beside it. The front has Time, Feed, Tone and Mix; Mod, Path and the rest are on the deck. Path, Division, Wave and Phase are keys. Clock, Trails and Active are toggles, and the two footswitches tap Active and Bend. The small window on the deck shows the order and strength of the repeats for the chosen Path. It is drawn at the default times and does not follow the Time or Feed knobs.

## Install

Copy **GreasyCratez - VST - Gilded Echo** into **VST2 Plugins** on an MPC drive. Use MPC OS 3.10.1 or later. Under Preferences → Enhancements (Beta), turn on Enable Enhancements and External Plugin Support. Rescan or restart, then load as an external insert.

MPC Sample uses the microSD card in SD Card Access mode. On firmware 1.4.0 or newer, enable MIDI Config → Dev Enhancements (Beta) → Custom Plug-In Support. Knob FX main / Shift assignments are Time L, Feed L, Mix / Time R, Feed R, Tone. Touch pages are for full MPCs.

## Scope

Two fractional reads, cascaded low-pass stages with bandwidth falling as delay increases, tilt, DC removal and soft feedback saturation approximate the circuit. No clock leakage or measured compander. With modulation off the 360 ms test produced 360/270 ms in parallel and 360/630 ms in cascade and ping pong. The lines reserve 512 KiB at 44.1 kHz.

No hardware captures or circuit measurements. Switches latch. No external expression, MIDI, physical tap or hold gestures. Native host and level tests passed, both ARM builds validated. MPC CPU has not been measured.

0.2.0 tested on MPC Key 61 (MPC OS 3.11.0.12) on 2026-12-27.

## MPC Sample (Knob FX)

| Knob | Main | Shift |
|---|---|---|
| 1 | TimeL | TimeR |
| 2 | FeedL | FeedR |
| 3 | Mix | Tone |

## Changes

- **0.2.0** (2026-12-27) First public release.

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

MIT, copyright (c) 2026 GreasyCratez. Original DSP using the MIT MPC SDK and house preset reporter. The picture, wordmark and 3D boxes are original, made with the house stomp3d kit. Font licences accompany the source (`tools/fonts/`).
