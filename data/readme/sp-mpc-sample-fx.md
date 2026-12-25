# Dub Pressure & Reese Motion

Two free stereo effects by **SP** for the **Akai MPC Sample**, built for jungle, drum and bass, and dub.

[**Download both effects · v1.0.0 (ZIP)**](./SP-MPC-Sample-FX-1.0.0.zip?raw=true) · [Read the PDF guide](./SP-MPC-Sample-FX-Guide.pdf)

The ZIP includes both standalone plugin folders, installation notes and the English guide. You can install either effect on its own. No desktop software or additional samples are required.

## Dub Pressure

Tape-style delay and reverb in one slot. **Throw** sends sound into both effects while the dry signal keeps playing. Close the send and the existing echoes keep feeding the reverb as they fade. Changing **Time** bends the pitch of the repeats.

## Reese Motion

A bass effect that works on the audio you feed it. **Drive** adds harmonics, **Detune** spreads them in stereo and **Motion** sweeps a resonant filter. The processed sub stays centred. Choose from **94Jungle**, **Sub**, **Darkside**, **Liquid** and **Ruffneck** without changing the other controls.

## Knob map

| Effect | K1 | K2 | K3 | SHIFT + K1 | SHIFT + K2 | SHIFT + K3 |
| --- | --- | --- | --- | --- | --- | --- |
| Dub Pressure | Throw | Feedback | Time | Reverb | Decay | Tone |
| Reese Motion | Drive | Detune | Motion | Mode | Rate | Mix |

## Installation

Requires **MPC Sample firmware 1.4.0 or later**. Save your project before enabling custom effects.

1. Press **SHIFT + PAD 8** to open **MIDI Config**. Enable **Dev Enhancements (Beta)** and then **Custom Plug-In Support**. Read and confirm the prompts. Developer Mode can stay off.
2. Connect the MPC Sample over USB and choose **Project → SD Card Access**.
3. Unzip the plugin download on your computer. At the root of the microSD card, open or create `VST2 Plugins`. Copy one or both complete `SP - VST - …` folders into it. Keep the folder names unchanged.
4. Eject the card on your computer and exit SD Card Access. Press **SHIFT + KNOB FX** and look near the bottom of **FX Select**.

If an effect is missing, check the exact location of its manifest.

- `VST2 Plugins/SP - VST - Dub Pressure/plugin.json`
- `VST2 Plugins/SP - VST - Reese Motion/plugin.json`

Stock firmware supports both effects as Knob FX. SampQOL 0.5.2 also lists them under **Plugins** in the **PAD FX** mixer.

## Testing and feedback

Each plugin passed all 20 checks in the inMusic SDK host simulator. Both ARM builds passed strict package validation. **Physical MPC Sample testing is still pending.** Try a blank project at low volume first.

If you run into trouble, please open an issue with your firmware version, the effect name, which control you changed and what happened. If you use SampQOL, include its version too.

## Credits

Made by SP with the [inMusic MPC Plugin SDK](https://github.com/inmusic-software/mpc-plugin-builder-sdk). These are independent third-party effects. [MIT licence](./LICENSE.txt).

[Akai custom plugin FAQ](https://support.akaipro.com/en/support/solutions/articles/69000885361-mpc-sample-1-4-dev-enhancements-beta-frequently-asked-questions) · [Knob FX documentation](https://github.com/inmusic-software/mpc-plugin-builder-sdk/blob/main/docs/knob-fx.md) · [SampQOL manual](https://beatops.io/sampqol/manual)

## Download verification

SHA-256 for `SP-MPC-Sample-FX-1.0.0.zip`

`b927558840c90ea3fc200067cee88bcf1718652dd52c9b454cdb297c28a467ea`
