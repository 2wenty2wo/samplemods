<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="images/logo-dark-theme.png">
    <img width="1300" alt="Rotomatic by Bruderklang" src="images/logo-light-theme.png">
  </picture>
</p>
  
# Rotomatic for MPC Sample (running Melodee OS)
This is Rotomatic as a CLAP plug-in for the **MPC Sample**, running under [Melodee](https://github.com/keremimo/melodee-sample). 

It's the little sibling of the **[Rotomatic VST3](https://bruderklang.com/things/rotomatic/)**.

Marbles bounce around inside a spinning polygon, and every time one hits a wall it plays a note from the scale you picked. Turn up the gravity, add marbles, change the shape, and see what falls out.
| Scale Mode | Custom Scale | Pool Mode |
|---|---|---|
|<img width="1280" height="960" alt="Scale Mode" src="images/scale-mode.jpg" />|<img width="1280" height="960" alt="Custom Scale" src="images/custom-scale.jpg" />|<img width="1280" height="960" alt="Pool Mode" src="images/pool-mode.jpg" />|




### What you need
- [Melodee 0.17.1](https://github.com/keremimo/melodee-sample/releases) or newer
- A keygroup (.xpm program), plug-in or MIDI track to put Rotomatic on

### Quick start
1. Download `RotomaticMidiFx.clap` from the [latest release](../../releases/latest).
2. Copy it to `Melodee/Plugins/` on the SD card.
3. Put Rotomatic in the track's MIDI FX chain: **Stage → B2 → MIDI FX**.
4. Push the encoder to go full screen.
5. Press **+ / −** to add or remove marbles.
6. Turn the encoder to spin the polygon by hand.
7. Hold **SHIFT** for more parameters.
8. While holding SHIFT, turn the encoder for the second set.
9. **Set Timing to a division to lock the notes to the beat.**

### Important
- Pads need the chromatic layout, starting from C2 (pad 1 = C2), to work as intended.
- With Timing on, the MPC has to be playing, or you won't hear any notes.

### Modes
**Custom**: pads 1–12 turn C to B on or off, pad 13 resets to the root key.

**Pool**: each pad drops a marble that always plays that pad's note (up to 12). See Other controls below.

### Knobs
| Control | Name | What it does |
|---|---|---|
| K1 | **Shape** | Triangle to octagon |
| K2 | **Rotation** | Rotation speed (0–100%). The encoder sets the direction. |
| K3 | **Gravity** | −20 to 20. Negative pulls the marbles up, 0 leaves them floating. |
| SHIFT + K1 (set 1) | **Scale** | One of 10 scales, or the Custom or Pool mode |
| SHIFT + K2 (set 1) | **Key** | The scale's root key |
| SHIFT + K3 (set 1) | **Length** | Note length (0.1–2 s) |
| SHIFT + K1 (set 2) | **Timing** | Off: notes play on collision. 1:1 / 1:2 / 1:3 / 1:4 / 1:5 / 1:6 / 1:7 / 1:8 - notes wait for the next division of the beat. |
| SHIFT + K2 (set 2) | **Collision** | Marbles also bounce off each other, playing more notes |
| SHIFT + K3 (set 2) | **Velocity** | Impact (harder hit = louder) or a fixed velocity from 1 to 127 |

### Other controls
| Control | Mode | What it does |
|---|---|---|
| + / − | Scales, Custom | Add / remove a marble (up to 10) |
| + / − | Pool | Shift the pads' octave for the next marbles |
| + and − together | All | Remove all marbles |
| Pads 14, 15, 16 | Scales, Custom | Turn octaves −1 / 0 / +1 on or off |
| Pads 1–12 | Custom | Turn notes C to B on or off |
| Pad 13 | Custom | Reset the custom notes to the root key |
| ERASE | Pool | Erase mode on / off: pads remove their marbles |

### Good to know
- SEQ RECORD records your pad presses, not Rotomatic's notes: Melodee records the notes before the MIDI FX chain. Freeze the track to keep what Rotomatic played.

## Credits and license

Rotomatic is made by [Bruderklang](https://bruderklang.com). It runs on [Melodee](https://github.com/keremimo/melodee-sample) by Kerem Kiliç (Ellic Studio).

Free to use, including in commercial music. Please don't sell it or bundle it with anything paid. See [LICENSE.txt](LICENSE.txt). Third-party components are listed in [THIRD_PARTY_LICENSES.txt](THIRD_PARTY_LICENSES.txt).

Rotomatic is not affiliated with or endorsed by inMusic or Akai Professional. MPC and MPC Sample are trademarks of inMusic Brands.
