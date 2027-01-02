# GreasyCratez Bowz 0.6.0

![Bowz](docs/screenshots/bowz.png)

Bowz is an eight-note bowed-string instrument for standalone Akai MPC. It models the string, the bow and the wooden body, with no recordings. PLAY is a close-up of the instrument itself: stop a string with a finger, and draw the bow across with another.

## Play

Tap Violin, Viola, Cello or Bass, and a way of bowing. Mute and Trill switch on and off. The picture has two halves.

- **Left, the fingerboard.** Touch a string and it sounds for as long as the finger stays. Along the string is pitch: a touch lands on the nearest note, then slides freely. The finger mark stays behind: that is the note the bow plays next. Touch the nut, at the far left, for the open string.
- **Right, the bow.** Put a finger on a string and drag up and down. Faster is louder and brighter, slower is softer, a turn is a new stroke, and a bow that stands still is silent. Nearer to the bridge is thinner and glassier. The bow stays on the string where the finger landed. Held keys are bowed instead, all together. With Pizzicato on, dragging across the strings strums them.
- **Bowing: Auto or Hand.** In Auto, keys and fingers sound by themselves, and a finger on the bow takes over. In Hand nothing sounds until the bow is drawn: hold keys with one hand, bow with the other.

From the keys: velocity is bow speed, aftertouch digs in, the mod wheel adds vibrato, an expression pedal (CC 11) fades. The first three programs are Legato: one line, overlapping keys are slurred. Choose Arco for chords.

Turn Morph through Violin at 0%, Viola at 33%, Cello at 67% and Double Bass at 100%. The readout names the nearest instrument. The transition is continuous. The key keeps its pitch. Try E5 on violin, D4 on viola, D3 on cello and A1 on bass.

- Pressure sets the baseline force. Press adds force, edge and level. Leave headroom on Pressure for expression.
- Position travels from the fingerboard towards the bridge. Slide moves around the knob setting. Start at 50%.
- Stroke is selected at note-on. Arco plays chords. Legato connects overlapping keys in a single line and returns to the last held key. Tremolo repeats bow accents. Pizzicato decays even while held.
- Players selects Solo or Trio. Each Trio note is three strings with three players, who differ a little in timing, tuning and vibrato. Vibrato grows after the onset. Room adds stereo reflections. Volume sets the final level.

Enable MPE on the MPC track and use the MPE button to check zone and bend settings. Per-note channel pressure and CC74 have fixed destinations. Turn MPE off to use ordinary velocity, pitch bend, sustain and the knobs. Slide requires a controller or pads that send it.

## FULL, Bow View and Angle

The FULL tab puts the instrument over the whole screen, so a stroke of the bow can be longer. Its right edge chooses Bow View, Bowing and Angle.

- **Upright** (as before): strings lie across the screen, the bow is drawn up and down.
- **Across:** the instrument stands up like a cello. Strings run from top to bottom, low on the left. Stop them in the upper part and draw the bow sideways below, over the full width. The bow stays on the string above the place where it landed.
- **Tilted:** as Upright, with the bow at 40 degrees. Only movement along the bow counts.

Bow View also changes the PLAY page. It is a setting of the player: programs do not change it, and it has no Q-Link.

**Angle** adds scratch and edge and takes away some of the fundamental. 0 % is the sound of 0.4.2. It is on the FULL page and its first Q-Link.

## BOWING: Bow Loop, Bridge Tone and Mod Wheel

**Bow Loop** records the strokes of your finger with the song. The MPC records the notes, Bowz records the bow, so a bow pattern can run under notes that change.

1. Press the record key on FULL (or turn Bow Loop to Record on BOWING). Loop Length is 1, 2, 4 or 8 bars.
2. Start the MPC and draw the bow. The take begins with the first touch and replaces the old one. In later rounds a finger writes over what is there.
3. Stop the MPC. Bow Loop goes to Play, and the bow moves by itself when the song plays.

The take is saved with the project. A finger on the bow always wins. Notes come from keys, pads or the sequence: fingers on the drawn fingerboard are not recorded. Bow Loop is no automation target. It is silent while the MPC is stopped.

**Bridge Tone** sets how much Position changes the sound: glassy, gritty and thin close to the bridge, soft and dark over the fingerboard. 0 % is the sound of 0.5.0. **Mod Wheel** to Position lets the wheel take the bow from where the Position knob stands to the bridge, in place of vibrato.

## PLAYING

- **Short Bows.** Staccato stops the bow on the string. Spiccato throws it at the string, which rings on a little. Length sets how long (Spiccato takes 60% of it), Bite how hard it starts. They work with Arco and Legato, and one tap of a key gives the whole stroke.
- **Trill.** Trill Step is a half step, a whole step, a minor third or the next note of the scale. Trill Speed is there and back, per second. Trill By Press trills only while a key is pushed in (aftertouch or MPE pressure).
- **Slide,** between Legato notes. On: the finger slides, Glide sets how long. Off: the next note is there at once. New Bow: the bow turns for every note.
- **Harmonic.** The finger only touches the string: a glassy tone at the same note, or an octave, a twelfth or two octaves above the key. Above E7 it comes down by octaves.
- **Mute.** The clamp on the bridge. Mute Weight goes from light wood to the heavy practice mute.
- **Scale Lock and Key** hold fingers on the drawn fingerboard to a scale, sliding too. Keys and pads are left alone. Choosing a program does not change these two.

A bow drawn by finger ignores Short Bows. All of this is off in the first seven programs, which sound exactly as in 0.3.0.

## KNOBS and BODY

KNOBS holds the sound of bow and wood. BODY shows the whole instrument; it changes with Morph. Attack sets the bow rise and Release sets note-off decay. Rosin roughens the sliding hair. Warmth damps the top end. Speed and Depth set tremolo rate and lift. Glide sets legato time. Spread controls Trio separation and tuning.

The first seven programs run from First Violin through Chamber Trio. Five more show PLAYING: Muted Strings, Bouncing Bow, Short Cellos, Glass Harmonics and Press To Trill. `tests/demo.cpp` plays a short phrase on each of those twelve.

The other eighteen of the 30 programs cover violin, viola, cello and bass chords, the sections, fiddle, pizzicato, short bows, low tremolo, bowing at the bridge, a slow swell, a sliding solo, a muted section and a cello trill.

## Model and research

Bass uses sounding pitches.

**The string** (`src/bow_string.h`) is a digital waveguide cut in two at the bow. Rosin friction decides sample by sample whether the hair holds the string or lets it slide, after McIntyre, Schumacher and Woodhouse (1983). There is no oscillator. Left alone such a string often slips twice per cycle for a tenth of a second or longer, like a beginner. A trained arm finds the mix of force and acceleration that gives one slip per cycle from the start (Guettler's perfect attack; see [Lampis, Mayer and Chatziioannou 2024](https://acta-acustica.edpsciences.org/articles/aacus/full_html/2024/01/aacus240063/aacus240063.html)). Here the arm holds harder just after a slip and lets go when the cycle is over. Notes speak in a few milliseconds and stay clean at every Pressure and Position.

**The body** (`src/bow_body.h`) has eighty resonances and a direct path for the air above them. How strong it is from low to high (`src/bow_voicing.h`) was fitted by `tools/fit_wood.py` to recordings of violin, viola and cello sections (Versilian Studios VSCO 2 CE, CC0). No recording is in the plugin. There was no double bass to fit to: it is the cello, lower. The single resonances are design choices. A faster, heavier bow is brighter.

`tests/regime.cpp` counts slips per cycle over the whole range, `tests/onset.cpp` measures how soon a note speaks, `tests/play.cpp` slurs, dynamics and controllers, `tests/touch.cpp` the two touch halves, `tests/hands.cpp` everything on PLAYING, `tests/loop.cpp` Bow Loop, Bridge Tone and Mod Wheel, `tests/limits.cpp` the extremes.

Two parts of PLAYING are simpler than the real thing. A harmonic is a string of the sounding length with fewer overtones and more hair noise, not a long string touched at a node. The mute is a filter between string and wood, with estimated values, not fitted to recordings.

The panel is spruce with violin varnish between flamed maple sides, like the instrument. The four fiddles and the bow are own Blender models. Bundled fonts keep their own licences (tools/fonts).

## Install and verify

Copy the whole GreasyCratez - VST - Bowz folder into VST2 Plugins on the drive. MPC OS 3.10.1 or later is required. Enable Enhancements and External Plugin Support under Preferences → Enhancements (Beta). MPC Sample cannot load instruments.

## Status

0.6.0. Tested on the MPC Key 61 (MPC OS 3.11.0.12). Its pictures take 92 MB in memory (43 MB in 0.4.2). CPU on the MPC is not measured; eight held Trio notes are the heaviest case. A harmonic and the mute are simplified, as described above. There is no separate left-handed drawing.

Build with `python tools/build_all.py` from a checkout inside the MPC Plugin SDK.

## Changes

- **0.6.0**: Bow Loop, Bridge Tone, Mod Wheel to Position, and the BOWING page. Saved projects sound as before.
- **0.5.0**: Bow View (Upright, Across, Tilted), the full-screen FULL tab, and Angle. Saved projects sound and look as before. Tested on the MPC Key 61 (MPC OS 3.11.0.12).
- **0.4.2**: factory preset volumes evened out, so this plugin matches the other GreasyCratez instruments. Saved projects keep their volume. Tested on the MPC Key 61 (MPC OS 3.11.0.12).
- **0.4.1**: 30 programs (18 new).
- **0.4.0** (2026-12-28): first public release.

## Contact

Found a bug? Open an issue here with the plugin version, your MPC model and MPC OS version.
Anything else: [support@greasy.wtf](mailto:support@greasy.wtf). New releases and announcements:
[Discord](https://greasy.wtf/discord). Made something with it? We love being tagged:
[X @GreasyCratez](https://x.com/GreasyCratez) · [Instagram @greasy.wtf](https://instagram.com/greasy.wtf) ·
[Reddit u/GreasyCratez](https://www.reddit.com/user/GreasyCratez/),
or post it in #show-and-tell on [Discord](https://greasy.wtf/discord).
All GreasyCratez plugins: [greasy.wtf/cratez](https://greasy.wtf/cratez) and [mpcplug.com](https://mpcplug.com).
The plugins are free. [Leave a tip](https://ko-fi.com/greazy).

## Licence

MIT, Copyright (c) 2026 GreasyCratez. See [LICENSE](LICENSE). Fonts: SIL Open Font License.
