# Divide

![Divide](docs/screenshots/divide.png)

Envelope-driven split-band optical tremolo for standalone Akai MPCs. Divide splits incoming stereo audio into low and high bands and drives two optical gain cells from a skewed eight-shape oscillator, moving both bands together, in harmonic opposition, or one band while the other stays steady.

## Play

Try **Silhouette** on held chords. Switch **Mode** between `Volume` and `Harmonic`, then turn **Depth** down to hear just the **Tone** balance. **Broken Meter** accelerates on loud notes. **Grid Cut** deliberately gates short attacks and may sound quieter on drums.

- **PEDAL** sets **Rate** in Hz (`0.10 .. 10.00 Hz`), or **Clock** to `MPC` for one cycle per beat (`120 BPM` fallback when no host tempo is present). **Multiply** selects `x1`, `x2` or `x4`. **Symmetry** skews the cycle, changing duty on `Square`. **Shape** offers `Saw`, `Rev Saw`, `Square`, `Triangle`, `Sine`, `Hyper`, `Rev Hyper` and `Random` steps. **Mode** moves both bands together (`Volume`), in opposition (`Harmonic`), or only `Bass` or `Treble`. **Depth** sets the excursion, **Tone** tilts the two bands, and **Sense** controls how strongly input level pulls the rate when **Envelope** is `Slower` or `Faster`.
- **BENT** (`REV GC-144`) raises the crossover with **Split**, slows lamp recovery with **Sag**, offsets stereo phase with **Chase**, quantizes movement with **Steps**, links band gains with **Bleed** and shifts idle lamp **Bias**. **Lamp** selects `Stock`, `Mirror` or quarter-cycle `Offset` stereo motion.

**Level** sets output (`-48 .. +12 dB`). Tap **Active** for true dry bypass; **Bend** engages the BENT circuit mods. Q-Links run in vertical columns of four, read top to bottom: `TIME` (`Rate`, `Multiply`, `Clock`, `Symmetry`), `WAVE` (`Mode`, `Shape`, `Depth`, `Tone`), `FEEL` (`Sense`, `Envelope`, `Level`, `Active`).

The display window under the deck columns shows what the selected **Shape** does to the treble and bass bands in `Harmonic` mode at full Depth and even Symmetry. It follows Shape only; it is not an audio meter. Ships with 21 factory programs.

## Install

Copy **GreasyCratez - VST - Divide** into **VST2 Plugins** on an MPC drive. Requires **MPC OS 3.10.1 or later**. On the MPC, open **Preferences -> Enhancements (Beta)** and enable **Enable Enhancements** and **External Plugin Support**, then restart or rescan and load Divide as an external stereo insert effect.

### MPC Sample (Knob FX)

Divide also runs on the **MPC Sample** as Knob FX (firmware **v1.4.0 or later**; enable **MIDI Config -> Dev Enhancements (Beta) -> Custom Plug-In Support**, and copy the plugin folder into `VST2 Plugins` on the microSD card in SD Card Access mode):

| Knob | Normal | SHIFT |
|---|---|---|
| 1 | Rate | Shape |
| 2 | Depth | Sym |
| 3 | Mode | Tone |

Program 0 (`Init`) on the MPC Sample: Active on, Harmonic mode, Clock Free, Envelope Off, Bend off.

## Status

- **Working and tested:** 20 parameters, 21 built-in programs, preset-pick knob reporting, split-band optical engine, tempo sync, envelope-driven speed modulation, BENT circuit board (`REV GC-144`), 3D frost-and-navy waterline skin, arm32 and arm64 builds. Device-tested on an **MPC Key 61** (MPC OS 3.11.0.12).
- **Not implemented / limitations:** switches latch (no momentary hold or tap-tempo footswitch gesture); no external expression or MIDI control inside the effect; display curve follows Shape only.
- **Not verified on hardware:** MPC Sample Knob FX on a physical MPC Sample; ARM CPU load is estimated from PC host_sim (~0.6 % average of a 128-frame block on desktop; the MPC's ARM core is several times slower, still a few percent of one core).

## Changes

- **0.2.0** (2026-12-27): first public release. Frost-and-navy waterline 3D skin with harmonic band display, 21 factory programs, BENT circuit-board page (`REV GC-144`) and MPC Sample Knob FX mapping.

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

MIT, Copyright (c) 2026 GreasyCratez. See [LICENSE](LICENSE). Built with Akai's MIT MPC Plugin SDK. Fonts under `tools/fonts/` are SIL Open Font License 1.1 (licences alongside the font files).
