# DrumLab for SamplOS

DrumLab is a 16-pad drum synthesizer by VigoBeatz for **SamplOS on the Akai MPC Sample**. Its ten synthesis engines generate each hit in real time, from tuned kicks and snares to chromatic 808 bass, metallic percussion, and vinyl texture. Each pad can have its own engine, tuning, decay, character, and level.

![DrumLab Main page with Golden Era selected, an active kick, and the 16-pad grid](images/01-main.png)

## Download and install

Download [DrumLab 1.0.0 for the MPC Sample](https://github.com/AldanisVigo/DrumLab-Releases/releases/tag/v1.0.0). Use a SamplOS build with external instrument and native editor support.

1. Extract the ZIP. Merge its `VST2 Plugins` folder into the root of the MPC Sample microSD card.
2. Check for `VST2 Plugins/VigoBeatz - VST - DrumLab/plugin.json` on the card. Keep the instrument bundle together.
3. Safely eject the card and restart SamplOS. Hold **SHIFT** and press **SAMPLE SELECT** to open Instruments.
4. Select **DrumLab**, push the encoder to assign it, and open its instrument panel. Press **B2** to browse factory programs.

If DrumLab is already installed, shut down SamplOS and back up the old DrumLab folder outside `VST2 Plugins` before replacing it.

## Play and shape a kit

The pad grid starts with pad 1 in the bottom left. The bottom row has kick, snare, closed hat, and open hat. The second row has clap, rim, and percussion. The upper rows vary with the kit and can include toms, cymbals, 808s, alternate drums, and textures. A closed hat cuts off the open hat.

| Page | Controls |
| --- | --- |
| **Main** | Two engine-specific sound controls and decay, tail, or length |
| **Synth** | Engine, Tune, Character Mode |
| **Sat** | Drive, Character Amount, Cutoff |
| **Motion** | Resonance, Kit, LFO Rate |
| **Space** | LFO Depth, Humanize, Reverb |
| **FX** | Delay, Delay Division, Pad Select |
| **Mix** | Master and the 16 pad levels across six banks |

Turn the encoder to move through the banks and use **K1–K3** for the displayed controls. Use **Pad Select** on **FX** to choose which pad to edit. The visualizer follows the last hit, so its pad can differ from the edit pad.

![DrumLab Saturation page with Drive, Character Amount, Cutoff and a transfer curve](images/03-saturation.png)

Character modes cover clean, bit-reduced, tape, vinyl, analog, and clipped colors. Humanize varies pitch, amplitude, and transient strength between hits. The delay and reverb controls set sends to shared effects.

## 808 bass

![DrumLab 808 controls and pad layout in Atlanta Trap](images/02-808.png)

Try the 808 pads in **Atlanta Trap**, **Memphis**, or **Modern Drill**. Adjust **Tune** on **Synth** to set the pad’s base pitch. **Drive**, **Harm**, and **Decay** on **Main** shape the bass. The engine’s reference pitch is 65.41 Hz at MIDI note 60. Use compatible notes from SamplOS’s pad-note table with 16 Levels or external MIDI for chromatic offsets.

## Factory programs and recall

**B2** opens 128 programs. The first 16 are kits, followed by 112 individual drum presets. Kits include Golden Era, Brooklyn Dust, SP Dust, West Coast, Atlanta Trap, Memphis, Modern Drill, Neo Soul, and Experimental.

![DrumLab Mix page with individual pad levels](images/04-mix.png)

SamplOS project recall stores the current factory program and 35 exposed parameters, including the pad levels. Deep edits across all pads sit outside that saved parameter set. Reopen a heavily edited kit to check recall before using it in a performance.

## Compatibility and artwork

DrumLab is a self-contained VST2 instrument for SamplOS with its own audio engine and editor. The ZIP includes the ARM64 build for the MPC Sample and an ARM32 build. The SDK validator, host simulator, and audio audit passed. Physical playback and control testing of this public build is pending.

The images are VigoBeatz product panel renders from DrumLab 1.0.0. Sample Mods may reproduce this README and the credited product images in its DrumLab listing. DrumLab is proprietary software by VigoBeatz.
