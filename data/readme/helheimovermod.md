# HelheimOverMod

![HelheimOverMod](docs/screenshots/helheimovermod.png)

Up to 32 moving delay taps with a diffuser and a drive inside the loop: choruses, string machines, echoes, gated and backwards reverbs.
An effect for Akai MPC standalones, by GreasyCratez.

Our own code, art and presets.

## The nine modes

| Mode | Taps | Slow motion | Good for |
|---|---|---|---|
| 2 Tap Chorus | 1 + 1 | one triangle, upside down on the right | clean wide chorus, echoes, reverbs with Diff |
| 4 Tap Ensemble | 2 + 2 | a pair per side, each side at its own speed | thick chorus, strings |
| 6 Tap Unison | 3 + 3 | three triangles, three-phase vibrato | fat stacked voices |
| 6 Tap Random | 3 + 3 | three triangles that never repeat | chorus without a pattern |
| Dual Ensemble | 3 + 3 | three phases per side, slow and fast | old string machines |
| 8 Tap | 4 + 4 | four triangles | orchestra, pitch clusters with OverMod |
| 16 Phase | 8 + 8 | one sine in sixteen phases | silky strings, combs (Depth 0) |
| 16 Tap | 8 + 8 | eight triangles | big smooth choirs, short rooms |
| 32 Tap | 16 + 16 | sixteen triangles | gated and backwards reverbs |

## Controls (four vertical Q-Link columns a page)

**MOD**: Mix, Depth, Width, Output | Delay, Feedback, Sync, Speed | Slow Rate, Slow Depth, Vib Rate, Vib Depth | OverMod, High Cut, Low Cut, Mode

**TAPS**: Spread, Slope, Skew, Random | Diffusion, Diff Size, Delay, Diff on/off | Diff Rate, Diff Depth, Tap Gain, Width | Mix, Depth, Feedback, Mode

**DRIVE**: High Cut, Low Cut, Spatial EQ, Color | Drive In, Drive Out, Noise, Drive Off/Pre/Post | FB Mix, Smoothing, Input, Speed | Mix, Depth, Feedback, Mode

- **Delay** is the longest tap (up to 2 s, 4 s at half speed). **Spread** puts the others between it and zero. **Slope** below 0 fades them in (backwards), above 0 out.
- **Skew** at -100 or +100 with Spread 100 bounces between the sides. **Random** takes away the metallic ring.
- **OverMod** makes the slow motion up to 100 times larger: pitch clusters, glitches, backwards bits.
- **Sync** sets Delay to a note; the Delay knob then does nothing. Notes longer than 2 s play at half their length.
- **Width** above 100 reaches past the speakers; **Spatial EQ** keeps everything below it in place.
- **FB Mix** 100 with **Input** Left or Right gives a ping pong; with Diff on, a reverb.
- **Drive** Pre is heard at once, Post only from the second repeat. Drive Out higher than minus Drive In can make the loop howl.
- **Speed** 1/2X doubles all delay times, darkens the sound and drops what is in the delay an octave.
- **Smoothing** is how long the taps take to move: short = chirps, long = tape.

## Good to know

- Delay goes to 2 s.
- Only the longest tap on each side feeds back.

## Install

1. Copy the folder `GreasyCratez - VST - HelheimOverMod` into a folder named `VST2 Plugins` on a drive of your MPC.
2. The MPC needs MPC OS 3.10.1 or later. Turn on Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support.
3. MPC Sample (firmware v1.4.0 or later): it runs as a Knob FX. MIDI Config > Dev Enhancements (Beta), then Custom Plug-In Support. Copy it to the microSD card in SD Card Access mode.
   Knobs: Delay, Depth, Mix. With SHIFT: Feedback, Mode, OverMod.

## Status: 0.1.0, 2026-12-31

- Checked on a computer: `python tools/build_all.py` (engine tests, host simulator, Q-Links, levels, skin).
- Tested on the MPC Key 61 (MPC OS 3.11.0.12).
- About 0.6 to 0.9 % of one core on a PC with everything on, 0.2 to 0.5 % with Diff and Drive off. Not measured on an MPC.

## Sources

- Half-band filter coefficients: the polyphase filter table published on musicdsp.org.
- Fonts: Montserrat and Titillium Web (OFL, licences in `tools/fonts`).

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
