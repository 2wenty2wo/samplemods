# Timerizz

**Time-woven stereo filter feedback matrix** — an MPC effect plugin by Fuzboxz.

A *spice* insert for adding tonal variation and experimentation to existing
sounds — drum loops, samples, whole mixes — and a full-on feedback instrument
when pushed. Seven of the eight factory programs are wet/dry blends, so the
original sound stays in the mix; program 0, Neutral LP, is the exact INIT patch
(all parameter defaults, 100 % wet). See [Presets](#presets).

Two 4-pole 24 dB/oct transistor-ladder lowpass filters whose outputs are
self-coupled (Feedback), cross-coupled (Mix), audio-rate cross-FM'd (FM), and
woven with a digital stereo delay section (8 fixed programs) whose outputs feed
the filters (Delay In) and whose inputs are fed by the filter outputs (Delay
Feedback). A shared LFO (0.15–22 Hz, retriggered by input peaks; sine on the
hardware, with Tri/Saw/Square as a software addition) plus an input envelope
follower modulate both cutoffs and one parameter in 6 of the 8 delay programs.

## Credit

This is an unofficial, independent software recreation inspired by the **Jomox
T-Resonator MK II**, designed by **Jürgen Michaelis / Jomox GmbH, Berlin**. It
is not affiliated with or endorsed by Jomox; Jomox and T-Resonator are their
trademarks. Behavioral research was done from the published manual and public
reviews only.

## Install

The release zip contains one folder, `Fuzboxz - VST - Timerizz`, with
`Plugin Skins/`, `VST/` (arm32 and arm64 builds), `plugin.json` and `version.xml`.

1. Copy `Fuzboxz - VST - Timerizz` into a `VST2 Plugins` folder on a drive
   attached to the MPC (internal drive, SD card or USB).
2. On the MPC enable **Preferences → Enhancements (Beta) → Enable Enhancements**
   and **External Plugin Support**.
3. Add it from a plugin browser under **External Plugins**. If it was already
   loaded on a track, remove and re-add it (or restart the MPC) after an update.

Requires MPC OS 3.10.1 or later. As an effect it also runs on the MPC Sample as
Knob FX (firmware 1.4.0+; MIDI Config → Dev Enhancements (Beta) → Custom Plug-In
Support, installed through the MPC Sample's microSD card in SD Card Access
mode). The zip is made by the SDK's `python3 tools/package.py plugins/timerizz`.

## Version 1.0.2

- v1.0.2: **preset balance + Klingon Party fix** (measured on a 120 BPM drum loop,
  the original at −19.7 dBFS RMS). Klingon Party no longer feeds back forever: with
  Delay FB 55 % / Delay In 42 % its delay loop sustained at −16.5 dBFS indefinitely
  after the input stopped (an endless drone); Delay FB is now 40 % and Delay In 35 %,
  which decays to silence. Godzilla Bass (Level +8 dB) and Scream Narrow (+4 dB) now
  sit near the dry level — Godzilla was 8 dB and Scream Narrow 4.7 dB below it (the
  narrow SVF bandpass partly cancels the dry). Preset levels vs the dry loop: Quick
  Start −1.1, Chorus Wash −1.1, Space Reverb −0.6, Membrane −1.8, Scream Narrow
  −1.0, Klingon Party −1.2, Godzilla Bass −2.2, Neutral LP INIT −2.3 dB.

## Version 1.0.1

- v1.0.1: **factory presets reshaped.** Only **Neutral LP** is fully wet — it is
  the exact **INIT** patch (every parameter at its default, 100 % wet, nothing
  modulated). The other seven programs keep their wet/dry blend (35–70 %) and now
  each carries modulation — LFO and/or envelope into the cutoffs, the delay-program
  parameter or cross-FM — so every one of them moves: Quick Start's LFO is finally
  routed to the cutoffs, Godzilla Bass, Klingon Party and Scream Narrow gained
  LFO/envelope movement, Chorus Wash and Space Reverb gained envelope on the
  cutoffs, and Membrane is unchanged. A few presets now use Tweaks palette entries
  as well: Scream Narrow runs Filter SVF + Type BP with a Tri LFO, Klingon Party
  uses Drive Asym, S+H LFO and 20 % cross-FM, Space Reverb uses Delay Char BBD.
  See [Presets](#presets).

## Version 1.0.0 — first public release

Timerizz 1.0.0 is the first public release. It is built from the last development
build tag (v1.9.1) plus two release changes:

- the plugin version is renumbered to **1.0.0**;
- **the factory programs became wet/dry blends, not 100 % wet.** The plugin is
  meant as a spice insert: the dry signal stays in the mix and the effect adds
  tonal variation and experimentation on top (Mix 35–70 %, see
  [Presets](#presets); Neutral LP was made the INIT patch in v1.0.1). The Mix
  parameter's own default is still 100 % — the fully wet, "authentic" setting.

## Development history (build tags before the 1.0.0 release)

- v1.9.1: **feedback curve + limiter-off safety** (owner: 50 % Feedback is way too strong,
  infinite feedback should only arrive near the top of the knob, and the plugin is mostly
  used with external limiters so it must be safe with Limiter Off).
  **Resonance taper.** The CW Feedback -> resonance mapping is now squared
  (`k = kMax * fb^2`, and the SVF's `res01` likewise) for every circuit, type and slope;
  CCW (the Godzilla regenerative path) stays linear so Godzilla Bass keeps its
  calibration, and fb = 0 / fb = 100 are exactly as before. Measured self-oscillation
  onset on the Ladder (-66 dBFS noise seed, Limiter Off, `research/feedback-sweep.py`,
  baseline `feedback-baseline.md` vs `feedback-after.md`): **72-95 % -> 85-98 %**
  (LP 24 dB cut 600 77 -> 88 %, BP 73 -> 86 %, Notch 72 -> 85 %, HP 77 -> 88 %,
  cut 1500 81 -> 90 %, cut 4000 95 -> 98 %); SVF and Diode still never self-oscillate.
  Small-signal resonance gain on a 600 Hz tone at Feedback +50 %: Ladder +1.2 -> +0.6 dB,
  SVF +3.9 -> +1.4 dB, Diode +0.6 -> +0.3 dB (at 100 % unchanged: +31.5 / +17.0 /
  +1.3 dB). Factory programs that use positive feedback move with the curve (Klingon
  Party +22 %, Scream Narrow +32 %, Chorus Wash +12 %); Neutral LP, Quick Start,
  Godzilla Bass, Membrane and Space Reverb are bit-identical.
  **Limiter-off bounding.** The ladder family's HP/BP/Notch outputs are linear
  combinations that include the raw input x, so the external loops (CCW x1.25, delay
  feedback, cross-mix) sat on a path that bypasses the ladder's tanh: with Feedback
  -100 %, Delay In 80 % and Delay FB 90 % (Program Delay II) the loop gain exceeded 1
  and ran away to Inf/NaN (present since at least v1.7.2). The filter output node is
  now railed at +/-1.4 (+2.9 dBFS), which bounds every loop and never touches the LP
  taps (|s_[4]| <= 1) or the CCW Godzilla path. Measured: the 216-config limiter-off
  stability sweep **12 NaN/Inf, worst finite peak +13.1 dBFS -> 0 NaN/Inf, worst
  5.4 dBFS**; the known extreme config 770 dBFS -> 4.2 dBFS (Limiter On: 0 dBFS,
  clean). Default render bit-identical to v1.8.0 / v1.9.0; all 31 v1.9.0 regression
  configs bit-identical; mode-matrix 36/36; host test 20/20; fuzz 120 clean; ASan/UBSan
  clean; CPU unchanged (+0.01 %).
- v1.9.0: **more timbral variation on the Tweaks switches** (owner: switching Filter or
  Drive "kind of sounds the same"). Measured before/after with the new harness
  `research/timbre-matrix.py` (baseline in `research/timbre-baseline.md`, after in
  `research/timbre-after.md`; 57 renders each, identical settings).
  **Drive models.** *Asym* was mathematically odd (`tanh(t + 0.35 t|t|)` — t|t| is odd),
  so it emitted no even harmonics at all (h2 −115 dB) and measured like Clean. It is now
  a single-ended biased tanh `tanh(1.2 t + 0.5) − tanh(0.5)` (clips at +0.54 / −1.46,
  y(0) = 0): h2 **−15 dB**. *Diode* is the hard knee `tanh(3.4 t)` (h3 −14.3 → −11.1,
  h5 −25.5 → −18.4 dB at Distortion +12). *Fold* is the monotonic quintic
  `u(1 − u² + 0.45u⁴)` (h3 −15.3 → −12.3, h5 −27.3 → −22.1, h7 → −32 dB). *Fuzz* and
  *Clean* unchanged. Pairwise harmonic separation at Distortion +12 dB over h2..h7:
  min **2.9 → 7.3 dB** (mean 44.7 → 67.9 dB); at Distortion 0 dB min 7.8 dB. Loudness
  stays matched (1 kHz sine at Distortion +20 dB: Asym −0.2, Diode −0.6, Fuzz −0.9,
  Fold −0.5 dB vs Clean — the mode-analysis ±1 dB criterion).
  **Filter circuits.** *Diode* was the ladder topology with a softer symmetric law
  (sounded like a quieter ladder, −3.8 dB low). It is now single-ended biased tanh
  stages `tanh(a x + b) − tanh(b)` (b = 0.20, a = cosh²b keeps the small-signal gain
  exactly 1), so the diode circuit makes even harmonics the symmetric ladder cannot
  (**h2 −18 dB vs −111 dB** at Cutoff 16 kHz, Fb 0, Drive Clean) and lands within
  0.25 dB of the ladder over all 36 combinations; `kResDiode` rescaled 3.4 → 2.12 for
  the removed 0.91⁵ stage gain, so the scream threshold is where it was. *SVF* now
  saturates its own integrator states (soft clip at knee 0.40) instead of only the
  input: its clipping is its own (worst limiter-off peak over the 36-combo grid at
  Feedback 100/100, Drive Diode, Distortion 40: **10.5 → 3.3 dBFS**, below the ladder's
  2.8), harmonic separation from the ladder at Drive Diode +12 dB, Cutoff 600:
  4.6 → 12.1 dB, and at Fb 50 (Drive Clean, 200 Hz tone) 10.7 → 31.4 dB. Filter sine
  harmonic separation at Feedback 50: min 3.8 → 31.9 dB; Diode is now the even-harmonic
  circuit.
  Accepted trade-offs: at neutral settings Ladder and Diode are linearly the same
  ladder (unity gain, no even harmonics without drive), so their difference shows on
  driven or resonant material (band distance 6.9 dB at max CW resonance, 6.4 dB at max
  CCW); the SVF's Ladder-vs-SVF noise band distance at Fb 50 dips 4 % (8.08 → 7.78 dB)
  while its harmonics separate 31 dB, and Fb 100 rises (11.82 → 12.47 dB); Fold aliases
  about 2 dB more at 2x than the v1.8 polynomial (−25.7 vs −27.6 dB on the 7 kHz /
  Distortion +30 mode-analysis metric, 4x −38.2 vs −44.3).
  Unchanged: all 36 mode-matrix combinations (Diode now tracks the ladder rolloff,
  9.8/15.0/25.7 dB/oct), the default render is **bit-identical** to v1.8.0
  (Drive = Clean, Filter = Ladder), and every non-targeted path renders bit-identically.
  Found while measuring (pre-existing, **not** caused by v1.9.0, present in v1.7.2 and
  v1.8.0 too): the extreme sweep `limiter Off + Feedback 1 −100 % + Delay In 1 80 % +
  Delay FB 1 90 % + Program Delay II + FM 100/100 + Distortion 40` runs away to Inf
  (the CCW regeneration through the delay loop is not bounded); the limiter clamps the
  output to 0 dBFS but NaN still appears with it On. **Fixed in v1.9.1** (filter output
  rail).
- v1.8.0: **Delay Char + Program Morph** (two new Tweaks, both default to the old
  behaviour so the default render is bit-identical).
  **Delay Char** (param 32: Chip / Clean / Lofi / BBD) makes the delay path's converter
  character a choice instead of the fixed 18 kHz band-limit. *Chip* is that old
  band-limit (the FV-1's converters - default). *Clean* is the native host rate with
  full bandwidth (measured flat, 0.00 dB to Nyquist). *Lofi* sample-and-holds to
  ~11 kHz and quantises to 8 bits (7 kHz test tone folds to a 4.0 kHz spur, the early
  sampler character). *BBD* is a bucket-brigade: 2-pole 5.2 kHz in, 3.2 kHz out, gentle
  saturation and -74 dBFS hiss (measured -12 dB at 4 kHz, -33 dB at 10 kHz). Levels on
  pink noise sit within 1.4 dB of Chip. CPU per send+return pair: Chip 2.35 ns, Clean
  0.92, Lofi 1.00, BBD 5.18.
  **Program Morph** (param 33: Off / 250 ms / 1 s) crossfades the delay output from the
  old delay program to the new one instead of switching at once: a second delay engine
  per HQ rate is prepared up front and the incoming engine starts from clean lines; the
  two outputs are blended with a raised-cosine ramp (table lookup, no libm per sample).
  Off is the old instant switch. Cost: ~3.6 MB RSS (six prepared delay sections instead
  of three) and ~2x delay CPU **during the fade only** (a 1 s fade inside a 4 s render
  measured +0.27 % of a core on the Mac host). A second Program change mid-fade
  finishes the fade and restarts, and an HQ switch mid-fade completes on the old rate
  and continues on the new one. Deliberately not crossfaded: the filter/drive switches
  (Filter, Type, Slope, Drive) still switch at the block boundary.
- v1.7.2: **code-review pass** (no sound change on the default path, verified
  bit-identical). Bugs: the Random LFO no longer steps on energy-onset retriggers
  (`retrigLfo` computed the current glide value and then `lfoNewCycle` threw it away);
  the HQ resampler delay is now reported to the host (31 samples at 2x, 47 at 4x,
  0 at Off - measured impulse 30/46, the half-sample offset is the interpolator
  phase); `tailSamples` is 4 s so offline renders keep the reverb tail; a host's
  announced `maxBlockSize` above 512 is honoured instead of truncating; a zero-frame
  block returns early instead of poisoning the RMS state with NaN; parameter 29 is
  named "Drive Lvl (retired)" so automation no longer shows a live-looking dead knob.
  Performance: DriveMakeup's loudness ratio is a precomputed lookup table (non-Clean
  drive models -10 % CPU; accuracy 0.0003 dB), `DriveStage` stops computing Clean's
  tanh and then the model's at full blend, the FDN reverb is skipped while its mix is 0
  (Chorus/Rvb Para 2 = 0: -9 %), per-block delay-section `pow`/`exp` work is memoised,
  and children's 19 per-sample smoothers become constants when they are not moving
  (defaults 1.09 % -> 1.03 % on the Mac host).
- v1.7.1: **circuit levels matched per type.** The SVF had one output trim of 0.32
  (-10 dB) for every type, calibrated on a single scream setting, so switching Filter
  from Ladder/Diode to SVF dropped the level hard: BP was 15 dB down and HP/Notch 9 dB
  down (SVF BP 12 dB measured -42.5 dBFS against the ladder's -27.3). Each type is now
  normalised to unity in its passband (BP peak included - v1 peaks at 0.5, so BP gets a
  x2 per cascade stage) and LP keeps the ladder's per-slope tap trims (1.0 / 0.61 /
  0.47). Measured spread across circuits for the same Type and Slope: within 2.5 dB on a
  noise atlas, and the SVF BP now tracks the ladder BP within 1.5 dB from Feedback 0 to
  90 %. The SVF's resonance gain still grows steeper than the ladder's near Feedback
  +100 % (the ladder saturates per stage), so the limiter - on by default - is the
  guard there: the worst measured peak over the whole 36-combination grid at max
  feedback with the limiter on is -2.3 dBFS.
- v1.7.0: **every filter topology on every circuit.** Ladder, Diode and SVF all
  implement LP / BP / HP / Notch, so no combination is coerced, ignored or hidden any
  more. Slope is the rolloff, so the pole count follows from it: LP/HP 6/12/24 dB =
  1/2/4 poles; BP/Notch 6/12/24 dB = 2/4/8 poles (a bandpass needs two poles for 6 dB/oct
  skirts; 8 poles are two cascaded 4-pole stages). SVF gained real 24 dB/oct (cascaded
  2-pole stages, resonance on the last only). Fixed a pre-existing bug: the SVF's 6 dB
  position used the 2-pole coefficient and sat 5.7 dB low; it is now the TPT 1-pole with
  unity DC gain, which also makes 6 dB HP a real 6 dB/oct highpass.
- v1.6.0: **Type takes precedence over Slope.** BP / HP / Notch are 2-pole responses
  that only the SVF realises, so selecting one resolves to the one valid combination
  (SVF, 12 dB) instead of being silently ignored on the ladders, and the page hides
  Filter and Slope while Type is not LP - an invalid pair can neither be selected nor
  silently ignored. Also: the limiter now leaves headroom in HQ modes (ceiling 0.60)
  so the decimation filter cannot push the host-rate output over 0 dBFS.
- v1.5.0: performance / safety pass — halfband history in a linear buffer (19 % faster
  per up+down), SVF coefficient cache (9 % on SVF modes, bit-identical), and a defensive
  block-size clamp (UBSan found an out-of-bounds write above the SDK's 512-frame limit).
  Verified: RSS flat over 348 s of the heaviest configuration, sanitizer-clean, no
  per-block allocation. See `research/optimization-report.md`.
- v1.0.3: LFO Shape gained **S+H** (stepped random per cycle) and
  **Random** (slewed glide between random targets, cosine interpolation);
  on-screen value text now includes units (Hz / kHz, %, dB) via formatValue().
- v1.0.2: renamed **Timerizz**; new **LFO Shape** parameter (Sine/Tri/Saw/Sqr,
  default Sine, appended as parameter 23); **loudness-compensated Distortion**
  (adds harmonics at ~constant level — see deviations); skin theme mpc-red
  with a dark red page background.
- v1.0.1: framework patch so the skin refreshes on preset switches (below).
- v1.0: implemented and verified: full filter-matrix + delay-section DSP per
  `research/design.md` §5 (ladders, cross-feedback, cross-FM, Godzilla loop,
  all 8 delay programs, LFO/env/retrigger, output stage) and the functional
  2-page skin (FILTER / DELAY) per §4.
- Verification: clean build (native + arm32 + arm64), validator 0 errors /
  0 warnings, host-sim 20/20 tests at blocks 128/32/512, renders of all
  programs bounded (no NaN/Inf, no runaway DC), sim CPU 0.31 % at block 128
  (~5–8 % on an MPC core). Independent DSP code review: SHIP (see
  `research/dsp-review.md`).
- Known tuning latitude: constants not pinned by the manual (cutoff mod
  depth, FM depth, pipe tunings, reverb details) were chosen within the
  documented behavior envelope — see design.md §10.

## Parameters

Analog section: Distortion (dB, 0–40, loudness-compensated drive; renamed from
Gain in v1.4), LFO Rate
(0.15–22 Hz), LFO Shape (addition), LFO Intens (−/+, env×LFO left / free LFO
right), Env Amt 1/2 (−/+), Cutoff 1/2 (20 Hz–16 kHz), Feedback 1/2 (−/+ :
CCW regenerative sub-bass, CW resonance), Mix 1-2 / Mix 2-1 (−/+), FM 1-2 /
FM 2-1 (0–100 %).

Delay section: Program (1 Chorus/Reverb · 2 Flanger/Reverb · 3 Waveguide I ·
4 Waveguide II · 5 Delay I · 6 Delay II · 7 Reverb I · 8 Reverb II), Para 1/2
(program-dependent), Delay In 1/2 (−/+), Delay FB 1/2 (−/+).

Additions (not on the hardware): LFO Shape (Sine/Tri/Saw/Sqr/S+H/Random —
the hardware LFO is sine-only; S+H holds a uniform random value per cycle,
Random glides between random targets), Mix (dry/wet; the parameter's default is
100 % wet = authentic, while seven of the eight factory programs are blends at
35–70 % — Neutral LP is the INIT patch at 100 % — see Presets), Level (output,
dB), Limiter (output soft limiter, default On — the
hardware has none and its owners use external limiters).

Tweaks page (v1.1, the "back panel": circuit choices, every default = v1.0.9):
Filter (**Ladder** = the 24 dB transistor ladder of the hardware, **SVF** =
TPT state-variable with LP/BP/HP/Notch outputs, **Diode** = the diode-ladder
variant that screams later and harder), Slope (24 / 12 / 6 dB — on the ladders
a tap on the same 4-pole loop, so self-oscillation and Godzilla are unchanged;
6 dB is a tilt with the feedback doing the work), Type (LP/BP/HP/Notch on every
circuit since v1.7), FB Tap (where the regenerative path takes its signal: the filter
output, the post-drive pre-filter signal for more sub-bass, or the delay
output), Drive (**Clean** = the v1.0.9 stage, **Asym** single-ended biased tanh, even
harmonics, **Diode** hard knee, **Fuzz** high-gain asymmetric, **Fold** a monotonic
polynomial wavefolder — see v1.9.0; the selected model applies at full strength, all
models loudness-matched to Clean within ~1 dB so switching never jumps), Level Trim
(±12 dB per-model output calibration), **Oversampling** (below; named HQ before
v1.4.2).

**Fold (v1.3; quintic since v1.9.0)** is a "fake" wavefolder: `u·(1 − u² + 0.45u⁴)`
with `u = tanh(x)` — odd, bounded (|y| ≤ 0.45), monotonic by the narrowest margin
(`f'(u) = (1 − 1.5u²)² ≥ 0`, a flat shoulder where a folder turns over). A polynomial
rather than a sine folder, so it puts far less above Nyquist. At Distortion +12 dB its
series is h3 −12.3, h5 −22.1, h7 −32.2 dB rel. fundamental (Clean −19.3 / −35.9 /
−51.7; the v1.8 polynomial −15.3 / −27.3). Alias on the mode-analysis metric (7 kHz,
Distortion +30, energy above 9 kHz): −14.5 dB at 1x, **−25.7 at 2x**, −38.2 at 4x
(v1.8: −15.2 / −27.6 / −44.3). A harder cubic fold `u(1 − 1.4u²)` was measured too
(h3 +0.2 dB) and rejected: a non-monotonic law makes the loudness ratio crest-
independent no more — Fold landed 2.0 dB under Clean on a sine and 2.3 dB under on
noise, and aliased ~6 dB more at 2x. It adds harmonics as Distortion rises, where a
sine folder folds hard at unity drive and then only saturates. It runs at the matrix
rate with **no oversampler of its own** — its oversampling is HQ — which removes the
costliest code in the plugin (the old 49-tap 4x halfband was ~10x the CPU of the whole
feedback matrix).

**Diode circuit (v1.9.0)** is the ladder topology with a single-ended stage law
`tanh(a x + b) − tanh(b)` (b 0.20, a = cosh²b), so one half conducts harder: it is the
one circuit that makes even harmonics on its own, and with unity small-signal gain it
sits at the ladder's level at every type and slope. **SVF (v1.9.0)** soft-clips its own
integrator states (knee 0.40) as well as the input, so its resonance and clipping are
its own rather than the ladder's.

**Oversampling (v1.2, named HQ until v1.4.2; default 2x since v1.3)** oversamples the whole feedback matrix:
**Off**, **2x** (default) or **4x**. The hardware's cross-FM is analog and never
aliases; in software audio-rate cutoff FM does (measured, cross-FM at 100 %: the 1x
output carries about **−19 dB** of aliased in-band content relative to the 4x output,
**−27 dB at 2x**). Since the box itself is alias-free here, **2x is the fidelity
default**; **4x is for extreme FM** and costs about 2x the CPU of 2x. Cost on this
computer: roughly 1.8x (2x) and 4x (4x) the matrix CPU — on the MPC (Cortex-A55,
measured with the SDK's host simulator cross-compiled) 2x is a few percent of a core,
4x under 10 %, both inside the 15 % budget. Oversampling switches at a block boundary with no
click and no allocation; its halfband filters add a fixed **+31 samples of latency
at 2x** (~46 at 4x), linear phase, dry and wet alike so Mix does not comb.

**Converter band-limit (v1.2; a choice since v1.8.0, Delay Char).** On the hardware the delay
sits behind A/D and D/A converters, so every feedback loop that crosses it is
band-limited; our delay was transparent, which made the delay-feedback
escalation harsher than the box. The delay input and return now pass a fixed
12 dB/oct low-pass at 18 kHz. This is fidelity, not a defect: with the delay
idle (Delay In / Delay FB at 0) the output is bit-identical to v1.1; with the
delay loops wide open it removes ~12 dB of energy above 15 kHz and about
1.5 dB of RMS (peaks unchanged). Since v1.8.0 the tweak Delay Char selects this
(Chip), full bandwidth (Clean), a lo-fi sampler character or a bucket-brigade one.

Warning: like the original, deep feedback settings can produce very loud
sub-bass and screams. Keep Limiter On or use one after the MPC; watch your levels.

## Known characteristics (measured, not bugs)

Full numbers in `research/mode-matrix.py` output and `research/mode-analysis-report.md`.
Every one of the 36 circuit x type x slope combinations is a real, distinct filter, so
no control is hidden and nothing is coerced. Measured LP/HP rolloff (dB/oct):

| circuit | 6 dB | 12 dB | 24 dB |
|---|---|---|---|
| Ladder  | 9.8 | 15.1 | 25.3 |
| Diode   | 9.8 | 15.0 | 25.7 |
| SVF     | 5.3 | 10.7 | 21.7 |

- **Circuit character (v1.9.0):** at a *neutral* setting (no drive, no resonance) the
  Ladder and the Diode are linearly the same ladder (unity gain, same poles), so a
  noise band comparison puts them 0.2 dB apart; what separates them is the diode law —
  even harmonics as soon as it is driven (h2 −18 dB vs −111 on the ladder) and 6.9 dB
  band distance at max CW resonance. Ladder vs SVF differs by 6.2 dB band distance at
  neutral and 12.5 dB at max CW resonance.

- **Slope labels are relative.** The ladder's input stage is always in the path, so the
  ladder positions measure about one pole steeper than their labels (24 dB is a 5-pole
  tap); the SVF positions track their labels closely. The steps between positions are
  correct on both, and every position changes the sound.
- **Type** works on every circuit (v1.7.0): BP/HP/Notch are derived from the ladder taps
  as binomial combinations, and the SVF cascades 2-pole stages.
- **The ladder notch null is cutoff-dependent** (-40 dB at 100 Hz, -20 dB at 1 kHz,
  -10 dB at 4 kHz): it is derived from one-pole taps whose phase warps with cutoff. The
  SVF notch is exact (-60 to -89 dB) - use Filter = SVF when a deep notch matters.
- **FB Tap** selects the source for the CCW (regenerative) feedback only; under CW the
  feedback is in-loop ladder resonance, so all three taps are bit-identical.

With the limiter On, the output stays at or below 0 dBFS in every mode (v1.6.0): the
limiter runs at the matrix rate and the decimation filter overshoots the limited signal,
so the ceiling is 0.60 there (-4.4 dBFS) instead of 1.0. Measured worst cases: +3.1 dBFS
without headroom, -0.3 dBFS with it. HQ Off has no decimation, so its ceiling stays 1.0
and that path is unchanged. Material above about 0.5 peak is compressed ~1 dB more than
before.

## Deviations from the hardware (documented)

- Delay In/FB, Feedback, Mix, Env Amt, LFO Intens are bipolar center-zero,
  like the hardware. Delay Feedback is bipolar center-zero (per owner
  reports and the panel's +/- marks) although the manual documents it as
  unipolar — an intentional deviation.
- Output Level / Mix / Limiter / LFO Shape are software additions (no output
  volume or LFO shape selection exists on the hardware).
- **Distortion is loudness-compensated** (v1.0.2, renamed from Gain in v1.4): a
  running-RMS makeup keeps the wet path's loudness roughly constant while
  Distortion raises harmonic content. The makeup also matches loudness across the
  five drive models, so switching model is not a level jump (measured within
  ±1.0 dB; the v1.9.0 models: Asym −0.2, Diode −0.6, Fuzz −0.9, Fold −0.5 dB on a
  1 kHz sine at Distortion +20 dB).
- **Drive Lvl (parameter 29) is retired** in v1.4: it blended clean against the
  chosen model, a second "how much" on top of Distortion. The model now applies at
  full strength. The parameter stays registered because parameters are append-only;
  it is no longer read and has no control.
  The hardware raises level and drive together; compensation makes the input
  envelope follower and LFO retrigger level-independent (closer to the
  M-Resonator's level-independent envelope in spirit).
- No noise-floor emulation (the MK II lowered it; software is clean).
- **Delay path band-limited at 18 kHz** (v1.2): models the hardware's A/D-D/A
  converters around the delay lines (the manual puts conversion only there).
- **Filter models / slopes / drive models / Oversampling** are Tweaks-page additions;
  the defaults reproduce the hardware's single ladder, 24 dB, tanh drive.
- **Factory programs are wet/dry blends** (v1.0.0): the hardware has no Mix control,
  and the plugin's Mix parameter still defaults to 100 % (fully wet, authentic), but
  seven of the eight factory programs set Mix to 35–70 % so the plugin works as a
  spice insert on existing material with the dry sound still present. Program 0
  (Neutral LP) is the exception: the exact INIT patch, all defaults, 100 % wet
  (v1.0.1).

## Presets

Only Neutral LP is fully wet — it is the INIT patch. The other seven are wet/dry
blends because Timerizz is a spice insert (the original sound stays in the mix
while the effect adds its tonal variation on top), and they all move. Set Mix to
100 % on any program for the fully wet, "authentic" effect.

| # | Program | Mix | Character / modulation |
|---|---|---|---|
| 0 | Neutral LP | 100 % (INIT) | every parameter at its default: Ladder LP 24 dB, Cutoff 600 Hz, no modulation, no delay, no feedback |
| 1 | Quick Start | 60 % | Delay II, 3 Hz LFO + envelope on both cutoffs (Env 30 %), light delay in/feedback |
| 2 | Godzilla Bass | 70 % | CCW regenerative sub-bass (Feedback −55 %), Cutoff 170 Hz, slow 0.6 Hz envelope-shaped LFO (Env 15 %), Delay II tail (Delay In 15 %, FB 25 %), Level +8 dB |
| 3 | Klingon Party | 55 % | Wvguide II, feedback +22 %, delay loops (Delay In 35 %, FB 40 %), 1.2 Hz S+H LFO + envelope (25 %), cross-FM 20 %, Drive Asym |
| 4 | Scream Narrow | 45 % | cross-mix ±40 %, feedback +32 %, 2.5 Hz Tri LFO + envelope (20 %), Filter SVF, Type BP, Level +4 dB |
| 5 | Membrane | 55 % | Wvguide I, envelope-shaped LFO −45 % (Env 45 %), delay in, Cutoff 450 Hz |
| 6 | Chorus Wash | 50 % | Chorus/Rvb program, 0.7 Hz LFO (45 %) on chorus depth + envelope on cutoffs (26 %), light feedback, delay in 55 % |
| 7 | Space Reverb | 35 % | Reverb I, 0.9 Hz LFO on reverb time + envelope on cutoffs (12 %), Cutoff 2400 Hz, Delay Char BBD |

## Artwork (skin)

The skin is the "hardware faceplate" theme: `mpc-red` kit with the red accent
`ffff4a3c`, text `fffff4ec`, muted `ffc9a08a` on the `ff3a0a0a` page background.
All PNGs are drawn by `art.py` and committed, so building does not need Pillow.

```
python3 plugins/timerizz/art.py                 # redraws assets/ (needs Pillow, deterministic)
```

| Asset | Size | Purpose |
|---|---|---|
| `page_filter.png`, `page_delay.png` | 1280 × 628 | Page backgrounds: header strip with column titles and red rules, slot panels, ± center-zero marks, fader scales |
| `page_tweaks.png` | 1280 × 628 | Tweaks page background, a different look: a green circuit board on the same dark-red substrate (see below) |
| `lfo_shape_strip.png` | 278 × 642 (6 frames) | FILTER r4c4, beside the LFO Shape knob: the six waveform icons printed in a row, the current one lit (bound to `LFO Shape`) |
| `knob_uni.png`, `knob_bi.png` | 90 × 11430 (127 frames) | Custom knob strips: metal cap, rust ticks (sweep 210°→510°, 0° = 12 o'clock), cream pointer, red arc under-glowed (bi fills outward from 12 o'clock, cream centre mark) |

### Tweaks page: circuit-board theme

The Tweaks page uses a second design mockup — a circuit-board layout drawn by the
owner — instead
of the faceplate: a green PCB (`#06170e`, module boxes `#083a1e`) sitting on the same
`ff3a0a0a` substrate, with gold copper traces and vias, cream silkscreen module boxes
and component designators (R1/R2, C5/C7/C8/C9, D1/D2, IC3), a hatched ground pour in
column 4, and plated mounting holes. The board replaces the faceplate header strip on
that page only; the other pages are untouched.

The mockup predates several DSP changes (it still shows Drive Lvl and three drive
models, and a two-position HQ), so the *control set and DSP are exactly as they are
everywhere else* — the theme is applied to the current parameters. Controls keep the
mockup's module grouping by column, which is also the plugin's `qlinkGroups: "columns"`
frame layout: column 1 = the filter circuit (Filter, Slope, Type, FB Tap), column 2 =
Drive + Delay Char + Program Morph (v1.8.0), column 3 = Level Trim + Oversampling. Drive
Lvl's slot (column 2, row 2) is now Program Morph. The mockup's decorative component cluster lands in the slots this layout leaves
empty (column 2 rows 3-4, column 3 rows 3-4), using its own coordinates.

Since v1.8.0 the column 2 header reads "DRIVE / DELAY" and the mockup's decorative
cluster moved out of the new box into the free board area (the R1 resistor, its label and
the gold pads now sit at the bottom of column 3). The page's controls were also switched
from the MPC's plain generic sliders to kit widgets in v1.4.1 (they had been written as bare parameter strings, which the generator
maps to `sliderWithFocus`): Filter/Slope/Type/FB Tap/Oversampling are segmented switches
(`radio3`/`radio4`), Drive is a knob with the model menu overlay, Level Trim a bipolar
knob. That also makes the build emit `seg3_off/on`, `seg4_off/on` and `hit_area.png`,
which the switches need.

### Tweaks page switches: green / copper segment buttons

The Tweaks page's segmented switches use their own button art, drawn by `art.py` into
`assets/seg3_off/on.png` and `assets/seg4_off/on.png` (77 × 56 and 56 × 56, the kit's
shapes): an unselected segment is the board's own green `#083a1e`, so a switch reads as
part of the PCB, and the selected segment is copper with a bright rim. The copper body is
kept deep (≈ `#826636`) so the kit's cream caption stays legible on it (4.8:1). These
are applied through the same kit-cache override as the knobs.

### Kit-cache knob override (re-apply after a clean rebuild)

The generator takes knob and segment-button artwork from the rendered kit cache, and the cache is
reused while `build/ui-kit-<theme>[-accent]/kit.json` matches — it never
re-measures the PNGs. So the custom knobs and segment buttons are installed by
overwriting the cache *after* the kit is first rendered, then regenerating the skins:

```
python tools/build.py plugins/timerizz          # creates build/ui-kit-mpc-red-ffff4a3c/
cp plugins/timerizz/assets/knob_uni.png plugins/timerizz/assets/knob_bi.png \
   plugins/timerizz/assets/seg3_off.png plugins/timerizz/assets/seg3_on.png \
   plugins/timerizz/assets/seg4_off.png plugins/timerizz/assets/seg4_on.png \
   plugins/timerizz/build/ui-kit-mpc-red-ffff4a3c/
python tools/gen_ui.py --params plugins/timerizz/build/params.json \
  --ui plugins/timerizz/ui.json \
  --out "plugins/timerizz/build/Fuzboxz - VST - Timerizz/Plugin Skins" \
  --kit-cache plugins/timerizz/build
```

Guard (must print OK for all six):

```
for f in knob_uni knob_bi seg3_off seg3_on seg4_off seg4_on; do
  cmp -s plugins/timerizz/assets/$f.png \
         "plugins/timerizz/build/Fuzboxz - VST - Timerizz/Plugin Skins/$f.png" \
    && echo "OK $f" || echo "FAIL $f (re-apply the override)"
done
```

A clean build (`rm -rf plugins/timerizz/build`) re-renders the stock kit knobs and
segment buttons; re-apply the override afterwards. The rest of the theme (backgrounds, art strips,
colors) needs no such step — it is regenerated from `ui.json` every build.

## Build from source

Timerizz is a plugin project for the **MPC Plugin Builder SDK**
(<https://github.com/inmusic-software/mpc-plugin-builder-sdk>, MIT). The
`research/` folder in this repository holds the measurement harnesses and the
reports quoted throughout this README (`mode-matrix.py`, `mode-analysis.py`,
`timbre-matrix.py`, `feedback-sweep.py`, `fuzz.py`, `regression.py`,
`cpu-ab.sh`); they are run from the SDK root against the native build.

```
git clone https://github.com/inmusic-software/mpc-plugin-builder-sdk.git
cd mpc-plugin-builder-sdk
git apply ../timerizz/patches/mpc-plugin-builder-sdk-preset-refresh.patch
cp -R ../timerizz plugins/timerizz              # this project, at plugins/timerizz
python3 tools/build.py plugins/timerizz         # native test build + arm32 + arm64 + skins + version.xml
python3 tools/validate.py plugins/timerizz
python3 tools/preview_ui.py plugins/timerizz    # optional: UI previews -> build/preview/
python3 tools/package.py plugins/timerizz       # the release zip
```

**SDK patch:** `patches/mpc-plugin-builder-sdk-preset-refresh.patch` is a one-case
change to `framework/mpc_plugin.h` in the VST2 dispatcher's `case effSetProgram:` —
after applying a preset's values it notifies the host (`audioMasterAutomate` per
parameter + `audioMasterUpdateDisplay`) so the MPC skin refreshes on preset switches
(otherwise it kept showing stale values). The plugin needs this patch.

Quick test of the native build:

```
.sdk-tools/host_sim plugins/timerizz/build/native/timerizz.dylib test --wav plugins/timerizz/build/test.wav
```

CPU: target < 15 % of one MPC core per instance (see `docs/dsp-cookbook.md` in the
SDK).

## License

Timerizz is released under the **MIT License** — see [LICENSE](LICENSE).
Copyright (c) 2026 Fuzboxz.

It is built on the **MPC Plugin Builder SDK** (MIT, Copyright (c) 2026 inMusic
Brands, Inc., <https://github.com/inmusic-software/mpc-plugin-builder-sdk>); the
framework headers under `framework/` come from that SDK at build time.

This is an independent project: it is not affiliated with or endorsed by inMusic
Brands / Akai Professional, Steinberg Media Technologies, or Jomox. "VST" is a
trademark of Steinberg Media Technologies GmbH; "MPC" and "Akai Professional" are
trademarks of inMusic Brands, Inc.; Jomox and T-Resonator are trademarks of Jomox
GmbH — see Credit above.
