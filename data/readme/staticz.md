# Staticz 0.1.0 · GreasyCratez

![Staticz](docs/screenshots/staticz.png)

**One noise that drives your sound and builds its room.** A single noise source (31 kinds) feeds both a distortion and a
reverb, so changing **Texture** changes both at once. The noise follows your playing: with nothing coming in, the effect is
silent (unless **Free Run** is on). The sound is our own.

**Status:** 0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12). CPU load on the MPC is not measured. Not tried on an MPC Sample.

## Install

Copy `GreasyCratez - VST - Staticz/` into a `VST2 Plugins` folder on a drive. The MPC needs **MPC OS 3.10.1 or later** and
External plugins switched on (Preferences → Enhancements (Beta) → Enable Enhancements and External Plugin Support).
On an **MPC Sample** (firmware v1.4.0 or later) it runs as Knob FX: MIDI Config → Dev Enhancements (Beta) → Custom
Plug-In Support, installed through its microSD card in SD Card Access mode.

## Pages

Q-Link columns run top to bottom.

| Page | Column 1 | Column 2 | Column 3 | Column 4 |
|---|---|---|---|---|
| NOISE | Texture, Amount, Verb Level, Mix | Strength, Chaos, Free Run, Verb On | Spectrum, Hand, Drive On | Output, Low Keep, Width |
| DRIVE | Texture, Strength, Verb Level, Mix | Amount, Method, Family, Verb On | Sustain, Timbre, Feedback, Drive On | Output, Low Keep, Width |
| VERB | Texture, Strength, Amount, Mix | Verb Level, Shape, Type, Verb On | Size, Density, Freeze, Drive On | Output, Low Keep, Width |
| HAND | Texture, Amount, Verb Level, Mix | Hand, to Texture, to Chaos, to Amount | to Timbre, to Level, to Size | Output, Low Keep, Width |
| BENT | Diode, Stuck, Leak, Swap | Flip, Sag, Jitter, Bend | | |

The screen on the pedal pages is a second handle on Texture: drag it up and down. Its picture is drawn from that noise
itself and moves only when the Texture control does (the Hand can move the sound without moving the picture).

## Controls

* **Texture** (31): White, Pink, Brown, Blue, Violet, Hiss · Velvet, Crackle, Dust, Rain, Campfire, Geiger · Register,
  Short Loop, Sample Hold, Bit Math, Modem, Data Burst · Mains Hum, Buzz, Arc, Motor, Radio · Wind, Sea, Thunder, Steam,
  Cicada · Logistic, Butterfly, Feedback FM. All within 1.4 dB of each other.
* **Strength**, **Spectrum** (dark to bright), **Chaos** (random jumps), **Free Run** (noise with no input).
* **Drive.** Family **Wave** (Fold, Noise Clip, Ring, Amp Mod, Bias Shove, Noise Hold, Bit Grit, Warp), **Freq** (Multiply,
  Maximum, Spectral Gate, Cross Drive, Bin Shuffle, Formant Bend, Vocode, Phase Smear) or **Osc** (Shift Reg, Noise Wave,
  Pulse Width, Noise FM, Gritty Saw, Tuned Ring, Hard Sync, Swarm). **Method** shows the name for the current family.
  **Amount** up = more drive; down = your signal gives way to the noise. **Sustain** up = longer, down = tighter.
  **Timbre**. **Feedback** (a key, on while lit): a loud wall that stops when you let it off.
* **Verb.** **Type** Network, Spectrum or Resonance; **Verb Level** up = the dry sound goes in, down = the driven sound
  goes in; **Size** 0.3 to 30 s, negative = the other diffusion ("Alt"); **Shape** down = ducking, up = pre-delay;
  **Density**; **Freeze** (a key).
* **Low Keep** (ours): lows under the frequency skip the drive. **Width**, **Mix**, **Output**.
* **Hand** is a proximity-style control: one Q-Link that moves Texture, Chaos, Amount, Timbre, Level and Size
  by the depths you set.

## Programs and what they suit

40 programs. **Keys** (7): chords and pads. **Drums** (7). **Bass** (5, also 808). **Voice** (4). **Wreck** (7): destruction.
**Room** (3). **Play** (2): noise alone (Free Run) and a ready Hand sweep. **Bent** (4). Plus Init.

## Knob FX (MPC Sample)

Texture, Amount, Verb; SHIFT: Method, Sustain, Size. Everything else stays at Init's values.

## Honest notes

* **Latency 640 samples (14.5 ms)**, reported to the MPC. The dry path is delayed to match, so Mix does not comb.
* **Osc is monophonic.** Its pitch reader holds the last clear note. A chord is usually read as a low common pitch (our test
  chord came out near 44 Hz), so chords work better with Wave, Freq or the reverb.
* Ring, Noise Hold and the Freq methods bend pitch or make it rough by design.
* Aliasing: with the noise at zero, a 5 kHz sine at full Amount shows non-harmonic parts 25 dB under the strongest harmonic
  in Amp Mod and Bias Shove, 17 dB in Fold. Folding and clipping run at 2x.
* Levels are matched on guitar-like, drum and 808 test material; other material and other noises differ. A guard stops the
  drive running far above the loudest thing recently played. **Free Run** makes sound with nothing coming in.
* Drum and 808 check: three programs lose more than 3 dB of low end or level against dry, on purpose: **Play: Noise Alone**
  (noise replaces your signal and runs free, so it also lifts very quiet input by up to 20 dB), **Bent: Crossed Bands**
  (low and high bands change places) and **Bent: Flipped Memory** (the bend breaks up the reverb).
* The randomness is seeded and repeats after a reset. No state beyond the controls is saved.
* CPU: about 3 % of one core of the build PC at worst; on an MPC it is unmeasured and will be several times that.

## How it differs from Fangz, Hivez, Stillz and Cryoz

Fangz is a four-band distortion rack with no noise source and no reverb. Hivez is eight tuned combs that ring your sound
into pitches (nearest to Resonance, but at set intervals). Stillz holds a played sound; it shares only the idea of a freeze.
Cryoz is a short chip-delay "room". Here one selectable noise multiplies your sound in time, spectrum or tracked pitch,
and the same noise builds the reverb.

## Changes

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

MIT, Copyright (c) 2026 GreasyCratez. Original DSP and artwork. Fonts under the SIL Open Font License, in `tools/fonts/`.
