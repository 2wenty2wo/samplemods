# hdslave Synths & Drum Machines

**Work in progress.** Fifteen instruments and five effects across four platforms.

- **MPC Sample** has eleven instruments and one stereo effect. **macOS** and **Windows** each have ten instruments and Cortex Filter. [Zilla](#zilla) also has a macOS build for Apple Silicon.
- **SP-16** with [DriftOS](https://github.com/hdslave/DriftOS) has nineteen plug-in downloads. Pair a synth like [Mist](#mist), [PRO1](#pro1) or [Kerf](#kerf) with [Smooth Drive](#smooth-drive) for saturation, [Spirals](#spirals) for shifting echoes, [Zilla](#zilla) for vocoding or [re:encode](#reencode) for 12-bit processing.

**[Downloads & control guides](#downloads--control-guides)** · [Installation & source](#installation--source) · [Donate](#donate)

<table>
  <tr>
    <th scope="col" width="33%"><a href="docs/previews/index/desktop.webp">Desktop</a></th>
    <th scope="col" width="22%"><a href="docs/previews/index/mpc.webp">MPC</a></th>
    <th scope="col" width="45%"><a href="docs/previews/index/sp-16.webp">SP-16</a></th>
  </tr>
  <tr>
    <td colspan="3" align="center"><a href="docs/previews/index/home.webp"><img src="docs/previews/index/home.webp" width="100%" alt="Desktop and MPC Sample show the same plug-in on the left and in the center. The SP-16 cycles through its six home screens on the right."></a></td>
  </tr>
</table>

<p align="center">
  <a href="#synthesizers"><strong>Synthesizers</strong></a> ·
  <a href="#drums--percussion"><strong>Drums &amp; percussion</strong></a> ·
  <a href="#effects"><strong>Effects</strong></a>
</p>

## Synthesizers

### [Slink](https://github.com/hdslave/hdslave-Slink-Synth)

Generate an acid bass line with TB-3PO, then edit the notes, gates, accents and slides. Slink remembers the edits for each seed. Press Minus from Pattern on MPC Sample to edit a step, or tap the step on SP-16.

<table>
  <tr>
    <th scope="col" width="40%">MPC Sample</th>
    <th scope="col" width="60%">macOS &amp; Windows</th>
  </tr>
  <tr>
    <td align="center"><a href="docs/previews/mpc/slink.webp"><img src="docs/previews/mpc/slink.webp" width="100%" alt="Slink on MPC Sample. Pattern playback, Step Edit and the filter response on Voice."></a></td>
    <td align="center"><a href="docs/previews/desktop/slink.webp"><img src="docs/previews/desktop/slink.webp" width="100%" alt="Slink on macOS and Windows. Thorn Crown sequencer playing a 16-step acid line."></a></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><strong>SP-16</strong> · Pattern, Perform, Voice, LFO, Slide and Clock pages</td>
  </tr>
  <tr>
    <td colspan="2" align="center"><a href="docs/previews/sp-16/slink.webp"><img src="docs/previews/sp-16/slink.webp" width="100%" alt="Slink on SP-16. Pattern, Perform, Voice, LFO, Slide and Clock pages."></a></td>
  </tr>
</table>

### [Reverie](https://github.com/hdslave/hdslave-Reverie-Synth)

Each pad plays a voiced chord. Pick one of 46 original progressions or 18 Mood sets, then trace an X/Y Motion path to move the wavetable sound as the chord rings. The keyboard shows the notes in each chord.

<table>
  <tr>
    <th scope="col" width="40%">MPC Sample</th>
    <th scope="col" width="60%">macOS &amp; Windows</th>
  </tr>
  <tr>
    <td align="center"><a href="docs/previews/mpc/reverie.webp"><img src="docs/previews/mpc/reverie.webp" width="100%" alt="Reverie on MPC Sample. Velvet Night chords lighting up the pads and keyboard, followed by Motion and the oscillators."></a></td>
    <td align="center"><a href="docs/previews/desktop/reverie.webp"><img src="docs/previews/desktop/reverie.webp" width="100%" alt="Reverie on macOS and Windows. Held chords, X/Y Motion and the filter response."></a></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><strong>SP-16</strong> · Chord pads, Mood sets, oscillators, effects and the sound browser</td>
  </tr>
  <tr>
    <td colspan="2" align="center"><a href="docs/previews/sp-16/reverie.webp"><img src="docs/previews/sp-16/reverie.webp" width="100%" alt="Reverie on SP-16. Chord pads, Mood sets, oscillators, effects and the sound browser."></a></td>
  </tr>
</table>

### [Mist](https://github.com/hdslave/hdslave-Mist-Synth)

Hold a chord and drag across the oscillator pad to spread seven pitches. Drag up to morph the saws into squares. Use **XY → Shape** for a temporary sweep or edit **SHAPE** to save the point with your sound.

<table>
  <tr>
    <td align="center"><strong>SP-16 only</strong> · XY Shape, oscillator controls, gate, filter and XY performance</td>
  </tr>
  <tr>
    <td align="center"><a href="docs/previews/sp-16/mist.webp"><img src="docs/previews/sp-16/mist.webp" width="780" alt="Mist on SP-16. The held XY point spreads the seven oscillators at 68% detune and 27% shape."></a></td>
  </tr>
</table>

[Download Mist 0.7.0 for SP-16](https://github.com/hdslave/hdslave-Mist-Synth/releases/download/sp16-v0.7.0/Mist-0.7.0-SP-16.zip) · [Control guide](https://github.com/hdslave/hdslave-Mist-Synth/blob/sp16-v0.7.0/README.md#shaping-the-oscillators)

### [Kerf](https://github.com/hdslave/kerf)

Build a bass or lead from two oscillators, a sub and noise. On Play, tap a waveform to change it, sweep cutoff and resonance together on the filter graph, or drag the envelope points. Switch to Edit for nine banks of six controls mapped to the SP-16 encoders.

<table>
  <tr>
    <td align="center"><strong>SP-16 only</strong> · Play and Edit views of the monophonic synth</td>
  </tr>
  <tr>
    <td align="center"><a href="docs/previews/sp-16/kerf.webp"><img src="docs/previews/sp-16/kerf.webp" width="1600" alt="Kerf on SP-16. Play shows the oscillators, filter and amp envelope. Edit shows the Sound bank and its six encoder assignments."></a></td>
  </tr>
</table>

### [PRO1](https://github.com/hdslave/PRO8-SP16)

Play a legato line with two oscillators and a triangle sub. Release the second key to return to the first, or turn **Voice → Voices** up to four for chords. All 100 factory patches keep your voice setting.

<table>
  <tr>
    <td align="center"><strong>SP-16 only</strong> · Voice, Mixer, Filter, Poly-Mod and FX Mix</td>
  </tr>
  <tr>
    <td align="center"><a href="docs/previews/sp-16/pro1.webp"><img src="docs/previews/sp-16/pro1.webp" width="780" alt="PRO1 on SP-16. The panel tour starts in mono, shows the sub and high-pass controls, then switches to four voices."></a></td>
  </tr>
</table>

[Download PRO1 1.2.1 for SP-16](https://github.com/hdslave/PRO8-SP16/releases/download/v1.2.1/PRO1-1.2.1-SP-16.zip) · [Control guide](https://github.com/hdslave/PRO8-SP16/blob/v1.2.1/sp16/README.md)

### [Psychic](https://github.com/hdslave/hdslave-Psychic-Synth)

Two eight-step sequencers drive a voice with through-zero FM, ring modulation and a wavefolder. Introduce new gates and pitches with the corruption controls. The Contact Sheet lets you compare the live pattern with the one you saved.

<table>
  <tr>
    <th scope="col" width="40%">MPC Sample</th>
    <th scope="col" width="60%">macOS &amp; Windows</th>
  </tr>
  <tr>
    <td align="center"><a href="docs/previews/mpc/psychic.webp"><img src="docs/previews/mpc/psychic.webp" width="100%" alt="Psychic on MPC Sample. Contact Sheet playback and step voltages in the Cell Editor."></a></td>
    <td align="center"><a href="docs/previews/desktop/psychic.webp"><img src="docs/previews/desktop/psychic.webp" width="100%" alt="Psychic on macOS and Windows. Two sequencers, step voltages and voice controls."></a></td>
  </tr>
</table>

### [Machine](https://github.com/hdslave/hdslave-Machine)

Switch among 18 engines, from four-operator FM and an eight-slot drum kit to plucked strings and a resonator kick. The engines share a filter, drive and envelopes, so you can shape a new voice with familiar controls.

<table>
  <tr>
    <th scope="col" width="40%">MPC Sample</th>
    <th scope="col" width="60%">macOS &amp; Windows</th>
  </tr>
  <tr>
    <td align="center"><a href="docs/previews/mpc/machine.webp"><img src="docs/previews/mpc/machine.webp" width="100%" alt="Machine on MPC Sample. Switching from FM Tone through percussion and synthesis engines."></a></td>
    <td align="center"><a href="docs/previews/desktop/machine.webp"><img src="docs/previews/desktop/machine.webp" width="100%" alt="Machine on macOS and Windows. Four-operator FM controls and the output scope."></a></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><strong>SP-16</strong> · Machine picker, FM routing, touch controls and the eight-slot kit mixer</td>
  </tr>
  <tr>
    <td colspan="2" align="center"><a href="docs/previews/sp-16/machine.webp"><img src="docs/previews/sp-16/machine.webp" width="100%" alt="Machine on SP-16. Select a voice, choose an FM algorithm, shape the filter and mix a kit."></a></td>
  </tr>
</table>

### [Nexus](https://github.com/hdslave/hdslave-Nexus-Synth)

Play all 24 Plaits oscillator models across eight voices. Route velocity to timbre for accents, stack voices in unison, or use two envelopes and two LFOs to animate a held chord. The SP-16 build plays four voices.

<table>
  <tr>
    <th scope="col" width="40%">MPC Sample</th>
    <th scope="col" width="60%">macOS &amp; Windows</th>
  </tr>
  <tr>
    <td align="center"><a href="docs/previews/mpc/nexus.webp"><img src="docs/previews/mpc/nexus.webp" width="100%" alt="Nexus on MPC Sample. Virtual Analog model, voice, envelope and LFO pages."></a></td>
    <td align="center"><a href="docs/previews/desktop/nexus.webp"><img src="docs/previews/desktop/nexus.webp" width="100%" alt="Nexus on macOS and Windows. Macro oscillator, envelopes, LFOs and modulation controls."></a></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><strong>SP-16</strong> · Model, low-pass gate, voice, envelope, LFO, cycle and modulation pages</td>
  </tr>
  <tr>
    <td colspan="2" align="center"><a href="docs/previews/sp-16/nexus.webp"><img src="docs/previews/sp-16/nexus.webp" width="100%" alt="Nexus on SP-16. Model grid, low-pass gate, voices, envelopes, LFOs, cycling envelope and the two modulation matrices."></a></td>
  </tr>
</table>

### [Necronomicon](https://github.com/hdslave/hdslave-Necronomicon-Synth)

Tune two oscillators and four subharmonics into a chord. Four clock dividers drive a pair of four-step sequencers at different rates. The rhythm wheels show when their pulses line up.

<table>
  <tr>
    <th scope="col" width="40%">MPC Sample</th>
    <th scope="col" width="60%">macOS &amp; Windows</th>
  </tr>
  <tr>
    <td align="center"><a href="docs/previews/mpc/necronomicon.webp"><img src="docs/previews/mpc/necronomicon.webp" width="100%" alt="Necronomicon on MPC Sample. Four rhythm wheels advancing above the two sequencers."></a></td>
    <td align="center"><a href="docs/previews/desktop/necronomicon.webp"><img src="docs/previews/desktop/necronomicon.webp" width="100%" alt="Necronomicon on macOS and Windows. Oscillators, subharmonic dividers and rhythm wheels."></a></td>
  </tr>
</table>

### [Echelon](https://github.com/hdslave/hdslave-Echelon-Synth)

Eight oscillators of one model play as a stack, a chord or a drone. They pass through two resonant filters and into a spring reverb that can feed back. Choose Digital, Analog or Hot filters, and sequence the voice with an eight-step pattern or latch chords on the key plates.

<table>
  <tr>
    <th scope="col" width="33%">MPC Sample</th>
    <th scope="col" width="67%">SP-16</th>
  </tr>
  <tr>
    <td align="center"><a href="docs/previews/mpc/echelon.webp"><img src="docs/previews/mpc/echelon.webp" width="100%" alt="Echelon on MPC Sample. The strands move on PLAY while notes sound, then the STEPS and KEYS pages."></a></td>
    <td align="center"><a href="docs/previews/sp-16/echelon.webp"><img src="docs/previews/sp-16/echelon.webp" width="100%" alt="Echelon on SP-16. Perform, Steps, Keys and Sound pages."></a></td>
  </tr>
</table>

## Drums & percussion

### [Anvil](https://github.com/hdslave/hdslave-Anvil-Synth)

Program eight steps of pitch and velocity for two oscillators and noise. Hard sync and linear FM take the same sequence from tuned toms to metallic hits. On the SP-16, select a step to edit its pitch and velocity with the first two encoders.

<table>
  <tr>
    <th scope="col" width="40%">MPC Sample</th>
    <th scope="col" width="60%">macOS &amp; Windows</th>
  </tr>
  <tr>
    <td align="center"><a href="docs/previews/mpc/anvil.webp"><img src="docs/previews/mpc/anvil.webp" width="100%" alt="Anvil on MPC Sample. Eight pitch and velocity steps, oscillator controls and mixer."></a></td>
    <td align="center"><a href="docs/previews/desktop/anvil.webp"><img src="docs/previews/desktop/anvil.webp" width="100%" alt="Anvil on macOS and Windows. Eight-step sequence, oscillators, envelopes and patch controls."></a></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><strong>SP-16</strong> · Steps, oscillator, mixer, filter, amplifier and sequencer pages</td>
  </tr>
  <tr>
    <td colspan="2" align="center"><a href="docs/previews/sp-16/anvil.webp"><img src="docs/previews/sp-16/anvil.webp" width="100%" alt="Anvil on SP-16. Steps, oscillator, mixer, filter, amplifier and sequencer pages."></a></td>
  </tr>
</table>

### [Foundry](https://github.com/hdslave/hdslave-Foundry-Drum-Machine)

Each of the 16 pads has its own drum voice, with a choice of 808, 909 or 606 models. Shape each hit with bend, drive and envelopes. A separate kick output can key the hdslaveOS master compressor.

<table>
  <tr>
    <th scope="col" width="40%">MPC Sample</th>
    <th scope="col" width="60%">macOS &amp; Windows</th>
  </tr>
  <tr>
    <td align="center"><a href="docs/previews/mpc/foundry.webp"><img src="docs/previews/mpc/foundry.webp" width="100%" alt="Foundry on MPC Sample. Drum hits lighting up the pad grid and timeline."></a></td>
    <td align="center"><a href="docs/previews/desktop/foundry.webp"><img src="docs/previews/desktop/foundry.webp" width="100%" alt="Foundry on macOS and Windows. Kit playback with individual drum controls."></a></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><strong>SP-16</strong> · Voice, circuit, Mix and Live pages</td>
  </tr>
  <tr>
    <td colspan="2" align="center"><a href="docs/previews/sp-16/foundry.webp"><img src="docs/previews/sp-16/foundry.webp" width="100%" alt="Foundry on SP-16. Bass and snare drum controls beside the 16 touch pads, then the mixer and the Live page."></a></td>
  </tr>
</table>

### [Fonic](https://github.com/hdslave/Fonic)

Shape one drum voice with a pitched oscillator, filtered noise and a pitch sweep, or start with one of 462 presets. Tap **Presets** or the current preset name to switch skins. Fonic remembers your choice on the stick.

<table>
  <tr><th scope="col">SP-16 · Classic</th></tr>
  <tr>
    <td align="center"><a href="docs/previews/sp-16/fonic-classic.png"><img src="docs/previews/sp-16/fonic-classic.png" width="100%" alt="Fonic Classic on the SP-16 with blue dials, a lime Noise tab and the waveform and filter displays."></a></td>
  </tr>
  <tr><th scope="col">SP-16 · Desktop skin</th></tr>
  <tr>
    <td align="center"><a href="docs/previews/sp-16/fonic-desktop.png"><img src="docs/previews/sp-16/fonic-desktop.png" width="100%" alt="The same drum voice on the SP-16 with the grey Desktop panel, ivory dials and blue pointers."></a></td>
  </tr>
</table>

[View the panel tour](docs/previews/sp-16/fonic.webp) · [Download Fonic 0.2.2 for SP-16](https://github.com/hdslave/Fonic/releases/download/v0.2.2/Fonic-0.2.2-SP-16.zip)

### [MoonBass](https://github.com/hdslave/hdslave-MoonBass-Synth)

Build a kick from its pitch sweep, harmonics, noise and decay. The Orbital Impact panel plots the pitch and amplitude curves as you play, so you can see where the attack ends and the low tail takes over.

<table>
  <tr>
    <th scope="col" width="40%">MPC Sample</th>
    <th scope="col" width="60%">macOS &amp; Windows</th>
  </tr>
  <tr>
    <td align="center"><a href="docs/previews/mpc/moonbass.webp"><img src="docs/previews/mpc/moonbass.webp" width="100%" alt="MoonBass on MPC Sample. Kick hits and the pitch and amplitude curves on Orbital Impact."></a></td>
    <td align="center"><a href="docs/previews/desktop/moonbass.webp"><img src="docs/previews/desktop/moonbass.webp" width="100%" alt="MoonBass on macOS and Windows. Kick synthesis controls and Orbital Impact display."></a></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><strong>SP-16</strong> · Kick, Tone, Metal + Keys, LFO, CV and envelope pages</td>
  </tr>
  <tr>
    <td colspan="2" align="center"><a href="docs/previews/sp-16/moonbass.webp"><img src="docs/previews/sp-16/moonbass.webp" width="100%" alt="MoonBass on SP-16. A kick hit on the moon, the pitch and amplitude graphs, and the tone, metal, LFO, CV and envelope pages."></a></td>
  </tr>
</table>

### [Mystik](https://github.com/hdslave/hdslave-Mystik-Synth)

Play eight hand strokes on nine modeled drum bodies, from tabla to iron bell. A wavefolding oscillator and low-pass gate shape the strike. Sequence the strokes with Euclidean rhythms, a Turing generator or one of the built-in rhythm patterns.

<table>
  <tr>
    <th scope="col" width="40%">MPC Sample</th>
    <th scope="col" width="60%">macOS &amp; Windows</th>
  </tr>
  <tr>
    <td align="center"><a href="docs/previews/mpc/mystik.webp"><img src="docs/previews/mpc/mystik.webp" width="100%" alt="Mystik on MPC Sample. Hand drum playback, step sequencer and gate controls."></a></td>
    <td align="center"><a href="docs/previews/desktop/mystik.webp"><img src="docs/previews/desktop/mystik.webp" width="100%" alt="Mystik on macOS and Windows. Percussion voices, step sequencer and low-pass gate."></a></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><strong>SP-16</strong> · Play, Steps, Skin, Osc, Gate, FX, Mode and Generate pages</td>
  </tr>
  <tr>
    <td colspan="2" align="center"><a href="docs/previews/sp-16/mystik.webp"><img src="docs/previews/sp-16/mystik.webp" width="100%" alt="Mystik on SP-16. Play page, 16 steps in four lanes, drum skin, oscillator, gate, effects, sequencer modes and pattern generator."></a></td>
  </tr>
</table>

## Effects

### [Cortex Filter](https://github.com/hdslave/hdslave-Cortex-Filter)

Move through the eight corners of a stereo filter cube on three axes. Sequence changes across a bank of 64 filters, then watch the frequency response move in the waterfall display.

<table>
  <tr>
    <th scope="col" width="40%">MPC Sample</th>
    <th scope="col" width="60%">macOS &amp; Windows</th>
  </tr>
  <tr>
    <td align="center"><a href="docs/previews/mpc/cortex-filter.webp"><img src="docs/previews/mpc/cortex-filter.webp" width="100%" alt="Cortex Filter on MPC Sample. Filter cube and response waterfall during a sweep."></a></td>
    <td align="center"><a href="docs/previews/desktop/cortex-filter.webp"><img src="docs/previews/desktop/cortex-filter.webp" width="100%" alt="Cortex Filter on macOS and Windows. Morphing filter, response plot and sequencer controls."></a></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><strong>SP-16</strong> · Cube, Filter, LFO, envelope and output pages</td>
  </tr>
  <tr>
    <td colspan="2" align="center"><a href="docs/previews/sp-16/cortex-filter.webp"><img src="docs/previews/sp-16/cortex-filter.webp" width="100%" alt="Cortex Filter on SP-16. Cube, Filter, LFO, envelope and output pages."></a></td>
  </tr>
</table>

### [Zilla](https://github.com/hdslave/Zilla)

Shape vocals, drums or other inputs in four modes. Retro combines two analog-style filter banks, Future covers smooth digital vocoding, Robo adds short feedback delays and Daft lets you play vocal harmonies on the pads. The SP-16 panel maps six controls to the hardware encoders, with two XY pads and a routing page for the modulator and carrier. [Zilla 0.4.7 release](https://github.com/hdslave/Zilla/releases/tag/v0.4.7)

<table>
  <tr>
    <td align="center"><strong>SP-16</strong> · Future mode with Knobs, XY Pads and Send Split routing</td>
  </tr>
  <tr>
    <td align="center"><a href="docs/previews/sp-16/zilla.webp"><img src="docs/previews/sp-16/zilla.webp" width="780" alt="Zilla’s Crystal Choir preset on SP-16. Six labeled knobs, two XY pads, and the modulator and carrier inputs."></a></td>
  </tr>
</table>

### [re:encode](https://github.com/hdslave/hdslave-re-encode)

Write audio into a short 12-bit memory and bend its read address with two 16-bit instructions across eight switchable cores, from echoes, stutters and reverse to pitch grains, talking vowels and typed formulas. Includes a 0 to 352.8 kHz clock, three-position filter, feedback past 100%, bounce, undo, thirty editable programs, a built-in console and playable note modes on a PLUGIN track.

<table>
  <tr>
    <td align="center"><strong>SP-16 only</strong> · Code, Seq core, Clock, Signal, Bank and TTY console pages</td>
  </tr>
  <tr>
    <td align="center"><a href="docs/previews/sp-16/re-encode.webp"><img src="docs/previews/sp-16/re-encode.webp" width="780" alt="re:encode on SP-16. Code instructions, Seq core, Clock, Signal path, Bank and TTY console pages."></a></td>
  </tr>
</table>

[View the panel tour](docs/previews/sp-16/re-encode.webp) · [Download re:encode 0.1.0 for SP-16](https://github.com/hdslave/hdslave-re-encode/releases/download/v0.1.0/re-encode-0.1.0-SP-16.zip)

### [Spirals](https://github.com/hdslave/hdslave-Spirals)

Each echo shifts in frequency as it feeds back. Drag across the pad to set the delay and up or down to make the repeats climb or fall. Turn up Smear to blur them into a cloud. Includes 25 presets, from Plain Echo to Steel Plate.

<table>
  <tr>
    <td align="center"><strong>SP-16 only</strong> · Play, Shift, Echo and LFO tabs</td>
  </tr>
  <tr>
    <td align="center"><a href="docs/previews/sp-16/spirals.webp"><img src="docs/previews/sp-16/spirals.webp" width="780" alt="Spirals on SP-16. The delay and feedback pads, sideband and phase controls, filter curve and LFO."></a></td>
  </tr>
</table>

[View the panel tour](docs/previews/sp-16/spirals.webp) · [Download Spirals 0.2.1 for SP-16](https://github.com/hdslave/hdslave-Spirals/releases/download/v0.2.1/Spirals-0.2.1-SP-16.zip)

### [Smooth Drive](https://github.com/hdslave/SmoothDrive)

Drag across the curve to set Drive. Turn up **Bias** in Tube mode to give a bass line more bite, or switch to Tape and raise **Body** to round off drum peaks and add low end. Pull back **Mix** to bring the original attack through.

<table>
  <tr>
    <td align="center"><strong>SP-16 only</strong> · Tape mode at full Drive</td>
  </tr>
  <tr>
    <td align="center"><a href="docs/previews/sp-16/smooth-drive.png"><img src="docs/previews/sp-16/smooth-drive.png" width="780" alt="Smooth Drive in Tape mode with the saturation curve at 100% Drive, Body at 95% and Mix at 100%."></a></td>
  </tr>
</table>

[Download Smooth Drive 0.1.2 for SP-16](https://github.com/hdslave/SmoothDrive/releases/download/v0.1.2/SmoothDrive-0.1.2-SP-16.zip) · [Control guide](https://github.com/hdslave/SmoothDrive/blob/v0.1.2/docs/Guide.md)

<a id="annotated-control-guides"></a>

## Downloads & control guides

### MPC Sample and SP-16

Select a version for the ZIP or **Guide** for labeled controls. Some guides show earlier panels. The [gallery index](docs/previews/README.md) lists the versions shown in the previews.

| Plug-in | MPC Sample | SP-16 |
| --- | --- | --- |
| [Slink](#slink) | [0.9.33](https://github.com/hdslave/hdslave-Slink-Synth/releases/download/v0.9.33/hdslave-Slink-MPC-Sample-v0.9.33.zip) · [Guide](https://github.com/hdslave/hdslave-Slink-Synth/blob/v0.9.33/docs/control-guides/mpc/README.md) | [0.9.34](https://github.com/hdslave/hdslave-Slink-Synth/releases/download/sp16-v0.9.34/Slink-0.9.34-SP-16.zip) · [Guide](https://github.com/hdslave/hdslave-Slink-Synth/blob/sp16-v0.9.34/docs/slink-sp16-control-map.webp) |
| [Reverie](#reverie) | [0.6.13](https://github.com/hdslave/hdslave-Reverie-Synth/releases/download/v0.6.13/Reverie-0.6.13-MPC-Sample.zip) · [Guide](https://github.com/hdslave/hdslave-Reverie-Synth/blob/v0.6.13/docs/control-guides/mpc/README.md) | [0.4.4-sp16.36](https://github.com/hdslave/hdslave-Reverie-Synth/releases/download/sp16-v0.4.4-sp16.36/Reverie-0.4.4-sp16.36-SP-16.zip) · [Guide](https://github.com/hdslave/hdslave-Reverie-Synth/blob/sp16-v0.4.4-sp16.36/docs/control-guides/sp16/README.md) |
| [Mist](#mist) | — | [0.7.0](https://github.com/hdslave/hdslave-Mist-Synth/releases/download/sp16-v0.7.0/Mist-0.7.0-SP-16.zip) · [Guide](https://github.com/hdslave/hdslave-Mist-Synth/blob/sp16-v0.7.0/README.md#shaping-the-oscillators) |
| [Kerf](#kerf) | — | [0.6.8](https://github.com/hdslave/kerf/releases/download/v0.6.8/hdslave-Kerf-0.6.8-SP16.zip) · [Guide](https://github.com/hdslave/kerf/blob/v0.6.8/README.md#encoders) |
| [PRO1](#pro1) | — | [1.2.1](https://github.com/hdslave/PRO8-SP16/releases/download/v1.2.1/PRO1-1.2.1-SP-16.zip) · [Guide](https://github.com/hdslave/PRO8-SP16/blob/v1.2.1/sp16/README.md#play-and-edit) |
| [Psychic](#psychic) | [0.3.3](https://github.com/hdslave/hdslave-Psychic-Synth/releases/download/v0.3.3/hdslave-Psychic-MPC-Sample-v0.3.3.zip) · [Guide](https://github.com/hdslave/hdslave-Psychic-Synth/blob/v0.3.3/docs/control-guides/mpc/README.md) | — |
| [Machine](#machine) | [0.2.18](https://github.com/hdslave/hdslave-Machine/releases/download/v0.2.18/hdslave-Machine-MPC-Sample-v0.2.18.zip) · [Guide](https://github.com/hdslave/hdslave-Machine/blob/v0.2.18/docs/control-guides/mpc/README.md) | [0.2.18-sp16.1](https://github.com/hdslave/hdslave-Machine/releases/download/sp16-v0.2.18-sp16.1/Machine-0.2.18-sp16.1-SP-16.zip) · [Guide](https://github.com/hdslave/hdslave-Machine/blob/sp16-v0.2.18-sp16.1/docs/control-guides/sp16/README.md) |
| [Nexus](#nexus) | [0.1.12](https://github.com/hdslave/hdslave-Nexus-Synth/releases/download/v0.1.12/hdslave-Nexus-MPC-Sample-v0.1.12.zip) · [Guide](https://github.com/hdslave/hdslave-Nexus-Synth/blob/v0.1.12/docs/control-guides/mpc/README.md) | [0.1.11-sp16.1](https://github.com/hdslave/hdslave-Nexus-Synth/releases/download/sp16-v0.1.11-sp16.1/Nexus-0.1.11-sp16.1-SP-16.zip) · [Guide](https://github.com/hdslave/hdslave-Nexus-Synth/blob/sp16-v0.1.11-sp16.1/docs/control-guides/sp16/README.md) |
| [Necrono&shy;micon](#necronomicon) | [0.3.3](https://github.com/hdslave/hdslave-Necronomicon-Synth/releases/download/v0.3.3/hdslave-Necronomicon-MPC-Sample-v0.3.3.zip) · [Guide](https://github.com/hdslave/hdslave-Necronomicon-Synth/blob/v0.3.3/docs/control-guides/mpc/README.md) | [0.3.3-sp16.8](https://github.com/hdslave/hdslave-Necronomicon-Synth/releases/download/sp16-v0.3.3-sp16.8/Necronomicon-0.3.3-sp16.8-SP-16.zip) · [Guide](https://github.com/hdslave/hdslave-Necronomicon-Synth/blob/sp16-v0.3.3-sp16.8/docs/control-guides/sp16/README.md) |
| [Echelon](#echelon) | [0.4.13](https://github.com/hdslave/hdslave-Echelon-Synth/releases/download/v0.4.13/hdslave-Echelon-MPC-Sample-v0.4.13.zip) · [Guide](https://github.com/hdslave/hdslave-Echelon-Synth/blob/v0.4.13/README.md#mpc-sample-melodeescreen1-320--218) | [0.4.14](https://github.com/hdslave/hdslave-Echelon-Synth/releases/download/sp16-v0.4.14/Echelon-0.4.14-SP-16.zip) · [Guide](https://github.com/hdslave/hdslave-Echelon-Synth/blob/sp16-v0.4.14/docs/control-guides/sp16/README.md) |
| [Anvil](#anvil) | [0.11.11](https://github.com/hdslave/hdslave-Anvil-Synth/releases/download/v0.11.11/hdslave-Anvil-MPC-Sample-v0.11.11.zip) · [Guide](https://github.com/hdslave/hdslave-Anvil-Synth/blob/v0.11.11/docs/control-guides/mpc/README.md) | [0.11.10](https://github.com/hdslave/hdslave-Anvil-Synth/releases/download/sp16-v0.11.10/Anvil-0.11.10-SP-16.zip) · [Guide](https://github.com/hdslave/hdslave-Anvil-Synth/blob/sp16-v0.11.10/docs/control-guides/sp16/README.md) |
| [Foundry](#foundry) | [0.7.3](https://github.com/hdslave/hdslave-Foundry-Drum-Machine/releases/download/v0.7.3/hdslave-Foundry-MPC-Sample-v0.7.3.zip) · [Guide](https://github.com/hdslave/hdslave-Foundry-Drum-Machine/blob/v0.7.3/docs/control-guides/mpc/README.md) | [0.7.2-sp16.4](https://github.com/hdslave/hdslave-Foundry-Drum-Machine/releases/download/sp16-v0.7.2-sp16.4/Foundry-0.7.2-sp16.4-SP-16.zip) · [Guide](https://github.com/hdslave/hdslave-Foundry-Drum-Machine/blob/sp16-v0.7.2-sp16.4/docs/control-guides/sp16/README.md) |
| [Fonic](#fonic) | — | [0.2.2](https://github.com/hdslave/Fonic/releases/download/v0.2.2/Fonic-0.2.2-SP-16.zip) · [Guide](https://github.com/hdslave/Fonic/blob/v0.2.2/clap/README.md#sp-16-screen) |
| [MoonBass](#moonbass) | [0.2.4](https://github.com/hdslave/hdslave-MoonBass-Synth/releases/download/v0.2.4/hdslave-MoonBass-MPC-Sample-v0.2.4.zip) · [Guide](https://github.com/hdslave/hdslave-MoonBass-Synth/blob/v0.2.4/docs/control-guides/mpc/README.md) | [0.2.3-sp16.1](https://github.com/hdslave/hdslave-MoonBass-Synth/releases/download/sp16-v0.2.3-sp16.1/MoonBass-0.2.3-sp16.1-SP-16.zip) · [Guide](https://github.com/hdslave/hdslave-MoonBass-Synth/blob/sp16-v0.2.3-sp16.1/docs/control-guides/sp16/README.md) |
| [Mystik](#mystik) | [0.4.3](https://github.com/hdslave/hdslave-Mystik-Synth/releases/download/v0.4.3/hdslave-Mystik-MPC-Sample-v0.4.3.zip) · [Guide](https://github.com/hdslave/hdslave-Mystik-Synth/blob/v0.4.3/docs/control-guides/mpc/README.md) | [0.4.2-sp16.1](https://github.com/hdslave/hdslave-Mystik-Synth/releases/download/sp16-v0.4.2-sp16.1/Mystik-0.4.2-sp16.1-SP-16.zip) · [Guide](https://github.com/hdslave/hdslave-Mystik-Synth/blob/sp16-v0.4.2-sp16.1/docs/sp16/README.md) |
| [Cortex Filter](#cortex-filter) | [0.5.1](https://github.com/hdslave/hdslave-Cortex-Filter/releases/download/v0.5.1/hdslave-Cortex-Filter-MPC-Sample-v0.5.1.zip) · [Guide](https://github.com/hdslave/hdslave-Cortex-Filter/blob/v0.5.1/docs/control-guides/mpc/README.md) | [0.4.2](https://github.com/hdslave/hdslave-Cortex-Filter/releases/download/sp16-v0.4.2/CortexFilter-0.4.2-SP-16.zip) · [Guide](https://github.com/hdslave/hdslave-Cortex-Filter/blob/sp16-v0.4.2/docs/control-guides/sp16/README.md) |
| [Zilla](#zilla) | — | [0.4.7](https://github.com/hdslave/Zilla/releases/download/v0.4.7/Zilla-0.4.7-SP-16.zip) · [Guide](https://github.com/hdslave/Zilla/blob/v0.4.7/README.md) |
| [re:encode](#reencode) | — | [0.1.0](https://github.com/hdslave/hdslave-re-encode/releases/download/v0.1.0/re-encode-0.1.0-SP-16.zip) · [Guide](https://github.com/hdslave/hdslave-re-encode/blob/v0.1.0/README.md) |
| [Spirals](#spirals) | — | [0.2.1](https://github.com/hdslave/hdslave-Spirals/releases/download/v0.2.1/Spirals-0.2.1-SP-16.zip) · [Guide](https://github.com/hdslave/hdslave-Spirals/blob/v0.2.1/README.md#controls) |
| [Smooth Drive](#smooth-drive) | — | [0.1.2](https://github.com/hdslave/SmoothDrive/releases/download/v0.1.2/SmoothDrive-0.1.2-SP-16.zip) · [Guide](https://github.com/hdslave/SmoothDrive/blob/v0.1.2/docs/Guide.md) |

**[MPC Sample pack of all twelve plug-ins](https://github.com/hdslave/hdslave-Synths-and-Drum-Machines/releases/download/v1.1.0-hdslave.3/hdslave-MPC-Sample-12-Plugins-v1.1.0-hdslave.3.zip)** · [Pack contents and checksum](https://github.com/hdslave/hdslave-Synths-and-Drum-Machines/releases/tag/v1.1.0-hdslave.3) · [hdslaveOS with plug-ins](https://github.com/hdslave/hdslaveOS/releases/latest)

The pack holds the versions in the table above, for hdslaveOS 1.1.0-hdslave.3.

### macOS and Windows

Choose CLAP or VST3 where available. The macOS builds are universal unless marked Apple Silicon. Windows builds are x64. Select a version for release notes and checksums.

| Plug-in | macOS | Windows |
| --- | --- | --- |
| [Slink 0.9.28](https://github.com/hdslave/hdslave-Slink-Synth/releases/tag/v0.9.28) · [Guide](https://github.com/hdslave/hdslave-Slink-Synth/blob/v0.9.28/docs/slink-desktop-control-map.webp) | [CLAP](https://github.com/hdslave/hdslave-Slink-Synth/releases/download/v0.9.28/Slink-0.9.28-macOS-universal-CLAP.zip) · [VST3](https://github.com/hdslave/hdslave-Slink-Synth/releases/download/v0.9.28/Slink-0.9.28-macOS-universal-VST3.zip) | [CLAP](https://github.com/hdslave/hdslave-Slink-Synth/releases/download/v0.9.28/Slink-0.9.28-Windows-x64-CLAP.zip) · [VST3](https://github.com/hdslave/hdslave-Slink-Synth/releases/download/v0.9.28/Slink-0.9.28-Windows-x64-VST3.zip) |
| [Reverie 0.3.16](https://github.com/hdslave/hdslave-Reverie-Synth/releases/tag/desktop-v0.3.16) · [Guide](https://github.com/hdslave/hdslave-Reverie-Synth/blob/desktop-v0.3.16/docs/control-guides/desktop/README.md) | [CLAP](https://github.com/hdslave/hdslave-Reverie-Synth/releases/download/desktop-v0.3.16/Reverie-0.3.16-macOS-universal-CLAP.zip) · [VST3](https://github.com/hdslave/hdslave-Reverie-Synth/releases/download/desktop-v0.3.16/Reverie-0.3.16-macOS-universal-VST3.zip) | [CLAP](https://github.com/hdslave/hdslave-Reverie-Synth/releases/download/desktop-v0.3.16/Reverie-0.3.16-Windows-x64-CLAP.zip) · [VST3](https://github.com/hdslave/hdslave-Reverie-Synth/releases/download/desktop-v0.3.16/Reverie-0.3.16-Windows-x64-VST3.zip) |
| [Anvil 0.6.0](https://github.com/hdslave/hdslave-Anvil-Synth/releases/tag/desktop-v0.6.0) · [Setup](https://github.com/hdslave/hdslave-Anvil-Synth/blob/desktop-v0.6.0/mac-clap/README.md) | [CLAP](https://github.com/hdslave/hdslave-Anvil-Synth/releases/download/desktop-v0.6.0/hdslave-Anvil-Desktop-0.6.0-macOS-universal-CLAP.zip) | [CLAP](https://github.com/hdslave/hdslave-Anvil-Synth/releases/download/desktop-v0.6.0/hdslave-Anvil-Desktop-0.6.0-Windows-x64-CLAP.zip) |
| [Zilla 0.4.5](https://github.com/hdslave/Zilla/releases/tag/v0.4.5) | [CLAP (Apple Silicon)](https://github.com/hdslave/Zilla/releases/download/v0.4.5/Zilla-Mac-arm64-0.4.5.zip) | — |

[Build all eleven desktop CLAP plug-ins](https://github.com/hdslave/hdslave-Synths-and-drum-machines-Mac-Win/blob/main/docs/building.md) from the desktop collection.

## Installation & source

**MPC Sample** — Copy the extracted plug-in files into `Melodee/Plugins/hdslave/` on the microSD card. Keep Slink’s filename, `hdslave TB-MPC-3-P-0.clap`, so existing projects can find it. On an instrument track in hdslaveOS, press **B1** on Stage to switch from **PRESETS** to **PANEL**. Load Cortex Filter in an FX slot.

**SP-16** — Unzip the package on your computer. When a ZIP contains a `.clap` file and a matching folder, copy both into the stick’s existing `Plugins/` folder. For packages that already contain a `Plugins/` folder, copy its contents into the same folder on the stick. In DriftOS, choose **Track Type → Plugin → Select Plugin**, select the instrument and choose **Open UI**. For Cortex Filter, Zilla, re:encode, Spirals or Smooth Drive, tap **+ ADD** in the Device Rack and choose **PLUGIN** in SELECT FX. To use an effect on a send or the master, press **SEND** or **MASTER** in the rack editor, select an empty device and press **FX**. Compatible freesp16 builds offer **Plugin** in an FX1, FX2, Send or Master slot.

**Opening earlier SP-16 projects** — Fonic 0.2.2, Mist 0.7.0, PRO1 1.2.1, Slink 0.9.34 and Zilla 0.4.7 use new plug-in IDs. Back up projects, presets and plug-ins before updating. Use [DriftOS with project and preset migration](https://github.com/hdslave/DriftOS/commit/06ff62c7712943bb95a2e36bcde6fc91a2dc8ac8) or a later build. If you still use DriftOS 0.0.7, keep your previous plug-ins with it.

When installing by hand, move any old `minitonic.clap`, `Riptide.clap`, `PRO8.clap`, `TB-MPC-3-P-0.clap` and `Syllable.clap` files off the stick. Keep preset folders in place. Open a copy of the project first. Saving an edit to an earlier user preset leaves the original intact. Keep a separate project copy for PRO8, which cannot open PRO1 saves.

**macOS and Windows** — See the [desktop guide](https://github.com/hdslave/hdslave-Synths-and-drum-machines-Mac-Win/blob/main/docs/building.md) for installation paths.

**Source** — The twenty plug-in repositories and hdslaveOS are Git submodules. Their source can be ahead of the published downloads. To update an existing clone after pulling, run `git submodule update --init --recursive`. For a new clone, run the following command.

```sh
git clone --recurse-submodules https://github.com/hdslave/hdslave-Synths-and-Drum-Machines.git
```

<details>
<summary><strong>hdslaveOS on the MPC Sample</strong></summary>

hdslaveOS is a techno OS for the MPC Sample. It runs from the microSD card and builds on Melodee by Kerem Kiliç (Ellic Studio). Its Stage hosts the instrument panels, and the mixer can use Foundry’s kick to drive master compression. Hold **+** in the mixer to open the selected channel and **−** to return to the strips. [hdslaveOS guide](https://github.com/hdslave/hdslaveOS) · [Melodee](https://github.com/keremimo/melodee-sample)

The same drum pattern plays in HDSLAVE and MONO. The mixer opens the drum channel to show its sends, insert effect, EQ and compression.

<p><img src="docs/previews/hdslave-theme.webp" alt="HDSLAVE theme in purple and black" width="348"> <img src="docs/previews/hdslave-mono-theme.webp" alt="MONO theme in black and white" width="348"></p>
<img src="docs/previews/hdslave-mixer.webp" alt="The drum channel opening from the mixer strips during playback, then showing sends, an insert, EQ and compression" width="700">

</details>

Product and platform names are trademarks of their respective owners. These are independent projects with no affiliation to the hardware manufacturers or endorsement from the Melodee project.

## Donate

If you'd like to support the work on these plug-ins, you can donate at [ko-fi.com/hdslave](https://ko-fi.com/hdslave).

## hdslave plug-in license

Fonic, Kerf and Zilla are MIT licensed. See their licenses and third-party notices. [Fonic](https://github.com/hdslave/Fonic/blob/v0.2.2/clap/release-docs/LICENSES.txt) · [Kerf](https://github.com/hdslave/kerf/blob/v0.6.8/release-docs/LICENSES.txt) · [Zilla](https://github.com/hdslave/Zilla/blob/v0.4.7/release-docs/LICENSES.txt)

[PRO1](https://github.com/hdslave/PRO8-SP16/blob/v1.2.1/sp16/README.md#license) builds on mtzvfilm’s PRO8 and uses GPL-3.0-or-later.

The other sixteen plug-ins use the [hdslave Plug-in License](LICENSE-hdslave-plugins.txt). You may use them to make, perform, record and sell music, including paid client work, without royalties or credit to hdslave. You may share complete, unchanged official releases for free with their notices intact. Selling the software, including it in a paid product or subscription, or distributing a modified version requires prior written permission from hdslave. Third-party components keep their own licenses.
