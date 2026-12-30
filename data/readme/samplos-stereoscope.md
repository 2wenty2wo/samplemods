<!-- samplemods:readme_path=plugins/stereoscope/README.md -->
# StereoScope

StereoScope is a live stereo analyzer for SamplOS on the Akai MPC Sample. Use it on a track or the master to check stereo spread, left and right balance, and how closely the two channels move together.

![StereoScope artwork showing the live trace, correlation, and stereo meters](screenshots/01-stereoscope.png)

## Install 1.1.0

StereoScope 1.1.0 includes its own live editor for SamplOS beta .32 on the Akai MPC Sample. Download the [StereoScope 1.1.0 ZIP](https://github.com/AldanisVigo/SamplOS-Releases/releases/tag/samplos-stereoscope-v1.1.0).

1. If StereoScope 1.0.0 is already installed, close SamplOS and back up the old StereoScope folder outside `VST2 Plugins`. The Plugin Manager skips bundles that are already installed.
2. Extract the ZIP. Merge its `VST2 Plugins` folder into the root of your microSD card.
3. Verify that `VST2 Plugins/VigoBeatz LLC - VST - StereoScope/plugin.json` is on the card. Keep the bundle together.
4. Safely eject the card and restart SamplOS.

For a fresh install through Plugin Manager, use SamplOS build `55ea3d4` or a build that includes its mixer insert installation fix. Scan the catalog and select **StereoScope** under **Knob FX + Inserts**. Press **B2 Releases**, choose 1.1.0, then press **B3 Install**.

## Open the analyzer

Open a track or master insert rack. Select an empty slot, hold **SHIFT**, and turn the encoder to choose **StereoScope**. Push the encoder to open the editor. Start playback or play the source routed to that insert.

| Control | Use |
| --- | --- |
| K1 or encoder | Adjust Zoom to change the scale of the scope trace. |
| K3 | Adjust Average to smooth the readings. |
| B2 | Toggle Freeze to hold or resume the live display. |
| K2 | Adjust the insert Mix. Keep it above zero to see the live display. |
| B3 | Toggle Bypass. |

The left and right meters help you spot channel imbalance. The mid and side meters show how much of the signal is shared by both channels and how much differs. Correlation near +1 means the channels are moving together. Sustained negative readings are a reason to listen to the mix in mono.

If the trace is blank, release Freeze and check that the insert is active and the selected track or master is receiving audio. See the [SamplOS user manual](https://github.com/AldanisVigo/SamplOS-Releases) for mixer navigation.
