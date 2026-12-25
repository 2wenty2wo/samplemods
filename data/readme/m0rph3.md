# M0RPH3 v1.1.0 by CLVRKE

**M0RPH3** is a ShaperBox 3-inspired multiband rhythmic multi-effect plugin built for **Akai MPC standalone hardware** (MPC One, One+, Live, Live II, Live III, X, Key 37, Key 61, Force, XL), **MPC Sample (Knob FX)**, and **MPC 3 Desktop software** (Windows & macOS).

It packs **10 tempo-synced and audio-triggered shaper modules**, a **phase-coherent 3-band Linkwitz-Riley multiband crossover**, a **Global Audio Trigger / Envelope Follower**, **12 iconic rhythmic curves**, **4 signal-chain routings**, **28 folder-organized `.xpl` factory presets**, an **11-tab ShaperBox-style MPC touch-screen UI** (with 1-tap mini-curve tiles, active-module power LEDs, and a live-reactive multiband scope), a color-coded **MPC 3 Desktop pop-out window (`GUI-Popout.json`)**, and an **MPC Sample 3+3 Knob FX mapping**.

---

## Modules & Features

1. **TIME (Emerald Green)** — Tempo-synced circular-buffer time shaper (`HalfTm`, `Rev`, `Stuttr`, `Tape`) with click-free dual-readhead crossfading, Depth, Smooth, Phase, and Curve Shape.
2. **DRIVE (Crimson Red)** — LFO-shaped waveshaper (`Soft`, `Hard`, `Tube` with DC blocker, `Fold` wavefolder) + post-drive Tone lowpass filter.
3. **NOISE (Indigo Blue)** — Dynamic texture layer (`Vinyl` crackle + dust, `Tape` hiss, `White`, `Pink`) with SVF color Tone and dynamic Input Envelope Follower (`Noise Env`) plus automatic silence gating.
4. **FILTER (Sky Blue)** — Zero-delay Cytomic dual-SVF (`LP24`, `LP12`, `BP`, `HP`) with analog input Drive, Resonance, bipolar LFO Depth, and bipolar Audio Envelope Follower (`Filt Env`).
5. **LIQUID (Mint Teal)** — Stereo **Flanger** and **4 / 8 / 12-stage Phaser** with `+ Pos` / `- Neg` polarity, Center frequency, bipolar Stereo L/R phase offset, Feedback, Depth, and Smooth.
6. **CRUSH (Electric Purple)** — LFO-modulated Bitcrusher (`2..16 bit`) and fractional Sample-Rate Reducer (`1x..48x`).
7. **VOLUME (Yellow Gold)** — Classic sidechain pump & trance-gate chopper with Depth, Smooth (anti-click), and Phase offset.
8. **PAN (Warm Orange)** — Rhythmic stereo Auto-Panner with Depth, Shape, Rate, and Smooth.
9. **WIDTH (Hot Pink)** — Mid/Side stereo width shaper (`0%` mono to `200%` wide) + bipolar LFO width modulation.
10. **COMP & GLOBAL AUDIO TRIGGER (Amber)** — Parallel stereo-linked soft-knee glue Compressor + Global Audio Trigger (`LFO`, `Audio` transient retrigger, `Env` follower, `Hybrid`) with Threshold, Input Focus Filter, and Detail.
11. **MULTIBAND 3-BAND SPLIT** — Exact 12 dB/oct Linkwitz-Riley crossover (`Low Split` 40–1000 Hz, `High Split` 1–12 kHz) allowing M0RPH3 to process `Full`, `Low`, `Mid`, or `High` bands while passing the remaining spectrum untouched.

### 12 Built-In Shaper Curves
`Pump`, `Saw Dn`, `Saw Up`, `Sine`, `Tri`, `Gate 8`, `Trance`, `Stutter`, `Steps`, `Bounce`, `HalfTm`, `Peak` — available across every shaper module with tempo-synced rates (`1/32` to `4/1`) or Free Hz clock + Global Swing.

---

## MPC Screen Layout (6 Function Keys + Sub-Tabs)

Press a function key once for its primary tab; press the same key again to toggle its sub-tab:

| Function Key | Sub-Tab 1 | Sub-Tab 2 |
|---|---|---|
| **F1** | `MAIN` (Master, Multiband Split, Clock/Chain, 8 Quick Mixers) | `TRIG/CMP` (Global Audio Trigger + Bus Compressor) |
| **F2** | `TIME` (HalfTime / Reverse / Stutter / Tape + Live Green Curve) | `DRIVE` (Soft / Hard / Tube / Fold + Live Red Curve) |
| **F3** | `FILTER` (LP24 / LP12 / BP / HP + Live Blue Curve) | `LIQUID` (Flanger / Phaser + Live Mint Teal Curve) |
| **F4** | `VOLUME` (Sidechain Pump / Gate + Live Gold Curve) | `CRUSH` (Bitcrush / Downsample + Live Purple Curve) |
| **F5** | `NOISE` (Vinyl / Tape / White / Pink + Live Indigo Curve) | `PAN/WDTH` (Auto-Pan + M/S Width + Live Coral Curve) |
| **F6** | `RACK` (Live 10-Module Vertical Mixer Console) | — |

---

## 28 Factory Presets (`.xpl` Folders)

Shipped as native MPC preset files under `Presets/` organized into 7 folders:
- **Init**: `Init Clean`
- **Rhythm**: `4x4 Sidechain`, `Trance Gate`, `Audio Duck`, `UK Garage Skip`, `Offbeat Bounce`
- **Time**: `HalfTime Trap`, `Stutter Glitch`, `Reverse Swell`, `Tape Stop 1Bar`, `Drill HalfTime`, `Breakbeat Chop`
- **Liquid**: `Liquid Steps`, `Phaser Swirl`, `Jet Flanger 2Bar`, `Dreamy Chorus`
- **Filter**: `Acid Filter`, `Dub Wobble`, `Warm Auto Wah`, `LoFi Phone Box`
- **Multiband**: `Bass Pump Low`, `Highs Crush`, `Mono Sub Tight`, `Airy Top Shimmer`
- **Character**: `LoFi Vinyl`, `Master Glue`, `SP1200 Crunch`, `Tape Flutter`

*(Note: `.xpl` preset folders are verified in MPC 3 Desktop and follow the MPC OS 3.10+ format; standalone hardware behavior may vary by model.)*

---

## MPC Sample — Knob FX Mapping

On the **MPC Sample** (firmware **v1.4.0 or later**, with **MIDI Config → Dev Enhancements (Beta) → Custom Plug-In Support** enabled), M0RPH3 runs directly as a Knob FX using its 6 mapped hardware knobs:

| Layer | Knob 1 | Knob 2 | Knob 3 |
|---|---|---|---|
| **Main** | `HalfTime` (Time Mix) | `Filter` (Filter Mix) | `Pump` (Vol Mix) |
| **Shift** | `Liquid` (Liquid Mix) | `Drive` (Drive Mix) | `Crush` (Crush Mix) |

---

## Installation

### Akai MPC Standalone
1. Ensure your MPC is running **MPC OS 3.10.1 or later**.
2. On the MPC, enable external plugins: **Preferences → Enhancements (Beta) → Enable Enhancements** and **External Plugin Support**.
3. Copy the entire folder `CLVRKE - VST - M0RPH3` into the `VST2 Plugins` folder on your MPC's internal storage, SD card, or USB drive.
4. Restart or rescan plugins on the MPC and load **M0RPH3** as an insert effect on any audio track, drum program, or master bus.

### MPC 3 Desktop Software (Windows & macOS)
1. Requires **MPC 3 Desktop version 3.10.2 or later**.
2. Install locally with `python tools/mpc_local.py install plugins/M0RPH3`, then use **Tools → Rescan 'External' Plugins** (or restart MPC 3).
3. Includes a dedicated 1140 × 620 desktop window (`GUI-Popout.json`) with live ShaperBox curve viewports and persistent Multiband / Clock sidebar.

### MPC Sample (Knob FX)
1. Requires **MPC Sample firmware v1.4.0 or later** with **MIDI Config → Dev Enhancements (Beta)** and **Custom Plug-In Support** enabled.
2. Connect the MPC Sample in **SD Card Access** mode and copy `CLVRKE - VST - M0RPH3` into `VST2 Plugins` on its microSD card, then eject cleanly.

---

## Notes & Limitations

- **MPC Effect MIDI**: Akai MPC standalone does not send MIDI to insert effect plugins, so MIDI-note triggering of LFO curves is not available; use **Audio Trigger** (`Trig Mode = Audio`) or MPC transport sync (`Clock = Sync`) instead.
- **Curve Editing**: Instead of freehand mouse Bezier drawing, M0RPH3 provides 12 curated ShaperBox-style curves with live visual previews, Smooth, Phase, Swing, and Audio Trigger shaping optimized for touch & Q-Link hardware workflow.
- **CPU**: Inactive modules (`Mix = 0%`) and bypassed multiband (`Band Scope = Full`) skip heavy DSP automatically. Typical CPU load is very low (well within Cortex-A17 headroom even with multiple modules active simultaneously).
- **License**: MIT License. All DSP and graphics are original code written for the MPC Plugin SDK.
