<p align="center">
  <img width="1300" alt="Sketchomatic by Bruderklang" src="images/logo.png">
</p>

# Sketchomatic for MPC Sample (running Melodee OS)
Sketchomatic turns your **MPC Sample** into a drawing toy that plays music. It runs under [Melodee](https://github.com/keremimo/melodee-sample) as a CLAP MIDI FX.

The fader moves the pen up and down, the encoder moves it left and right. Press play and your drawing plays as notes, like a piano roll: the width is the length of the loop, the height is the pitch, and the colour is the velocity.

| <img width="1280" height="872" alt="A drawing of blue mountains with a red snow line, a yellow sun and a green meadow, with the playhead crossing the peak" src="images/landscape.png"> | <img width="1280" height="872" alt="A smiley face drawn in red, yellow, blue and green, with the notes under the playhead drawn thicker" src="images/smiley.png"> | <img width="1280" height="872" alt="Four wavy lines in red, green, blue and yellow, playing as four voices" src="images/waves.png"> |
|---|---|---|

### What you need
- [Melodee 0.17.1](https://github.com/keremimo/melodee-sample/releases) or newer
- A plug-in, keygroup or MIDI track

### Quick start
1. Download `Sketchomatic.clap` from the [latest release](../../releases/latest).
2. Copy it to `Melodee/Plugins/` on the SD card.
3. On Stage, press **B2** until you see **MIDI FX**. Push the encoder on the **+**, choose **Plug-ins**, then **Sketchomatic**.
4. Push the encoder again to go full screen.
5. Press **SHIFT + Pad 9**, turn the encoder to **Mod Wheel**, then press **SHIFT + Pad 9** again to go back.
6. Pull the fader all the way down once. The black message on the screen goes away, and you're ready to draw.
7. Move the fader and the encoder, then press play.

### Important
- The fader draws only when it's set to **Mod Wheel** (step 5) and Sketchomatic is in full screen.
- After loading a project, pull the fader all the way down once before you go on drawing.
- Your instrument gets the mod wheel too. If the sound wobbles while you draw, turn down its mod wheel amount.
- Don't move the fader while **SEQ RECORD** is on. Melodee records the mod wheel, and when it plays back, the pen moves on its own.
- If you only see a plain list of parameters, turn on **Settings → SCREEN → Plug-in screens**.

### Drawing
These work in full screen.

| Control | What it does |
|---|---|
| Fader | Pen up and down |
| Encoder | Pen left and right |
| Encoder push | Lift the pen to move without drawing. Push again to put it down. |
| + / − | Louder / softer colour |
| ERASE | Clear the drawing. Press it again to bring it back. |

### Colours
| Colour | Velocity |
|---|---|
| Yellow | 40 |
| Blue | 70 |
| Green | 100 |
| Red | 127 |

Draw over a line to change its colour.

### Knobs
| Control | Name | What it does |
|---|---|---|
| K1 | **Length** | How long the drawing is: 1, 2, 4, 8, 16 or 32 bars |
| K2 | **Scale** | Chromatic, Major, Minor, Dorian, Major pentatonic, Minor pentatonic or Blues |
| K3 | **Range** | How many octaves fit in the height: 1 to 5, or all notes |
| SHIFT + K1 | **Step** | How often it looks for new notes: 1/4, 1/8, 1/16 or 1/32 |
| SHIFT + K2 | **Voices** | How many notes can play at once, 1 to 16 |
| SHIFT + K3 | **Root** | The root note of the scale. Its rows are darker on the screen. |

### Good to know
- A level line plays as one long note. Where it changes colour, the note plays again at the new velocity.
- A steep line hits many notes at once. **Voices** limits how many of them you hear.
- For a mono sound, set **Voices** to 1. Then the highest line is the melody.
- Set **Length** to match your clip. Melodee doesn't tell plug-ins how long a clip is. In Song mode with **LOOP** on, the drawing follows the loop by itself.
- Notes you play on the pads go through as usual, so you can play along.
- The drawing is saved with your project.
- The logo shows for about 2 seconds at the start. Turn or push the encoder, or press **+ / −**, to skip it.

## Credits and license

Sketchomatic is made by [Bruderklang](https://bruderklang.com). It runs on [Melodee](https://github.com/keremimo/melodee-sample) by Kerem Kiliç (Ellic Studio).

Free to use, including in commercial music and videos. Please don't sell it or bundle it with anything paid. See [LICENSE.txt](LICENSE.txt). Third-party components are listed in [THIRD_PARTY_LICENSES.txt](THIRD_PARTY_LICENSES.txt).

Sketchomatic is not affiliated with or endorsed by inMusic or Akai Professional. MPC and MPC Sample are trademarks of inMusic Brands.
