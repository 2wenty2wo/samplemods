<p align="center">
  <img width="1000" alt="Groovomatic by Bruderklang" src="images/logo.png">
</p>

# Groovomatic for MPC Sample (running Melodee OS)
Groovomatic is a 60s/70s inspired music visualizer for the **MPC Sample**, running under [Melodee](https://github.com/keremimo/melodee-sample) as a CLAP effect.

It has three scenes that move with your music. Turn the encoder and they slowly melt into each other, with some weird shapes in between, or let them morph on their own. Your sound passes through untouched.

| <img width="1280" height="872" alt="Target: concentric rings in orange, yellow, red, green and brown on cream" src="images/target.png"> | <img width="1280" height="872" alt="Flower: nested star-like petals in pink, purple, teal, yellow and orange" src="images/flower.png"> | <img width="1280" height="872" alt="Blobs: a wavy grid of rounded shapes in orange, dark red, purple and cream" src="images/op-blobs.png"> |
|---|---|---|
| <img width="1280" height="872" alt="Halfway between Target and Flower: soft wavy rings in red, orange, yellow and navy" src="images/target-flower.png"> | <img width="1280" height="872" alt="Halfway between Flower and Blobs: a black and white flower surrounded by blobs" src="images/flower-op-blobs.png"> | <img width="1280" height="872" alt="Halfway between Blobs and Target: large liquid shapes in green, cream, orange and brown" src="images/op-blobs-target.png"> |


### What you need
- [Melodee 0.17.1](https://github.com/keremimo/melodee-sample/releases) or newer

### Quick start
1. Download `Groovomatic.clap` from the [latest release](../../releases/latest).
2. Copy it to `Melodee/Plugins/` on the SD card.
3. Hold **SHIFT** and press **KNOB FX** to open the effect chains, then press **B3** until you're on the master's chain.
4. Push the encoder on the **+**, choose **Plug-ins**, then **Groovomatic**.
5. Push the encoder again to go full screen.
6. Play something and play around with the controls.

### Important
- Groovomatic reacts to the sound that goes through it. On the master chain it sees the whole mix, on a track's chain only that track.
- If you only see a plain list of parameters, turn on **Settings → SCREEN → Plug-in screens**.

### Full and Lite
**Groovomatic** draws at full resolution, at up to 18 frames per second.

**Groovomatic Lite** (`GroovomaticLite.clap`) has the same scenes and controls at half the resolution and up to 12 frames per second, so it's lighter on the CPU. Try it if your project is already working the MPC hard. You can have both installed.

### Knobs
| Control | Name | What it does |
|---|---|---|
| K1 | **Density** | How many bands fit on the screen. Also sets the number of petals in Flower (5 to 9). |
| K2 | **Motion** | How fast everything moves |
| K3 | **React** | How strongly the picture reacts to the music. At 0% it just drifts along. |
| SHIFT + K1 | **Gap** | Thickness of the outlines between the colours |
| SHIFT + K2 | **Drift** | Morphs through the scenes on its own, in time with the project's tempo. Higher is faster, 0% is off. |
| SHIFT + K3 | **Glide** | How smoothly the picture follows the encoder. Higher is slower. |

### Other controls
These work in full screen.

| Control | What it does |
|---|---|
| Encoder | Blend to the next or previous scene. It takes 50 clicks to get from one to the next, and they go round in a loop. |
| Encoder push | Move the colours one band along |
| + / − | Next / previous palette: Seventies, Mod 66, Psychedelic, Op Art, Lounge, Avocado |

### Good to know
- When the music stops, the picture calms down to a slow motion. Drift pauses too, until there's sound again.
- The logo shows for about 2 seconds at the start. Turn or push the encoder, or press **+ / −**, to skip it.
- Want it on a bigger screen? Turn on Melodee's **Settings → SCREEN → Screen mirror**. [How to connect it](https://github.com/keremimo/melodee-sample/blob/main/docs/guide/settings.md#screen-mirror).

## Credits and license

Groovomatic is made by [Bruderklang](https://bruderklang.com). It runs on [Melodee](https://github.com/keremimo/melodee-sample) by Kerem Kiliç (Ellic Studio).

Free to use, including in commercial music and videos. Please don't sell it or bundle it with anything paid. See [LICENSE.txt](LICENSE.txt). Third-party components are listed in [THIRD_PARTY_LICENSES.txt](THIRD_PARTY_LICENSES.txt).

Groovomatic is not affiliated with or endorsed by inMusic or Akai Professional. MPC and MPC Sample are trademarks of inMusic Brands.
