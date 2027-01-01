# GreasyCratez Gremlinz 0.3.1

![Gremlinz](docs/screenshots/gremlinz.png)

Standalone instrument • standard MIDI • works with the matching hardware synth

A six-voice synthesizer for Akai MPC standalones that can also **play and control a hardware synth it works with**.
One switch, **Sound**, says what the panel does:

| Sound | What happens |
|---|---|
| **Inside** | Our own engine plays. Nothing is ever sent anywhere. |
| **Hardware** | Our engine is silent. Notes, pedal, bend, pressure and 42 controls go to the synth, and its knobs move the plugin's. |
| **Both** | One touch plays and moves both. |

This is an early build: the link and the core of the engine, made to be judged by ear. The engine, the waves and
the programs are our own; nothing is taken from the maker's firmware, presets or samples. Not affiliated with or endorsed by the maker.

## Status (honest)

- **The plugin is tested on an MPC Key 61 (MPC OS 3.11.0.12); the link has never been tried with a real synth.** The measurements below
  were made on a PC. The messages were compared byte by byte with the synth's published MIDI chart; whether the synth answers as the
  chart says is not known yet.
- **Built:** the filter, both envelopes, two LFOs with step shapes, the 7 x 13 matrix, two macros, Poly / Mono / Unison / Para, and
  six oscillator types: **Morph, Swarm, Partials, Twin, Fold, Pair FM**. The rules of the link and all its settings. Thirty programs.
- **Not built inside yet:** the other oscillator types, the three effects, the arpeggiator, and the
  import of preset files. Their parameters exist (so that projects stay valid later) but are not on the pages.
- The engine is modelled on descriptions and the manual, not measured against the synth. Do not expect the two to sound the same.

### Oscillator types that are not built yet

They can be chosen (the synth has them), and a built one plays in their place. The screen says so: "String (Partials)".

| Plays as | Types |
|---|---|
| Morph | Tables, Tape, Scan, Chop, Multi |
| Swarm | Dust, Rough Saw, Cloud, Motes, Chord, Comb |
| Partials | String, Vowel, Still, Phase |
| Twin | Bent, Lick, Surgeon |
| Fold | Talk, Growl, Wreck |
| Pair FM | Struck, Hits, Cross |

Multi, Surgeon, Comb, Phase and Wreck will process Osc A when they are built; today they are a second oscillator like the rest.

## Connecting the synth

1. USB cable from the synth to the MPC (Output = USB). With a 5-pin cable choose 5-pin A or B; "MPC port" leaves it to the MPC.
2. On the synth: MIDI channel 1 in and out (or the same number as **Channel** on LINK), MIDI To and From USB on, Knob Send CC on,
   Program Change receive on. If its keys play this plugin's track, set its Local control off, or every note sounds twice (Link then
   shows "Keys Twice").
3. Close the maker's own software if a computer is connected too.
4. Set **Sound** to Hardware or Both. **Link** says Off, Searching, Connected, Blocked or Keys Twice.

What to expect:

- **Loading a program or a project never changes the synth by surprise.** A control is sent when you move it, when automation moves it,
  or when it comes back with the project and the synth had it before (**Recall**). Controls the synth has not told us about show "--"
  in Hardware mode. **Send All** sends all of them at once, and **Programs To Synth** does so with every program you pick.
- **Preset** (1-512) selects the synth's own presets. Turning through them sends only the one you stop at. After a preset change the
  synth does not report its values, so the controls show "--" until you touch them.
- The synth offers no control over its oscillator types, matrix, LFO shapes and so on by MIDI. Those knobs are for the inside engine only.
- **Filter FM** goes out only when **Keys** is 49; the smaller model has no such control.
- **Type By Macro** is a trick for a synth preset whose macros are assigned to the oscillator types. Its values are a calculation
  that nobody has tried. Off by default.
- **Inside Delay** holds our engine back by up to 30 ms, so that it lines up with the synth's sound coming back into the MPC.
- **Panic** sends a note-off for every note and lifts the pedal.

## Pages

![The PLAY page](docs/skin-preview/01-PLAY.png)

Six function keys: PLAY / KEYS, OSC, FILTER / CYCLE, LFO / STEPS, MATRIX / MACROS, **LINK** / **SYNTH** (effects, gate and spice: these move the
synth only). The keys at the top right are **Sound**. A blue dot marks a control that the synth has too.

PLAY has both oscillators side by side: **Osc A**, **Osc B**, the filter, and the levels with the two macros. Osc B is silent until you turn up
**Osc B Level**. The OSC page has the tuning of both. The envelope is on FILTER, the synth's presets are on LINK.
Drag the three strips for Macro 1, Macro 2 and the wheel. The display shows the two oscillator types, the wave that is heard and its level.
The panel is drawn for this plugin: no logo, name or picture of the maker is on it.

### The matrix

![The MATRIX page](docs/skin-preview/08-MATRIX.png)

All 91 crosspoints are on one page: seven sources down the side, thirteen destinations along the top.

1. Tap a crosspoint. It gets an orange frame.
2. Drag the bar at the bottom, or turn the Q-Link **Point Amount**. White adds, blue takes away. **ZERO** clears it.
3. Tap a **SLOT** name to choose what that column moves. The list closes when you pick.

Pitch is shown in semitones, everything else in percent. WAVE A and TIMB A move Osc A; for Osc B give a slot B Wave or B Timbre.
A slot can also move a whole source: with + the wheel (say) brings the LFO in, with - it takes it away. The FX destinations do nothing inside yet.

Q-Links go down the columns. On MATRIX they are, in order: source, then the thirteen amounts of the row that is lit, then **Point** and
**Point Amount** (choose any crosspoint, set it: the way the hardware does it). The dots on PLAY show the same amounts.
On STEPS the same few knobs show whichever step is chosen.

## Tests

`python tools/build_all.py` builds the skin, the tile and the plugin. `python tests/run_all.py` runs everything: the builds, the host simulator, the interface check, the MIDI tests, the sound tests (both with
memory and undefined-behaviour checkers, in WSL), the comparison of the code with `docs/midi-map.json` and `docs/DESIGN.md`, and the CPU
bench. Nothing is installed by it.

Measured on a PC:

- Tuning within 0.01 cents from A1 to C7 in all six types. The filter falls 12 dB an octave, and sings in tune within
  0.3 cents from 62 Hz to 8 kHz.
- Foreign tones (aliasing): -80 dB or better for Morph and Partials, -65 to -87 dB for Fold and Pair FM in ordinary settings. The rough
  corners are audible as such: Twin with high sync on very high notes -49 dB, Fold with a saw folded hard -43 dB.
- The first eight programs are matched to about -17 dB for a held four-note chord.

**CPU**, share of one core of the PC at 44.1 kHz and 128 frames: the heaviest program, Bog Crawl, about 1.4 % with six notes, about 0.2 % per
voice; the heaviest pair of types with the whole matrix busy about 1.8 %; Hardware mode about 0.03 %. The MPC is many times slower and has
not been measured: **Load** on the LINK page shows the real share there.

## Install

MPC OS 3.10.1 or later. Switch on Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support. Copy the folder
`GreasyCratez - VST - Gremlinz` into a folder named `VST2 Plugins` on a drive. It is an instrument, so it does not run on the MPC Sample.

MIT licence. The code is ours: the MIDI link is the family's shared `hw_link.h`.

## Changes

- 0.3.1: first public release.

## Contact

Found a bug? Open an issue here with the plugin version, your MPC model and MPC OS version.
Anything else: [support@greasy.wtf](mailto:support@greasy.wtf). New releases and announcements:
[Discord](https://greasy.wtf/discord). Made something with it? We love being tagged:
[X @GreasyCratez](https://x.com/GreasyCratez) · [Instagram @greasy.wtf](https://instagram.com/greasy.wtf) ·
[Reddit u/GreasyCratez](https://www.reddit.com/user/GreasyCratez/),
or post it in #show-and-tell on [Discord](https://greasy.wtf/discord).
All GreasyCratez plugins: [greasy.wtf/cratez](https://greasy.wtf/cratez) and [mpcplug.com](https://mpcplug.com).
The plugins are free. [Leave a tip](https://ko-fi.com/greazy).
