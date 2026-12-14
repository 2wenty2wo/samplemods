# Rotomatic for MPC Sample (running Melodee OS)

This is Rotomatic as a CLAP plug-in for the **MPC Sample**, running under [Melodee](https://github.com/keremimo/melodee-sample). It's the little sibling of the [Rotomatic VST3](https://bruderklang.com/things/rotomatic/).

Marbles bounce around inside a spinning polygon, and every time one hits a wall it plays a note from the scale you picked. Turn up the gravity, add marbles, change the shape, and see what falls out.

## What you need

- An MPC Sample running **Melodee 0.13.2 or newer**.
- .xpm programs (demo program provided)
- To play the notes with **MIDI only** (driving other tracks instead of Rotomatic's own sound), you need a Melodee build that passes plug-in notes on to other tracks. Stock Melodee doesn't do that yet. Until it does, use [this fork](https://github.com/m-brudi/melodee-sample/tree/plugin-midi-out). **Program** mode works on stock Melodee.

## Install

1. Download the zip from the [latest release](../../releases/latest) and unzip it.
2. Copy `Rotomatic.clap` into `Melodee/Plugins/` on the SD card.
3. Put the card back in, start Melodee, and pick **Rotomatic** as a track's plug-in.

No `.xpm` programs of your own yet? The zip also has a `Rotomatic Demo XPM` folder. Copy it into Melodee's expansions folder, `Melodee/Samples/Expansions/` on the card. Any folder on the card works too, but that one is easy to find. It's a plain saw wave, nothing fancy, but it gets the marbles making noise. Push the encoder and browse to `Melodee/Samples/Expansions/Rotomatic Demo XPM`.

## Playing it

Drop in a marble with **+** and let it bounce. Every wall hit plays a note from your scale, and harder hits play louder if you want them to. That's it. The rest is just tweaking how chaotic it gets.

### The screen

| Control | What it does |
|---|---|
| Knobs 1–3 | **Shape**, **Rotation**, **Gravity** |
| Hold **SHIFT** + knobs 1–3 | **Scale**, **Key**, **Note length** |
| Encoder wheel | Spin the polygon by hand. Auto-rotation takes over again when you stop, in the direction you last spun it. |
| Encoder push | Program: open the sound browser. MIDI only: pick the MIDI channel. |
| **−** / **+** | One marble less / more. Press both at once to empty the container. |
| Pads 14–16 | Turn octaves −1 / 0 / +1 on and off. Notes are picked from whichever octaves are on. |

- **Shape** is the polygon: triangle up to octagon.
- **Rotation** is the spin speed (0–100%). The encoder wheel sets the direction.
- **Gravity** goes from −20 to 20. Negative gravity pulls the marbles up, and 0 leaves them floating wherever they're heading.
- **Note length** runs from 0.1 to 2 seconds.

### Sound

- **Program**: Rotomatic plays its notes with an MPC `.xpm` program. Push the encoder to open the browser: turn the wheel to move, push or **+** to open a folder or load a program, **−** to go back up. Rest on a program for a moment to hear a preview.
- **MIDI only**: Rotomatic stays quiet and sends its notes on a MIDI channel. Push the encoder, turn it to pick the channel, and push again. Then set another track to listen on that channel. This needs the Melodee build mentioned above.

### Scales

**Scale** (SHIFT + knob 1) picks one of the usual suspects (Major, Minor, Harmonic and Melodic minor, the modes, Blues), plus two specials:

- **Custom**: pads 1–12 turn notes C to B on and off, so you can build your own scale. Pad 13 resets it to the root note.
- **Pool**: every pad drops in a marble that always plays that pad's note, so you choose exactly what's bouncing around. Hit **ERASE**, then pads to take marbles out (tap **ERASE** again to stop). **−** / **+** shift the pads up and down an octave. **−** and **+** at once clears them all. Up to 12 marbles.

### More settings

These live on the plug-in's parameter pages:

- **Timing**
  - **Sync** off: notes play the moment a marble hits a wall.
  - **Sync** on: notes wait for the next beat division (**Division** 1:1 = a beat, 1:2, 1:4, 1:8), so the chaos lands on the grid. Sync follows the MPC's transport, so with Sync on you only hear notes while it's playing.
- **Marbles**
  - **Marbles Collision**: marbles bounce off each other too, not just the walls. Expect more notes.
  - **Volume From Velocity**: hits play louder the harder they are. Off, every note plays at **Volume**.
- **Output**: **Sound** and **MIDI Channel**, see above.

### Pad lights

The pads Rotomatic uses light up: the track colour for what's on, faint white for what you can turn on, and white for reset.

**Set the pads to C chromatic.** Rotomatic only sees which notes the pads send, not which pad you hit. So the octave buttons (pads 14–16) and the Custom scale pads only work when the pads are laid out chromatically from C, with pad 1 on C2. Hold the **SAMPLE** button to open the pad layout and pick Chromatic with C as the root. Keep the default octave and no transpose. On any other layout the pads play other notes, and Rotomatic reacts to those instead, so the octave pads may end up toggling something else or nothing at all. Pool doesn't care: there, every pad just drops a marble with whatever note it plays.

## Bugs and feedback

Open an [issue](../../issues) or write to michal@bruderklang.com.

Made by [Bruderklang](https://bruderklang.com). Melodee is by Kerem Kilic.
