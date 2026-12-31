# Stormz 0.1.0 · GreasyCratez

![Stormz](docs/screenshots/stormz.png)

**A four-step sequenced lo-fi delay.** Each step has its own delay time. The sequence moves a real variable clock, so
repeats already in memory swoop in pitch when the step changes: **Glide** sets whether they jump or slide.

**Status:** Tested on an MPC Key 61 (MPC OS 3.11.0.12). Not tried on an MPC Sample or a 64-bit MPC; CPU on the MPC is not measured. It has not been compared with any hardware by ear. Our own code and art; no maker or product name or logo is in the plugin.

## Install

Copy `GreasyCratez - VST - Stormz/` into a `VST2 Plugins` folder on a drive. The MPC needs **MPC OS 3.10.1 or later**
with External plugins enabled (Preferences → Enhancements (Beta) → Enable Enhancements and External Plugin Support).
It is an effect, so it also runs on the **MPC Sample** as Knob FX (firmware 1.4.0 or later; MIDI Config → Dev
Enhancements (Beta) → Custom Plug-In Support; install through the microSD card in SD Card Access mode).
Knob FX: Time, Feedback, Delay Level; Shift: Glide, Div, Length.

## Controls (BOX)

* **Step 1-4**: delay time of each step, 30 ms to 1 s. **Length** 2 or 4 steps.
* **Time** scales all steps x0.25 to x4. **Glide** 0 (jump) to 2 s. **Feedback** past about noon-and-a-half builds into
  a howl that is held under a ceiling. **LFO** rate, **LFO Range** Low (0.05-2 Hz) or High (2-20 Hz).
* **Input Gain** (soft preamp), **Direct Level**, **Delay Level**, **Mix Out**.
* **Mode** Auto: the sequence follows the MPC's tempo and song position at **Div** 1/16, 1/8 or 1/4. Manual: it runs at
  **Seq Rate**, or stands still on **Time**.
* Foot switches: **Tap** (Manual: Run / Stop), **LFO on/off** (Manual: Step), **Bypass**.

**MORE:** Seq Rate, Tap Tempo, Sync, Run; LFO Depth, LFO Shape, Width, LFO On; Tone, Low Cut, Noise, Age;
Ping, Duck, Runaway (the howl's ceiling), Engage.

**BENT** (off until **Bend** is up): Finger, Stuck, Bit Rot, Cross, Starve, Cold Joint, Chip.

40 built-in programs.

## Good to know

* The dry signal passes clean and at unity. Echoes give way when the sum gets near full scale; a last soft stage only
  acts above -1 dBFS. With inputs right at full scale, peaks between samples can pass -0.5 dBFS.
* Long times lose treble (about 17 dB more at x4 than at x1, 5.5 kHz against 1 kHz), as a slower clock does.
* CPU: about 0.5 % of one core of the build PC. Not measured on an MPC.
* The step lamps on screen have not been tried on hardware.

## Build

`python tools/build_all.py` (the 3D pages are already baked; `python tools/stomp3d/bake.py` and `--page=more` rebake
them with Blender). MIT licence; fonts under `tools/fonts` are OFL.

## Changes

- **0.1.0**: four-step sequenced delay, Auto and Manual modes, a second page of extras, a circuit-bent page and 40 programs.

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

MIT, Copyright (c) 2026 GreasyCratez. Fonts in `tools/fonts/`: SIL Open Font License.
