## Effects

| Effect | Sound | Knobs 1–3 | Hold SHIFT for |
| --- | --- | --- | --- |
| [ShimmerVerb](https://github.com/TheWisePand4/MPC_Custom_VST/tree/main/ShimmerVerb%20MPC) | Shimmer reverb inspired by Joep Vanlier’s DuskVerb. Style selects a pitch interval and Reverse flips the direction of the grains. | Decay, Tone, Mix | Style, Density, Reverse |
| [Nebula Grains](https://github.com/TheWisePand4/MPC_Custom_VST/tree/main/NebulaGrain%20MPC) | A stereo granular effect inspired by Émilie Gillet’s Mutable Instruments Clouds. The lower half of Position syncs to tempo, the upper half runs freely, and Pitch moves in semitones. | Position, Size, Pitch | Density, Texture, Mix |
| [SweetRes](https://github.com/TheWisePand4/MPC_Custom_VST/tree/main/SweetRes%20MPC) | A tuned resonator inspired by Zynaptiq’s PitchMap::COLORS. Key, Scale and Degree tune the resonances to a diatonic harmony. | Depth, Decay, Style | Key, Scale, Degree |

The author recommends resampling through these effects to reduce CPU load during playback. The repository includes C++ source and prebuilt binaries.

## Install on MPC Sample

1. On firmware **1.4.0 or later**, hold **SHIFT** and press **Pad 8** to open **MIDI Config**. Open **Dev Enhancements (Beta)** and enable **Custom Plug-In Support**.
2. [Download and extract the repository ZIP](https://github.com/TheWisePand4/MPC_Custom_VST/archive/refs/heads/main.zip). Connect your MPC Sample by USB and enter **SD Card Access** from the Project screen.
3. At the root of the microSD card, create `VST2 Plugins`. Copy each effect folder you want directly into it. Keep `plugin.json` and `version.xml` beside the `VST` subfolder, which contains the ARM64 binary. For example, `VST2 Plugins/NebulaGrain MPC/VST/nebula-grains-arm64.so`.
4. Eject the card from the computer, then exit **SD Card Access** on the Sample. Find the effects at the bottom of **FX Select**. Restart the Sample if the effects are missing.

[Original announcement](https://www.reddit.com/r/mpcsample/comments/1ya0xw3/custom_vst2_with_new_14_update/) · [Official MPC Sample Knob FX guide](https://github.com/inmusic-software/mpc-plugin-builder-sdk/blob/main/docs/knob-fx.md)
