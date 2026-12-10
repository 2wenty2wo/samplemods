# hdslave Synths & Drum Machines

> **Work in progress.**

Ten instruments and one stereo effect for MPC Sample, macOS and Windows. Slink, Reverie, Anvil and Cortex Filter also have editions for the TORAIZ SP-16 running DriftOS or a compatible freesp16 build.

[Control guides](#annotated-control-guides) · [Synthesizers](#synthesizers) · [Drums & percussion](#drums--percussion) · [Effects](#effects) · [Installation & source](#installation--source) · [Donate](#donate)

| Platform | Downloads and builds |
| --- | --- |
| **MPC Sample** | [Slink 0.9.25](https://github.com/hdslave/hdslave-Slink-Synth/releases/download/v0.9.25/Slink-0.9.25-MPC-Sample.zip) · [Reverie 0.6.9](https://github.com/hdslave/hdslave-Reverie-Synth/releases/download/v0.6.9/Reverie-0.6.9-MPC-Sample.zip) · [All eleven plug-ins](https://github.com/hdslave/hdslave-Synths-and-Drum-Machines/releases/download/v0.11.0-hdslave.1/hdslave-MPC-Sample-11-Plugins-v0.11.0-hdslave.1-Reverie-0.6.9.zip) or [hdslaveOS with the plug-ins included](https://github.com/hdslave/hdslaveOS/releases/latest) |
| **SP-16** | [Slink 0.9.25](https://github.com/hdslave/hdslave-Slink-Synth/releases/download/v0.9.25/Slink-0.9.25-SP-16.zip) · [Reverie 0.4.4-sp16.25](https://github.com/hdslave/hdslave-Reverie-Synth/releases/tag/sp16-v0.4.4-sp16.25) · [Anvil 0.11.5](https://github.com/hdslave/hdslave-Anvil-Synth/releases/tag/v0.11.5) · [Cortex Filter 0.3.9](https://github.com/hdslave/hdslave-Cortex-Filter/releases/tag/v0.3.9) |
| **macOS & Windows** | [Build all eleven desktop plug-ins](https://github.com/hdslave/hdslave-Synths-and-drum-machines-Mac-Win/blob/main/docs/building.md). Download Slink 0.9.25 for [macOS](https://github.com/hdslave/hdslave-Slink-Synth/releases/download/v0.9.25/Slink-0.9.25-macOS-universal.zip) or [Windows](https://github.com/hdslave/hdslave-Slink-Synth/releases/download/v0.9.25/Slink-0.9.25-Windows-x64.zip) in CLAP and VST3, [Reverie 0.3.16 in CLAP and VST3](https://github.com/hdslave/hdslave-Reverie-Synth/releases/tag/desktop-v0.3.16) or [Anvil 0.6.0 in CLAP](https://github.com/hdslave/hdslave-Anvil-Synth/releases/tag/desktop-v0.6.0). |

## Annotated control guides

Select a version to see its interface, labeled controls and parameter assignments.

| Plug-in | MPC Sample | SP-16 | macOS & Windows |
| --- | --- | --- | --- |
| Slink | [0.9.25](https://github.com/hdslave/hdslave-Slink-Synth/blob/main/docs/control-guides/mpc/README.md) | [0.9.25](https://github.com/hdslave/hdslave-Slink-Synth/blob/main/docs/slink-sp16-control-map.webp) | [0.9.25](https://github.com/hdslave/hdslave-Slink-Synth/blob/main/docs/slink-desktop-control-map.webp) |
| Reverie | [0.6.9](https://github.com/hdslave/hdslave-Reverie-Synth/blob/main/docs/control-guides/mpc/README.md) | [0.4.4-sp16.25](https://github.com/hdslave/hdslave-Reverie-Synth/blob/main/docs/control-guides/sp16/README.md) | [0.3.16](https://github.com/hdslave/hdslave-Reverie-Synth/blob/main/docs/control-guides/desktop/README.md) |
| Psychic | [0.3.1](https://github.com/hdslave/hdslave-Psychic-Synth/blob/main/docs/control-guides/mpc/README.md) | — | — |
| Machine | [0.2.1](https://github.com/hdslave/hdslave-Machine/blob/main/docs/control-guides/mpc/README.md) | — | — |
| Nexus | [0.1.9](https://github.com/hdslave/hdslave-Nexus-Synth/blob/main/docs/control-guides/mpc/README.md) | — | — |
| Necronomicon | [0.3.1](https://github.com/hdslave/hdslave-Necronomicon-Synth/blob/main/docs/control-guides/mpc/README.md) | — | — |
| Anvil | [0.11.5](https://github.com/hdslave/hdslave-Anvil-Synth/blob/main/docs/control-guides/mpc/README.md) | [0.11.5](https://github.com/hdslave/hdslave-Anvil-Synth/blob/main/docs/control-guides/sp16/README.md) | [0.6.0](https://github.com/hdslave/hdslave-Anvil-Synth/blob/main/mac-clap/README.md) |
| Foundry | [0.7.0](https://github.com/hdslave/hdslave-Foundry-Drum-Machine/blob/main/docs/control-guides/mpc/README.md) | — | — |
| MoonBass | [0.2.2](https://github.com/hdslave/hdslave-MoonBass-Synth/blob/main/docs/control-guides/mpc/README.md) | — | — |
| Mystik | [0.4.1](https://github.com/hdslave/hdslave-Mystik-Synth/blob/main/docs/control-guides/mpc/README.md) | — | — |
| Cortex Filter | [0.3.9](https://github.com/hdslave/hdslave-Cortex-Filter/blob/main/docs/control-guides/mpc/README.md) | [0.3.9](https://github.com/hdslave/hdslave-Cortex-Filter/blob/main/docs/control-guides/sp16/README.md) | — |

Select an interface to open its full-size recording.

## Synthesizers

### [Slink](https://github.com/hdslave/hdslave-Slink-Synth)

Slink makes acid bass lines with the TB-3PO pattern generator. Dial in a seed, density and scale to recall a line, then edit its notes, gates, accents and slides. The MPC Sample and SP-16 editions save edits with each seed. Returning to an edited seed restores its notes. On DriftOS, tap a step or select it with the encoder. The SP-16 Perform page pairs a compact sequence with touch pads for cutoff and resonance, envelope modulation and decay. On MPC Sample, Minus opens Step Edit from Pattern. [Slink 0.9.25 release notes and checksums](https://github.com/hdslave/hdslave-Slink-Synth/releases/tag/v0.9.25)

<p>
  <strong>SP-16</strong> · <a href="https://github.com/hdslave/hdslave-Slink-Synth/blob/main/docs/screen.md#thorn-crown-on-hdslaveos-sp16">Perform and Pattern controls</a><br>
  <a href="https://github.com/hdslave/hdslave-Slink-Synth/blob/main/docs/slink-sp16-control-map.webp"><img src="https://raw.githubusercontent.com/hdslave/hdslave-Slink-Synth/main/docs/slink-sp16-compact-perform.webp" width="780" alt="Slink 0.9.25 compact Perform page on SP-16"></a>
</p>

<table align="left">
  <tr><th scope="col" width="319">MPC Sample</th></tr>
  <tr><td align="center" width="319"><a href="https://github.com/hdslave/hdslave-Slink-Synth/blob/main/docs/control-guides/mpc/pages.webp"><img src="https://raw.githubusercontent.com/hdslave/hdslave-Slink-Synth/main/docs/control-guides/mpc/pages.webp" alt="Slink on MPC Sample. Press Plate playing through the six 0.9.25 pages, including separate cutoff and pitch LFO waveforms"></a></td></tr>
</table>
<table align="left">
  <tr><th scope="col" width="459">macOS &amp; Windows</th></tr>
  <tr><td align="center" width="459"><a href="https://github.com/hdslave/hdslave-Slink-Synth/blob/main/mac-clap/assets/thorn-crown-desktop.png"><img src="https://raw.githubusercontent.com/hdslave/hdslave-Slink-Synth/main/docs/slink-desktop-panel.webp" alt="Slink on macOS and Windows. Thorn Crown editor with a 16-step score above the six control groups"></a></td></tr>
</table>
<br clear="all">

### [Reverie](https://github.com/hdslave/hdslave-Reverie-Synth)

Each pad plays a voiced chord. Pick one of 46 progressions or 18 Mood sets, then trace an X/Y Motion path to move the wavetable sound as the chord rings. The SP-16 chord page shows which notes the held pad is playing.

<p>
  <strong>SP-16</strong> · <a href="https://github.com/hdslave/hdslave-Reverie-Synth/blob/sp16-v0.4.4-sp16.25/docs/control-guides/sp16/README.md">Dawn Mood chord page</a><br>
  <a href="https://github.com/hdslave/hdslave-Reverie-Synth/blob/main/docs/reverie-sp16.webp"><img src="https://raw.githubusercontent.com/hdslave/hdslave-Reverie-Synth/main/docs/reverie-sp16.webp" width="780" alt="Dawn chord pads and the keyboard lighting up as Reverie plays on SP-16"></a>
</p>

<table align="left">
  <tr><th scope="col" width="319">MPC Sample</th></tr>
  <tr><td align="center" width="319"><a href="https://github.com/hdslave/hdslave-Reverie-Synth/blob/main/docs/reverie-pages.webp"><picture><source media="(max-resolution: 1dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Reverie-Synth/main/docs/mpc-card.webp"><img src="https://raw.githubusercontent.com/hdslave/hdslave-Reverie-Synth/main/docs/reverie-chords.webp" alt="Reverie on MPC Sample. Velvet Night chords lighting up the pads and keyboard"></picture></a></td></tr>
</table>
<table align="left">
  <tr><th scope="col" width="459">macOS &amp; Windows</th></tr>
  <tr><td align="center" width="459"><a href="https://github.com/hdslave/hdslave-Reverie-Synth/blob/main/mac-clap/assets/desktop-preview.webp"><picture><source media="(max-resolution: 1dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Reverie-Synth/main/mac-clap/assets/desktop-card.webp"><source media="(max-width: 440px) and (max-resolution: 2dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Synths-and-Drum-Machines/main/docs/previews/retina/reverie-desktop-preview-704.webp"><source media="(max-width: 465px) and (max-resolution: 2dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Synths-and-Drum-Machines/main/docs/previews/retina/reverie-desktop-preview-752.webp"><img src="https://raw.githubusercontent.com/hdslave/hdslave-Reverie-Synth/main/mac-clap/assets/desktop-preview.webp" alt="Reverie on macOS and Windows. Chord pads, Motion orb and output meter"></picture></a></td></tr>
</table>
<br clear="all">

### [Psychic](https://github.com/hdslave/hdslave-Psychic-Synth)

Two eight-step sequencers drive a voice with through-zero FM, ring modulation and a wavefolder. Introduce new gates and pitches with the corruption controls. The Contact Sheet lets you compare the live pattern with the one you saved.

<table align="left">
  <tr><th scope="col" width="319">MPC Sample</th></tr>
  <tr><td align="center" width="319"><a href="https://github.com/hdslave/hdslave-Psychic-Synth/blob/main/docs/psychic-screen.webp"><picture><source media="(max-resolution: 1dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Psychic-Synth/main/docs/mpc-card.webp"><img src="https://raw.githubusercontent.com/hdslave/hdslave-Psychic-Synth/main/docs/psychic-screen.webp" alt="Psychic on MPC Sample. Contact Sheet playback and a step voltage changing in the cell editor"></picture></a></td></tr>
</table>
<table align="left">
  <tr><th scope="col" width="459">macOS &amp; Windows</th></tr>
  <tr><td align="center" width="459"><a href="https://github.com/hdslave/hdslave-Psychic-Synth/blob/main/mac-clap/assets/desktop-preview.webp"><picture><source media="(max-width: 460px) and (max-resolution: 2dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Synths-and-Drum-Machines/main/docs/previews/retina/psychic-desktop-preview-740.webp"><img src="https://raw.githubusercontent.com/hdslave/hdslave-Psychic-Synth/main/mac-clap/assets/desktop-preview.webp" alt="Psychic on macOS and Windows. Dual sequencers and voltage displays during playback"></picture></a></td></tr>
</table>
<br clear="all">

### [Machine](https://github.com/hdslave/hdslave-Machine)

Switch among 18 engines, from four-operator FM and an eight-slot drum kit to plucked strings and a resonator kick. The engines share a filter, drive and envelopes, so you can shape a new voice with familiar controls.

<table align="left">
  <tr><th scope="col" width="319">MPC Sample</th></tr>
  <tr><td align="center" width="319"><a href="https://github.com/hdslave/hdslave-Machine/blob/main/docs/machine-screen.webp"><picture><source media="(max-resolution: 1dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Machine/main/docs/mpc-card.webp"><img src="https://raw.githubusercontent.com/hdslave/hdslave-Machine/main/docs/machine-screen.webp" alt="Machine on MPC Sample. Engine pages and live voice visualizers"></picture></a></td></tr>
</table>
<table align="left">
  <tr><th scope="col" width="459">macOS &amp; Windows</th></tr>
  <tr><td align="center" width="459"><a href="https://github.com/hdslave/hdslave-Machine/blob/main/mac-clap/assets/desktop-preview.webp"><img src="https://raw.githubusercontent.com/hdslave/hdslave-Machine/main/mac-clap/assets/desktop-preview.webp" alt="Machine on macOS and Windows. Voice controls around the oscilloscope"></a></td></tr>
</table>
<br clear="all">

### [Nexus](https://github.com/hdslave/hdslave-Nexus-Synth)

Play all 24 Plaits oscillator models across eight voices. Route velocity to timbre for accents, stack voices in unison, or use two envelopes and two LFOs to animate a held chord.

<table align="left">
  <tr><th scope="col" width="319">MPC Sample</th></tr>
  <tr><td align="center" width="319"><a href="https://github.com/hdslave/hdslave-Nexus-Synth/blob/main/docs/nexus-pages.webp"><picture><source media="(max-resolution: 1dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Nexus-Synth/main/docs/mpc-card.webp"><img src="https://raw.githubusercontent.com/hdslave/hdslave-Nexus-Synth/main/docs/nexus-pages.webp" alt="Nexus on MPC Sample. Model, voice and envelope pages during playback"></picture></a></td></tr>
</table>
<table align="left">
  <tr><th scope="col" width="459">macOS &amp; Windows</th></tr>
  <tr><td align="center" width="459"><a href="https://github.com/hdslave/hdslave-Nexus-Synth/blob/main/mac-clap/assets/desktop-preview.webp"><picture><source media="(max-resolution: 1dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Nexus-Synth/main/mac-clap/assets/desktop-card.webp"><source media="(max-width: 440px) and (max-resolution: 2dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Synths-and-Drum-Machines/main/docs/previews/retina/nexus-desktop-preview-704.webp"><source media="(max-resolution: 2dppx), (max-width: 390px) and (max-resolution: 3dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Synths-and-Drum-Machines/main/docs/previews/retina/nexus-desktop-preview-900.webp"><img src="https://raw.githubusercontent.com/hdslave/hdslave-Nexus-Synth/main/mac-clap/assets/desktop-preview.webp" alt="Nexus on macOS and Windows. Macro oscillator, envelopes and modulation controls"></picture></a></td></tr>
</table>
<br clear="all">

### [Necronomicon](https://github.com/hdslave/hdslave-Necronomicon-Synth)

Tune two oscillators and four subharmonics into a chord. Four clock dividers drive a pair of four-step sequencers at different rates. The rhythm wheels show when their pulses line up.

<table align="left">
  <tr><th scope="col" width="319">MPC Sample</th></tr>
  <tr><td align="center" width="319"><a href="https://github.com/hdslave/hdslave-Necronomicon-Synth/blob/main/docs/necronomicon-screen.webp"><picture><source media="(max-resolution: 1dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Necronomicon-Synth/main/docs/mpc-card.webp"><source type="image/avif" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Synths-and-Drum-Machines/main/docs/previews/retina/necronomicon-mpc-loop.avif"><img src="https://raw.githubusercontent.com/hdslave/hdslave-Necronomicon-Synth/main/docs/mpc-loop.webp" alt="Necronomicon on MPC Sample. Liquid Light rhythm wheels showing the clock divisions"></picture></a></td></tr>
</table>
<table align="left">
  <tr><th scope="col" width="459">macOS &amp; Windows</th></tr>
  <tr><td align="center" width="459"><a href="https://github.com/hdslave/hdslave-Necronomicon-Synth/blob/main/mac-clap/assets/desktop-preview.webp"><picture><source media="(max-resolution: 1dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Necronomicon-Synth/main/mac-clap/assets/desktop-card.webp"><source media="(max-width: 400px) and (max-resolution: 2dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Synths-and-Drum-Machines/main/docs/previews/retina/necronomicon-desktop-loop-628.webp"><source media="(max-width: 440px) and (max-resolution: 2dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Synths-and-Drum-Machines/main/docs/previews/retina/necronomicon-desktop-loop-704.webp"><source media="(max-width: 465px) and (max-resolution: 2dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Synths-and-Drum-Machines/main/docs/previews/retina/necronomicon-desktop-loop-752.webp"><source media="(max-resolution: 2dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Synths-and-Drum-Machines/main/docs/previews/retina/necronomicon-desktop-loop-920.webp"><img src="https://raw.githubusercontent.com/hdslave/hdslave-Necronomicon-Synth/main/mac-clap/assets/desktop-loop.webp" alt="Necronomicon on macOS and Windows. Oscillators, subharmonic dividers and rhythm wheels"></picture></a></td></tr>
</table>
<br clear="all">

## Drums & percussion

### [Anvil](https://github.com/hdslave/hdslave-Anvil-Synth)

Program eight steps of pitch and velocity for two oscillators and noise. Hard sync and linear FM take the same sequence from tuned toms to metallic hits. On the SP-16, select a step to edit its pitch and velocity with the first two encoders.

<p>
  <strong>SP-16</strong> · <a href="https://github.com/hdslave/hdslave-Anvil-Synth/blob/main/README.md#freesp16">Pitch and velocity sequencer</a><br>
  <a href="https://github.com/hdslave/hdslave-Anvil-Synth/blob/main/docs/sp16/steps.webp"><picture><source type="image/avif" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Synths-and-Drum-Machines/main/docs/previews/retina/anvil-sp16-loop.avif"><img src="https://raw.githubusercontent.com/hdslave/hdslave-Anvil-Synth/main/docs/sp16-loop.webp" width="780" alt="Anvil STEPS page with pitch and velocity for eight steps and controls for the selected step"></picture></a>
</p>

<table align="left">
  <tr><th scope="col" width="319">MPC Sample</th></tr>
  <tr><td align="center" width="319"><a href="https://github.com/hdslave/hdslave-Anvil-Synth/blob/main/docs/anvil-screen.webp"><picture><source media="(max-resolution: 1dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Anvil-Synth/main/docs/mpc-card.webp"><source type="image/avif" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Synths-and-Drum-Machines/main/docs/previews/retina/anvil-mpc-loop.avif"><img src="https://raw.githubusercontent.com/hdslave/hdslave-Anvil-Synth/main/docs/mpc-loop.webp" alt="Anvil on MPC Sample. Eight-step percussion sequencer and voice controls"></picture></a></td></tr>
</table>
<table align="left">
  <tr><th scope="col" width="459">macOS &amp; Windows</th></tr>
  <tr><td align="center" width="459"><a href="https://github.com/hdslave/hdslave-Anvil-Synth/blob/main/mac-clap/assets/desktop-preview.webp"><picture><source media="(max-width: 400px) and (max-resolution: 2dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Synths-and-Drum-Machines/main/docs/previews/retina/anvil-desktop-preview-628.webp"><img src="https://raw.githubusercontent.com/hdslave/hdslave-Anvil-Synth/main/mac-clap/assets/desktop-preview.webp" alt="Anvil on macOS and Windows. Eight-step percussion sequence during playback"></picture></a></td></tr>
</table>
<br clear="all">

### [Foundry](https://github.com/hdslave/hdslave-Foundry-Drum-Machine)

Each of the 16 pads has its own drum voice, with a choice of 808, 909 or 606 models. Shape each hit with bend, drive and envelopes. A separate kick output can key the hdslaveOS master compressor.

<table align="left">
  <tr><th scope="col" width="319">MPC Sample</th></tr>
  <tr><td align="center" width="319"><a href="https://github.com/hdslave/hdslave-Foundry-Drum-Machine/blob/main/docs/foundry-screen.webp"><picture><source media="(max-resolution: 1dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Foundry-Drum-Machine/main/docs/mpc-card.webp"><source type="image/avif" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Synths-and-Drum-Machines/main/docs/previews/retina/foundry-mpc-loop.avif"><img src="https://raw.githubusercontent.com/hdslave/hdslave-Foundry-Drum-Machine/main/docs/mpc-loop.webp" alt="Foundry on MPC Sample. X0X Drum Works pad triggers and hit timeline"></picture></a></td></tr>
</table>
<table align="left">
  <tr><th scope="col" width="459">macOS &amp; Windows</th></tr>
  <tr><td align="center" width="459"><a href="https://github.com/hdslave/hdslave-Foundry-Drum-Machine/blob/main/mac-clap/assets/desktop-preview.webp"><picture><source media="(max-resolution: 1dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Foundry-Drum-Machine/main/mac-clap/assets/desktop-card.webp"><source media="(max-width: 440px) and (max-resolution: 2dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Synths-and-Drum-Machines/main/docs/previews/retina/foundry-desktop-loop-700.webp"><source media="(max-width: 465px) and (max-resolution: 2dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Synths-and-Drum-Machines/main/docs/previews/retina/foundry-desktop-loop-752.webp"><source media="(max-resolution: 2dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Synths-and-Drum-Machines/main/docs/previews/retina/foundry-desktop-loop-920.webp"><img src="https://raw.githubusercontent.com/hdslave/hdslave-Foundry-Drum-Machine/main/mac-clap/assets/desktop-loop.webp" alt="Foundry on macOS and Windows. Drum pads and individual voice controls during playback"></picture></a></td></tr>
</table>
<br clear="all">

### [MoonBass](https://github.com/hdslave/hdslave-MoonBass-Synth)

Build a kick from its pitch sweep, harmonics, noise and decay. The Orbital Impact panel plots the pitch and amplitude curves as you play, so you can see where the attack ends and the low tail takes over.

<table align="left">
  <tr><th scope="col" width="319">MPC Sample</th></tr>
  <tr><td align="center" width="319"><a href="https://github.com/hdslave/hdslave-MoonBass-Synth/blob/main/docs/moonbass-screen.webp"><picture><source media="(max-resolution: 1dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-MoonBass-Synth/main/docs/mpc-card.webp"><img src="https://raw.githubusercontent.com/hdslave/hdslave-MoonBass-Synth/main/docs/mpc-loop.webp" alt="MoonBass on MPC Sample. Orbital Impact pitch sweep and amplitude decay"></picture></a></td></tr>
</table>
<table align="left">
  <tr><th scope="col" width="459">macOS &amp; Windows</th></tr>
  <tr><td align="center" width="459"><a href="https://github.com/hdslave/hdslave-MoonBass-Synth/blob/main/mac-clap/assets/desktop-preview.webp"><picture><source media="(max-resolution: 1dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-MoonBass-Synth/main/mac-clap/assets/desktop-card.webp"><source media="(max-width: 440px) and (max-resolution: 2dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Synths-and-Drum-Machines/main/docs/previews/retina/moonbass-desktop-loop-700.webp"><source media="(max-width: 465px) and (max-resolution: 2dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Synths-and-Drum-Machines/main/docs/previews/retina/moonbass-desktop-loop-752.webp"><source media="(max-resolution: 2dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Synths-and-Drum-Machines/main/docs/previews/retina/moonbass-desktop-loop-920.webp"><img src="https://raw.githubusercontent.com/hdslave/hdslave-MoonBass-Synth/main/mac-clap/assets/desktop-loop.webp" alt="MoonBass on macOS and Windows. Kick controls and Orbital Impact display"></picture></a></td></tr>
</table>
<br clear="all">

### [Mystik](https://github.com/hdslave/hdslave-Mystik-Synth)

Play eight hand strokes on nine modeled drum bodies, from tabla to iron bell. A wavefolding oscillator and low-pass gate shape the strike. Sequence the strokes with Euclidean rhythms, a Turing generator or one of the built-in rhythm patterns.

<table align="left">
  <tr><th scope="col" width="319">MPC Sample</th></tr>
  <tr><td align="center" width="319"><a href="https://github.com/hdslave/hdslave-Mystik-Synth/blob/main/docs/mystik-pages.webp"><picture><source media="(max-resolution: 1dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Mystik-Synth/main/docs/mpc-card.webp"><img src="https://raw.githubusercontent.com/hdslave/hdslave-Mystik-Synth/main/docs/mpc-loop.webp" alt="Mystik on MPC Sample. The hand drum ringing and its step indicator advancing"></picture></a></td></tr>
</table>
<table align="left">
  <tr><th scope="col" width="459">macOS &amp; Windows</th></tr>
  <tr><td align="center" width="459"><a href="https://github.com/hdslave/hdslave-Mystik-Synth/blob/main/mac-clap/assets/desktop-preview.webp"><picture><source media="(max-resolution: 1dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Mystik-Synth/main/mac-clap/assets/desktop-card.webp"><source media="(max-width: 440px) and (max-resolution: 2dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Synths-and-Drum-Machines/main/docs/previews/retina/mystik-desktop-card-2x-704.webp"><source media="(max-width: 465px) and (max-resolution: 2dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Synths-and-Drum-Machines/main/docs/previews/retina/mystik-desktop-card-2x-752.webp"><source media="(max-resolution: 2dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Mystik-Synth/main/mac-clap/assets/desktop-card-2x.webp"><img src="https://raw.githubusercontent.com/hdslave/hdslave-Mystik-Synth/main/mac-clap/assets/desktop-loop.webp" alt="Mystik on macOS and Windows. Percussion voices and sequencer during playback"></picture></a></td></tr>
</table>
<br clear="all">

## Effects

### [Cortex Filter](https://github.com/hdslave/hdslave-Cortex-Filter)

Move through the eight corners of a stereo filter cube on three axes. Sequence changes across a bank of 64 filters, then watch the frequency response move in the waterfall display.

<p>
  <strong>SP-16</strong> · <a href="https://github.com/hdslave/hdslave-Cortex-Filter#sp-16-effect-editor">Cube effect editor</a><br>
  <a href="https://github.com/hdslave/hdslave-Cortex-Filter/blob/main/docs/cortex-sp16.webp"><img src="https://raw.githubusercontent.com/hdslave/hdslave-Cortex-Filter/main/docs/cortex-sp16-loop.webp" width="780" alt="Cortex Filter on SP-16. Dragging inside the morph cube changes the filter response."></a>
</p>

<table align="left">
  <tr><th scope="col" width="319">MPC Sample</th></tr>
  <tr><td align="center" width="319"><a href="https://github.com/hdslave/hdslave-Cortex-Filter/blob/main/docs/cortex-filter-screen.webp"><picture><source media="(max-resolution: 1dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Cortex-Filter/main/docs/mpc-card.webp"><img src="https://raw.githubusercontent.com/hdslave/hdslave-Cortex-Filter/main/docs/mpc-loop.webp" alt="Cortex Filter on MPC Sample. Morphing filter cube and frequency-response waterfall"></picture></a></td></tr>
</table>
<table align="left">
  <tr><th scope="col" width="459">macOS &amp; Windows</th></tr>
  <tr><td align="center" width="459"><a href="https://github.com/hdslave/hdslave-Cortex-Filter/blob/main/mac-clap/assets/desktop-preview.webp"><picture><source media="(max-width: 400px) and (max-resolution: 2dppx)" srcset="https://raw.githubusercontent.com/hdslave/hdslave-Synths-and-Drum-Machines/main/docs/previews/retina/cortex-filter-desktop-loop-628.webp"><source srcset="https://raw.githubusercontent.com/hdslave/hdslave-Synths-and-Drum-Machines/main/docs/previews/retina/cortex-filter-desktop-loop.webp"><img src="https://raw.githubusercontent.com/hdslave/hdslave-Cortex-Filter/main/mac-clap/assets/desktop-loop.webp" alt="Cortex Filter on macOS and Windows. Stereo filter controls, moving cube and response plot"></picture></a></td></tr>
</table>
<br clear="all">

## Installation & source

**MPC Sample.** Extract the [plug-in pack](https://github.com/hdslave/hdslave-Synths-and-Drum-Machines/releases/latest) and copy its plug-ins into `Melodee/Plugins/hdslave/` on the microSD card. The [0.11.0-hdslave.1 pack with Reverie 0.6.9](https://github.com/hdslave/hdslave-Synths-and-Drum-Machines/releases/download/v0.11.0-hdslave.1/hdslave-MPC-Sample-11-Plugins-v0.11.0-hdslave.1-Reverie-0.6.9.zip) has all eleven, among them [Anvil 0.11.1](https://github.com/hdslave/hdslave-Anvil-Synth/releases/tag/v0.11.1), [Cortex Filter 0.3.7](https://github.com/hdslave/hdslave-Cortex-Filter/releases/tag/v0.3.7), [Slink 0.9.21](https://github.com/hdslave/hdslave-Slink-Synth/releases/tag/v0.9.21) and [Reverie 0.6.9](https://github.com/hdslave/hdslave-Reverie-Synth/releases/tag/v0.6.9).

On an instrument track in hdslaveOS, press **B1** on Stage to switch from **PRESETS** to **PANEL**. Load Cortex Filter in an FX slot. Keep Slink’s device filename, `hdslave TB-MPC-3-P-0.clap`, so existing projects can find it.

**SP-16.** Use DriftOS or a compatible freesp16 build. Extract the SP-16 package for [Slink 0.9.25](https://github.com/hdslave/hdslave-Slink-Synth/releases/download/v0.9.25/Slink-0.9.25-SP-16.zip), [Reverie](https://github.com/hdslave/hdslave-Reverie-Synth/releases/tag/sp16-v0.4.4-sp16.25) or [Anvil](https://github.com/hdslave/hdslave-Anvil-Synth#freesp16) to the root of the USB stick so its `.clap` file lands in `Plugins/`, the plug-in folder every app on the stick shares (builds made before 2026-11-28 read `freesp16-data/freesp16/Plugins/` instead). Choose **Track Type → Plugin → Select Plugin**, select the instrument, then choose **Open UI**. For [Cortex Filter](https://github.com/hdslave/hdslave-Cortex-Filter#sp-16-effect-editor), tap **+ ADD** in DriftOS’s Device Rack and choose **PLUGIN** in SELECT FX instead, or press **SEND** or **MASTER** in the rack editor, select an empty device and press **FX**. In freesp16, select **Plugin** in an FX1, FX2, Send or Master slot.

**macOS & Windows.** The [desktop build guide](https://github.com/hdslave/hdslave-Synths-and-drum-machines-Mac-Win/blob/main/docs/building.md) covers building and installing the CLAP suite. The Slink and Reverie downloads above include builds for Apple Silicon, Intel Mac and Windows x64.

**Source.** This hub pins the eleven plug-in repositories and the MPC’s hdslaveOS as Git submodules. Clone them together with the command below. For an existing clone, run `git submodule update --init --recursive`.

```sh
git clone --recurse-submodules https://github.com/hdslave/hdslave-Synths-and-Drum-Machines.git
```

<details>
<summary><strong>hdslaveOS on the MPC Sample</strong></summary>

hdslaveOS is a techno OS for the MPC Sample. It runs from the microSD card and builds on Melodee by Kerem Kiliç (Ellic Studio). Its Stage hosts the instrument panels, and the mixer can use Foundry’s kick to drive master compression. Hold **+** in the mixer to open the selected channel and **−** to return to the strips. [hdslaveOS guide](https://github.com/hdslave/hdslaveOS) · [Melodee](https://github.com/keremimo/melodee-sample)

The same drum pattern plays in HDSLAVE and MONO. The mixer opens the drum channel to show its sends, insert effect, EQ and compression.

<p><img src="docs/previews/hdslave-theme.webp" alt="HDSLAVE theme in purple and black" width="340"> <img src="docs/previews/hdslave-mono-theme.webp" alt="MONO theme in black and white" width="340"></p>
<img src="docs/previews/hdslave-mixer.webp" alt="The drum channel opening from the mixer strips during playback, then showing sends, an insert, EQ and compression" width="700">

</details>

Product and platform names are trademarks of their respective owners. These are independent projects with no affiliation to the hardware manufacturers or endorsement from the Melodee project.

## Donate

If you'd like to support the work on these plug-ins, you can donate at [ko-fi.com/hdslave](https://ko-fi.com/hdslave).

## hdslave plug-in license

You may use these plug-ins to make, perform, record and sell music, including paid client work, without royalties or credit to hdslave. You may share complete, unchanged official releases for free with their notices intact. Selling the software, including it in a paid product or subscription, or distributing a modified version requires prior written permission from hdslave. Third-party components keep their own licenses. [Full plug-in license](LICENSE-hdslave-plugins.txt).
