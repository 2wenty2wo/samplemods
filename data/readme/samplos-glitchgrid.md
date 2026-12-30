<!-- samplemods:readme_path=plugins/glitchgrid/README.md -->
# GlitchGrid

GlitchGrid is a sixteen-lane stereo effect sequencer for SamplOS on the Akai MPC Sample. Place effects such as stutter, reverse, tape stop, gate, and bitcrushing at specific points in an Arranger track.

![GlitchGrid artwork showing the timeline with Stutter and Reverse regions](screenshots/01-glitchgrid.png)

## Install 0.2.0

Requires SamplOS beta .32 on the Akai MPC Sample. Get the [GlitchGrid installer ZIP](https://github.com/AldanisVigo/SamplOS-Releases/releases/tag/samplos-glitchgrid-v0.2.0).

1. Extract the ZIP. Merge its `VST2 Plugins` folder into the root of your microSD card.
2. Verify that `VST2 Plugins/VigoBeatz LLC - VST - GlitchGrid/plugin.json` is on the card. Keep the bundle together.
3. Safely eject the card and restart SamplOS.

## Program an effect

1. In the Arranger, select a track with audio or a pattern you can hear. Hold **SHIFT** and press **MUTE** to open the track mixer, then open that track's insert rack.
2. Select an empty insert slot. Hold **SHIFT** and turn the encoder to choose **GlitchGrid**, then push the encoder to open the editor.
3. In the timeline, start with a short Stutter region on the final beat of a bar. Loop that bar in the Arranger and press **PLAY** to hear the edit. Add a second lane such as Reverse to hear how the effects interact.

If you hear the track without edits, verify that the insert is active and that the playhead crosses a programmed region. See the [SamplOS user manual](https://github.com/AldanisVigo/SamplOS-Releases#arranger) for Arranger and mixer navigation. The installer includes `LICENSE.txt`.
