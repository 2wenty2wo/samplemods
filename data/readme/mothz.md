# Mothz 0.2.0

![Mothz](docs/screenshots/mothz.png)

A four-channel stereo granular looper for MPC Standalone from GreasyCratez. Insert it on a track with audio. The XY page opens first. Start with First Flight, then try Night Garden on a short phrase. Each pad moves the position horizontally and changes grain duration vertically. The four colors stay with the same loops throughout.

## Install

1. Use MPC OS 3.10.1 or later. In Preferences → Enhancements (Beta), switch on Enable Enhancements and External Plugin Support.
2. Extract the MPC ZIP. Place the whole **GreasyCratez - VST - Mothz** folder directly in **VST2 Plugins** at the root of your drive. Leave Plugin Skins, VST, plugin.json and version.xml together. Reconnect the drive or restart the MPC.
3. Choose Mothz as an insert effect. For a send return set Mix to 100%. To hear the original while recording on an insert, leave Mix below 100%.

## First four loops

1. Feed a drum pattern, instrument, sample or monitored audio track into the insert. Live uses a rolling stereo buffer per channel. Stop B, C and D if you want to hear A alone.
2. Open LOOP A. Tap **REC** to start a fresh take and **PLAY** to close it. REC replaces the previous take on that channel immediately when the command takes effect. There is no undo. A take closes automatically after 60 seconds at 44.1 or 48 kHz. The highlighted mode shows the last command, including while queued or after that limit.
3. Set B's Wait to Loop A to line up the next command with A's wrap. Choose Input for another performance, Loop A for resampling, or Bus for the combined loop return. REC and PLAY on B will then fall on A's boundaries. Repeat on C and D. Each channel can run at a different length.
4. **DUB** adds audio to the full recorded loop at the original rate. Retain controls how much of the old layer survives each pass. 100% keeps it, 0% replaces it. PLAY leaves overdub. STOP silences that lane and keeps its take. LIVE returns to rolling input and keeps the take for PLAY. PLAY and DUB need a take first.
5. On XY, drag a pad left or right to move through the recording and up for longer grains. The side knobs mirror X and Y and add Tune and Level. On the Key 61, each vertical Q-Link bank controls one lane from top to bottom. Multiple simultaneous fingers remain unverified.

## Editing a channel

| Column | Controls |
| --- | --- |
| Scan | Position offsets the slice start. Length selects 1–100% of the recorded loop. In Live, Position and Length set the lookback inside a rolling buffer of about two seconds. Speed steps from 1/16× to 16× in octaves. Reverse flips direction. |
| Grains | Grain sets 16–320 ms. Density sets the target overlap of two to six grains. Spray spreads start times and stereo placement. Attack softens the edges of each grain. |
| Colour | Tune shifts individual grains by up to two octaves without changing scan speed. Effect selects Clean, Filter, Lo-Fi, Reverb, Stretch or Pitch. Amount closes the filter, degrades resolution, lengthens the space, slows scanning or adds up to one octave. Pan balances the stereo pair. |
| Recorder | Level, Retain, Source and Wait. Beat and Bar use host tempo and position when running, otherwise they act immediately. Loop A waits on A's slice cycle when available on B–D. Changes in tempo after queuing do not recalculate the pending interval. |

MIX groups Level, Pan, Source and Effect for all channels. Volume, Mix, Input and Loop bus are touch controls below the strips. Input trims capture and live signal. The direct path remains clean. Effect processing is per lane, including Live. At 100% Mix, REC has no direct monitor. Avoid high gains on circular resampling paths. Fast speed and pitch settings can alias.

Tap MIX again for BENT. Xtal introduces drift, Rot cross-bleeds the stereo channels, Addr XOR scatters grain addresses, Skip drops grains, Ghosts introduces backward half-speed grains, Howl feeds the previous output into capture, and RAM selects 16/12/8-bit character. Bend bypasses all seven when off.

## Saving and limits

- Save the MPC project with the lanes in PLAY or STOP. The plugin state contains all four takes as stereo 16-bit PCM and the controls. Finish overdubbing before saving for a consistent pass. A restored REC or DUB request starts in safe playback to protect the saved audio. Choose PLAY before issuing a fresh REC or DUB command.
- A factory program changes the controls and selects Live while retaining completed takes in the open instance. Return to PLAY to hear them. No audio files ship in the presets. The live history, playhead positions and reverb tails are temporary.
- Maximum stored audio is 46,080,000 bytes at 48 kHz. Loading and saving temporarily require more memory. Use matching sample rates when reopening projects. At higher rates the fixed capacity shortens available time.
- This is a stereo effect driven by audio, with original DSP. There is no external sample editor, standalone slot browser, direct MIDI clock input or playable MIDI oscillator. The position markers and parameter values on the pads are live.
- MPC Sample Knob FX mapping uses Mix, A Position and A Grain, with A Mode, A Tune and A Spray on Shift. Use firmware 1.4.0+ with Dev Enhancements (Beta) and Custom Plug-In Support under MIDI Config. Install via microSD in SD Card Access mode. Only the six mapped controls are available there. Untested on Sample.

## Build and verification

Place this folder under plugins/Mothz in the MPC Plugin SDK 1.2. With Pillow and the SDK's Zig toolchain, run `python tools/build_all.py`. Run `python tests/demo.py` with NumPy to render the original 16-second example through the native build. The first two seconds are dry, the next four are loop playback, then the pads, direction and pitch move.

Both ARM targets passed SDK validation. The Windows test host passed 19 checks. The DSP suite passed 28 checks, and all eight factory programs passed the level, wet and preset reporting checks. Windows host timing averaged about 1% per block in the latest run. That is a PC measurement. Version 0.2.0 was tested on an MPC Key 61 (MPC OS 3.11.0.12, see tested.json); 0.2.0 changes the skin only, the sound is unchanged from 0.1.0. MPC CPU with several lanes in heavy grain settings, multi-finger XY tracking and long takes on 64-bit hardware are not otherwise verified. See docs/Verification.md for the offline checks recorded for 0.1.0 before its device test.

## Changes

- 0.2.0: skin only; sound, parameters, programs and Q-Links unchanged. 3D synth-chassis UI redesign (charcoal-slate panel, matte walnut cheeks, machined pewter-collar knobs with engraved pointers, recessed glass readouts, backlit transport keys, and uniform square capacitive-glass XY touch pads without the decorative center swirl).
- 0.1.0: first public release.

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

MIT, Copyright (c) 2026 GreasyCratez. Barlow Semi Condensed and Sedgwick Ave are bundled under the SIL Open Font License. See tools/fonts for license texts. The Greasy.wtf mark, GreasyDrumz knob art and Loopsy-derived BENT layout come from the GreasyCratez projects. The test editor harness adapts the SDK's MIT desktop_snap utility.
