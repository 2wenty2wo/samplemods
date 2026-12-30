<!-- samplemods:readme_path=plugins/xland/README.md -->
# XLand! for MPC Sample

This library adds factory presets and multisamples to the XLand! engine built into SamplOS on the Akai MPC Sample. Presets can use up to four parts for layered sounds and keyboard splits.

![XLand! performance screen showing the four parts in Full Strings](screenshots/01-performance.png)

## Install library 0.9.0

Requires SamplOS beta .32 on the Akai MPC Sample. Get the [XLand! library ZIP](https://github.com/AldanisVigo/SamplOS-Releases/releases/tag/samplos-xland-v0.9.0).

1. Extract the ZIP on your computer. Copy its `XLand` folder into `SamplOS/Instruments` on your microSD card. Create the `Instruments` folder if needed.
2. Verify that `SamplOS/Instruments/XLand/library.json` is on the card.
3. Safely eject the card and start SamplOS.

## Load a preset

1. From Main, the sequence grid, or an Arranger pattern track, hold **SHIFT** and press **SAMPLE SELECT**.
2. Select **XLand!** and push the encoder. Turn it to browse the presets.
3. Push the encoder or press **B3** to load the highlighted sound. Wait for the performance screen, then play the pads. Press **B2** from the performance screen to return to the presets.

![XLand! preset browser with Full Strings highlighted](screenshots/02-preset-browser.png)

## Play and edit the parts

Turn the encoder to select a part from A to D. **K1** adjusts level, **K2** adjusts pan, and **K3** adjusts tone for the selected part. The slider adjusts the instrument output. Use the pads or **16 Levels** to play, then record into a sequence or the Arranger.

Keep the library on the card to recall projects and user presets that use XLand! sounds. Sample credits and license notices are in `SamplOS/Instruments/XLand/Licenses`. See the [XLand! section of the SamplOS user manual](https://github.com/AldanisVigo/SamplOS-Releases#xland) for more.
