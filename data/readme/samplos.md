# SamplOS User Manual

SamplOS is a standalone sampling, sequencing, and arranging workstation for the Akai MPC Sample — stem separation, SmartKit, Knob FX, USB MIDI, MPC Expansions and keygroups, and a plug-in manager — booting from microSD and running in RAM.

[Latest GitHub release](https://github.com/AldanisVigo/SamplOS-Releases/releases/latest) · [SamplOS installer](https://mpcpluginlab.com/samplos) · [Plugin SDK ZIP](sdk/samplos-plugin-sdk-1.0%2Be80fbf2e.zip)

Current installer **v0.1.0-beta.157-instruments.35**.

## Plugin guides

[StereoScope](plugins/stereoscope/README.md) · [GlitchGrid](plugins/glitchgrid/README.md) · [XLand! for MPC Sample](plugins/xland/README.md)

## Feature index

### Start, navigate and control
- [Installation and updates](#getting-started) · SD boot into RAM, existing-card updates, SampleBoot, firmware-specific setup, safe eject and return to the stock OS.
- [Main and navigation](#main-screen) · waveform, trim and chop markers, pad playhead, 16-pad overview, bank A–H, selected pad, sequence status, BPM, meter, CPU and memory, and page tabs for Main, Seq, Arr, Mix, FX, Browse and Setup.
- [Hardware shortcuts](#hardware-shortcuts) · contextual B1–B3 and K1–K3 controls, encoder and fader, SHIFT actions, Pad Bank, undo and redo, and sequence length, stretch and squeeze shortcuts.
- [Settings](#settings-and-sd-card-access) · metronome, count-in, Record Quantize, Full Level, Large and Standard text, USB options, About and build version, illustrated offline manual, SD Card Access, shutdown and Return to Stock.
- [Changelog](#changelog) · current changes and previous releases.

### Sound library and browsing
- [Sample Browser](#samples-and-browsing) · factory sounds, internal user sounds and SD card, folder navigation, background scanning, WAV and MP3 preview and loading, long WAV streaming, preview level, auto-preview, pitched pad audition, original-pitch preview, rapid pad assignment, and audio clip import.
- [Search and Match Samples](#search-and-match-samples-by-key-and-tempo) · keyword entry, cached sample and expansion indexes, filter by key and tempo, Major and Minor matching, ranked results, audition and load.
- [MPC Expansions and Keygroups](#mpc-expansions-and-keygroups) · pack and program search, artwork, kit previews, pad audition before import, drum program import, up to four drum layers per pad, keygroup .xpm import, note and velocity zones, forward loops and envelopes.
- [Offline AI Sample Generation](#ai-sample-generation) · optional Stable Audio Open Small runtime, prompt keypad, one-, two- and four-second samples, optional project context, replacement confirmation and generated WAVs.

### Recording, resampling and looping
- [Recording and input setup](#recording-and-input-setup) · built-in microphone, rear stereo and either mono line input, USB-C audio from a computer, development-build USB interface input, input level and pan, monitoring, IN inserts, wet or dry capture and input meters.
- [Pad and timeline recording](#record-to-a-pad) · encoder or pad-started sampling, live pad-to-pad chopping, mic tap trim, take naming and assignment, count-in, Arranger audio takes and editable MIDI takes.
- [Rolling capture](#flexer-and-rolling-capture) · continuously buffered stereo output, audition and trim, saving to the SD card, loading one pad or splitting across pads.
- [Looper](#looper) · selectable source and loop length, count-in, playback, automatic and manual overdub, undo, Arranger monitoring, active-instrument resampling, input and playback inserts, and export to SD, pad or Arranger.
- [Vocal recording and lyrics](#vocal-recording-and-lyrics) · lyric keypad, scrolling, selection, copy and paste, cue and rehearsal, headphone prompt, metered takes and recording over the arrangement.

### Sample editing and pad behavior
- [Sample Edit tool grid](#sample-edit-and-trim) · Trim, Chop, Pad, Tune, Envelope, EQ6, Mod, Stretch, Loop, Stems, Bit Reduce, Channels, Articulations, Flatten Pad, SmartKit and Wave Edit.
- [Shifted grid](#shifted-sample-edit-grid) · LFO, Layers, Mute Targets, Link To and Mute Group. The shortcuts use the currently selected pad.
- [Waveform and offline edits](#set-and-commit-a-trim) · exact start and end frames, zoom, waveform navigation, fine markers, crop, normalize, bit reduction, channel conversion, and undo/redo. [Wave Edit](#edit-a-single-chop-or-pad-sample) provides range-based silence, fades, reverse, pitch and gain edits.
- [Pad playback](#pad--choose-how-a-pad-plays) · one shot or pad hold, mono/poly, mute group, one-way mute targets, one-way linked pad, pad color, fades, glide, copy and clear pad, and live note erase.
- [Tune and modulation](#tune--pitch-reverse-and-fine-tune) · coarse pitch, reverse, fine tune, key and BPM analysis, rendered pitch, ADSR, six-band EQ, per-pad LFO shape/rate/depth/target/sync/phase, time stretch and varispeed, and sample loops.
- [Layers](#inspect-the-sounds-and-layers-on-a-pad) · layer velocity range, level, mute and preview, Velocity / Stack, Cycle and Random, and keygroup zone inspection.
- [Articulations](#retrigger-stutter-and-velocity-repeat) · rhythmic retrigger, hold stutter, velocity repeat, rate and hit limit.
- [Flatten Pad](#flatten-pad) · render trim, tuning, reverse, fades, gain, pan, envelope, EQ, LFO and live Knob FX to a new WAV, print tails, update live routes, and undo or redo.
- [Chop and Stems](#chop-and-stems) · Regions, Threshold and Manual Chop, transient sensitivity, persistent markers, zero-crossing snap, fine editing, audition, marker following, slice assignment and per-slice tuning, separation, stem audition and assignment.
- [SmartKit](#smartkit) · detect and organize hits from a source recording and assemble a playable kit.

### Sequences, timing and note editing
- [Sequences and timing](#sequences-and-timing) · select, create, duplicate, delete and switch sequences, per-sequence kits and instruments, project and per-sequence tempo and meter, fractional BPM, tap tempo, swing, time correction, straight and triplet Record Quantize, metronome and count-in.
- [Drum Grid and Piano Roll](#drum-grid-and-piano-roll) · drum hits or pitched notes, step entry, live recording, microtiming, note length, velocity and pan, note and pad labels, row colors and icons, lane order, pad visibility filter, selection and multi-selection, and zoom/navigation.
- [Grid editing tools](#apply-a-tool-to-the-selection) · draw, select, move, nudge, transpose, resize, change velocity, select all, copy/paste, cut, chop into repeats, strum, flip time or pitch, pan, select range, shape velocity, legato, humanize, randomize and delete.
- [Sequence audition](#record-quantize-and-undo) · solo-sequence playback or monitoring against the Arranger at project tempo.

### Performance modes and instruments
- [16 Levels](#16-levels-and-instruments) · Pitch, Velocity, Ratchet, Scales, Chords, Progressions, Patterns and Arpeggiator, root/scale/octave, chromatic or scale-based pitch, and pad velocity mapping.
- [Note Repeat](#note-repeat-and-triplets) · latch or hold, straight and triplet rates, swing, Ratchet subdivisions, and recording rolls and arpeggios as individual notes.
- [Instrument browser and presets](#assign-and-record-a-synth) · Sample Kit, Triad-3, Phase FM, Trappezoid, Trappezoid FM, XLand!, Morph, BrassLabMini, Windpipe, Cathedral, Room Keys and compatible native SDK instruments, with factory and user presets, output level, live playing and sequence assignment.
- [Instrument editors](#triad-3) · polyphonic analog-style oscillators; phase modulation and FM; trap plucks, basses and leads; wavetable morph, unison, sub, noise and 808 synthesis; expressive brass and flute; struck-metal bells; velocity-sensitive Room Keys piano; XLand!'s four-part SD workstation with factory sound library.
- [Progressions](#browse-curated-progressions) · curated progressions by genre, key, mode and voicing for pad performance and recording.

### Arrangement, Song Mode and automation
- [Arranger](#arranger) · 32 tracks with Drum, Instrument, Audio and Mix types, timeline cursor, bar sections, horizontal and vertical zoom, follow playhead, loop range, track reorder, track folders, explode drums by pad, fold/unfold, and an overview of folded clips.
- [Pattern and audio clips](#move-nudge-copy-and-delete-clips) · insert, open, select in a crowded bar, move, nudge, copy, delete, mute, loop, trim, fade, stretch/rate, split/Cut, range editing and offline Wave Edit.
- [Multi Select and timeline tools](#edit-multiple-clips) · multi-track clip selection, shared trim and fades, move, nudge, mute, copy, erase and undo, copy selected automation lanes, Ripple Insert, Ripple Delete, Duplicate and Insert, Move Section and named markers.
- [Record and automate](#record-midi-directly-into-arranger) · arm tracks, record or overdub MIDI and audio, add takes or independent parts, apply Note Repeat, capture mixer volume/pan/mute/solo, record insert and Knob FX automation, edit regions and points, and record replacement passes.
- [Song Mode](#song-mode) · sequence selection grid, ordered entries, bar ranges, repeats, project-tempo playback, performance access through 16 Levels, undo, and conversion to an editable sequence or Arranger clips.

### Mixers, routing and export
- [Mixers and routing](#mixers-and-routing) · 128 pad channels in eight banks, instrument channels, 32 Arranger tracks, IN, MSTR and Flexer, gain, pan, mute, solo, meters, eight inserts where offered, eight submixes, four shared returns and their sends, and 16 mono USB track outputs alongside stereo Master.
- [Insert tools](#inserts-and-effects) · select, edit, reorder, copy/paste, bypass, amount, wet/dry mix, factory and SD channel presets, effect presets, live meters and animated editors.
- [Bounce and export](#save-open-and-export) · single- and multi-track bounce with mute-original or replace, stereo WAV and MP3 mix, aligned track WAVs, separate shared returns, stereo reference, asset collection, and render cancellation.
- [MotherDucky](#motherducky) · pad or track trigger, mixed pad/track destinations, depth, attack, release, Color, bypass and live gain reduction.

### Built-in mixer inserts
- [EQ and filters](#effect-catalog) · EQ 6, Tilt EQ, Low Pass, High Pass, Notch, Band Pass and Auto Filter.
- [Dynamics and cleanup](#effect-catalog) · Compressor, Limiter, Gate, De-Esser, Multiband Comp, Transient Shaper, Expander, Sidechain Comp and Noise Suppressor.
- [Color and utility](#effect-catalog) · Drive, Saturation, Bitcrusher, Tape Emulation, Amp Sim, Utility, Stereo Width and Auto Pan.
- [Modulation and pitch](#effect-catalog) · Chorus, Flanger, Phaser, Tremolo, Rotary Speaker, Ring Mod, Vibrato, Doubler, Pitch Correct, Pitch Shifter, Harmonizer and Volume Shaper.
- [Delay, reverb and repeats](#effect-catalog) · Delay, Vocal Delay, Ping-Pong Delay, Reverb, Spring Reverb, Convolution and Beat Repeat. Effects offered depend on the channel.

### Knob FX and Flexer
- [Knob FX](#knob-fx) · three live assignments, Master or multiple pads across banks, built-in parameter banks and defaults, compatible installed effects, playback with the panel closed, recordable takes, Arranger lane and automation point editing.
- [Built-in Knob FX filters and color](#effects) · Off, Low-pass, High-pass, Drive, Chewed Drive, Bitcrusher, Amp Sim, Auto IR, Tape, Vinyl, MPC 3000, MPC 60, SP-1200 and SP-1200 Ring.
- [Built-in Knob FX space and movement](#effects) · Stereo Delay, Tape Delay, Ping-Pong Delay, Reverb, Room Reverb, Plate Reverb, Ensemble, Multi-Chorus, Chorus, Phaser, Flanger and Tremolo.
- [Built-in Knob FX dynamics](#dynamics-and-color) · Bus Compressor, Limiter, Pumper, Transient Shaper, Noise Gate and Soft Clipper.
- [Flexer](#flexer-and-rolling-capture) · Master or Sample source, scratch banks and factory patterns, platter and fader programming, custom patterns, copy, quantize, wet amount and bypass, recorded takes and the Arranger lane.
- [Plugin Manager](#plugin-manager) · Sample Mods catalog, categories, artwork gallery, descriptions and platform compatibility, releases, install to SD, capability badges, cancel, and direct USB internet sharing. Compatible plug-ins can appear in instruments, Knob FX and mixer inserts according to the bundle.

### Project management
- [Projects](#save-open-and-export) · browse and open projects, create, save, save as, overwrite/delete confirmations, name keypad and presets, preview WAVs, manual or automatic audition, and Collect All and Save.
- [Recovery and portability](#recover-unsaved-work) · recovery snapshots, startup Recover/Discard, relative SD media, collection of referenced samples and keygroups, and keeping an editable project alongside rendered audio.

### External gear and computer control
- [External MIDI](#external-midi) · TRS and USB-C notes, channel 10 pad triggering, external pitched notes, USB-C clock/transport input, global MIDI Out and Live MIDI Out, per-track port/channel, monitor and arm, simultaneous track routing, and local/external/both playback.
- [USB Host and interface audio](#usb-host-and-interface-audio) · development-build options for peripheral inventory, USB mouse, USB interface input and stereo master output, and returning to computer USB.
- [SamplOS Remote](#samplos-remote) · USB Network Remote and older USB Screen Sharing, Off/View/Control, browser viewer and optional desktop viewer, fullscreen, mouse and keyboard, pads and transport, direct Arranger clip editing, and OBS capture.
- [Studio Controller](#studio-controller) · native SamplOS Studio control from the MPC surface over USB MIDI, using the shared standalone screens, projects and sound.


## Getting started

### Installation safety and device damage
SamplOS is designed to install safely on a supported MPC Sample. It loads from the microSD card into RAM without replacing the stock firmware or permanently installing SamplOS in internal storage.

There is still a risk of device damage, including bricking, especially if you use unsupported firmware or follow the installation or operating instructions incorrectly. Back up your projects, check the firmware and card requirements in the release ZIP, and follow the installation and safe-eject steps.

Use SamplOS at your own risk. To the extent permitted by applicable law, the SamplOS developers and distributors assume no responsibility for any bricked or damaged MPC Sample device resulting from the installation or use of the software.

### Choose an install ZIP
Open Downloads on the SamplOS page and choose Download ZIP. The installer is available without an account. Check the firmware and installation steps in the ZIP’s README.txt. Instruments and effects are available separately in the plugin catalog.

### Copy the install to the card
Back up your microSD card. If the MPC Sample already reads it, keep its format and volume name. Extract the ZIP, then copy its autorun and SamplOS folders to the card root. Merge SamplOS with any existing SamplOS folder to keep projects and recordings. On firmware 1.4.0.8, also copy the separate autorun.sh to the card root and follow the Developer Mode steps in README.txt. For an update, replace both startup items that apply to your firmware. Leave projects, recordings, expansions, and optional packs in place. SamplOS renames the legacy data folder to SamplOS when that name is available. If both folders exist, keep both.

Eject the card from the computer. With the MPC powered off, insert the card and turn it on.

### Use SamplOS with SampleBoot
Keep the card's current volume name. With SampleBoot installed, copy the ZIP's autorun folder and separate autorun.sh into autorun/mods/SamplOS/ on the card. Copy or merge the ZIP's SamplOS folder at the card root with the Stem Runtime. Keep SampleBoot's own startup files at the card root. Start the MPC and select SamplOS from SampleBoot's menu. Keep SamplOS and Expansions at the card root for projects, recordings and expansion samples. To update this installation, replace the SamplOS files inside its mod folder.

### Main screen
![The waveform and trim markers sit above the 16 pads. Sequence timing is on the left and CPU and memory are on the right.](manual-images/main.png)

### Read the controls
B1, B2 and B3 are the three buttons below the screen, from left to right. K1, K2 and K3 are the three knobs. Wheel means turn the encoder. Push means press it down. Hold SHIFT while using the second control in a shortcut.

The strip above the workspace shows the current assignments. The smaller line shows shifted actions. Check it after changing pages or opening a dialog.

### Make a first beat
Press SAMPLE SELECT. Browse with the wheel, push to open a folder, tap a destination pad and push on a WAV to assign it. Repeat for more pads.

Press SEQ to open Piano Roll, then SHIFT + B1 to open Drum Grid. Push on empty drum cells to add hits or use SEQ REC and PLAY to record your pads. Press STOP. Open the Arranger with SHIFT + Pad 12 and press B1 to place the current sequence. Press PLAY to hear it.

### Navigate the display
The strip above the workspace uses MAIN, SEQ, ARR, MIX, FX, BROWSE and SETUP. The highlighted label shows the active area. With pointer control enabled, click the tabs to navigate. Main shows a bright sample overview with trim and playback markers. The Arranger playhead is yellow while transport runs and the stopped edit cursor is white.

Press **Minus** or **Plus** from Main to cycle through the tabs. After editing, tap **SHIFT** twice quickly, then press **Minus** or **Plus** to resume cycling from the current tab. Turn a knob, tap a pad, or press another button to return Minus and Plus to their page controls. Close any open dialog or full-screen editor first.

### Main status
Press SAMPLE to return to Main. Tap pads to choose and audition sounds. PAD BANK changes the active bank. Main shows the selected waveform, Time Signature, Full Level, Q, TC and the count-in icon.

During playback, Main and the sequence grid flash the pads hit by the selected sequence. Arranger flashes for hits from every playing sequence, including overlapping clips. The physical pads represent the visible bank.

Q controls whether recording is quantized. TC shows whether a time-correction division is set. Full Level plays live pads at full velocity. CPU and MEM report device usage.

## Changelog

### v0.1.0-beta.157-instruments.35

- **Manual attribution addresses.** The Plugin Manager and Credits and attribution pages now show `Sample Mods (https://samplemods.com)` and `CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/)` next to their links.

### v0.1.0-beta.157-instruments.34

- **Arranger clip notes.** Short and first notes near the clip edge are now drawn at every zoom level.
- **Safer project saves.** Card saves now verify the remote size and project header, and stop an empty project from replacing the card copy.
- **Desktop Studio recovery.** SamplOS Studio saves a recovery snapshot at quit and every 10 seconds while there are unsaved edits. Card sync keeps newer Mac projects and keeps replaced copies in `SamplOS/Recovery/Previous/`.
- **Studio Controller.** Held pads stay pressed across pressure messages, and Note Repeat is available from the desktop app with the `N` key.

### v0.1.0-beta.157-instruments.33

- **Tab cycling.** Press Minus or Plus from Main to slide between the seven tabs while the header stays fixed. Double-tap SHIFT after editing to resume cycling from the current tab.
- **Insert previews.** The insert picker shows interface previews for built-in and compatible installed effects.
- **Feature index and user manual.** Added a feature-by-feature index to the manual, refreshed illustrations from the current renderer, documented overlooked workflows and compatibility limits, and improved formatting in the browser and on-device editions.
- **Shifted Sample Edit shortcuts.** Hold SHIFT after opening Sample Edit with SHIFT + CHOP. Pads 2–5 open Layers, Mute Targets, Link To and Mute Group. Pad 1 opens the per-pad LFO.
- **Display readability.** Clearer page tabs, larger Browser and Projects filenames, a selection-aware filename scroll, a brighter Main waveform, larger bar labels, and distinct Arranger playback and edit cursors.
- **Display redraws.** Reuse the Main waveform and tab strip between frames. Read transport progress from the published timeline end, including nonzero loop starts.
- **Arranger and project responsiveness.** Reduced repeated work in transport updates, waveform and automation drawing, MIDI event lookup and PCM publication. Larger projects reuse repeated sample loads and use indexed clip playback.
- **Browser and playback.** Improved pad and project auditions, folder navigation and background waveform preview loading. Reduced WAV decoding work on large projects.
- **Pad Layers labels.** The level range now uses a plain hyphen so the complete 0–200% legend renders on the hardware font.

### v0.1.0-beta.157-instruments.31

- **Plugin Manager.** Browse Sample Mods, inspect artwork and supported destinations, and download compatible releases directly to the SD card using shared USB internet.
- **Community plug-ins.** Use compatible bundles in live Knob FX or mixer inserts, route supported effects to pads, and load native SDK instruments from the instrument browser.
- **Arrangement edits.** Explode drum tracks by pad, show child clip activity in collapsed folders, and nudge or erase selected clips together.
- **Live Knob FX.** Assigned effects remain audible after closing the panel. Recorded Arranger clips still control their assigned knobs during playback.
- **Built-in effect parameters.** Select a knob and press B2 Params to edit controls such as delay time, reverb decay, or Soft Clipper ceiling and output. B3 Defaults resets the selected effect. Save the project to keep the edits.
- **Flatten Pad.** Bake the pad’s live Knob FX and effect tails into its new WAV. Flatten removes the pad from the affected knobs. Master assignments switch to all 127 other pads. Undo and redo restore the WAV assignment and routes together.
- **Knob FX routing and takes.** Assign effects to multiple pads across banks. Select and move recorded Knob FX clips directly in Arranger.
- **Browser and Arranger.** Folder scans run in the background, long WAVs can stream from disk, and large arrangements open and draw more responsively.

### v0.1.0-beta.157-instruments.29

- **MP3 samples.** Search and preview WAV and MP3 files, load MP3s onto pads, and import them into Arranger. MP3s up to fifteen minutes are supported.
- **Knob FX recording.** Takes capture the initial assigned effects and amounts from bar 1 beat 1.
- **Explode drum clips.** In Arranger, select a drum clip, press SHIFT + Pad 13, then B3 to create an independent clip per pad in a collapsible folder. Press B2 to collapse or expand it.
- **Sequence audition.** Press SHIFT + PLAY in Piano Roll or Drum Grid to switch between the current sequence alone and the sequence with the Arranger at project tempo.
- **Pad Mixer.** Mix all eight pad banks (A–H), with eight insert slots per pad and the built-in Arranger Mixer effects available on every pad.
- **Expansion search.** SamplOS stores expansion and sample search catalogs on the SD card so subsequent searches can reuse indexed pack, program and sample information.
- **Project previews.** Automatic project previews start off. Enable them with K1 or audition the selected project manually with a pad.
- **On-board manual.** The offline illustrated guide covers the new features and their hardware shortcuts.

### v0.1.0-beta.157-instruments.28

- **Stems and SmartKit.** The installer ZIP includes the worker and all four stem models. Extract the ZIP and copy the `autorun` and `SamplOS` folders to the SD card root. Merge `SamplOS` with the existing folder when updating to preserve projects and recordings.
- **On-board manual.** Press SHIFT + Pad 8 to open Settings, then choose User Manual. The illustrated guide works offline and covers bundled Stems and SmartKit, fractional BPM, and the Piano Roll pad filter and colors.

### v0.1.0-beta.157-instruments.27

- **Fractional BPM.** Project Timing and Sequence Timing have separate whole-BPM and hundredths fields. Use the encoder to enter values such as 90.03 BPM.
- **Piano Roll.** SEQ opens Piano Roll and SHIFT + B1 switches to Drum Grid. In Piano Roll, SHIFT + PAD FX opens the picker. Filter one or more pads and use the matching colors on notes, pad tiles, and MPC pad lights.
- **New-project defaults.** New projects start at 90 BPM with 1/16 Time Correct, record quantize, metronome, and count-in enabled. Saved and recovered projects restore their own settings.
- **Song mode.** Improved note handoffs when moving between sequences.

### v0.1.0-beta.157-instruments.26

- **Live pad erase.** While a sequence plays on Main, hold ERASE and a pad. SamplOS removes that pad’s hits as the playhead reaches them and stops when you release either control.
- **Sample Edit and Trim.** Start and End show exact frames and times, and the waveform shades audio outside the playable range. Turn K1 or K3 to move a marker, hold SHIFT for single-frame movement, and press SHIFT + B3 to crop.
- **Pad Tune and Chop.** Tune opened from the tool grid edits the pad. B3 renders pitch and SHIFT + B3 analyzes key and BPM. Chop keeps the source waveform in view, merges the selected edge, and explains common assignment failures.
- **Background sample edits.** Crop, Normalize, Bit Reduce, and Channels write new WAVs in the background. A finished edit checks its original target before applying.
- **Audio performance and recovery.** Reduced processing overhead for stereo USB and Arranger playback. Improved recovery from interrupted audio transfers and fixed bugs in recording, slice playback, and stereo echo.

### v0.1.0-beta.157-instruments.25

- **USB MIDI and DAW sync.** Play and record notes or chords from a computer over USB-C. Follow the DAW’s MIDI clock and transport, or send sequenced notes to USB-C or TRS MIDI Out.
- **Live MIDI Out.** Play DAW instruments from the pads and 16 Levels, including chords, progressions, ratchets, and arpeggios. Pitch mode follows the selected octave, key, and scale.
- **Arranger MIDI output.** Set a destination and channel per track. Explicitly routed tracks play together as the transport runs. Choose local playback, external playback, or both.
- **Arranger MIDI input.** Give each sequence track its own input port and channel, turn monitoring on or off, and arm multiple tracks for the same take. Recording follows the armed tracks as you move the cursor.
- **MIDI Settings.** Expand MIDI in Settings with B2 or an encoder press to find Clock In, Out, Out Channel, and Live MIDI Out together.
- **Live MIDI sample playback.** Incoming notes use a short fade on abrupt sample starts to reduce clicks.

### v0.1.0-beta.157-instruments.24

- **Copy Automation.** In the Arranger, press B3 to copy a clip or a multi-clip selection. When the clips overlap mixer or insert automation on their tracks, choose which lanes to copy. The footer shows B3 Copy while a clip and an automation lane are selected.
- **Triplet Record Quantize.** In the Sequencer, B3 cycles through straight and triplet divisions. Triplets are marked T, from 1/4T through 1/128T. Projects saved with a triplet division require this release or later.
- **Ratchet recording.** Opening 16 Levels from Main keeps rolls on the selected sequence and source pad when you arm recording, even in a project with an Arranger timeline.
- **Pad and audition playback.** Sample starts and retriggers use a short smoothing ramp to reduce clicks and pops.

### v0.1.0-beta.157-instruments.23

- **Chop and Tune.** Chop follows the tapped pad in the selected sequence. Manual markers and unrecorded slice tuning save with the project. Retuning a recorded slice updates matching hits. Marker gestures can be undone in one step.
- **Arranger time edits.** Ripple Insert and Ripple Delete add or remove bars across all tracks. Duplicate and Insert and Move Section share the same range editor.
- **Playback pad lights.** Main and the sequence grid show hits from the selected sequence. Arranger shows hits from every playing sequence.
- **User manual.** Added clearer AI sample generation setup and a Match Samples walkthrough. Updated recording instructions for the USB-C computer connection, rear inputs and built-in mic.

### v0.1.0-beta.157-instruments.22

- **Clearer setup.** Separate steps cover fresh cards, updates, firmware 1.4.0.8, and SampleBoot. Cards the MPC already reads can keep their current format and volume name.
- **SamplOS data folder.** New installs use `SamplOS` for projects, recordings, sample edits, and optional audio packs. On launch, existing data moves to the new folder name only when it is available. Existing project references still resolve. If both folders already exist, both are preserved.

### v0.1.0-beta.157-instruments.21

- **Arranger Multi Copy.** Press SHIFT + PAD BANK to select several audio and pattern clips. B3 copies the group with its track placement and spacing intact. Occupied destinations cancel the copy, and one undo removes the whole group.
- **Aligned track export.** In Arranger, press SHIFT + B3 and choose Aligned Tracks. Track WAVs include inserts and automation. Shared effects returns and a stereo reference mix are included, with every file starting at bar 1.
- **Collect All and Save.** In Projects, press SHIFT + B1 to collect the editable project and its referenced samples, recordings, and imported keygroups into one folder you can move between cards.
- **Project recovery.** SamplOS periodically saves a separate recovery snapshot while transport is stopped. At launch, Recover opens the snapshot as an unsaved project, and Discard clears it.
- **Per-pad Sample Edit LFO.** Hold SHIFT in the Sample Edit grid and tap Pad 1. Each pad has its own LFO, with sine, triangle, and square shapes, pitch, level, pan, and cutoff targets, Hz or tempo-synced rates, and retrigger or free-running phase.
- **Flatten Pad.** Print trim, pitch, varispeed, reverse, fades, gain, pan, envelope, EQ, and LFO into a new WAV. Baked controls reset to neutral so another layer of processing can be added.
- **Chop and timing fixes.** The last Manual Chop slice keeps its Tune pitch when you return to Chop or resume adding markers. Sample pitch edits also follow through to sequence playback. The Arranger click follows the playing pattern clip’s time signature.
- **Plug-in editor artwork.** Plug-in editors can display packaged raster artwork, including updated Channel Strip skins when the plug-in is installed.

### v0.1.0-beta.157-instruments.20.chopsave

- Manual Chop saves the complete marker set for each sequence and source pad, including moved markers and slices never used in recorded notes.
- Cleared marker sets stay cleared after you save and reopen. Older projects can restore the slices their recorded notes use, and those notes keep their original playback ranges.
- Assigned slice pads still open Trim after reopening a saved project. Projects saved with the new workspace format require this version or later.

### v0.1.0-beta.157-instruments.20.chopfix

- In zoomed Manual Chop, turn the encoder to select a field and push and turn to pan. Zoom stays anchored while the playhead moves.
- Pressing CHOP in the Chop editor preserves its workspace. On a newly assigned slice, CHOP opens Trim so the slice stays intact.
- Saves keep region counts and marker tables consistent, and existing projects with this mismatch can reopen using their valid regions.

### v0.1.0-beta.157-instruments.20.sampleboot

- SamplOS uses the SD card it boots from, regardless of volume name. Install it directly or launch it from SampleBoot on a shared card. Projects saved under the old card label still resolve their SD samples.

### v0.1.0-beta.157-instruments.20.manual

- Added step-by-step setup for the built-in mic, rear mono and stereo inputs, USB-C audio from a computer, and USB audio interfaces. Covers monitoring, wet and dry capture, and recording to pads or the Arranger.
- Added an Arranger walkthrough from the first beat to a finished mix, including MIDI and audio takes, clip editing, playback and export.
- Added a dedicated MPC Expansions and Keygroups chapter covering SD card setup, kit audition, program loading, layers and keygroup envelopes.
- Expanded the mixer and insert FX guides with signal flow, track routing, sends, effect selection, insert order, Mix and bypass.

### v0.1.0-beta.157-instruments.20

- Load MPC Keygroup (.xpm) instruments from the SD card or MPC Expansions and find them by name in Browser search. Keygroups use the exported note and velocity ranges, tuning, envelopes, and forward loops with crossfades.
- Keygroup chords and progressions release on pad-up. Sample Edit → Envelope starts with the imported settings and applies your edits across 16 Levels.
- Start an Arranger recording on a Mix or Audio track from the stopped transport. After the headphones prompt, press SAMPLE REC again or B3 to start immediately, or after four clicks with Count-In on.
- Pitch Correct shows the selected key and scale, with stable knob response and room for long scale names. Press B2 Auto Key to detect the key from recent playback.
- Sample, keygroup, and expansion searches share an inline cursor and the same blue and green pad lights. Other keypad editors use the same cursor and pad colors.

### v0.1.0-beta.157-instruments.19

- Added per-pad Glide for 808 slides. In Sample Edit → Pad, hold SHIFT and turn K3 to set the glide time from Off to 500 ms. Tap different notes in 16 Levels Pitch or Scales to slide from the previous pitch, even after releasing the first pad.
- Pads flash when notes play on Main and in the Arranger. Set each pad's color with K3 on the Pad tab.
- In Chop, press SHIFT + ERASE to toggle zero-crossing snap for markers and reduce clicks at slice boundaries.
- Browse MPC Expansions on the card with artwork and kit previews. Audition kit sounds on the pads before loading and open imported layers with SHIFT + B3 on the Pad tab. Improved WAV lookup for third-party kits, including filenames with extra spaces and longer WAVs.
- Press SHIFT + B1 in the sample browser to enter a keyword with the pads. Press SHIFT + B3 to match the results to the project's key and tempo. Moving through WAV results previews the highlighted sound.

### v0.1.0-beta.157-instruments.18

- The firmware 1.4 USB Network Remote viewer uses the browser window and has a dedicated Full screen action.
- The viewer draws the native 320 × 240 feed directly at the display's physical pixel size with smoothing disabled.
- The manual covers fullscreen, its black borders, and how to avoid disconnects caused by duplicate viewer tabs.

### v0.1.0-beta.157-instruments.17

- Built-in mic pad takes automatically trim 40 ms after a start-pad tap and 30 ms before a stop-pad tap, with short fades at those edges.
- Built-in mic monitoring is off by default for pad sampling. Enable it manually on the Arranger Mixer’s IN channel.
- SHIFT + SAMPLE opens the IN source picker. SHIFT + CHOP opens the Sample Edit tool grid.
- Start with the encoder and finish with STOP or the encoder to capture the full take without pad-triggered trimming.

### v0.1.0-beta.157-instruments.15

- Increased label size and contrast in Large Text mode on the MPC Sample's 320 × 240 display.
- Made the main action in each control-strip slot easier to read, with the knob or button ID underneath. Holding SHIFT brings alternate actions into the larger row.
- Widened the Stretch tab so its full name fits, and gave grid editing instructions their own line. The grid shows a selected note's pan readout alongside recording status.
- Updated the Text Size instructions in the user manual. Large is the default, and Standard remains available in Settings.

### v0.1.0-beta.157-instruments.14

- Added direct Chop recording into the current sequence. Slice hits share the source pad's grid lane and retain their slice bounds, tuning, and reverse settings.
- B3 assigns slices to separate pads in a shared mute group. Pitched chops audition immediately, and the waveform playhead follows the triggered slice.
- Stretch Length renders pitch and duration together. Lengthening lowers pitch, shortening raises it, and Chop and Tune use the rendered sample.
- Main pad recording starts on a pad tap and ends on another tap or STOP. Updated sample pitch, Tap Tempo, and empty Arranger take handling.

## Hardware shortcuts

### Main shortcuts
SHIFT + Pad 1 toggles Full Level. SHIFT + Pad 4 toggles Count-in. SHIFT + Pad 5 opens MotherDucky on Main and Sequence Timing in the grid. SHIFT + Pad 8 opens Settings.

SHIFT + Pad 10 toggles Record Quantize. SHIFT + Pad 11 opens Rolling Capture. SHIFT + Pad 12 opens Arranger. SHIFT + Pad 13 commits a trim on Main. SHIFT + Pad 14 toggles TC. SHIFT + Pad 15 opens Stretch. SHIFT + Pad 16 opens Projects.

### Navigation and history
SAMPLE opens Main. SHIFT + SAMPLE opens the IN source picker. SHIFT + CHOP opens the Sample Edit tool grid. SEQ opens the grid. SHIFT + SEQ opens the sequence selector. SHIFT + MUTE in Arranger opens its mixer. SHIFT + PAD FX in Arranger opens Flexer. Hold LOOP to open the Looper.

SHIFT + Minus undoes edits and SHIFT + Plus redoes them. In Manual Chop, the same shortcuts undo and redo marker edits. SHIFT + TAP TEMPO toggles the metronome.

### Sequence transformations
SHIFT + Pad 2 halves the active sequence and discards events beyond the new end. SHIFT + Pad 3 doubles it and appends a copy. SHIFT + Pad 6 stretches note times and lengths. SHIFT + Pad 7 squeezes them.

Review the result in the grid. Use undo to restore the previous sequence. Loading, saving and changing pages are separate from editing a sequence.

## Recording and input setup

### Choose what to record
Use **SAMPLE REC on Main** to capture audio you want to play from a pad. Use **SAMPLE REC in Arranger** to put a vocal, instrument or other audio take on the song timeline. Use **SEQ REC** to record notes from the pads or a MIDI keyboard. MIDI clips keep the performance editable and play it through the assigned kit or instrument.

### Open the IN channel
1. Press **SHIFT + Pad 12** for Arranger, then **SHIFT + MUTE** for its mixer.
2. Turn the encoder until **IN** is highlighted. Press **SHIFT + B2** to open Input Source. In the picker, turn the encoder and press **B3** or push the encoder to apply. **K3** also changes the source directly on the IN strip.
3. Play the source and check the IN meter before arming a take. From other screens, **SHIFT + SAMPLE** opens the same source picker.

### Built-in mic and rear line inputs
For the onboard microphone, choose **Built-in Mic**. Speak or play near the MPC and check the meter. Connect headphones before turning on mic monitoring. On Main, pad-started mic recording keeps monitoring off by default and trims pad strikes at the beginning and end. When live chopping between pads, it also trims around each pad switch.

For a drum machine, synth or mixer with stereo outputs, connect left and right to the corresponding rear inputs and choose **Rear Line 1/L + 2/R (Stereo)**. Verify that both sides move on the meter. For one mono cable, choose **Rear Line 1/L (Mono)** or **Rear Line 2/R (Mono)** to match the physical jack. SamplOS copies that channel to left and right. For an external microphone, feed the line inputs from a suitable preamp or mixer.

### USB-C audio from a computer
To sample a computer, connect the MPC with a USB-C data cable. In the computer or DAW audio settings, select the MPC as the output device, then play the sound. On the MPC choose **USB-C from Computer** and check its IN meter. If you also route the MPC back into the DAW, turn off monitoring on the DAW return channel to prevent a feedback loop.


### Set levels and monitoring
Send the loudest part you expect to record. If it clips at the source or interface, lower the output or input gain there. On the IN strip, **K1** adjusts input level and **K2** pans it. **B2** controls IN mute and **B3** switches live monitoring. Listen through headphones and leave some space below the top of the meter. You can capture with monitoring off. Lowering Main Volume only changes what you hear.

### Record wet or dry
On the IN strip, press **PAD FX** to add or edit input effects. Use **B1** to return through the insert list to the strip. Press **SHIFT + B3** to choose **REC WET** or **REC DRY**. Wet writes the IN effects into the recorded WAV. Dry leaves the IN inserts out of the file while still letting you hear them with monitoring on. To keep effects editable after the take, record dry and add the effect to the destination track.

### Record to a pad
1. Select the input and check the meter. Press **SAMPLE** to return to Main with a Sample Kit.
2. Press **SAMPLE REC** and tap the destination pad to start. The recording pad lights red, the next pad in the bank lights cyan as a hint, and any pad can be tapped next. Tap another pad to cut the current slice and start recording into that pad; the previous pad turns green and the next pad in sequence turns cyan. Push the encoder instead if you want to choose the pad after the take. With the built-in mic, use encoder start and **STOP** for a take without pad-tap trimming.
3. Finish with the same pad, **STOP**, **SAMPLE REC**, or the encoder where applicable. Check the chopped pads in **Assign Recording**, where each pad keeps its own slice and duration and is already selected. Tap recorded pads to add or remove destinations; with a single slice or encoder take, tap any pad or use **PAD BANK** to reach another bank. Press **B2** or push the encoder to assign. Confirm any overwrite separately.
4. Play the pad, then press **SHIFT + CHOP** and choose Trim to clean up the edges. Save the project after the sample is assigned.

### Record onto the Arranger timeline
1. In Arranger, hold **SHIFT** and turn the encoder to select a **Mix** or **Audio** track. Turn without SHIFT to cue the start bar. For a dedicated audio row, select an empty track, hold **SHIFT** and push the encoder, turn to **Audio**, then push to apply.
2. With transport stopped, press **SAMPLE REC** to show **Headphones Recommended**. Press **SAMPLE REC** again or **B3** to start. **SHIFT + Pad 4** toggles Count-In. With Count-In on, wait through four clicks. With it off, recording begins immediately. **B1** opens lyrics at **REC READY** and **B2** cancels.
3. To start during playback, press **SAMPLE REC** at the bar where you want the take to begin. Watch for **RECORDING AUDIO**. Press **STOP** or **SAMPLE REC** to finish and wait for the save.
4. Play back the new clip. The WAV is in **SamplOS / Recordings** on the SD card. Save the project to keep the clip's placement and any edits.

### Find a take or troubleshoot the input
If a Drum or Instrument track was selected, SamplOS looks for the first Mix or Audio track. If neither exists, it looks for an empty row and uses it for audio. Select the destination explicitly when placement matters. **NO TRACK AVAILABLE FOR AUDIO** means you need a compatible or empty row.

If the IN meter stays still, check the source picker, cable and jack, or USB routing. If the meter moves and you hear nothing while performing, check IN mute, monitoring and headphone level. If the recording itself is silent, play the clip with IN monitoring off, then check the track mute, solo, level and output routing. If **CAN'T WRITE TO SD CARD** appears, exit SD Card Access and check available space before retrying.

## MPC Expansions and Keygroups

### Prepare an expansion on the SD card
Export the expansion from MPC Desktop to the SD card, or copy its unpacked folder into **Expansions** at the card root. Keep the .xpm programs and WAVs in their original relative folders. Keep the manifest, cover image and optional **[Previews]** folder with the pack. A packed .xpn must be exported or unpacked first. If copying a desktop layout that already has separate **Content** and **Expansions** folders, put both inside the card's top-level **Expansions** folder.

### Find a pack or program
1. Start on Main with a drum sequence. Press **SAMPLE SELECT** to open Sample Browser, then **SHIFT + B2** to open MPC Expansions.
2. Turn the encoder to browse covers. Press **B2 Search**, type an expansion or program name, and press **B3 Search**. The blue pads type letters and the green pads edit the query. Press **B3** or push the encoder on a pack to open it.
3. In the program list, use **SHIFT + B2** to refine the search. Drum kits and keygroups appear in the same list. **[KG]** labels a keygroup. **B1** backs out one level.

After the first scan, SamplOS saves the expansion and program catalog in **SamplOS/Cache/expansion-index.xml** on the SD card. It checks for changed directories and program metadata whenever you reopen MPC Expansions. From the pack list, use **SHIFT + B3** to rebuild the catalog if you have copied or edited expansions and a change is missing. This also forces the regular Sample Browser's SD file index to rebuild on your next keyword search.

### Audition a kit, then load it
Highlight a drum kit and press **B2 Preview**. Turn **K1** to enable or disable automatic previews and use **K3** for preview volume. If there's no kit demo, B2 auditions a WAV from the kit when available. Tap the hardware pads to audition the highlighted kit and use **PAD BANK** to hear its other banks. These are temporary preview sounds.

When you're ready, press **B3 Load kit**, check the target sequence, and press **B3** again. This replaces the mapped pads and their layers in that drum sequence. Existing sequence notes and unmapped pads stay in place. Press **SAMPLE** to play the loaded kit on Main. **SHIFT + Minus** undoes the import. Save the project when you're happy with the kit.

### Inspect the sounds and layers on a pad
After loading a kit, choose a pad and press **SHIFT + CHOP**. Keep holding SHIFT and tap **Pad 2 (Layers)**. From the **Pad** tab, **SHIFT + B3** also opens Layers. Turn the encoder to pick a layer and press **B2** to hear it. Use **K1** and **K2** for its velocity range and **K3** for level from 0–200%, with 100% at the midpoint. Push the encoder to mute or unmute the selected layer. Use **B3** to choose Velocity / Stack, Cycle or Random for the whole pad. A pad can have up to four imported drum layers. For a keygroup, Layers shows the imported zone count and previews the first sample.

### Load and play a keygroup
A keygroup places samples across notes and velocities, like a sampled piano or bass. Pick a destination pad before opening MPC Expansions. Highlight a **[KG]** program, press **B2** to hear its preview when available, then press **B3 Load keygroup** and confirm the pad shown. A keygroup occupies one destination pad.

For a loose .xpm on the card, open its folder in Sample Browser or press **SHIFT + B1** and search by filename. Highlight the keygroup, select the destination pad and press **B3**. After loading, select that pad and play it in 16 Levels **Pitch**, **Scales**, **Chords**, or **Progressions**, or use a MIDI keyboard. Note On programs enter their release when you lift the pad or key.

### Shape a keygroup and keep the project portable
Select the keygroup pad, press **SHIFT + CHOP**, and choose **Envelope**. The editor starts from the imported envelope. Shorten **Decay**, lower **Sustain**, then play and release a note. Increase **Release** if you want a longer tail. Listen in the 16 Levels mode you plan to record with and save the project to retain your edits.

Keep the .xpm and its WAVs together on the card. If you see **Missing or ambiguous WAV**, check that the export includes the sample and that there is one matching file. Re-export the pack with its original sample folders when needed. Cover art needs a readable image and manifest. A missing cover alone does not prevent loading a program. Imported MPC plugin instruments and effects require their original host.

## Samples and browsing

### Sounds browser
![The Browser shows folders above the files. The highlighted WAV is ready to preview or load to the destination pad.](manual-images/browser.png)

### Read long names and load long files
The selected filename starts at the left. If it exceeds the available width, it pans to the end, pauses, then returns. Folder scans run in the background. Wait for the current folder to finish loading before picking a file. Supported long WAVs can stream from the SD card when assigned to a pad. Keep the referenced WAV on the card while playing or reopening the project. Use Collect All and Save to move an editable project and its media together.

### Fill pads from one browser
Press SAMPLE SELECT or B3 on Main. Turn the wheel to highlight a source, folder, WAV or MP3. Push to open the source or folder. B1 moves back, then returns to the previous screen from the root.

Tap a pad to choose its destination, then push on the highlighted audio file or press B3. MP3 files up to fifteen minutes can be loaded onto pads. Tap a loaded pad to hear its assigned sound. Hold SHIFT while tapping to pitch-preview the highlighted file. K1 controls automatic preview and K3 sets preview volume. B2 opens a folder.

### Set a sample's volume from Main
Tap a pad with a sample, then move the hardware fader. The slider beside the
waveform shows that pad's level. The midpoint is unity (100%). The new level
is saved with the pad in the current sequence.

### Capture a sound
On Main with a Sample Kit, press SAMPLE REC, then tap the destination pad to start recording. While recording, tap another pad to chop live: the current pad ends its slice and the new pad begins recording from the same continuous input. The active pad lights red, pads already chopped in this take light green, and the next pad in sequence lights cyan as a hint. Tapping the active pad again, pressing STOP, SAMPLE REC or pushing the encoder finishes the take. Re-tapping an earlier pad records a fresh slice into it and discards its earlier slice.

Assign Recording opens with every chopped pad selected and each slice labelled with its duration. Tap recorded pads to add or remove destinations, then press B2 or push the encoder to assign; each selected pad gets its own Recording WAV in the SD card's Recordings folder. If any destination already has a sample, confirm overwrite with B2 or press B3 to change the selection. B1 cancels. For a single pad or encoder-started take there is one slice, which can be copied to any destination pad; tap selected pads again to deselect them, or use PAD BANK to reach another bank. The destination is preselected when you started with a pad. Pushing the encoder to start does not preselect a destination and tapping pads during that take is ignored.

Main’s pad recorder keeps built-in mic monitoring off by default. To hear the mic, turn monitoring on manually with B3 on the IN channel in the Arranger Mixer. Press SHIFT + SAMPLE to choose the input, then turn the encoder and press B3 or push to apply. Stop an active take before changing the input.

With the built-in mic, SamplOS automatically skips the first 40 ms after a pad starts recording and removes 30 ms before a pad stops it. When chopping live, it applies the same cleanup around each pad switch, so give every pad tap a brief pause before the next strike. For full-length capture, start with the encoder and finish with STOP or the encoder.

From other screens outside Arranger, SAMPLE REC opens the sample recorder. Push the encoder to start and again to stop and save the take to the SD card.

In Arranger, an audio-track browser loads an audio clip to the timeline. Elsewhere the sound browser assigns to a pad. A shared SD card must be returned to the MPC before it can load or write files.


### Search and match samples by key and tempo

In the sample browser, press **SHIFT + B1** for keyword search and enter a name with the pad keypad. Press **SHIFT + B3** to open **Match Samples** from the current folder or keyword results. The target tempo follows the current sequence or the Arranger, depending on where you opened the browser. K1 sets the target note and K2 chooses Major or Minor.

Turn the encoder to browse ranked audio files. Press **B2** or **PLAY** to audition, use **SHIFT + B2** to toggle automatic audition, and set preview level with **K3**. Choose the destination pad before pressing **B3** or pushing the encoder to load. In the Arranger audio browser, loading places the audio on the timeline. If a scan reaches its limit, open a narrower folder and try again.

### AI Sample Generation

The optional AI pack includes the offline runtime and model files. If you already have the **Full Install** package, use its supplied AI folder. You can also use a separately obtained SamplOS AI pack.

1. With the card mounted on your computer, copy the pack’s **AI** folder into **SamplOS** at the card root. The runtime and model folder should be at `SamplOS/AI/sat-generate` and `SamplOS/AI/Models/`. Keep the supplied names. Some packs also include an optimized `sat-generate-a55` runner.
2. Eject the card safely and start SamplOS. If Generate Sample asks you to copy the pack, check the folder layout and that the model files were fully extracted.
3. Leave space on the card for the generated WAVs.
With transport stopped, tap the destination pad on the main screen, then press
**SHIFT + KNOB FX**. You can also open **SHIFT + Pad 8 > Generate Sample**.
Type a short prompt with the phone keypad. Use **K3** to pick
one, two or four seconds. **B3** toggles project context. Context includes the
current tempo, a key when the active sequence provides enough pitched notes,
and the selected Progressions genre when that mode is selected.

Press **B2** or the encoder to generate. Confirm if the destination pad already
holds a sample. **B1** cancels a running job. When generation finishes, the WAV
is loaded onto the pad and stored in **Generated Samples** at the SD card root.
Each WAV gets its own name, so taking another pass keeps the previous file.
### Powered by Stability AI
The sample generator runs Stable Audio Open Small offline on the MPC. See the AI runtime package for its Stability AI Community License and NOTICE. SamplOS selects the included faster A55 runner on supported hardware.

## Sample edit and trim

### Sample Edit tool grid
![The grid matches the hardware. Trim is Pad 13 and Chop is Pad 14.](manual-images/sample-tools.png)

### Open the tool grid
Tap the source sample pad on Main, then press SHIFT + CHOP. Tap a lit pad to open its tool. The pad number on the tile is the shortcut. The source pad and sample name are shown above the grid. Hold SHIFT while the grid is open to see a second bank. Release SHIFT to return to the main bank.

Press SHIFT + CHOP from an editor to reopen the grid. Press SAMPLE without SHIFT to go back to Main. In the original editors, B1 and B2 also move between neighboring tabs. Sample Edit auditions follow the source pad’s level on MAIN.

### Shifted Sample Edit grid
| Pad while holding SHIFT | Tool |
| --- | --- |
| 1 | LFO |
| 2 | Layers |
| 3 | Mute Targets |
| 4 | Link To |
| 5 | Mute Group |

Link To and Mute Group open the Pad editor with that field already selected. Release SHIFT and use the fader to set its value.

### Shift-bank shortcut tiles
![While holding SHIFT, Pads 1–5 open LFO, Layers, Mute Targets, Link To and Mute Group.](manual-images/sample-tools-shift.png)

### Sample Edit pad map
Top row, Pads 13–16: Trim, Chop, Pad and Tune.
Next row, Pads 9–12: Envelope, EQ6, Mod and Stretch.
Next row, Pads 5–8: Loop, Stems, Bit Reduce and Channels.
Bottom row, Pads 1–4: Articulations, Flatten Pad, SmartKit and Wave Edit.

Turn or push the encoder to select a field. Use the fader or SHIFT + encoder to change its value. Tap the source pad to audition. Save the project to keep your pad edits.

### Trim markers
![Trim magnifies the waveform around the selected edge. K2 adjusts the zoom.](manual-images/trim.png)

### Set and commit a trim
On Main, choose a sample pad. K1 moves Start and K2 moves End. Hold SHIFT while turning either knob to nudge its marker by individual sample frames. The frame positions appear under the waveform. SHIFT + CHOP, then Pad 13, opens the full Trim editor.

In Trim, press SHIFT + B3 to crop the selected pad at those markers. On Main, use SHIFT + Pad 13. A new WAV goes into SamplOS/Trimmed on the SD card. The pad switches to it and the markers reset. SHIFT + Minus restores the previous WAV and markers.

### Zoom in Trim

In Trim, turn K1 to move Start, K2 to zoom up to 16×, and K3 to move End. The waveform focuses on the last selected edge while you zoom. The shaded portion of the waveform is outside the playable region.

### Erase a pad live on Main

While a sequence plays on Main, hold ERASE and hold the pad you want to edit. SamplOS removes that pad’s hits as the playhead reaches them. Release either control to stop. Other pads keep playing.

### Copy or clear a pad
On Main, tap the source pad. Hold **SHIFT + ERASE**, then tap the pads that should receive the copy. Release ERASE or SHIFT to apply the copy to those destinations.

To clear an assignment, stop playback, hold **ERASE**, and tap the loaded pad. Press **B1** to confirm or **B2** to cancel. This removes the sample, layers or keygroup assignment from that pad. During playback, ERASE + pad removes sequenced hits as the playhead reaches them.

### Reverse a sample
Tap a sample pad and press SHIFT + LOOP on Main or in Sample Edit to toggle Reverse. Press the shortcut again to return to forward playback. The setting saves with the pad.

### Fade in and out
On the Pad tab, turn K1 for Fade In and K2 for Fade Out. The percentages refer to the trimmed sample length. Fades follow the playback direction and save with the pad. SHIFT + Minus undoes the edit and SHIFT + Plus redoes it.

### Bit Reduce
Tap Pad 7 in the tool grid. Turn the encoder or move the fader to choose 4–16 bits. A lower bit depth gives a rougher sound. Press B3 Apply and play the source pad to hear the result. The edited WAV is saved under SamplOS/Edited and assigned to that pad.

### Flatten Pad confirmation
![Flatten Pad prints the active sample edits to a new WAV.](manual-images/flatten-pad.png)

### Flatten Pad
Stop transport, select the pad, and press SHIFT + CHOP to open Sample Edit. Tap Pad 2, then press B1 to flatten or B3 to cancel. Flatten writes a new WAV to the SD card and keeps the same pad and sequence notes. It bakes trim, pitch and fine tune, varispeed, reverse, fades, gain, pan, the envelope, EQ, the active LFO and live Knob FX. The baked controls reset to neutral after a successful render, so you can set a new LFO target and flatten again. If pan or Knob FX creates a stereo signal, Flatten saves a stereo WAV.

A pad routed to Knob FX is removed from those knobs after the render. A Master knob becomes a pad route for all 127 other pads. Its effect, amount and parameters carry over. Arranger automation clips keep their recorded routes.

Flatten prints one pass of a single-sample pad. Free-running LFOs start from the same phase on each render. Synced LFOs use the sequence tempo at render time. Loop and trigger behavior, pad links, and mixer inserts remain live. For BPM, key or length stretch, render the Stretch tool adjustment first. That audio carries through to Flatten along with edits such as Normalize.

Pad gain, envelope, EQ, modulation, play mode, inserts and routing remain adjustable. Other pads using the source still play the original. Press SHIFT + Minus to restore the previous sample and settings, or SHIFT + Plus to redo the flatten. Save the project to keep the new sample assignment.

### SmartKit

Stop playback, select a source pad, and trim it to the part you want to use. SmartKit uses up to 25 seconds of audio. From Main, press SHIFT + SAMPLE SELECT and then B2 SmartKit. You can also open the Sample Edit tool grid with SHIFT + CHOP and tap Pad 3. Press B2 to cycle modes and B3 Analyze to run the installed Stem Runtime.

- **Drums** finds distinct kick, snare, hat and percussion hits.
- **Bass** suggests one hit per confidently detected pitch, sorted by note.
- **Melodic** slices phrases from the Other stem, which can contain chords and accompaniment.
- **Vocals** slices phrases and short vocal hits from the Vocal stem.
- **Full** combines up to 16 samples from the four stems, giving each available stem a turn.
- **Chromatic** maps the strongest stable bass note across 16 consecutive semitones starting at its detected pitch. Higher pads play faster and shorter.

Tap the colored pads to audition suggested hits. The grid shows how many hits were found and leaves unused pads empty. Increase sensitivity with the encoder if you need softer hits, then press B2 Regenerate to analyze the cached stems again. Press B1 to cancel, or B3 Create Kit to save the WAVs to the SD card and put the kit in Bank A of a new sequence. Save the project to keep that sequence and its pad assignments.

### Channels
Tap Pad 8 in the tool grid. Select Sum L + R, Left Only or Right Only, then press B3 Apply. Sum averages left and right for headroom. Each mode plays its result through both speakers or outputs.

### Undo a sample edit
Press SHIFT + Minus to restore the previous pad settings or WAV. Press SHIFT + Plus to redo the edit. You can undo Bit Reduce, Channels, Normalize, or a rendered Stretch without overwriting the source WAV on the SD card. In Manual Chop, these shortcuts apply to slice edits.

### Mute Targets panel
![A1 cuts off A2, A3 and A4 when hit. The highlighted tiles are its targets.](manual-images/mute-targets.png)

### Set one-way mute targets
From the Pad tab, press B3 Mute Targets, or open the Sample Edit grid with SHIFT + CHOP and tap Pad 3 while holding SHIFT. Tap each pad the source should cut off when hit. Tap a target again to remove it. Use Pad Bank to select across banks and B1 to return. Hitting a target has no effect on the source unless you assign the reverse relationship too.

### Pad Layers panel
![Select a layer with the encoder. Preview with B2 and choose the pad’s layer mode with B3.](manual-images/pad-layers.png)

### Articulations panel
![This example uses Hold Stutter at four hits per beat, with a maximum of three hits.](manual-images/articulations.png)

### Retrigger, stutter and velocity repeat
Tap Pad 1 in the tool grid. Retrigger restarts the sample at the selected beat division. Hold Stutter repeats a short slice while you hold a pad live, up to Max Hits. Velocity Repeat uses the incoming strike strength to choose how many repeats to play. Set Mode, Hits per Beat and Max Hits with the encoder and fader. Choose Off for standard playback.

### Normalize a sample
Open Sample Edit and select Trim. Press B3 Normalize to open the confirmation. Press B1 to normalize or B3 to cancel. Confirming scales both channels together so the loudest peak reaches -0.1 dBFS. This measures the whole sample and keeps the pad's trim markers and volume settings. SamplOS puts a new WAV in SamplOS/Normalized on the SD card and switches the selected pad to that copy. The original audio file stays available. Use SHIFT + Minus to restore the previous sample.

### Layer samples with one-way pad links
Tap the source pad and open Sample Edit. Go to the Pad tab and select Link To. Use the fader to choose a destination across banks A–H, or hold SHIFT and turn the encoder to step through individual pads. Choose Off to clear the link. The source and destination play together at the source hit's velocity, with each pad's own sample settings. Hitting the destination only plays that pad unless you set a link on it too. Links are one hop per hit and are saved with the sequence's Sample Kit. Recorded source hits use the current link on playback.

### Refine the trim inside Sample Edit
On Trim, select Start or End and move the fader to place the boundary. Hold SHIFT while turning K1, K3, or the encoder to move the active marker by individual frames. Each readout shows the time and exact frame. Tap the pad to audition the playable region.

### PAD — Choose how a pad plays
Select VOICE MODE in the Pad tool and use the fader or SHIFT + encoder to choose **POLY** or **MONO**. Newly assigned samples default to Mono voice mode and retain their original stereo channels. Poly lets hits ring together. Mono cuts the previous hit from that pad, including when 16 Levels changes its pitch or Note Repeat triggers it. This is separate from mute groups, which can cut other pads.

Select PLAY MODE. Move the fader down or hold SHIFT and turn the encoder left for ONE SHOT. A tap plays through the trim region. Use that for drums or effects you want to finish after releasing the pad.

Move the fader up or hold SHIFT and turn right for PAD HOLD. The note follows the pad hold, then releases when you let go. Try it for a sustained sound or a loop you want to play only while held.

### PAD — Set mute groups for chops
Select MUTE GROUP and choose OFF or a group from 1 to 16. Set the same group on every slice that should cut the others off. For example, put slices on Pads 1–4 in group 1 and leave the kick on OFF. Tap Pad 1 then Pad 2 to hear the first slice stop. The kick can play alongside them.

### TUNE — Pitch, reverse and fine-tune
Select PITCH, then hold SHIFT and turn the encoder right to raise the sample in semitones or left to lower it. The range is −24 to +24. Set +12 for an octave up, −12 for an octave down, or 0 for the original pitch setting.

Use FINE for smaller changes in cents. For a backward swell, select REVERSE and turn it ON. Press B3 to render the pitch change at the original duration. Leaving TUNE for an adjacent tab also applies the edit before switching. The processed audio is saved to SamplOS/Stretched and assigned to the pad, so chops made afterward use the new pitch. The original WAV stays on the card.

### TUNE — Detect key and tempo
Set the trim markers around the part you want analyzed, then press SHIFT + B3 in TUNE. Read the result in KEY / BPM. A drum break can show a BPM even when its key is unknown. For an untrimmed factory break with a tempo in its filename, SamplOS uses that tempo if the file length fits the beat grid. A question mark means SamplOS couldn't identify that value reliably. Try a longer musical phrase for key or a steady loop for tempo. Use those results to guide your pitch and speed adjustments.

### ENV — Shape the sample volume
ATTACK is the time to fade in. DECAY is how long the level takes to fall to SUSTAIN. SUSTAIN is a level percentage. On a sample pad, RELEASE tapers the end of the trimmed audio. Turn Loop off to hear that taper. A PAD HOLD hit fades quickly when you lift the pad. On a keygroup, RELEASE sets the fade time after note-off. The graph updates as you edit.

For a punchy hit, start with a fast attack and shorten decay. For a soft texture, increase attack and release.

### EQ — Shape the pad with EQ6
The EQ tab shows the six-band EQ6 response and the live spectrum of the selected pad. Play the pad to see the analyzer move. Turn the encoder to move through each band’s Frequency, Gain and Q. The Curve control follows Q on bands 1 and 6. Move the fader or hold SHIFT and turn the encoder to adjust it. The EQ belongs to the pad and runs before Pad Mixer inserts. It saves with the Sample Kit. Projects from earlier builds keep their existing three-band EQ settings.

### Sample Edit LFO controls
![The LFO page shows Rate, Depth, Shape and Target.](manual-images/sample-lfo.png)

### LFO — Modulate a sample pad
Open the Sample Edit grid, hold **SHIFT**, then tap **Pad 1** to open **LFO**. Turn the encoder to select **Rate**, **Depth**, **Shape**, or **Target**. Move the fader or hold **SHIFT** and turn the encoder to edit the field.

Choose **Sine**, **Triangle**, or **Square**, and target **Pitch**, **Level**, **Pan**, or **Cutoff**. Cutoff sweeps a low-pass filter. Pitch depth is in semitones. The other targets use percentages. Set Depth to zero to turn the LFO off.

Press **B3 Timing** to choose between **Hz** and **Sync**, and between **Retrigger** and **Free**. Retrigger starts a new LFO cycle for each note. Free starts a clock on the first strike of each pad and keeps it running between strikes on that pad. With Sync selected, press **B3 LFO** and choose a rhythmic division under Rate. Save the project to retain the pad settings.

### Stretch Length screen
![Length mode shows the Stretch tab, the length percentage and the B3 Render action.](manual-images/stretch-large.png)

### STRETCH — Match tempo and pitch separately
Stretch opens in Length mode. Turn the encoder or K1 to shorten or lengthen the sample. 100% is its current length. Hold SHIFT and turn the encoder for 1% adjustments. Press B3 Render to save the new audio to the pad. Lengthening lowers its pitch and shortening raises it. Chop and Tune use the rendered audio.

Push the encoder to switch between Length and BPM/Key. In BPM/Key, turn it to select a field and use the fader or SHIFT + encoder to change it. Set From BPM to Auto to detect tempo in the trimmed region, or enter the original BPM. Set To BPM to Project, a BPM you enter, or Keep for pitch-only changes. Set From Key to Auto or enter the original root. Set To Key to Keep, a root you choose, or Scale to use the current 16 Levels root. Transposing shifts the whole sample and keeps its original mode and intervals.

Press SHIFT + B3 to check the detected tempo and key. Press B3 Render to process the sample in the background. The new WAV goes into SamplOS/Stretched and is assigned to the pad. The original WAV remains available. If detection is inconclusive, enter the source BPM or root manually. The rendered WAV and pad settings save with the kit. Use SHIFT + Minus to restore the previous audio.

Press SHIFT + B2 to cycle through Length, BPM/Key and Varispeed. In Varispeed, use Speed to change pitch and tempo together, from 0.25x to 4.00x.

### LOOP — Repeat a trimmed region
Set Start and End in TRIM around the sound or the exact bars you want to repeat. Go to LOOP, select LOOP and set it to ON. You can also press LOOP outside Arranger to open this tab. Tap the pad to check the seam.

If the join clicks or the rhythm slips, adjust Start or End and listen again. Use PAD HOLD for a loop you want to sustain only while holding a pad. Turn LOOP off to restore regular playback.

## Chop and stems

### Chop workspace
![Regions shows the slice boundaries on a zoomed waveform. Manual and Threshold are available above it.](manual-images/chop.png)

### Switch Chop modes
On the source pad, press CHOP or choose CHOP in Sample Edit. Manual, Regions and Threshold are listed above the waveform. The highlighted name shows the current mode. Press SHIFT + B2 to cycle Manual, Regions, Threshold, then back to Manual.

### Zoom and fine-tune chop markers

Turn K2 to zoom in Manual or Regions. In Threshold, hold SHIFT and turn K2 to zoom. K2 by itself still sets Sensitivity. The waveform zoom level is shown at the bottom. Tap a slice pad to bring its start to the left side of the zoomed waveform. K1 keeps that start on the left as you move it. K3 brings the end to the right and follows it as you edit. Near the ends of the sample, the viewport stops at the file boundary. In Manual Chop, turn the encoder to select Start, End, Slices or Marker at any zoom. Push and turn the encoder to pan, or hold SHIFT and turn it to zoom. The playhead moves independently of the waveform viewport.

With a slice selected, hold SHIFT and turn K1 for its left edge or K3 for its right edge. With Zero Snap off, each knob step moves the editable boundary by one sample frame. In Regions and Threshold, use Trim to move the outside edges. A change to Threshold Sensitivity recalculates the detected markers.

### Regions — Make equal slices
Set Start and End around the part you want to slice. In Regions, select Slices and move the fader or hold SHIFT and turn the encoder to choose 2–16 slices. Changing the count lays out evenly spaced boundaries across that region. Choose 16 to split a loop into 16 equal parts.

### Threshold — Slice at transients
Choose Threshold for drum breaks or other samples with clear attacks. Turn K2 to adjust Sensitivity while watching the suggested slice lines. Raise it to detect softer attacks or lower it to keep the strongest ones. Set Start and End first to keep detection inside the section you want.

### Audition and assign the slices

From Chop, open Tune and tap a slice pad to edit its Pitch, Fine or Reverse settings. Pitch and Fine preserve the slice duration. Returning through Main keeps the settings while you work on the same source and Chop mode. Save the project to keep Manual Chop tuning even if the slices are unrecorded and unassigned. If a slice has already been recorded, changing its tuning in Tune also changes matching hits in that sequence. Use B3 to turn slices into separate playable pads. On an assigned slice pad, CHOP opens Trim so you can adjust that slice. Save the project to keep this behavior when you reopen it. To split it further, choose Chop from the SHIFT + CHOP tool grid.
In Regions and Threshold, tap a pad to select and hear its matching slice before assigning it. Pads beyond the last slice stay silent.

Before assigning, open Tune and tap the corresponding pad to audition or tune a slice. Pad 1 is Chop 1 in both views. Return to Chop and press B3 to assign the slices with their Tune settings. B3 puts the assigned pads in one mute group so each new hit cuts off the previous chop. The source WAV stays on the card.

To record without converting, stay in Chop, press REC and PLAY, then play the slice pads. The sequence records each hit on the source pad’s grid lane, with its slice boundaries, tuning and reverse setting. REC uses the sequence’s count-in and record quantize settings. In Manual mode, place your markers before arming REC. To convert slices to separate pads, use B3 as usual.

### Manual chopping
Save the project to keep all Manual Chop markers and slice tuning for each sequence and source pad, including slices you never played into a recording. Projects saved with unrecorded Manual Chop tuning require beta .23 or later. To open a different source, choose the sequence, tap the desired pad, then press CHOP. Each sequence keeps its own workspace. After reopening a project, use the same steps. Older projects that saved only recorded notes can recover the slices used in those notes. The Arranger keeps playing the original recorded slices.

Press CHOP with the source pad selected. Start with Pad 1. Tap the next empty pad at each boundary while the sample plays. Tap an assigned pad to audition its slice. Use the wheel and fader controls for marker and viewport edits.

SHIFT + minus or plus steps through marker edits. SHIFT + B1 opens the clear confirmation. B3 assigns the result.

### Edit a single chop or pad sample

Assign the chops with B3, return to Main, and tap the pad for the chop you want to edit. For any other sample, select its pad on Main the same way. Press SHIFT + CHOP and tap Pad 4 (Wave Edit). Opening Wave Edit stops playback.

Wave Edit starts at that pad’s trim boundaries. K1 and K3 set the edit start and end. K2 zooms around the selection start, and the encoder scrolls. Hold SHIFT and push the encoder to cycle through Silence, Fade In, Fade Out, Reverse, Pitch and Gain. In Pitch or Gain, hold SHIFT and turn the encoder to adjust the amount. Pitch changes up to ±24 semitones without changing the selection length. Gain applies to the selected range.

PLAY auditions the entire source WAV, STOP ends audition, and B2 plays just the current selection before processing. Press B3 to write an edited WAV to the SD card and assign it to that pad. The original WAV and other chop pads stay intact. Press B1 to leave Wave Edit. SHIFT + Minus undoes and SHIFT + Plus redoes a Wave Edit. Either shortcut returns you to Main, where you can keep stepping through edits. Save the project to keep the edited pad.

### Stems destinations
![The Stems tab lists Vocals, Drums, Bass and Other with destination pads.](manual-images/stems.png)

### Separate and assign stems
In Sample Edit, choose STEMS. Turn the wheel to focus a stem, push to include or exclude it, and use minus or plus to change its destination. SHIFT + a pad assigns that physical pad in the active bank.

B3 starts separation. Follow the progress message and use B3 again to cancel while working. The finished files go to SamplOS/Stems. The installer ZIP includes the worker and models in SamplOS/StemRuntime. Copy the SamplOS folder to the card root along with autorun. Merge the SamplOS folder when updating to keep existing projects and recordings.

## Sequences and timing

### Project timing
On Main, the sequence grid, or the Arranger, hold TAP TEMPO for about a
second to open Project Timing. Turn the encoder to edit the whole BPM. Push
it to select the hundredths field and turn it to edit values like 90.03 BPM.
Push again to select Time Signature. Press B2 to apply or B1 to cancel. The project meter sets Arranger bars and count-in.
Individual sequences keep their own time signatures. In Arranger, the metronome follows the playing pattern clip’s meter and accents its downbeat. The Arranger ruler continues to use the project meter.

### Sequence timing
![Sequence Timing edits tempo and meter for one sequence. A sequence can follow the project tempo.](manual-images/timing.png)

### Select, create and copy
Use SHIFT + SEQ to open the sequence selector. Use the wheel or PAD BANK to browse banks and choose a pad slot. A free slot becomes a new sequence. SHIFT + ERASE starts a copy and prompts before replacing an occupied slot.

To delete a sequence, press ERASE in the selector and tap its lit pad. Check the number of linked Arranger clips in the dialog. Press B1 to delete the sequence and all of those clips, or B2 or B3 to cancel. If recording is active, press STOP before confirming. SHIFT + Minus undoes the deletion in the Sequencer or Arranger. SHIFT + Plus redoes it.

Sequence notes, sounds, inserts, tempo and meter belong to that sequence. Choose the right sequence before assigning samples or an instrument.

### Tempo, meter and swing
With playback stopped, SHIFT + Pad 5 opens MotherDucky on Main and Sequence Timing in the grid. Main opens on Time Signature. The grid opens on whole BPM. Push the encoder to cycle through whole BPM, hundredths, and time signature. Turn to edit and press B2 to apply. B3 puts sequence tempo back on Follow Project.

K3 on Main adjusts swing without rewriting notes. Tap TAP TEMPO at least three times to set the project BPM. Hold the button to open Project Timing. A sequence with an explicit tempo override keeps its own tempo. K2 in the sequencer adjusts sequence tempo and K3 sets length.

### Record cleanly
SEQ REC arms recording. PLAY starts transport and STOP ends the take. Enable Count-in with SHIFT + Pad 4. SHIFT + TAP TEMPO toggles the click.

Use B3 in the grid to pick the time-correction division. The T options are triplets from 1/4T to 1/128T. Projects saved with a triplet division require a build with triplet Record Quantize support. SHIFT + B3 or SHIFT + Pad 10 toggles Record Quantize. SHIFT + Pad 14 toggles TC and remembers the last division. Recording with Q off preserves the original timing.

## Drum grid and piano roll

### Drum grid
![Drum grid rows represent pad lanes. The focused cell shows where the encoder will act.](manual-images/drum-grid.png)

### Move around the grid
Press SEQ to open Piano Roll (pitches). Press SHIFT + B1 to switch to Drum Grid (pad lanes), then press it again to return to Piano Roll.

In either grid, press **SHIFT + PLAY** to switch between **SEQ ONLY** and **SEQ + ARR**. The current mode appears below the grid. PLAY starts the selected sequence, and in combined mode it also plays other Arranger patterns and audio tracks at the project tempo, starting from the Arranger cursor or the active Arranger loop. If the selected sequence already appears in the Arranger, only its grid audition plays it once. Toggle while running to hear the backing tracks without restarting the sequence. SEQ REC still records into the selected sequence. K2 continues to edit the sequence BPM for solo playback.

Both views edit the same sequence. Turn the wheel to move the cursor in time. Hold SHIFT and turn to move through rows. The Move and Note Length tools provide dedicated controls for changing selected notes.

B2 cycles time zoom. SHIFT + fader changes time zoom directly. With no notes selected, the fader changes the number of visible rows.

### Enter and label drum hits
In Drum Grid, push the encoder in an empty cell to add a hit. Push on an existing hit to select it, then push again to deselect it. Hold SHIFT and push to add or remove a hit from the selection. Press ERASE to delete selected hits. Choose a tool such as Copy to enter hits in empty cells.

SHIFT + B2 swaps the visible pad lanes. SHIFT + PAD FX opens the row icon picker. Tap a pad to choose a row, turn the encoder to choose an icon and press B2 or push to apply. B1 cancels.

### Piano roll
![Piano keys show pitch at left. The active tool and cursor are visible above and inside the grid.](manual-images/piano-roll.png)

### Show one pad or several
In Piano Roll, press **SHIFT + PAD FX** to open Piano Roll Pads. Tap a pad to show it, then tap more pads to compare their notes. **SHIFT + pad** shows only that pad. **PAD BANK** browses banks A–H without losing the pads already picked. Press **B3** or push the encoder to apply, **B2** to show every pad, or **B1** to cancel.

Each pad tile and MPC pad light uses the hue of its notes in Piano Roll. Hidden pads keep their hue and appear dimmer. In the picker, the pad lights follow the bank you are browsing.

Notes use the pad colours shown in the picker. Pads at the same pitch get separate strips so their timing can be compared. The header shows the selected pad or the number of pads shown and the pad used for drawing. Tap a shown pad in the roll to make it the edit target when notes overlap. The filter applies to selection and note edits, including Select All, and all notes still play. With one pad shown, paste places the copied notes on that pad in the active sequence.

### Draw notes and set their length
In Piano Roll, hold SHIFT and turn K1 until the header says DRAW. SHIFT + Pad 13 also switches between Cut and Draw. Turn the wheel to pick a time and use SHIFT + wheel to pick a pitch. Push the encoder or press B1 in an empty spot to add a note.

To draw a longer note, hold the encoder down while turning it, then release. B2 zooms the grid for finer placement. The note plays the selected pad or the sequence's instrument.

### Select one or several notes
Choose a tool such as Copy. In either view, place the cursor on a note and push the wheel to select it. Push again to deselect it. Hold SHIFT and push to add or remove notes individually. Press SHIFT + ERASE to clear the selection.

To box-select a phrase, hold the wheel down at one corner and turn to extend the box in time. While holding the wheel down, hold SHIFT and turn to extend across pitches or drum lanes. Release the wheel to keep the selection. Start the gesture with SHIFT held to add the box to an existing selection. In Drum Grid, start from an occupied cell, use SHIFT on an empty cell, or choose Move before starting the box.

### Move or resize selected notes
Hold SHIFT and turn K1 fully clockwise to choose **Move**. Turn the wheel or press Minus or Plus to move the selection. With Record Quantize enabled and a TC division selected, the first note snaps to that grid and the other notes keep their spacing. With quantize off, a step follows the visible grid. Hold SHIFT while turning the wheel to move by one microtick per detent. K1 also makes fine timing adjustments. B1 clears the selection.

Choose **Note Length** with SHIFT + K1, then hold SHIFT and turn the wheel to resize the selected notes. Press SHIFT + Minus to undo an edit.

### Apply a tool to the selection
Hold SHIFT and turn K1 until the desired tool appears at the top, then press B1 to apply it. Changing tools keeps the selection. SELECT REGION adds notes that overlap the cursor's small time window on the focused pitch or drum lane. Move the cursor and apply it again to add another group. Do this in Drum Grid to build a selection across lanes.

### Strum a chord up or down
In Piano Roll, select just the notes of one chord using SHIFT + push on each note or a selection box around the chord. Turn SHIFT + K1 to STRUM UP and press B1. The notes start in low-to-high pitch order, with a small delay between attacks.

For high-to-low attacks, undo with SHIFT + Minus, select STRUM DOWN and press B1. Apply one chord at a time for consistent spacing across a progression.

### Copy and paste a phrase
Select the notes you want to repeat. Choose COPY and press B1. Move the time cursor to the new start, choose PASTE and press B1. The first copied note lands at the cursor and the other notes keep their spacing and pitches. The pasted notes become the new selection. Use this to repeat a fill or melody within the same sequence.

### Flip time or pitch
FLIP X mirrors selected notes in time across the selection's span. Use it to reverse the order of a fill. FLIP Y mirrors pitches between the lowest and highest selected notes. Use it in Piano Roll to invert a melody's contour. FLIP XY applies both. Select a phrase, choose the flip you want and press B1.

### Chop a note into repeats
Select a sustained note, choose CHOP 1/16, CHOP 1/32 or CHOP 1/64 and press B1. Longer notes are divided into retriggers at that division. Use 1/16 for a measured repeat and 1/32 or 1/64 for faster rolls. Notes at or below the chosen length stay as they are.

### Cut a note at one point
Choose CUT AT PLAYHEAD in either grid. With transport stopped, place the cursor inside the note on the row you want to cut. Press B1 or push the encoder. The note splits into two editable notes at that point. During sequence playback, Cut uses the running playhead. Stop and zoom in with B2 for a more precise cut.

### Select every note in the sequence

In the Drum Grid or Piano Roll, hold **SHIFT** and turn **K1** to choose **Select All**, then press **B1**. This selects notes across all bars and rows of the current sequence, including notes outside the visible grid. In a filtered Piano Roll, it selects notes only on the shown pads. Press **ERASE** to delete the selection, or use another tool on it. Press **SHIFT + −** to undo the deletion and **SHIFT + +** to redo it.

To snap existing notes to the grid, select them and press **SHIFT + Pad 14**. Press **B1 Apply** to Time Correct their starts or **B3 Cancel**. If TC is off, the prompt uses the last enabled division. Pitch, velocity and duration stay as recorded. Note Repeat records at its own division and applies real-time swing during playback.


### Piano Roll Pan tool
![The Piano Roll Pan tool shows the selected notes and their pan value.](manual-images/grid-note-pan.png)

### Pan selected notes
Select the notes in Piano Roll or Drum Grid, then use SHIFT + K1 to choose **Pan**. Turn K1 to set an absolute pan or turn the wheel to adjust the selected notes relative to their current positions. The grid shows the selected pan or **Mixed**. For a value you can confirm before applying, press B1 to open the pan dialog, then use B3 to apply or B1 to cancel. The note offset works with the pad and mixer pan settings. New notes can be as short as 1/128. When you open Piano Roll, it jumps to the earliest bar with notes and centers on the pitch range with the most notes in that bar.

### Select a range, shape velocity, or apply legato

Hold **SHIFT** and turn **K1** to choose a tool, then press **B1** to open its controls. Press **B3** to apply or **B1** to cancel.

- **Select Range** uses K1 for the first bar and K2 for the last bar, both inclusive. For single-bar steps, turn the wheel for the first bar or hold SHIFT and turn it for the last bar. Use K3 to switch between all rows and the current pitch or pad row. The selection includes notes that start in the range, even when they extend past it.
- **Velocity** uses K1 to choose Fixed, Scale, or Ramp. Fixed sets every target note to the K2 velocity. Scale multiplies each velocity by the K2 percentage. Ramp uses K2 for the first velocity and K3 for the last, spread across note start times.
- **Legato** fits note lengths to the next onset on the same lane. Notes that start together share an end point. The final notes on each lane end at the sequence boundary.

Velocity and Legato affect the selected notes, or the whole sequence when the dialog says **All notes in sequence**. **SHIFT + −** undoes an applied edit.

### Humanize a groove
In Drum Grid or Piano Roll, select the notes you want to change. Clear the selection to work on the whole active sequence. Hold SHIFT and turn K1 to choose HUMANIZE, then press B1 to open its controls.

K1 sets how far notes may move early or late, up to 20 ms at the sequence tempo. K2 sets velocity variation, up to 24 points. K3 sets note-length variation, up to 35%. Set any control to zero to turn off that variation. Humanize keeps pitches and pad assignments. Simultaneous notes share a timing offset, subject to the sequence boundaries. Timing changes are finer than the grid and independent of record quantize.

Press B3 to apply the changes or B1 to cancel. SHIFT + Minus undoes the whole pass, and SHIFT + Plus redoes it. Save the project to keep the edited notes.

### Randomize or delete selected notes
RANDOM varies pitch, velocity and timing within the selection. Try it on a copied phrase to make a variation. With TC enabled, the timing changes snap to its division. Press ERASE to delete selected notes in the current Piano Roll or Drum Grid. SHIFT + Minus undoes the deletion, and SHIFT + Plus redoes it. You can also use the DELETE tool with B1. To delete a single hit, select it and press ERASE.

### Nudge, transpose, resize and change velocity
With notes selected, K1 nudges timing in fine steps. Minus and Plus move selected notes left or right. In the Move tool they follow the selected quantize division when Record Quantize is on. In the Note Length tool, SHIFT + wheel resizes selected notes. The fader adjusts selected-note velocity together while preserving relative differences within the velocity range.

In Piano Roll, K2 transposes the selection and SHIFT + B2 duplicates it one octave up. With no selection, K2 changes sequence tempo. K3 changes sequence length.

### Record, quantize and undo
New projects start at **90 BPM** with **TC 1/16**, **record quantize On**, **metronome On**, **count-in On**, and **Swing 50%**. Sequences inherit the project tempo until you assign a sequence tempo. Saved projects restore their own settings.

Press SEQ REC to arm, PLAY to run the sequence and STOP when finished. B3 cycles TC through 1/4, 1/8, 1/16, 1/32, 1/64, 1/128 and Off. SHIFT + B3 toggles record quantize. Choose a division and turn record quantize on to snap incoming hits. Changing the division leaves recorded notes in place.

Use SHIFT + Minus to undo an edit and SHIFT + Plus to redo it. For example, undo a strum to compare it with the original chord.

## 16 Levels and instruments

### 16 Levels
![Pitch mode presents the pad pitches and shows the active root and octave.](manual-images/levels.png)

### Performance modes
Select a sound pad, then press SHIFT + 16 LEVELS to enter the performance page. Repeat SHIFT + 16 LEVELS to cycle modes. Unshifted 16 LEVELS exits. In Pitch, K1 sets the key, K2 selects the scale, and K3 shifts the octave. Pad 4 is the root and the surrounding pads step through the selected scale. Choose Chromatic for one semitone per pad. At C and octave zero, Pad 4 plays the source at its original pitch. The same mapping applies to live MIDI output and newly recorded notes. Projects saved with a non-chromatic Pitch scale require a build that supports this setting. Velocity assigns progressively stronger strikes from Pad 1 to Pad 16. In Pitch and Velocity, One Shot plays the full sample and Pad Hold follows the played pad. Full Level fixes Pitch strike strength at maximum while Velocity mode still uses each pad’s assigned level. Ratchet plays repeats. Scales, Chords, Progressions, Patterns and Arpeggiator offer more playing layouts.

In Scales, K1 sets the key, K2 selects the scale, and K3 shifts the octave. Turn the wheel to step through scales or hold SHIFT and turn it to step through keys. Pad 1 plays the root.

### Scales, Chords and Patterns
The selectable scales are Chromatic, Major, Natural Minor, Harmonic Minor, Pentatonic Major, Pentatonic Minor, Dorian, Phrygian, Lydian, Mixolydian, Aeolian, Locrian, Blues, Flamenco, Gypsy, Hungarian Gypsy, Persian, Major Bebop and Whole Tone. Change the root to transpose the playing layout. Chromatic Pitch keeps the original semitone layout.

Chords plays a chord from one pad. Progressions maps a curated set of chords across the pads and supports strum. Patterns repeats a playing pattern while a pad is held. Use the current K1–K3 legend in each mode for root, scale, octave or pattern controls. Arm SEQ REC and start transport to capture the resulting notes.

### Chord shapes and pattern pads
Chords maps Pads 1–16 to MAJ, MIN, MAJ7, MIN7, SUS4, 6, DIM, AUG, 5TH, MIN8, MAJ8, SUS2, DIM7, DOM7, M/M7 and M7S4. The root control transposes the entire layout.

Patterns maps Pads 1–16 to 1/4, 1/8, 1/16, OFF, TRAP, SYNC, DBL, ALT, SPARSE, BACK, BOUNCE, FILL, ROLL, REV, SWING and BUSY. Hold a pad to repeat its rhythmic pattern and release it to stop. Start playback and arm SEQ REC to record the hit pattern into the current destination.

### Triplet Note Repeat controls
![With triplet Note Repeat active, the Main screen labels B1–B3 with triplet divisions.](manual-images/note-repeat-triplets.png)

### Note Repeat and triplets
Tap NOTE REPEAT to latch it. Tap again to turn it off. Hold NOTE REPEAT for momentary use. With Note Repeat active, hold a pad to repeat it. Rolls follow the transport and swing during playback. When recording, individual hits land on the repeat subdivision.

Press SHIFT + NOTE REPEAT to turn on triplet timing at the corresponding rate. B1–B3 select the displayed rates. Turn the wheel to cycle through straight and triplet rates from 1/8 to 1/64. A T next to the rate marks a triplet.

### Ratchet screen
![The Ratchet screen shows the selected triplet division and the number of hits assigned to each pad.](manual-images/ratchet.png)

### Ratchet with Note Repeat
When you open 16 Levels from Main, arm SEQ REC to record rolls to the selected sequence and pad. Open 16 Levels from the Arranger to record into the timeline.

In 16 Levels, cycle to Ratchet and enable Note Repeat. With the transport running, Pad 1 uses the selected repeat rate. Higher pads add faster subdivisions. A pad pressed mid-beat joins the shared grid, and rolls follow swing. Release the pad to stop adding hits. Recorded hits keep the same timing.

### Arpeggiator screen
![The Arpeggiator shows its root, scale, octave and selected rate.](manual-images/arpeggiator.png)

### Arpeggiator
Press SHIFT + 16 LEVELS until **Arpeggiator** appears. Hold several pads to cycle through their scale notes from low to high. K1 sets the root, K2 selects the scale, and K3 sets the octave. Turn the wheel to choose a straight or triplet rate.

Start playback to follow the transport and swing. Arm sequence recording to capture each arpeggio note on the grid. Release the pads to stop adding notes.

### Instrument browser
![The Instruments browser shows Sample Kit, Triad-3, and Phase FM, with descriptions and the controls for loading a selection.](manual-images/instrument-browser.png)

### Play and set instrument output
Instrument pads follow the key, scale and octave from 16 Levels > Scales even when that screen is closed. At the default octave, Pad 1 plays the root near middle C. Recording captures the notes you play, so changing the live key or scale afterwards leaves those notes in place.

Move the physical slider on Main or in the instrument editor to adjust the synth output. This changes the saved OUTPUT control for the current sequence and preserves the individual oscillator levels.

### Assign and record a synth
On Main, the grid or a MIDI Arranger track, press SHIFT + SAMPLE SELECT. Choose Sample Kit, Triad-3, Phase FM, Trappezoid, Trappezoid FM, XLand!, Morph, BrassLabMini, Windpipe, Cathedral, Room Keys or an installed instrument. Push the encoder or press B3 to load it onto the current sequence. Sample Kit plays that sequence’s assigned pads. For a synth or instrument, choose its sound in the preset browser or editor.

Turn the encoder to move through the editor and use K1, K2 and K3 to change the three controls on screen. B2 opens presets. Use the pads or 16 Levels to play, then record to the grid or Arranger with SEQ REC.

### Save and recall instrument presets

With an instrument editor open, hold SHIFT and press B3 to open User Instrument Presets. Press B2 SAVE AS, enter a name using the pads, and press B3 to save to the SD card. The preset includes the instrument, its edited parameters and the slider output level. Saving a name again creates a numbered copy.

To recall a preset, stop the transport, open User Instrument Presets from any instrument editor, select a name with the encoder, and push the encoder or press B3 LOAD. The preset selects its own instrument. Press B2 from the instrument editor to browse the factory bank. User presets are stored in SamplOS/Instrument Presets on the SD card. XLand! presets store the factory sound reference and the edited layer controls. Keep the XLand! library on the card to recall those presets.

### Trappezoid
Trappezoid and Trappezoid FM each have 42 factory presets. Press B2 in the editor to browse them. Try Southside Sub for a sustained bass, Blacktop Bell for a melody, Blue Hour Keys for chords or 808 Wire for a brighter bass that cuts through a mix. Play from the editor or switch to 16 Levels Pitch to perform and record.

Triad-3 and Phase FM each add 24 factory sounds across bass, lead, keys, pluck, bell, pad and motion categories. Both include sounds for trap and hip-hop. Try 808 Concrete, Tape Flute and Dusty Drawbar on Triad-3, or Warehouse 808, Milk Crate EP and Porch Chimes on Phase FM.

### Progressions screen
![Each slot shows the transposed chord. The top rows hold the matching inversions and dark slots are silent.](manual-images/progressions.png)

### Browse curated progressions
In Progressions, K2 selects from 16 genres. Turn the encoder or press minus or plus to browse. Hold SHIFT and turn the encoder to skip 16 entries. The header shows the name and position in that genre.

K1 sets the key and K3 sets the octave. Pads 1–8 play the listed chords. Pads 9–16 play inversions. Blank pads are silent. The fader spreads the strum and B1 changes its direction.

## Triad-3

### What Triad-3 can do
Triad-3 is a polyphonic synth for bass, keys, plucks, leads and pads. Each note blends three oscillators, then passes through a low-pass filter and a volume envelope. Three low-frequency oscillators (LFOs) can add vibrato, filter movement and tremolo.

### Load Triad-3 onto a sequence
Select the sequence you want to play from Main, the grid or an Arranger MIDI track. Press SHIFT + SAMPLE SELECT, turn the encoder to Triad-3 and push or press B3 (Load). Triad-3 opens with Amber Lead on a new assignment. Reopen Triad-3 on the same sequence to continue editing its current sound.

The synth belongs to the sequence. To switch that sequence back to its sample pads, choose Sample Kit in the instrument browser.

### Find and load a factory sound
From the editor, press B2 (Presets). Turn the encoder or press minus and plus to browse. Hold SHIFT with minus or plus to jump seven entries. The list shows each sound's category and marks the loaded preset.

Push or press B3 to load the highlighted preset. B1 returns without loading. In the editor, SHIFT + B2 loads the previous preset. Try Deep Current for bass, Glass Keys for keys, Amber Lead for leads and Slow Orbit for evolving pads.

### Play and edit a patch
Tap or hold pads to audition the current sound. Turn the encoder to move through 12 groups of three parameters. The three cards show what K1, K2 and K3 change. Turning a knob applies the change immediately. The traces at the top show the oscillator waves and levels.

B1 returns to the previous workspace. B3 goes back to the instrument browser. Loading a factory preset replaces the current patch settings, so save edits you want to keep first.

### Shape the three oscillators
Each oscillator has Wave, Level, Octave, Detune and Width. Choose Sine for a smooth tone, Triangle for a soft edge, Saw for a bright tone or Pulse for a hollow tone. Set Level to zero to mute one oscillator while you shape the others.

Octave shifts an oscillator from two octaves down to two up. Detune makes fine pitch changes in cents. Detune two layers slightly in opposite directions for a thicker sound. Width changes the shape of the Pulse wave.

### Set the volume envelope
Amp Attack sets how fast a note fades in. Amp Decay sets how fast it drops to the Sustain level. Sustain is the level while the pad stays held. Amp Release sets how long the sound takes to fade after you let go.

For a pluck, use a short attack, short decay, low sustain and short release. For a pad, try a slower attack, higher sustain and longer release.

### Shape the tone with the filter
Lower Cutoff for a darker tone. Raise Resonance to emphasize frequencies near the cutoff. Env Amount sets how much the filter envelope moves cutoff. The middle is neutral, with positive movement to the right and inverted movement to the left.

Filter Attack, Decay, Sustain and Release shape this movement over the note. For a bright initial snap, lower Cutoff, turn Env Amount above center and use a short filter attack and decay with low filter sustain.

### Add movement with the LFOs
LFO 1 moves pitch for vibrato. LFO 2 moves cutoff for a filter sweep. LFO 3 moves volume for tremolo. Each has Wave, Rate and Depth. Rate is the movement speed in Hz. Depth controls how far it moves. Raise Depth from zero to hear it.

Try a slow Triangle on LFO 2 with a little depth for a moving pad. Use small LFO 1 depth for subtle vibrato. Use Output to level-match the completed patch.

### Build a bass and a pad
For a bass, load Deep Current. Keep a low sine as the foundation and raise the second oscillator until the note is clear. Shorten Amp Release if notes run together. Close the filter slightly to soften the top end.

For a pad, load Slow Orbit. Increase Amp Attack and Release, then add a little slow filter modulation. Play a held chord and adjust Cutoff and Output until it blends with the arrangement.

### Play and record with 16 Levels
Leave the editor with B1. Use SHIFT + 16 LEVELS to open or cycle to Pitch. Use the on-screen root and octave controls, then play notes on the pads. Record into the sequence grid with SEQ REC and PLAY, or select a MIDI track in Arranger and record from the desired position.

STOP finishes the take. The note events stay editable in the piano roll and play back through the sequence's Triad-3 patch. Open the instrument again to change how those notes sound.

### Save your custom sound
Save the project after editing the patch and recording notes. The project stores the instrument assignment, preset and edited controls for each sequence. To start another sequence with the same setup, copy the sequence and edit the copy. To keep two sounds in a song, use separate sequences with different patches.

## Phase FM

### Load Phase FM and choose a preset
Select a sequence on Main, in the grid or on a MIDI Arranger track. Press SHIFT + SAMPLE SELECT. Highlight Phase FM, then push or press B3. Tap pads to audition the loaded sound.

Press B2 to browse presets. Turn the wheel and push or press B3 to load. Try Velvet EP for keys, FM Sub for bass, Chrome Bell for chimes, Orbit Pad for a pad or Edge Bass for a brighter bass.

### Navigate the editor
Turn the encoder to move through the 12 groups of controls. K1, K2 and K3 adjust the three fields on screen. Tap or hold pads as you edit. B1 returns to your workspace. B3 returns to the instrument browser. SHIFT + B2 loads the previous preset directly.

Save the project to keep your edits. Loading another preset replaces the patch on the current sequence.

### Choose the algorithm and carrier
The Carrier is the audible oscillator. CARRIER LEVEL sets its volume, OCTAVE sets its register, and DETUNE adjusts pitch in cents. MOD A and MOD B change the carrier's tone. Set both Index values to zero to hear the plain sine carrier.

In PARALLEL, both modulators feed the carrier directly. In STACKED, Mod B feeds Mod A, which feeds the carrier. Switch between them while repeating the same note to hear the routing change.

### Set Ratio, Index and Detune
Each modulator has a RATIO relative to the carrier. A 1:1 ratio gives a useful starting point for a simple tone. Try a fractional ratio for bell-like harmonics. INDEX sets how strongly that modulator shapes the tone. Raise it gradually for more harmonics.

Use MOD A or MOD B DETUNE for a small offset from the chosen ratio. In Stacked mode, bring up Mod A Index before adjusting Mod B.

### Shape the modulation with Env and Feedback
Each modulator's ENV control sets how much the filter envelope shapes its modulation strength. At zero, that modulator keeps a steady depth. Raise ENV and use a short Filter Decay with low Filter Sustain for a bright attack that settles as the note rings.

FEEDBACK adds edge to a modulator. Raise it in small amounts. VELOCITY DEPTH lets harder pad hits produce stronger modulation than softer hits.

### Adjust amp, filter and LFOs
Amp Attack, Decay, Sustain and Release shape the note's volume. Cutoff and Resonance shape the low-pass filter. Env Amount controls how much the filter envelope moves cutoff. Filter Attack, Decay, Sustain and Release also shape the modulator response when its ENV is raised.

The three LFOs control pitch, filter cutoff and volume. Use Rate for speed, Depth for amount and Wave for the movement shape. Output sets the patch level.

### Try a bell or bass variation
For a bell, load Chrome Bell. Lower Amp Sustain, leave some Release, and adjust one modulator's Ratio and Index while repeating a note. If the attack gets harsh, reduce Index or Feedback.

For a bass, load FM Sub. Keep the carrier low, reduce Mod B Index, and bring up Mod A Index until the bass has enough edge to hear alongside drums.

### Play, record and save
Leave the editor with B1 and use SHIFT + 16 LEVELS to select Pitch. Play the pads, then record with SEQ REC and PLAY in the grid or on a MIDI Arranger track. Press STOP when finished. The notes remain editable, and reopening the editor lets you change the patch they play.

Save the project to store Phase FM and its controls with the sequence.

## Morph wavetable synth

### Load and shape a wavetable sound

Press SHIFT + SAMPLE SELECT on Main, in a sequence grid, or on an Arranger MIDI track. Choose **Morph**, then push the encoder or press B3. Tap the pads to play. Press B2 to browse 200 factory presets. Turn the encoder to highlight a sound or hold SHIFT and press minus or plus to jump seven entries. Push the encoder or press B3 to load. Try Concrete 808 for a low bass, Ice Bell for sparse melodies, Fog Pad for a slow swell, or Carbon Motion for a shifting texture.

Turn the encoder to move through the parameter pages. K1–K3 change the three displayed parameters. The slider controls overall output. Each wavetable oscillator has scan position, level, octave, fine tune, unison voice count, and detune spread. The two waveform displays show the current table positions. Start with one unison voice per oscillator, then add voices and spread for thicker sounds.

Mix the sub oscillator and noise under the tables. Shape the note with the amplitude ADSR and use the resonant low-pass filter and its envelope for brightness and movement. LFO 1 controls pitch, LFO 2 controls filter cutoff, and LFO 3 scans both wavetables. Use mixer inserts for effects. Save your project to retain the sound.

### Shape an 808

Choose a Morph preset ending in 808. Start with Atlanta 808, Atlanta Long 808 for a tail of about 2.5 seconds, or Atlanta Burn 808 for the most saturation. These presets start with a kick-like pitch drop and settle into a tuned sub. The encoder selects three pages. Use Drive, Punch and Level on page one. Set Attack, Length and Release on page two. Use Octave, Fine and Output on page three. Factory 808 presets default to octave −2. Each new 808 note cuts the previous one on the same Arranger track or sequence. Hold a pad to hear the full decay or release it early for a shorter hit.

## BrassLabMini

### Play and shape brass

Press SHIFT + SAMPLE SELECT from Main, a sequence grid or a MIDI Arranger track. Choose BrassLabMini and push the encoder. Press B2 to browse 18 sampled presets. Choose Clean Trumpet, Clean Muted Trumpet, Clean Trombone, Clean French Horn, Clean Flugelhorn or Clean Tuba for dry brass. Try Room Tuba in the lower octaves, Brass Hit for short stabs and Alley Section for chords. Use SEQ REC to record the pads and the slider to set output level.

The encoder switches between two control pages. On page one, K1 Pressure controls intensity and brightness, K2 Humanize adds natural pitch and breath variation, and K3 Air adds breath noise. On page two, K1 Attack sets how quickly the note speaks, K2 Release sets how long it rings after pad-up, and K3 Color adjusts how much upper harmonic content comes through. BrassLabMini supports up to four simultaneous notes during playback.

## Windpipe

### Play and shape a flute

Hold SHIFT and press SAMPLE SELECT on Main, in a sequence grid or on a MIDI Arranger track. Choose Windpipe and push the encoder. Press B2 to choose from 84 presets. Hold SHIFT and press minus or plus to jump seven entries. Try Midnight Bamboo for a breathy trap melody, Alley Piccolo an octave up for a sharp hook, or Short Pocket with short notes for a staccato run. Try Bansuri Low, Shakuhachi Air, Dizi Membrane, Suling Mist, Ney Close and Quena Dawn for flute-inspired synth sounds. The bank also includes Bamboo Pan Flute, Irish Wood Flute, Boxwood Recorder, Tin Whistle Snap, French Flageolet and Sopilka Clear. Try Ghost Piccolo, Broken Membrane or Subway Flutter for more extreme textures. Record with SEQ REC. The slider sets output level.

Turn the encoder to move between the seven control pages. On page one, Air adds breath, Body adds fullness and Edge adds upper harmonics. On page two, Attack sets how quickly a note speaks, Release sets how long it rings and Sustain sets the level while held. On page three, Vibrato sets pitch movement, Vib Rate sets its speed and Scoop bends into the note. Below 0% the note rises into pitch. Above 0% it falls into pitch. On page four, Buzz adds upper partials, Flutter adds a fast pulse and Drone adds an octave below. On page five, LFO Rate sets the cycle speed, LFO Depth sets its intensity and LFO Target routes it to Air, Edge, Pitch or Level. Vibrato remains available while the second LFO runs. Set LFO Depth to zero to turn it off. Page six adds Bloom for brightness that opens over time, Drift for slow breath and pitch variation, and Double for a detuned companion. Page seven has Chiff for a breath transient, Reed for an evolving overtone and Swell for a gradual level rise. Try Afterhours Bamboo for trap, Tape Reed for hip-hop or Silk Duet for R&B.

## Cathedral

### Play and shape bells

Hold SHIFT and press SAMPLE SELECT on Main, in a sequence grid or on a MIDI Arranger track. Choose Cathedral and push the encoder. Press B2 to browse 32 presets. Start with Cathedral Toll for a deep church bell, Silver Handbell for a smaller strike, Tubular Strike for chimes, or Atlanta Glass for a trap melody. The bank also has bronze temple bells, sleigh bells, cowbells and singing bowls.

Turn the encoder to change pages. On page one, Profile chooses the bell body, Bright changes the upper partials, and Ring changes how long the metal resonates. On page two, Mallet changes strike hardness, Strike adds impact noise and Damp shortens the resonance. On page three, Spread changes the tuning of the upper partials, Hum adds the low tone and Shimmer adds movement to the ring. Harder pad strikes bring out more upper harmonics. The slider sets output level. Record with SEQ REC.

## Room Keys and installed instruments

### Room Keys
Open the instrument browser with SHIFT + SAMPLE SELECT, choose **Room Keys**, and push or press **B3**. The velocity-sensitive piano has three presets: **Room Piano**, **Soft Piano** and **Bright Piano**. Use the editor’s **Bright**, **Release** and **Output** controls to adjust tone, note tails and level. Use the pads, 16 Levels or external MIDI to play. Record with SEQ REC and save the project with the instrument assigned to its sequence.

### Room Keys in the instrument browser
![Room Keys appears with the built-in instruments and offers three velocity-sensitive piano voicings.](manual-images/room-keys.png)

### Native SDK instruments
In [Plugin Manager](#plugin-manager), choose the **Instruments** category to find compatible native SDK builds. Keep the full bundle in `VST2 Plugins` on the card and restart SamplOS after installing an instrument. Look for its name after the built-ins in the instrument browser. Select and load it onto the active sequence. The instrument’s editor exposes the controls provided by that plug-in. Keep the bundle on the card when reopening projects that reference it.

## XLand!

### XLand! preset browser
![XLand! factory presets with Full Strings highlighted.](manual-images/xland-browser.png)

### Load a factory preset
Extract the XLand! G2 library ZIP to the root of the SamplOS SD card. It creates `SamplOS/Instruments/XLand` with the instrument maps, audio and factory preset data. Keep that folder on the card when opening projects that use XLand!.

From Main, the sequence grid or a pattern track in the Arranger, hold **SHIFT** and press **Sample Select**. Select **XLand!** and push the encoder. In the preset list, turn the encoder to browse and push it or press **B3** to load. Wait for the four-part screen before playing. **B2** reopens the list. The 290 presets include split-keyboard sounds and layered multisamples such as Low End Theory, Rooftop Ensemble and Ice in the Glass. Presets preload their sample attacks in the background and stream longer tails from the SD card during playback. The instrument balances quiet factory presets automatically. XLand! uses SamplOS playback and mixing, so its effects and tone can differ from the original MPC plug-in.

### XLand! performance screen
![XLand! with four sample layers on the MPC Sample.](manual-images/xland-performance.png)

### Play and edit the four parts
Turn the encoder to select part A, B, C or D. **K1** adjusts level, **K2** adjusts pan, and **K3** adjusts tone for that part. The slider controls instrument output. Play from the pads or **16 Levels**, and record into the sequence or Arranger as with other instruments. The preset and part adjustments save with the project.

## Arranger

### Timeline and sections
![Intro and Verse markers identify sections above the clips. The yellow line shows the running playhead.](manual-images/arranger.png)

### Navigate the song
Open Arranger with SHIFT + Pad 12. Turn the encoder to move the edit cursor across bars. Hold SHIFT while turning to select another track. The top-right readout shows your bar, track number and type. Push the encoder to select the clip overlapping that bar and track.

### Build an arrangement from a beat
Start with a drum sequence on Main. Press **SHIFT + Pad 12** to enter Arranger. Stop playback, select a Mix or Drum row with **SHIFT + encoder**, and turn the encoder without SHIFT to cue bar 1. Press **B1 Add** to place the active sequence. The clip is a reference to the sequence, so its notes remain editable.

Cue the next open bar and add another sequence or copy a clip using **B3 Copy**. Add a bass or keys part on a separate Mix or Instrument row. Cue an empty spot and press **SEQ REC** to record the new part. Press **STOP** when done. For a vocal or guitar part, select a Mix or Audio row and use the recording walkthrough in **Recording and input setup**.

### Edit, listen, and finish a song
Turn the encoder to a clip and push to select it. Open a MIDI clip's note grid with **SEQ**. Use **K3** and **SHIFT + K3** to adjust a selected clip's edges. Use **K1** and **SHIFT + K1** for audio fades. Press **SHIFT + Pad 12** to return to Arranger after editing notes.

Use **SHIFT + PLAY** to listen from the edit cursor. Set a loop with **SHIFT + LOOP** for repeated edits. Label song sections with **SHIFT + Pad 5**. Open the track mixer with **SHIFT + MUTE** to set levels and add effects. Save from **SHIFT + Pad 16**, then **B3** in Projects. Stop in Arranger and press **SHIFT + B3**, then **B1 Stereo Mix** to export a stereo mix.

### Zoom and follow playback
Move the fader to change how many tracks are visible at once. Hold SHIFT and move the fader to zoom the timeline horizontally. Use a wide view for the song structure and a close view for edits.

K2 toggles Follow. Follow On scrolls with playback. Turn Follow off to keep the current area visible while you edit. SHIFT + K2 cycles the selected track color.

### Explode a drum track

Stop playback and highlight a drum track in Arranger. Press **SHIFT + Pad 13** to open the Cut tool, then **B3** to split the track’s drum clips. Each pad gets one track inside a folder, and each clip keeps its timing. For example, all kick parts played on the same pad appear on one track so you can delete individual clips and keep the others. Select any member of the folder and press **B2** in the Cut tool to collapse or expand it. The collapsed row shows clips from its child tracks even where the first track is empty. Expand the folder to edit the child clips. Each track has its own mixer channel and receives a copy of the source track’s inserts. Existing track automation stays on the original track. Explosion requires enough empty tracks and sequence slots.

### Choose a track type
New project tracks default to **Mix**. A Mix track can hold WAV clips, drum sequences and instrument sequences. To restrict a track, hold SHIFT and push the encoder, then choose Drum, Instrument or Audio. A type change is accepted only if it works with the clips already on the row.

Drum is for pad-based sequences. Instrument is for pitched sequences, such as a Triad-3 bassline. Both use editable MIDI clips. Audio holds WAV clips from the browser, recordings or bounces.

### Reorder tracks

Stop playback, highlight an Arranger track, and hold **SHIFT** while pushing the encoder. Press **B1** to move the track up one row or **B3** to move it down. Repeat as needed. Clips, track type, mixer settings, inserts, routing, sends, and automation move with the track. Push the encoder to leave track setup or press **STOP** to close it. **SHIFT + −** undoes a move.

Mute a track to stop its playback voices and insert processing. A muted track can still provide a detector signal if another effect uses it as a sidechain source. Deleting a clip stops its voices and keeps the sequence available for editing or reuse.

### Understand Automation and Flexer
Mixer and insert automation appear below the track they control. **IN** and **MSTR** are dedicated mixer automation rows after the regular tracks. Hold SHIFT and turn the encoder past track 32 to reach them. Their controls affect input and master output.

FLEXER is the separate performance lane after the regular tracks. It appears when Flexer has performance data and plays scratch gestures along with the arrangement.

### Place or open a MIDI clip
Choose a sequence before placing it. On a Mix, Drum or Instrument track, move to the start bar and press B1 (Add). The clip uses the active sequence and starts at the cursor.

If it overlaps a clip on that track, press B3 (Replace) to replace only the covered time. A shorter clip inserted in the middle leaves the original lead-in and tail where they were. B2 (Empty Track) places the new clip at the same time on an empty MIDI-capable track, when available. B1 cancels. Use SHIFT + Minus to undo placement.

Put the cursor over a MIDI clip and push the encoder to select the clip and make its sequence active. Press **SEQ** to edit its notes in the Drum Grid or Piano Roll. Use SHIFT + Pad 12 to return to the arrangement. Selecting an audio clip keeps the current sequence selected.

### Import a WAV at the playhead
On a Mix or Audio track in Arranger, press **SAMPLE SELECT** to open the sounds browser. Browse to a WAV or MP3 and push the encoder to place an audio clip at the playhead. When stopped, the edit cursor sets the position. Pad 8 auditions the original pitch and K3 sets preview volume. MP3 files up to fifteen minutes can be loaded onto pads or imported onto the Arranger. Arranger imports create a WAV in `SamplOS/Imported Audio` for streaming playback.

**SHIFT + SAMPLE SELECT** opens instruments on a Mix track. When importing from a Drum or Instrument track, the browser chooses an available Mix or Audio row.

### Select audio clips in a crowded bar

Move the cursor to the track and bar you want to edit, then push the encoder to select the first audio clip that touches that bar. Use **B1 PREV** and **B2 NEXT** to step through the clips in time order. The timeline shows the selected clip's position in that list. Push the encoder again to leave audio clip selection, or hold **SHIFT** and push the encoder to grab the selected clip for moving. Trim, copy and delete apply to the highlighted clip.

### Move, nudge, copy and delete clips
Push over a clip to select it. Press B2 to grab it, then turn the encoder to change bars or hold SHIFT and turn to move to a compatible track. Press B2 or push to drop. Minus and Plus nudge in smaller steps using TC, or 1/16 when TC is off.

To repeat a clip, select it, move the cursor to the destination bar and press B3 (Copy). When automation on the same track overlaps the clip, B3 opens **Copy Automation**. Turn the encoder to highlight a lane, then push it to toggle that lane. **B2** selects or clears all lanes. **B3** copies the clip with the checked lanes, or the clip alone if none are checked. **B1** cancels. The copy includes the portion of each selected lane that falls within the source clip. If a checked lane already has automation at the destination, uncheck that lane or cancel and choose another destination. This also works in Multi Select. The footer shows B3 Copy while a clip and one of its automation lanes are selected. Press ERASE or SHIFT + B1 to delete the selected clip. SHIFT + Minus and SHIFT + Plus undo and redo edits.

### Arranger selection screen
![Selected clips highlighted across tracks.](manual-images/arranger-multicopy.png)

### Edit multiple clips
In Arranger, press **SHIFT + PAD BANK** to enter Multi Select. Turn the encoder to move between bars, and hold **SHIFT** while turning it to move between tracks. Push the encoder to add or remove a clip from the selection. If clips share a bar, press **B2 Next Clip** to cycle through them before pushing the encoder.

Use **K1** for fade-in and **SHIFT + K1** for fade-out. The fade length scales with each clip's duration. Use **K3** to trim the end and **SHIFT + K3** to trim the start, within each clip's available source. Press **MUTE** to mute every selected clip. If all selected clips are muted, **MUTE** unmutes them.

Press **Minus** or **Plus** to nudge the group left or right by the same Time Correct step as a single clip. The clips keep their tracks and spacing. Press **ERASE** to delete the selection. **SHIFT + Minus** or **SHIFT + Plus** undoes or redoes the last edit for the whole group.

To copy the selection, move the cursor to the destination bar and press **B3 Copy**. The earliest selected clip starts at that bar, and the copies keep their original tracks and spacing. Pattern clips and audio clips can be copied together. If a destination is occupied on any of those tracks, the Arranger leaves the selection in place so you can pick a different bar. **SHIFT + Minus** undoes the whole copy. Press **B1 Back** to leave Multi Select.

### Trim or fade a clip
Select a clip. K3 moves its right edge and SHIFT + K3 moves its left edge. Use the clip edges to remove unwanted audio or shorten the playable part of a sequence clip. The source remains available for other edits.

K1 adjusts fade-in and SHIFT + K1 adjusts fade-out. Use short fades on audio edits for cleaner transitions. Check the cut in playback, especially where clips meet.

### Edit part of an audio clip

Stop transport, select an audio clip and hold SHIFT while pressing SAMPLE SELECT. Turn K1 and K3 to set the start and end of the selection. Hold SHIFT while turning either knob for single-frame adjustments. K2 zooms around the selection start and the encoder scrolls the view. If the start is off-screen, zoom brings it back into view. Hold SHIFT and push the encoder to cycle through Silence, Fade In, Fade Out, Reverse and Pitch. With Pitch selected, hold SHIFT and turn the encoder to set −24 to +24 semitones. Pitch keeps the selection the same length. Choose Gain and hold SHIFT while turning the encoder to adjust the whole clip up to +18 dB or down to mute. B2 previews the selection at that gain and B3 applies it without rewriting the WAV. B2 previews the pitched result or auditions the selection for the other tools. B3 writes an edited copy to the SD card and updates the selected clip. B1 returns to Arranger. SHIFT + Minus or Plus returns to Arranger and undoes or redoes the edit.

The edit keeps the same clip position, length, rate and fades. Other clips using the source WAV still play the original. Looped clips can use the Gain tool. Turn clip looping off to use the waveform tools. For long selections, preview a smaller part before applying the edit.

### Stretch or shrink an audio clip

Select an audio clip in the Arranger and press **SHIFT + Pad 15** to enter Stretch mode. Turn **K3** to move the right edge, or hold **SHIFT** while turning **K3** to move the left edge. The opposite edge stays in place. A shorter clip plays faster and higher. A longer clip plays slower and lower. Turn K3 to the center for the original playback speed. Press **SHIFT + Pad 15** again to return to Trim. The original WAV stays intact, and the clip's playback rate is saved with the project.

### Split a clip with Cut
Press SHIFT + Pad 13 to enter Cut. Select the track, turn the wheel to put the cut cursor inside the clip, then push. The split uses the cursor position. Press SHIFT + Pad 13 again to exit.

Audio halves keep their source WAV. MIDI halves use editable sequences. SamplOS creates those sequences or reuses matching ones. Use SHIFT + Minus to undo a split.

### Loop the arrangement
Press LOOP to toggle arrangement looping. Press SHIFT + LOOP to edit the range. Turn the wheel to set the highlighted Start or End bar, and press the wheel to switch between them. Both bars are included in playback. Press SHIFT + LOOP again to close the selectors.

PLAY starts at the loop's Start bar when looping is on, or at bar 1 when looping is off. SHIFT + PLAY starts from the edit cursor while stopped. STOP ends playback.

With the Arranger loop on, MIDI recording wraps at End and continues overdubbing the same clip. If you start recording outside the loop, the take starts at the loop’s Start bar. An audio take closes at End so its WAV stays aligned to the timeline, and playback continues looping.

### Insert, delete or move time across the Arranger

Stop transport and cue the first bar you want to edit. With no clip selected, press **SHIFT + B2** to open Arrange Section at that bar. The same shortcut works from Multi Select. For a named section, you can also open the marker dialog with **SHIFT + Pad 5**, then press **SHIFT + B3**.

Push the encoder or press **B2** to select a field, then turn the encoder to set its value. The range includes both the first and last bars.

- **Ripple Insert** adds that many empty bars before the first bar and shifts later material right.
- **Ripple Delete** removes the selected bars and shifts later material left to close the gap.
- **Duplicate and Insert** copies the range before the destination bar. **Move Section** removes the range and reinserts it at the destination. Enter the destination as it appears before the move and choose a bar outside the selected range and its ending boundary.

Press **B3** to review, then **B3** to confirm or **B1** to cancel. These edits affect all tracks, including audio and pattern clips, markers, automation, Flexer and Knob FX. Clips crossing an edit boundary are split and their source media stays available. The playback loop has its own range. Press **SHIFT + Minus** to undo, or **SHIFT + Plus** to redo, the entire edit.

### Loop one clip
Select a clip and press SHIFT + B2. Turn the encoder clockwise to enable clip looping or counterclockwise to disable it. Press SHIFT + B2 again to leave clip loop editing. With looping enabled, extend the right edge with K3 to repeat the source within the clip.

### Name song sections
Cue the start bar and press SHIFT + Pad 5. Type a section name with the pad keyboard and press B2 to save. For example, label bar 1 Intro and bar 9 Verse 1. Reopen the marker at its bar to change its name. B3 opens deletion confirmation for an existing marker.

### Record MIDI directly into Arranger
Choose a Mix, Drum or Instrument track and cue the take. Select a pad sound or assign an instrument to the active sequence. Press SEQ REC to arm recording and start playback from the cursor if stopped. Play the pads. Use 16 Levels Pitch for a bassline or melody. SHIFT + Pad 4 toggles count-in.

To layer a different instrument, finish the first take, stay in Arranger and press SHIFT + SAMPLE SELECT. Load another instrument or preset, cue the new take and press SEQ REC. SamplOS keeps the first clip's notes and sound and creates a new sequence and clip for the new sound. It uses the selected track if it is empty and accepts MIDI, or chooses another empty MIDI-capable track. Each part has its own mixer channel. If all compatible tracks are occupied, free a track before arming the new take.

The clip can grow across bars as you record. Press STOP to finish. To edit its notes, select the clip and press SHIFT + SEQ.

### Record a new part on the same track

Put the Arranger cursor on an empty square and press SEQ REC. The new clip starts there with a new sequence and an empty note grid. It copies the pad layout, inserts and instrument from the preceding sequence clip on that track. If there is no preceding clip, it uses the next sequence clip on that track or the current sequence on an empty track. If you pick a sequence manually before starting, the new clip copies that sequence’s kit and starts with an empty note grid. Ending the take without recording any notes removes the provisional clip and sequence.

Start on a square occupied by a sequence clip to record into that clip. It extends as you record past its end, up to the Arranger loop end when looping is enabled.

### Overdub with Note Repeat
To add eighth-note hi-hats to an eight-bar drum take, select its track and cue a point inside the clip. Press SEQ REC, set Note Repeat to 1/8, and hold the hi-hat pad through the bars you want to fill. The hits go into the existing sequence at the playhead, and your kick and snare stay in place. Press STOP to finish.

### Set up direct audio recording
Open the mixer with SHIFT + MUTE and select IN. Press SHIFT + B2 to open Input Source. Turn the encoder to choose a source, then press B3 or push the encoder to apply. Choose Rear Line 1/L + 2/R (Stereo) to keep both channels separate. For a mono instrument, choose Rear Line 1/L (Mono) or Rear Line 2/R (Mono) to copy that jack to both channels for centered recording and monitoring at neutral pan. Built-in Mic and USB-C from Computer are also available. K3 also changes the source directly. B3 toggles monitoring. SHIFT + B3 chooses REC WET to print the IN inserts or REC DRY to capture without printing them. Press B1 to return to Arranger.

Choose a Mix or Audio track and cue the start bar. With a Drum or Instrument track selected, the recorder uses the first Mix or Audio track, then checks for an empty row if every track has a restricted type. Choose the destination yourself to keep the take on the intended row.

### Capture an audio take on the timeline
During playback, press SAMPLE REC to start capturing input at the running playhead. Playback continues and the current screen stays open. From STOP, press SAMPLE REC to open Headphones Recommended. Press B3 or SAMPLE REC again to start from the Arranger cursor on the selected Audio or Mix track. With Count-In on, recording begins after four clicks. Press B1 to open lyrics in Read mode and wait at REC READY. Turn the encoder to cue, or press PLAY to rehearse, then press SAMPLE REC to start the take.

Press STOP or SAMPLE REC to finish. The WAV saves on the SD card and appears as an Audio clip at the take start. See Vocal recording and lyrics for monitoring, lead-in, keypad editing and recording with the lyrics open.

### Record and manage Flexer takes
From Arranger, press SHIFT + PAD FX. In Flexer, press SEQ REC, hold and release pattern pads, and move the effect fader if desired. Press SEQ REC again or STOP. Each pad hold creates a take on the purple FLEXER lane.

In Flexer's performance view, use Minus and Plus to select a take. Press SHIFT + B1, release SHIFT and press B1 to confirm deletion. B2 or B3 cancels.

### Navigate the FLEXER lane in Arranger
Return from Flexer with B1. Hold SHIFT and turn the encoder past IN and MSTR to select FLEXER. Turn or use Minus and Plus to browse its takes. ERASE removes the selected take. SHIFT + ERASE opens the prompt to clear all Flexer takes. Hold SHIFT and turn back to return to regular tracks.

See Flexer and rolling capture for source selection, custom scratch patterns and mix controls.

### Record Knob FX
Press KNOB FX and use SEQ REC to capture a performance on its own Arranger lane. See the Knob FX chapter for assignments, routing and editing takes.

### IN and MSTR on the timeline
![Input and master automation are under their own mixer rows.](manual-images/arranger-mix-automation.png)

### Record mixer moves
Open the Arranger Mixer with SHIFT + MUTE. Select a channel, press **SEQ REC**, and move the fader or **K1** for volume, **K2** for pan, **B2** for mute, or **B3** for solo. IN records volume, pan and mute. MSTR records its output volume. Press **STOP** to finish. Starting from the mixer records control moves without creating a MIDI clip.

Return to Arranger with **B1**. Select a bar inside the automation region and push the encoder. When several controls overlap, hold **SHIFT** and press **B2** to cycle regions. Push again to open the editor. Volume and pan interpolate between points. Mute and solo change at the recorded point.

### Capture insert automation
Open the Arranger Mixer with SHIFT + MUTE and select a track and insert. With the effect editor open, press SEQ REC and move the parameter during playback. STOP ends the take. Back in Arranger, cue the automation region on its source track and push to select it. Push again to open the Automation Editor.

### Mixer automation editor
![The volume curve with a selected point and fader controls.](manual-images/mixer-automation-editor.png)

### Edit an automation region
With the region selected in Arranger, K1 moves it and its points. K3 trims its end and SHIFT + K3 trims its start. SHIFT + B1 deletes the selected region.

Inside the editor, use the wheel or K2 to select a point. K1 moves it in time and SHIFT + K1 moves it in finer steps. The fader edits its value and SHIFT + fader makes a fine adjustment.

### Add or replace automation points
In the Automation Editor, push the encoder to add a point between the selected point and the next one. SHIFT + B3 deletes the selected point. K3 changes zoom. Use SEQ REC and move the fader to replace automation within the region during playback. From stopped, replacement starts at the region’s left edge. For mute or solo, the bottom half of the fader is Off and the top half is On. STOP ends the pass. B1 returns to Arranger.

### Mute, mix, bounce and export
Push the encoder on a pattern or audio clip to select it, then press **MUTE** to mute or unmute that clip. Muted clips appear dimmed with an M badge. With no clip selected, **MUTE** toggles the focused track. Use **SHIFT + Minus** to undo a mute edit. Saving the project keeps each clip’s mute state. SHIFT + MUTE opens the mixer for volume, pan, solo, inserts, routing and sends. In the mixer, SHIFT + B2 on a track opens the Bounce dialog with options to mute or remove the original track.

From Arranger, stop and press SHIFT + B3, then B1 Stereo Mix to render a stereo WAV and MP3 to Exported on the SD card. STOP cancels a render. Save the project to keep the editable arrangement.

## Song Mode

### Song Mode screen
![Three Song Mode entries with independent bar ranges and repeats.](manual-images/song-mode.png)

### Build a song from sequences
From the Arranger, press **SHIFT+SONG** (**SHIFT+Pad 12**) to open Song Mode. Press it again to return to the Arranger. The song list is saved with the project. Press **16 Levels** to play the active sound while the song runs. Press **16 Levels** again to return to your song list.

Press **B1** to open the sequence pad grid. Pad 1 is at the bottom left and Pad 16 is at the top right. Tap any lit pad to insert its sequence after the highlighted row. Press **BANK** or turn the wheel to browse banks A through H. Keep tapping to add more entries, then press **B1** to return to the list. Each new row starts at bar 1, ends at the sequence's last bar, and plays once. You can add the same sequence several times and set each row independently.

### Set the range and repeats

Turn the wheel to highlight a row. Turn **K1** for the start bar, **K2** for the end bar, and **K3** for the repeat count. The start and end bars are inclusive and refer to the source sequence. For precise adjustments, push the wheel to cycle through Start, End, Reps and row selection. Turn it while a column is highlighted to change that value one step at a time.

Press **PLAY** to play the list from the start at the project tempo. Song Mode highlights the playing row and stops after the last repeat. Press **STOP** to stop early.

### Remove a song entry

Highlight any row and press **ERASE** or **B2** to remove it. Removing a row leaves its source sequence and Arranger clips intact. Use **SHIFT+−** to undo or **SHIFT++** to redo.

### Convert a song

Press **B3** to open the conversion choices. **B2 Sequence** makes a new editable sequence and opens its grid. The source sequences must share the same kit or instrument settings and time signature. **B3 Arranger** appends editable pattern clips on free tracks after the existing timeline. Each repeat becomes its own clip. Both conversions leave the song list available for further edits.

## Knob FX

### Performance controls
![K1 applies Low-pass to pad A2. K2 and K3 apply Tape Delay and Plate Reverb to Master. The rings and percentages show the live amounts.](manual-images/knob-fx-performance.png)

### Pick an effect and destination
Press KNOB FX. Move K1, K2 or K3 to focus that knob, or push the encoder to cycle through them. Turn the encoder to choose an effect for the highlighted knob. Each knob has its own effect, destination and amount. Choose Off to disable that knob.

Press B3 **Pads** to open the routing grid for the highlighted knob. It shows 16 pads at a time and lights selected pads in teal on the screen and hardware. Tap a pad to add it and tap it again to remove it. Press **PAD BANK** or B3 **Next Bank** to cycle through A–H. You can select pads across banks. Hold SHIFT and tap a pad from the live panel to open the grid and toggle that pad in one step.

In the grid, move K1, K2 or K3 or push the encoder to choose which knob to route. Each knob has its own pad selection. Press B2 **Master** to route the knob to the full mix, or B1 **Done** to return to the live controls. An empty pad selection passes audio dry. Turn K1, K2 or K3 in the live panel to control its assigned effect.

### Edit effect parameters
Select an assigned knob and press B2 **Params**. Turn K1–K3 to edit the top row. Hold SHIFT for the lower row. B3 **Defaults** resets the controls. Press B1 **Live mix** or B2 **Done** to return to the performance controls. Save the project to keep your edits.

### Pad and master routing
Pad Knob FX runs after the pad inserts and before the Arranger track mix. Pads with identical knob assignments share a signal bus within each track. If a pad is selected for more than one knob, the effects run in K1, K2, K3 order. Master affects the summed output after the master inserts and Flexer.

### Effects
Delays include Stereo, Tape and Ping-Pong. Reverbs include Reverb, Room and Plate. For movement, try Ensemble, Multi-Chorus, Chorus, Phaser, Flanger or Tremolo. Low-pass removes highs, and High-pass removes lows.

### Knob FX parameter editor
![Press B2 Params on a built-in effect to open its parameter banks.](manual-images/knob-fx-params.png)

### Knob FX pad routing
![The routing grid shows which pads the selected knob affects.](manual-images/knob-fx-routing.png)

### Dynamics and color
Bus Compressor, Limiter, Pumper, Transient Shaper, Noise Gate and Soft Clipper shape dynamics. Pumper creates a tempo-synced ducking effect. Drive, Chewed Drive, Amp Sim and Auto IR add color. Auto IR blends two built-in cabinet responses based on input level.

### Vintage effects
Tape adds movement and coloration. Vinyl adds surface noise and pops. Bitcrusher reduces resolution. MPC 3000, MPC 60, SP-1200 and SP-1200 Ring are vintage-inspired treatments.

### Record a performance
Press KNOB FX, set the initial amounts for the assigned effects, then press SEQ REC. Playback and the take start at bar 1 beat 1, capturing the initial effects before you turn any knob. Move any of the assigned knobs during the take. Press SEQ REC again to end the take and keep playback going. STOP ends the take and stops transport.

### Recorded takes in Arranger
![The red Knob FX lane below the drum tracks shows two recorded takes.](manual-images/knob-fx-arranger.png)

### Play back your takes
Press KNOB FX again to close the panel. Live effects keep their mix and routing. During playback, recorded takes control their assigned knobs in the arrangement. Each take keeps the effect and destination used during recording. You can change your live setup for a new take and the earlier take still uses its original settings. Overlapping takes for different knobs can play together.

### Automation curve
![The editor shows the selected knob's curve. The white dot marks the point you're editing.](manual-images/knob-fx-automation.png)

### Edit automation
Hold SHIFT and turn the encoder past the last regular track to focus the Knob FX lane. Turn the encoder or use Minus and Plus to browse clips in timeline order. Push the encoder or press B2 to edit the selected clip. From the live Knob FX panel, press B2 **Takes** to open the editor. If B2 shows **Params**, hold SHIFT to reach **Takes**.

With a mouse or remote screen pointer, click a clip to select it or drag it horizontally to move it. In the editor, use Minus and Plus to select a clip, or click the arrows beside its name. Turn the encoder to step through points. K1 changes the selected point's amount and K2 moves it within the clip. Hold SHIFT and turn the encoder to move the whole clip. B1 returns to the Arranger lane or the live controls, depending on how you opened the editor.

### Delete, undo and save
On the Arranger lane, press ERASE or B3 to delete a clip. In the editor, B3 or SHIFT + ERASE deletes the clip. ERASE removes a point, or opens clip deletion if only one point remains. Press B1 to confirm or B3 to cancel. SHIFT + Minus undoes an edit and SHIFT + Plus redoes it. Save the project to preserve the assignments and takes.

## Vocal recording and lyrics

### 1. Connect and select the input
Open Arranger with SHIFT + Pad 12. Press SHIFT + MUTE to open its mixer.
Turn the encoder to IN. Press SHIFT + B2 for Input Source, or turn K3 on the
IN strip. Choose the rear line input that matches your cabling, Built-in Mic,
or USB-C from Computer. See Recording and input setup
for hookup and level checks for each source.

Plug in headphones before monitoring an open mic. For rear line input, connect an external microphone through a suitable preamp.

### The IN channel
![The IN strip shows the source and whether recording is wet or dry.](manual-images/input.png)

### 2. Monitor and set levels
On the IN strip, B3 turns monitoring on or off, and B2 toggles IN mute.
Speak or sing at your loudest expected level. Check the IN meter and listen
for clipping, noise, or the wrong source. If the source clips, lower the
level at the connected device first. K1 sets the IN level and K2 sets pan.
You can record with monitoring off. After STOP, IN effects remain audible only while monitoring is on. Turn B3 monitoring off to silence the live input.

### 3. Choose what goes into the WAV
With IN selected, use PAD FX to open input inserts. Turn to highlight a slot
and press the encoder to edit it. Use B1 to return to the insert list, then
B1 again to return to the IN strip.

On the IN strip, SHIFT + B3 switches REC WET and REC DRY. Wet prints the IN
inserts into the WAV. Dry leaves them out of the WAV even when you hear the
processed input through monitoring. Arranger track inserts affect playback.

### 4. Choose the vocal track and start bar
Press B1 on the mixer to return to Arranger. Hold SHIFT and turn the encoder
to choose a Mix or Audio track. Keep the track selected so the take lands there.
Turn the encoder without SHIFT to cue the start bar.

### 5. Open lyrics for a vocal take
With playback stopped, press SAMPLE REC from Arranger. At Headphones Recommended, press B1 to open
the lyrics in Read mode and get ready to record. B2 backs out of the prompt.

REC READY means the lyrics are open and the recorder is waiting. Press
SAMPLE REC again when you want the take to begin. B1 at the warning opens
the lyrics screen without starting the take.

### Headphones prompt
![The Headphones Recommended prompt.](manual-images/vocal-headphones.png)

### Ready to record
![REC READY appears beside the current bar. The strip above the words follows the playhead.](manual-images/vocal-ready.png)

### 6. Enter and edit your words
Use B2 to switch between Read and Edit. You can also open lyrics directly
from Arranger with SHIFT + Pad 9 to write before setting up a take.

In Edit, tap a blue letter pad repeatedly to cycle letters. Tap another
key, wait for the character to commit, or press the encoder to commit
before using the same key again. ERASE deletes the character to the left.

### Lyrics keypad
![Selected lyrics are highlighted. Pad 16 shows COPY, or PASTE while SHIFT is held.](manual-images/vocal-keys.png)

### Phone keypad layout
Pads 9, 10 and 11 type punctuation, ABC and DEF. Pads 5, 6 and 7 type GHI,
JKL and MNO. Pads 1, 2 and 3 type PQRS, TUV and WXYZ.

Pad 4 adds a space. Pad 8 starts a new line. Pad 12 deletes. Pads 13 and 14
move the text cursor left and right. Pad 15 changes case. Pad 16 copies
the highlighted text. SHIFT + Pad 16 pastes it at the cursor.

### Select, copy and paste lyrics
In Edit, turn the encoder to move the text cursor. Hold SHIFT and turn
to select a block. Release SHIFT and tap Pad 16 to copy the highlighted
words. Turn the encoder to the insertion point, then press SHIFT + Pad 16
to paste. You can copy across lines and paste the same block again.

Use B2 to return to Read for playhead cueing. In Read, the encoder cues by
bars and SHIFT + encoder scrolls the lyrics.

### 7. Rehearse and cue with lyrics open
Switch back to Read with B2. Turn the encoder to cue the playhead by whole
bars. Hold SHIFT and turn to scroll the words. Lyrics scroll independently
of the playhead.

PLAY starts the arrangement from the cue while lyrics are open. STOP ends a
rehearsal. Cueing is available before or between takes. Watch the bar and
beat readout and the playhead strip above the words.

### Give yourself a lead-in
With Count-In enabled, a stopped audio take starts after four clicks. For a
longer lead-in, cue the bar before your entry and press SAMPLE REC to capture
that extra bar. Trim the lead-in afterward.
You can also press PLAY from an earlier bar and press SAMPLE REC when the
playhead reaches the point where you want the WAV to begin.

### 8. Record, stop and take another pass
With the lyrics ready, press SAMPLE REC to start both the take and playback
from the cue. If the arrangement is already playing, the take begins at the
live playhead. REC shows that capture is active.

Press SAMPLE REC again or STOP to end the take. Wait for SAVING TAKE to
clear. Cue another bar and press SAMPLE REC to record another pass while
the lyrics stay open.

### Recording with lyrics
![The REC indicator confirms capture is active while the lyrics remain visible.](manual-images/vocal-recording.png)

### 9. Find the take and save the project
Press B1 to return from lyrics to the timeline. The new audio clip is
selected on the destination track. Play it back and check the beginning
and end. You can trim or fade the clip from Arranger.

The WAV is stored in SD Card / SamplOS / Recordings. Save the project via
SHIFT + Pad 16, then B3, to keep the clip placement and lyrics together.
Keep the recording WAVs with the project when moving or backing it up.

### If you get no sound or no clip
In the IN mixer, check K3 source, meter, B2 mute and B3 monitoring. For USB,
check the selected input and the IN meter.

If the take fails, confirm the SD card is available to the MPC and has
free space. Use a Mix or Audio track and check for REC before performing. If you
wanted printed effects, check REC WET and audition the IN inserts first.

## Mixers and routing

### Arranger mixer
![The arranger mixer has track and bus channels. The action strip follows the selected channel.](manual-images/mixer.png)

### Pad mixer and signal flow
MUTE outside Arranger opens the mixer for the current sequence. SampleKits and SmartKits use the Pad Mixer, with independent channels for all 128 pads (A1–H16). Turn the encoder to move across bank boundaries or press PAD BANK to jump to the next bank. The mixer shows eight channels at a time and labels them with their banks. Use K1 or the fader for volume, K2 for pan, B2 for mute and B3 for solo on the selected channel.

In the mute view, tapping a physical pad toggles its mute and SHIFT + pad toggles solo. To select a channel without changing its mute or solo, turn the encoder.

The Pad Mixer includes the Arranger Mixer’s built-in effects, including Pitch Correct, modulation, Tape, Amp Sim, Rotary Speaker, advanced delays, Multiband Comp, and the other utility, filter and dynamics effects. Each pad has independent settings.

Press PAD FX or push the encoder to open the selected pad's eight insert slots. In the insert list, turn the encoder to choose a slot, hold SHIFT and turn to choose an effect, or use +/− to select another pad across the banks. PAD BANK also changes the bank while in inserts. Push the encoder to edit the selected effect and use B1 to return to the insert list, then to the Pad Mixer.

Sample and mixer level controls use a logarithmic taper. On channels with gain above unity, 0 dB is three-quarters up the throw. The top gives about +6 dB, and the bottom silences the channel. Instrument output reaches 0 dB at the top.

With an instrument loaded, MUTE opens a single Instrument Mixer channel. Set channel volume with K1 or the fader. Press B2, PAD FX or push the encoder to open its eight inserts. This uses the same effect list and editor as the Arranger Mixer. Turn the encoder to select a slot, turn K3 to choose an effect, and push the encoder to open its controls. Use B1 to go back. Insert settings save with the project.

SampleKits and SmartKits run through Pad Mixer FX, then Arranger Track FX, then output. Instruments run through Instrument Mixer FX, then Arranger Track FX, then output.

On an insert, turn the encoder to select a parameter. Hold SHIFT while turning, or move the fader, to edit it. K1 and K2 offer quick Amount and Mix control. In EQ6 they set Frequency and Gain for the selected band. Use SHIFT + K2 for the EQ6 Mix. The Curve control follows Q on bands 1 and 6.

On a Pad Mixer Limiter, set Mix to 100% for a full ceiling on that pad. Lower Ceiling until the reduction readout moves when the pad plays. The Arranger and Master stages can change the level after the pad limiter.

The sound flows from pad inserts and pad mix to Arranger track inserts and mix, then to Master. Each Arranger track has its own settings. Pad settings belong to the source sequence.

### Routing and sends
![The routing view shows the track output and the four shared-effect send levels.](manual-images/routing.png)

### Follow the signal through the mixers
**MUTE** on Main opens the pad mixer for a Sample Kit or the instrument mixer for a synth. These controls belong to the source sequence. In Arranger, **SHIFT + MUTE** opens its track mixer. That mixer controls each track after the sequence's own mixer. Audio clips go directly into the Arranger track mixer. For example, change one snare on its pad channel, then change the whole drum part on its Arranger track.

From a track, the signal goes to the selected output, normally **Master**. Submixes group tracks, and returns blend shared effects from track sends. **IN** handles live input and **MSTR** is the final output. Use the channel meters along the path to see where a signal disappears or clips.

### Balance a song and use a shared effect
1. Open the Arranger Mixer and start playback. Turn the encoder to select the drum track. Set **K1** or the fader for volume and **K2** for pan. Press **B3 Solo** to hear it alone, then press B3 again to return to the mix. Use **B2 Mute** to audition the song without that track.
2. Balance the bass and vocal tracks against the drums. Check the Master meter with all solos cleared. If it clips, reduce contributing channel levels and check again.
3. For shared reverb, select **Return 1** and add Reverb to an insert. Set the return effect Mix to 100% wet. On each track that should use it, press **SHIFT + B3** for routing and turn **K1** to raise the **Return 1** send. K2, K3 and the fader control Returns 2, 3 and 4. Press B1 to go back. Leave the track output on Master to hear its dry sound alongside the return. Use the return level to adjust the shared reverb in the mix.

### Track mixer, buses and sends
In Arranger, press SHIFT + MUTE for the mixer. Use the wheel to select channels. K1 sets volume and K2 sets pan on regular tracks. B2 mutes and B3 solos.

Use SHIFT + B3 on a track to open routing. Choose Master, Sub 1–8, or USB 1–16 as the output. Use the four send levels to feed Return 1–4. Place shared reverb or delay on a return and blend it with the track sends.

### Bounce a track
Select an Arranger mixer track, stop playback, and press SHIFT + B2. Turn the encoder to move through tracks and push it to add or remove each track from the selection.

- **B2 Bounce & Mute Original** puts the WAV on an Audio track immediately below the source. The original stays editable, with its channel muted and inserts bypassed.
- **B3 Bounce & Remove Original** replaces the source track in place with an Audio track. It removes the original clips and their track automation after the bounce succeeds. Sequences used elsewhere remain available.
- **B1 Cancel** closes the dialog. Press STOP to cancel an in-progress bounce.

With multiple tracks selected, SamplOS prints their post-insert mix to one stereo Audio track. The selected tracks must have matching mixer outputs and sends. If the combined signal would clip, SamplOS reduces the whole bounce by the same amount and reports the trim. B2 uses an empty track and keeps the originals muted and editable. B3 replaces the first selected track with the WAV and clears the other selected tracks after the render succeeds. Multi-track bounce uses the full span of the selected tracks so clips outside the loop are included. Use Undo to restore the arrangement.

For a single track, when the Arranger loop is on, the bounce ends at or before the End marker, including effect tails. If you choose Remove Original, any clips beyond the bounce range are removed from the source track too. Use Undo to restore the previous arrangement.

### Leave the mixer or FX window

Press SAMPLE to go to Main or SHIFT + Pad 12 to return to Arranger.

### IN, Master and Flexer
![The IN channel exposes the input source and provides monitoring and wet or dry recording controls.](manual-images/input.png)

### Special mixer channels
IN controls live input level, pan, source, monitoring and input inserts. Master sets final output level. FLEXER has its own wet contribution to the master mix.

If the mixer sounds different from Arranger playback, check track mute and solo, pad inserts, insert wet/dry, submix outputs and the return levels before changing samples.

### Send a track to a DAW
Connect a USB-C data cable. In Arranger Mixer, choose an audio or MIDI track and press SHIFT + B3. Turn the encoder past SUB 8 to USB1–USB16.

DAW inputs 1–2 carry Master. USB1 appears as mono input 3, up through USB16 on input 18. The routing panel displays the mono input number. Host input names can vary by audio driver. Select separate mono inputs in your DAW. Tracks sharing one USB output are summed.

### Monitor USB tracks
USB sends the track's post-insert mix directly to the DAW. Monitor it through the DAW or switch its Output back to Master for local playback. Return sends still feed the onboard returns.

Live pad playing in Arranger and 16 Levels opened from Arranger follows the selected track's USB output. In Arranger Mixer, pads select tracks, and an external MIDI keyboard can audition the selected Drum, Instrument or Mix track through its USB output. Track mute and solo apply to the USB feeds.

## MotherDucky

### MotherDucky panel
![MotherDucky during a hit. The gold pad triggers the effect, the red pads are targets, and the meter shows gain reduction.](manual-images/mother-ducky.png)

### Set up a kick trigger
From Main, hold **SHIFT** and tap **Pad 5**. Tap the pad that should trigger the ducking, such as a kick. Then tap the pads you want to turn down when the kick hits, such as your bass or chords. Tap a target again to remove it. Use **Pad Bank** for targets in other banks. Press **B2** to pick a different trigger.

### Duck Arranger tracks from one trigger
Open the Arranger Mixer with **SHIFT + MUTE**, then press **SHIFT + Pad 5** to open MotherDucky in Tracks view. Press **B2** to pick a trigger, then tap the pad labeled with the kick track number. Tap each destination track you want the kick to duck. Use **Pad Bank** to switch between tracks 1–16 and 17–32, and tap a destination again to remove it.

Hold **SHIFT** and press **B2** to switch between Pads and Tracks. You can mix pad and track destinations, with one pad or track as the trigger. A track trigger follows the signal feeding that track's inserts, including both sequences and recorded audio. Track destinations are ducked after their inserts and before their output routing and sends.

### Set the depth and timing
Turn **K1** for depth, **K2** for attack, and **K3** for release. Depth controls how far the target drops. Attack controls how quickly it drops after a trigger. Release controls how quickly it returns. Watch the duck and the gain-reduction meter while the beat plays.

### Add Color or bypass
Hold **SHIFT** and turn **K3** to add saturation to the targets. At 0% the tone stays clean. Press **B3** to bypass ducking and Color, and **B1** to return. Save the project to keep the trigger, targets and controls.

## Inserts and effects

### Insert your first effect
In Arranger, open the mixer with **SHIFT + MUTE** and highlight the track. Press **PAD FX** or **SHIFT + B1** to open its insert list. Turn the encoder to an empty slot, then turn **K3** or hold **SHIFT** while turning the encoder to choose an effect. Push the encoder to open its editor. In the Instrument Mixer's slot list, **K3** chooses the effect. Use the on-screen labels for the current mixer.

Start playback so you can hear the result. Turn the encoder to select a parameter and adjust it with the fader or **SHIFT + encoder**. The on-screen knob labels show the available shortcuts. Press **B1** to go back to the slot list and add a second effect. The chain processes the slots in order from 1 through 8.

### Set how much effect you hear
**Mix** blends the original signal and the processed signal. At 0% you hear the dry signal. At 100% you hear the fully processed signal. **Amount**, Drive, Threshold and other parameters control what the effect does. For example, raise a Reverb's Mix to hear more room sound, then adjust Decay to change how long it lasts.

In the Arranger insert list, **SHIFT + K2** adjusts Mix for the selected slot. In an editor, follow the displayed label. EQ6 uses **SHIFT + K2** for Mix because K2 controls band gain. Pitch Correct also uses **SHIFT + K2** for Mix. Use **B3 Bypass** on a regular Arranger channel to compare the effect. On the IN editor, **B3** controls monitoring. Use **SHIFT + encoder push** there to bypass the insert.

### Reorder a chain and compare it
To hear why order matters, try **EQ6 → Compressor** on a vocal. Cutting bass in EQ6 first changes what reaches the compressor. Putting EQ6 after the compressor changes the tone after compression.

Stop playback, return to the insert list, and highlight the effect. Press **SHIFT + Minus** to move it earlier or **SHIFT + Plus** to move it later. In Arranger Inserts you can also press **B2 Move**, turn the encoder to position the insert, then press **B2** or push to leave Move mode. Resume playback at the same bar and compare. Save the project once the chain is set.

### Choose and edit inserts
On the selected track in the mixer, press PAD FX or SHIFT + B1, or push the encoder, to open inserts. Turn the wheel to choose a slot. Hold SHIFT while turning to select an effect. Push to open its editor. The knob legend names the selected parameter and any shifted alternatives.

Effects with a rack faceplate open full screen with live displays. Turn the wheel to select a parameter and use the slider to change it. On effects with dedicated encoder controls, K1–K3 also adjust parameters. The knobs, values and animations stay visible while you edit.

High Pass shows the live spectrum and cutoff marker. De-Esser adds a frequency marker and gain-reduction display. On the Arranger and Instrument insert editors, turn K3 to tune its detector. On Pad Inserts, select Frequency with the encoder and use the fader. The Limiter shows gain reduction and displays Ceiling in dB. Bitcrusher shows bit depth and effective sample rate in Hz. Pitch Correct shows the detected note, target note, cents of correction, and input and output levels. Multiband Comp shows input and gain reduction for Low, Low Mid, High Mid and High. The two upper bands compress independently and share the High threshold and ratio controls. The delay reels turn when audio passes and the reflection display shows repeat spacing and feedback. Spring Reverb uses an animated spring tank to show wet signal activity. Reverb uses a room display with animated reflections.

Each Pad and Arranger channel has eight slots. Turn the encoder past slot 4 to show slots 5–8. The red strip at the top follows playback while you work.

### Channel Presets browser
![The Channel Presets browser lists factory and SD card chains for the selected mixer channel.](manual-images/channel-presets.png)

### Save and recall channel presets
Select an Arranger Mixer track, IN, submix, return or master. Press SHIFT + SAMPLE SELECT to open Channel Presets. Turn the encoder to browse factory chains or presets saved on the SD card.

Press B3 and name the preset with the pad keypad, then press B3 again to save it in SamplOS / Mixer Presets. The preset stores all eight insert slots in order, including bypass, mix and parameter values.

Stop playback before recalling. Highlight a preset, push the encoder or press B2, then confirm with B2 to replace the selected channel’s eight slots. Channel faders, routing and automation stay with the project.

### MPC Sample community effects

Extract the entire effect bundle into `VST2 Plugins` at the root of the microSD card, with its `plugin.json` directly inside the bundle folder. Use the MPC Sample ARM64 build and keep the bundle’s resources together. SamplOS scans this folder when it starts. Try [Sample Mods](https://samplemods.com/)’ **Knob FX** category for effects that ship MPC Sample builds.

In Pad, Arranger Track or Master inserts, hold **SHIFT** and turn the encoder to find the effect after the built-ins. Push the encoder to edit it. The standard editor uses **K1–K3** for the effect’s first bank and **SHIFT + K1–K3** for the second. Use the **fader** for the insert’s wet/dry mix and **B3** for bypass. The Looper’s input and playback inserts offer the same editor. Projects and supported mixer presets keep the mapped insert settings. A performance insert can use the 16 pads and set their lights while its editor is open; for example, XYGrid matches the pad lights to its on-screen grid and glows the active pad yellow.

On the **KnobFX** page, turn the encoder to assign the installed effect to the selected performance knob. Use **B3 Pads** to route it to selected pads across banks or choose **B2 Master** from the routing page. The live knob controls the blend. Record that blend into a Knob FX take the same way you record a built-in effect. Use the available parameters offered by the editor for the selected effect.

### Move, copy, or paste an insert
Stop the transport and highlight a slot in the insert list. SHIFT + Minus moves it earlier and SHIFT + Plus moves it later. In Arranger Inserts, B2 enters Move mode. Turn the encoder to move the slot. Press B2, B1 or push the encoder to exit Move mode.

In the Arranger insert list, SHIFT + ERASE copies the highlighted insert. Navigate to another channel and highlight a destination slot. SHIFT + encoder push replaces that slot with the copy. The effect and settings travel with it. Reordering moves its automation; copying leaves automation on the original track.

### Insert presets
In a Pad Insert editor, turn K3 to choose a preset. In Arranger Inserts, open an effect and press SHIFT + B2 to step through presets. For Tape, hold SHIFT and turn K3. The preset name appears at the bottom right of every insert editor, below the controls.

EQ6 includes Vocal Clean, Bass Boost and Air. Compressor includes Vocal, Drum Bus, Bass and Parallel.

### Read the meters while editing
Use Mix to blend the effect and Bypass to compare it with the dry signal. The animated editor diagrams illustrate the selected effect and the Level bar follows the signal. The red playhead strip stays visible across mixer and insert pages.

### Effect catalog
Use EQ6, Tilt EQ, Low Pass and High Pass for tone. Use Compressor, Limiter, Gate, De-esser, Multiband and Transient Shaper for dynamics. Drive, Saturation, Bitcrusher and Tape Emulation add color.

Use Reverb for room ambience. For a metallic amp-tank tail, choose Spring Reverb in the Arranger or Instrument Mixer inserts. Adjust Decay, Mix, Tone and Spread with the wheel and slider or the current K1–K3 bank. Delay and Vocal Delay add repeats. Chorus, Flanger, Phaser, Tremolo, Pan and stereo-width tools add movement. Pitch Correct tracks a single pitched voice. The insert editor shows which types are offered for the chosen channel.

### Vocal delay
Vocal Delay can follow tempo or use a free delay time. Select a straight, triplet or dotted division, or a longer beat setting. Shape repeats with Feedback, Delay Ratio, HPF, Width, Feedback Damp, Resonance and Resonance Frequency.

Control wet/dry with Mix. Use a Return when several tracks should share the effect.

### Noise Suppressor
Add Noise Suppressor near the start of the Arranger Mixer IN chain, before Pitch Correct, compression, and ambience. Turn K1 (Suppress) up slowly while monitoring the mic. The live reduction meter estimates how much background sound is being reduced. K2 blends the result with the dry signal. SHIFT + B2 cycles Light Room, Vocal Clean, Fan Noise, and Deep Clean.

Start with Vocal Clean and check quiet words and consonants as you adjust. The effect is designed for steady background sound such as fan noise or hiss. It works best when the voice is louder than the room.

### Pitch Correct
K1 sets the key, K2 sets retune speed, and K3 sets formant. Hold SHIFT and turn K1 for any of the 19 scales from 16 Levels, K2 for mix, or K3 for strength. The rack shows the current key and scale, and the meter shows the detected note, target note, and correction in cents. SHIFT + B2 cycles presets. Hard Tune uses the fastest retune setting.

To estimate the song key, play the backing track for a few seconds before singing, open the Pitch Correct insert, and press B2 Auto Key. It checks up to eight seconds of the recent master mix and sets the key and major or minor scale when it finds a match. If it reports no clear key, play a section with more chords and try again, or choose the key and scale by hand.

Center K3 for Live mode. Moving K3 off center adds formant processing and latency. Give the detector one voice at a time. On IN, B3 toggles monitoring. Hold SHIFT and push the encoder in the IN insert editor to bypass or re-enable the effect. On other Arranger channels, press B3 to bypass or re-enable it. Use REC WET on IN to print the effect into your recording.

### Tape Emulation
![Tape Emulation shows the reels, current tape speed, Drive, Mix and Wow / Wobble.](manual-images/tape.png)

### Tape and automation
Tape Emulation adds tape color, wobble, flutter and crackle. Its reels animate in the editor. Use its controls to set the amount and wet/dry blend.

For insert automation, select the parameter in its editor. Use the displayed arm and transport controls to capture movement. Then select the resulting automation region under the track to edit its points.

### Open the new mixer effects
Open the Arranger Mixer with SHIFT + MUTE. Select IN for a live instrument, or choose the track, submix, return or master you want to process. Open its inserts with PAD FX or SHIFT + B1. Select an empty slot, hold SHIFT and turn the encoder to pick an effect, then push to open it.

The top strip shows the current K1–K3 assignments. Turn the encoder to move through parameters and reveal the next bank. Press SHIFT + B2 to cycle factory presets. In the Arranger insert list, use SHIFT + B3 to toggle bypass on the highlighted slot. In an open insert editor, use B3 on a track or bus. On IN, B3 controls monitoring and SHIFT + encoder push toggles bypass. Save the project to keep the settings and automation.

### Amp Sim for live guitar editor
![Amp Sim shows the selected cabinet, Drive and Mix controls, and the output meter.](manual-images/amp-sim.png)

### Amp Sim for live guitar
Choose IN, select the correct input source, and enable input monitoring before opening the insert. On the first bank, use Drive for breakup, Mix for the dry/effected blend, and Cab to choose Tweed 1x12, Silver 2x12, Red Stack 4x12 or Rust 2x10. The red frame follows the selected cabinet.

The second bank has Tone for the cabinet cutoff, Presence for upper-mid definition, and Output for level matching. Try Silver Clean for less breakup or Red Stack for more drive. Choose REC WET from the IN mixer to print the effect into a recording, or REC DRY to keep a dry take.

### Rotary Speaker editor
![The cabinet's horn and drum rotate inside the artwork while the effect processes.](manual-images/rotary-speaker.png)

### Rotary Speaker
Speed sets the horn rate in Hz. The drum turns slower and both ease into speed changes. Mix blends with the original signal, and Depth changes the strength of the movement. On the second bank, Width spreads the left and right motion and Balance moves the emphasis between horn and drum.

Try Slow Cab for chords and Fast Cab for an organ lead. Alternate between them or automate Speed to hear the cabinet accelerate and slow down.

### Utility
Trim changes gain from -24 to +24 dB and Mix blends the original and processed signals. Polarity inverts Left, Right or Both channels. On the second bank, turn Mono to 100% to sum left and right. Mid/Side controls the balance between the center and the stereo difference. Its center position preserves the original balance. Use Unity as a quick reset.

### Expander
Threshold sets the level below which the signal gets quieter. Increase Ratio to reduce more room sound between notes. Attack sets how fast the signal opens when it gets louder. Release sets how quickly low-level sounds are pushed back down. Start with Gentle for a less obvious effect or Drum Clean for a more defined gate-like response.

### Sidechain Comp editor
![Sidechain Comp shows input and reduction meters alongside Threshold, Mix and the trigger track.](manual-images/sidechain-comp.png)

### Sidechain Comp
Put the insert on the channel you want to duck. Set Source to the Arranger track that should trigger it, such as a kick on Track 1. Lower Threshold until the key signal drives the effect, then set Ratio and Mix. Shorten Attack for a faster dip. Lengthen Release for a longer swell. The key can be any of the 32 Arranger tracks.

### Notch, Band Pass and Auto Filter
Notch removes a narrow band around Frequency. Use Q to narrow the cut and try Low Hum on a problem tone. Band Pass keeps the region around Frequency. Try Telephone for a focused midrange. Auto Filter sweeps a resonant low-pass filter. Set Frequency, Q, LFO Rate, and LFO Depth. Start with Slow Sweep for pads. Use Mix to blend in dry signal.

### Ring Mod
Frequency sets the carrier in Hz. Mix controls how much metallic sideband sound you hear. Stereo Phase offsets the carrier between channels. Try Low Metal on percussion or Bell on a sustained note.

### Vibrato and Doubler
Vibrato modulates pitch with Depth and Rate. Set Stereo to spread the movement across the left and right channels. Start at low Depth for a subtle sway.

Doubler creates an extra, slightly delayed copy. Spread changes the delay, Detune sets pitch variation, and Width adjusts the stereo movement. Try Vocal Double and use Mix to keep the original audible.

### Pitch Shifter and Harmonizer
Pitch Shifter transposes the incoming signal up or down by up to two octaves. Set Semitones, then use Window to trade response time against smoothness. Mix at 100% for the shifted signal alone, or blend it with the dry input.

Harmonizer adds two fixed-interval voices relative to the incoming pitch. Set Voice 1 and Voice 2 in semitones, Blend the voices, and use Width to spread them. Mix controls how much of the original remains. Try Third + Fifth on a single-note line and change the third for the project key.

### Beat Repeat
Let the effect hear some audio while Hold reads Live. Choose a note Division for the capture length. Switch Hold on to loop the recent audio, then return to Live to release it. Gate shortens the audible portion of each repeat. Use Mix for parallel repeats, or record Hold changes as insert automation in the Arranger.

### Volume Shaper editor
![Volume Shaper shows input and output meters, Depth, Mix and the tempo division.](manual-images/volume-shaper.png)

### Volume Shaper
Depth sets how far the level falls. Division follows the project BPM. Curve changes the shape of the recovery and Phase shifts where the dip lands within each cycle. Try Quarter Pump for a steady swell or Eighth Pulse for a faster rhythm.

### Ping-Pong Delay editor
![Ping-Pong Delay shows the delay time, Mix, Feedback, and its input and echo display.](manual-images/ping-pong-delay.png)

### Ping-Pong Delay
With Sync on, Time selects a note division. With Sync off, Time is in milliseconds. The first echo starts on the left and feedback alternates between channels. Use Feedback to set the number of echoes, Ratio to offset the right-channel time, and Width for stereo separation. HPF removes low end. Damp darkens later repeats. Reso and Reso Freq add emphasis to the tail.

### Convolution reverb
Choose Box, Studio, Chamber or Hall for a built-in stereo impulse response. Set Mix for the amount, Predelay to separate the reverb from the attack, Damp to darken the reflections, and Width to change the stereo spread. Use it on a return when several tracks should share the same space. The four built-in responses are available without extra files.

## Flexer and rolling capture

### Flexer
![Flexer shows the performance patterns, source mode and bypass state.](manual-images/flexer.png)

### Open Flexer and play a pattern
From Arranger, press SHIFT + PAD FX. Hold a pad to play its pattern and release to stop. PAD BANK cycles through Flexer banks A–H. A–D contain factory patterns. E–H are user banks with empty slots in a new project. The header shows the bank, source, bypass and quantization states.

### Switch between Master and Sample
MASTER scratches the running mix. Press PLAY to feed the mix, then hold a Flexer pad. Press B3 (Source) on the performance screen to switch to SAMPLE. SAMPLE scratches the sound loaded on the pad you selected before opening Flexer. Press B3 again to switch back to MASTER.

### Select or replace the scratch sample
Load a WAV onto a pad with SAMPLE SELECT. On Main, tap that loaded pad. Return to Arranger with SHIFT + Pad 12 and reopen Flexer with SHIFT + PAD FX. If Flexer already shows SAMPLE, press B3 once to return to MASTER. Press B3 from MASTER to capture the selected loaded pad as the source.

The header changes to SAMPLE P followed by the source pad number. If it stays on MASTER, check that the selected pad contains audio. The pads inside Flexer choose patterns. To replace the scratch source, select another loaded pad outside Flexer and enter SAMPLE mode again.

### Create a custom pattern
1. Press PAD BANK until you reach a user bank (E–H). Tap the pad you want to edit.
2. Press SHIFT + B2 to open the pattern editor. Check the bank and pad shown next to EDIT. Press B2 (Init) to initialize an empty slot. This starts the platter at zero with all fader steps open.
3. Use the wheel or K1 to select one of the 16 steps. B1 switches between the Platter and Fader lanes. The ring marks the selected step on the active lane.

### Program the platter and fader
In PLATTER, turn K2 left for reverse, near the middle for near-zero speed, or right for forward. The farther from the middle, the faster the scratch moves. B3 (Clear) sets the selected platter point to exactly zero.

In FADER, K2 left closes the gate and right opens it. B3 closes the selected fader step. The upper graph shows platter motion and the lower graph shows gate cuts. The 16-step pattern spans four beats and repeats while held.

### Try a forward-and-back scratch
On an initialized pad, set platter steps 1–4 forward, 5–8 reverse, 9–12 forward and 13–16 reverse. On the Fader lane, leave most steps open and clear steps 4, 8, 12 and 16 for cuts. Hold the pad to audition the pattern. Tap a different pad to select and edit that slot.

Press SHIFT + B2 again to return to the performance screen. Edits apply as you make them. Save the project to keep the pattern.

### Copy a pattern to another pad
On Flexer’s performance screen, tap the source pad and press SHIFT + ERASE. Use PAD BANK to choose the destination bank, then tap the destination pad. Press B1 to confirm the copy and overwrite that pattern slot. Press B3 to cancel. Copying a factory pattern to E–H gives you a starting point for edits.

### Set quantize, bypass and amount
On the performance screen, push the wheel to toggle Flexer Quantize. While playback runs, QUANT ON queues a held pad for the next beat. Hold through that beat to hear it. QUANT OFF starts the pattern as soon as you press the pad.

B2 toggles bypass. The physical fader sets the live wet/dry amount, including while editing a pattern. For an overall level trim, use the separate FLEXER fader beside IN in Arranger Mixer.

### Record and manage a Flexer take
Press SEQ REC in Flexer to start recording. Playback starts if stopped. Hold and release pattern pads to create takes on the purple FLEXER lane. Fader moves are recorded as well. Press SEQ REC again to finish or STOP to end playback and recording.

Use minus and plus on Flexer’s performance screen to select a take. Press SHIFT + B1 to open the delete confirmation. Release SHIFT and press B1 to delete, or B2/B3 to cancel. B1 on the performance screen returns to Arranger.

### Save or troubleshoot a scratch performance
Save the project after editing patterns or recording takes. The project saves patterns, recorded takes, quantization, bypass, wet amount, mixer level and the active scratch source. Keep the selected sample file available when reopening the project.

If you hear no scratch, check ACTIVE and raise the fader and FLEXER mixer level. Try a populated pad, open a Fader step and set a nonzero Platter point. In MASTER, make sure audio is playing. In SAMPLE, check the source shown in the header.

### Rolling capture destinations
![The confirmed pad destinations are highlighted before existing sounds are replaced.](manual-images/rolling.png)

### Resample the stereo output
Rolling Capture turns the last 20 seconds of SamplOS output into a sample. Use it to print a synth phrase, a pad performance with effects, a Flexer scratch, or a section of your beat.

Play the part you want, then press SHIFT + Pad 11 as soon as it ends. The shortcut freezes the audio leading up to that press. It includes audible effects and anything else in the stereo mix, so mute unrelated tracks or turn off the metronome first if you want a clean take.

### Save the resample to pads
Tap one or more pads to select destinations. Use PAD BANK to reach another bank. Press B1 to cancel or B2 to assign. If a destination already has a sound, press B2 again to confirm the overwrite or B3 to return to pad selection.

SamplOS saves a stereo WAV in SamplOS/Recordings and assigns it to the selected pads. Audition a destination pad and use Sample Edit > Trim to remove any extra audio before or after the phrase.

### Choose the right recording workflow
Use Rolling Capture for the recent stereo mix and a new pad sample. Use Arranger track bounce to render one track and choose whether to mute or replace the original. Use Sample Record with an audio track selected to record your chosen input into the Arranger.

## Save, open and export

### Project browser

![The project browser lets you preview, save and open projects from the SD card.](manual-images/projects.png)

### Save your work
Save projects from the Projects screen. Open it with B2 from Main, or SHIFT + Pad 16 from another workspace. In 16 Levels, B1 returns to the previous screen. In Progressions, B1 changes the strum direction and SHIFT + B1 goes back.

SHIFT + Pad 16 opens Projects. B1 returns to the previous screen. B3 saves to the highlighted project, or to the open project when a folder is highlighted. Press B3 again to confirm an overwrite. The progress bar shows the project write and preview render. Wait for the save result before leaving Projects. SHIFT + B3 opens Save As. Enter a name with the pad keyboard and press B3 to save or B1 to go back. SHIFT + B3 displays name presets in the name editor.

Save before returning to stock or shutting down. Keep the sample files and recordings at their project paths so they can be found on reopen. Projects saved with the new LFO or collected-media settings require a build that supports those settings.

### Recover unsaved work

SamplOS checks for changed work about every 30 seconds while playback and recording are stopped. It writes a separate recovery snapshot on the SD card. To finish recording or exporting, stop and wait for the operation to complete before the next recovery check.

If a snapshot is available at startup, press **B1 Recover** to open it as an unsaved project, or **B3 Discard** to remove it. Save the recovered project from Projects. The recovery snapshot is separate from your last named save.

### Open and preview safely
Choosing another project or confirming a new project brings up a warning if the current project has unsaved changes. Choose **B1 Save & Continue** to save the current project before switching. If it has no saved file, finish naming and saving it first. Choose **B2 Discard** to switch without saving the current changes, or **B3 Cancel** to keep working in the current project. Opening a saved project also requires confirmation when the current project is clean.

A saved Arranger preview captures up to 30 seconds from the same master mix used for export. Main Volume controls listening level when you audition it. Press STOP during preview rendering to skip that step after the project is saved. Save the project again to refresh an older preview.

Turn the wheel to highlight a project. Automatic project preview starts off. Use K1 to enable it as you browse or tap a pad to audition the highlighted project. K3 sets preview level in both browsers, and Main Volume controls the listening level. Push or B2 opens the confirmation. Press B2 again to replace the current project or B1 to cancel.

Project files keep the arrangement, samples and markers, instrument settings, mix and effects, lyrics and performance settings. SHIFT + B2 opens the New Project prompt. Press B2 to create an empty project or B1 to go back. After creation, SamplOS returns to Main and shows **New project created**. Press B1 to dismiss the confirmation. A new project starts with empty insert chains on the Pad Mixer, IN, Arranger tracks, submixes, returns and master. Recall a Channel Preset to set up several inserts at once. To delete the highlighted project, press ERASE, then B2 to confirm or B1 to go back.

### Name entry
![Project names use the phone-style pad keyboard with the controls shown beside the letters.](manual-images/name-project.png)

### Collect All and Save

Stop playback and recording. Open Projects and press **SHIFT + B1 Collect**. SamplOS creates a new **Collected** folder under Projects with an editable project and its media. Copy the whole folder to the other card, then open the .osampl file inside it.

Collection includes pad samples and layers, Arranger audio and recordings, Flexer scratch audio, and the imported keygroup programs and WAVs used by the project. Install any required plug-ins and their own content on the destination card. Collection leaves the open session and its original project file in place.

### Export a finished mix
Stop on Arranger and press SHIFT + B3, then B1 Stereo Mix. SamplOS renders a stereo WAV and a 320 kbps MP3 to Exported at the SD root. The saved project name becomes the base filename. Exports with the same name get numbered.

STOP cancels export in progress. Play the exported file from the computer to check the mix before publishing.

### Arranger export menu
![The Arranger export menu offers Stereo Mix and Aligned Tracks.](manual-images/arranger-export.png)

### Export aligned track WAVs
Stop in Arranger, press **SHIFT + B3**, then choose **B2 Aligned Tracks**. SamplOS writes a numbered folder under **Exported** containing stereo 32-bit float WAVs for tracks with clips, shared effect returns with inserts, and a **Stereo Reference** mix. Drop the files at the same start position in your DAW. They all start at Arranger bar 1, retain any leading silence, and end at the same frame.

Track files include track inserts and automation and follow Arranger mute and solo. They are captured before submix and master processing. Shared returns are separate files, and the Stereo Reference includes submix and master processing. Use the reference for comparison when importing the individual files. Press **STOP** to cancel.

## Looper

### Record a loop
Hold LOOP for about a second to open the Looper. Before the first take, use K2 to choose the length in bars and K3 to choose the input. B2 toggles hardware-input monitoring. Press SAMPLE REC to record. If count-in is enabled, play on the first beat after the count. A completed take plays back automatically.

### Play along with the Arranger
Cue the Arranger cursor where you want the loop to begin. In the Looper, press SHIFT + B2 until **ARRANGER ON** appears, then press SAMPLE REC. The backing and the take start together after the count-in if it is enabled. The take keeps its original Arranger start position for export.

### Looper monitoring screen
![The Looper is ready to record the active instrument while monitoring the Arranger.](manual-images/looper.png)

### Resample and overdub instruments
With an instrument selected, turn K3 to **RESAMPLE ACTIVE INSTRUMENT** before recording. Play the pads and press SAMPLE REC to start the take. The Looper captures the instrument you play before its mixer inserts. The Looper input rack can print effects into the take.

When the take finishes, press B1 to leave the Looper and select another instrument. Hold LOOP to return, then press SAMPLE REC to queue an overdub for the next loop boundary. K1 enables automatic overdub. SHIFT + Minus undoes the last overdub.

### Export a loop
After recording a complete loop, press STOP, then press SHIFT + B3. Choose **Arranger** to place the WAV on an audio track. When you recorded with Arranger backing, the clip starts at the original take position. The clip contains the Looper recording, and the arrangement remains on its own tracks. The export menu can also save a WAV to the SD card or load a short loop onto a pad.

## Settings and SD Card Access

### Settings
![The top of Settings shows performance toggles, SD Card Access and the USB display sharing option.](manual-images/settings.png)

### Large Text settings
![The Text Size setting shows Large selected, with bigger labels and brighter text.](manual-images/text-size-large.png)

### Text Size
Hold SHIFT and press Pad 8 to open Settings. Scroll to Text Size and press B2 or push the encoder to switch between Standard and Large. Large uses bigger text and higher contrast in dense readouts. Look for the button or knob ID below its action. Hold SHIFT to bring alternate commands into the main row. Large is the default. SamplOS saves your choice on the SD card. The on-board manual uses a consistent reading size in both modes. Turn the encoder or press B2 and B3 to move through continuation pages. On an illustrated page, push the encoder to fit the whole image to the screen. Press B1 or push again to return.

### Find the settings
Press SHIFT + Pad 8. Turn the wheel or use minus and plus to move. B2 or push changes a setting or opens its page. Count-in, metronome, Record Quantize and Full Level update immediately. B1 goes back.

### Open the built-in manual
Press SHIFT + Pad 8, select **User Manual**, then press B2 or push the wheel. The first chapter is the Feature Index. Push to open it, then turn the wheel or use B2 and B3 to browse the feature groups. B1 returns to Contents, where you can choose the chapter named in the index. On an illustrated page, push to zoom in and press B1 or push again to return.

### Open Generate Sample
Choose **Generate Sample** in Settings to create an offline one-shot. The AI Sample Generation section in Samples and browsing covers the optional AI pack and prompt controls.

### Find About and the build version
In Settings, scroll past Generate Sample. Select About and press B2 or push the encoder to see the SamplOS version, the VigoBeatz logo and the website. Press B1 to return to Settings.

### Power dialog
![Use B2 to return to stock or B3 to shut down. B1 closes the dialog.](manual-images/power.png)

### Before leaving SamplOS
Stop recording and playback, save the project, and wait for saving or exporting to finish. If the card is shared with a computer, eject the SD drive on the computer first. On the MPC, press B2 in SD Card Access to return the card.

### Shut down the MPC
Briefly press the physical Power button, then press B3 Shut Down. Wait for the MPC to turn off before removing the SD card. If you need to save something first, press B1 Cancel to return to SamplOS.

### Return to the stock OS
Briefly press Power, then press B2 Stock. The MPC returns to Akai's stock app without turning off. You can also open Settings with SHIFT + Pad 8, press B3 Stock, then press B3 Return at the confirmation. B1 cancels.

If the MPC says to return the card or wait for a task, cancel the dialog, finish that step, then try again.

### Plugin Manager

Connect the MPC Sample with a USB-C data cable and enable USB networking. On your computer, share its internet connection to the MPC USB Ethernet interface. On macOS, choose **System Settings → General → Sharing → Internet Sharing**, share from the connection that has internet access, and select the MPC’s USB Ethernet interface under **To devices using**. On Windows, enable **Internet Connection Sharing** on the computer’s internet adapter and select the MPC USB Ethernet adapter. Leave the SD card mounted on the MPC.

On the MPC, hold **SHIFT** and press **Pad 8** to open Settings. Choose **Plugin Manager** and press **B2 Scan**. Use **B3 Type** to switch among Knob FX + Inserts, Instruments, and Other Plug-ins. Turn the encoder to browse and push it to open the plug-in’s overview. The **Knob FX** and **Mixer Insert** labels show where you can use the effect. Press **B3 About** for the full description, firmware, price, and licence when listed. Turn the encoder to scroll long descriptions. Push the encoder over the overview to open the artwork gallery, then turn the encoder to flip through screenshots. Catalog data comes from [Sample Mods](https://samplemods.com/) (https://samplemods.com) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (https://creativecommons.org/licenses/by/4.0/). See **Credits and attribution** for the full notice.

Open a compatible listing and press **B2 Releases**. Turn the encoder to choose a ZIP if there are several, then press **B3 Install**. SamplOS writes the complete plug-in bundle into `VST2 Plugins` on the SD card. New effects appear in the **KnobFX** selector and supported mixer inserts as soon as SamplOS loads them. Native SDK instruments appear after restarting SamplOS. Listings for other hosts show which host they require. Existing plug-in folders are kept when an installation would use the same folder or ID.

Leave **SD Card Access** closed while using the manager. **B1 Cancel** ends a pending scan or install. If Scan reports no DHCP offer, check that Internet Sharing targets the MPC USB Ethernet interface. If sharing is already on, reconnect the USB data cable, wait for the USB Ethernet interface to come back, and press **B2 Scan** again.

### Plugin Manager catalog
![The catalog has Scan and Type actions to load and filter compatible listings.](manual-images/plugin-manager.png)

### Credits and attribution
Plugin Manager catalog data and listing artwork come from [Sample Mods](https://samplemods.com/) (https://samplemods.com). The catalog data is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (https://creativecommons.org/licenses/by/4.0/). SamplOS filters the catalog for compatible hosts and shows the maker name for each listing. Installed plug-in releases, artwork and other content remain the work of their creators.

### SD Card Access
![The card-access screen shows where the SD card is mounted and when it is safe to return it.](manual-images/sd-card.png)

### Share or update the card
Stop playback and recording. In Settings, choose SD Card Access and press B2 to share. Eject the drive on the computer before pressing B2 to return it to SamplOS.

Disconnect screen viewers first. An SD boot update goes in the autorun folder on the card. After verified copy and safe eject, exit Card Access and reboot to load the update.

### USB Host and interface audio
The current release Settings menu exposes computer USB-C audio/MIDI, remote viewing and SD Card Access. The direct **USB Host** and **USB Interface Playback** settings are development features excluded from the release menu while hardware support is being verified.

On a build that exposes USB Host, stop the transport and finish card operations. Open **Settings → USB Host** and press **B3 Start**. Use a wall-powered hub and follow the on-screen connection prompt. The device list shows detected peripherals. On an active session, **B2** toggles stereo Master output to a compatible USB audio interface. For interface input, choose **USB Interface** in Input Source when offered. **B3 End** closes the host session so the USB port can return to its computer-facing role. Computer remote viewing and card sharing use the other USB role.

## External MIDI

### Open MIDI Settings
Hold **SHIFT** and tap **Pad 8**. Highlight **MIDI** and press **B2** or the encoder to expand the group. Turn the encoder to select Clock In, MIDI Out, MIDI Out Channel, or Live MIDI Out. Press **B2** or the encoder on the MIDI heading again to collapse it.

### Play an external keyboard
Connect the keyboard’s MIDI Out to the MPC’s MIDI In. From a computer, you can also connect the MPC with a USB-C data cable and send notes to the MPC’s MIDI port from your DAW or MIDI app. Select a sequence with a synth or select a sampled pad. The incoming note sets the audition pitch.

To record a sequence directly, open the Sequencer, press SEQ REC, then press PLAY. To record into the timeline, select a MIDI-capable Arranger track and press SEQ REC. Incoming notes use the active Record Quantize division.

On MIDI channel 10, notes 36–51 trigger pads 1–16 in the active bank when the sequence uses samples. Each hit plays and records at the pad’s original pitch.

To play chords from a single sample pad, send notes on channel 1 and select that pad. Open **Sample Edit → Pad → Voice Mode** and choose **Poly**. If notes still cut each other off, turn Glide off and check that the pad is outside a mute group.

### Follow the computer's MIDI clock
Connect the MPC directly to the computer using USB-C. Open Settings with **SHIFT + Pad 8**, expand **MIDI** with **B2** or an encoder press, select **MIDI Clock In**, and press **B2** to choose **USB-C**. In the DAW, enable MIDI clock and transport messages on the MPC's MIDI output port. In FL Studio, select the MPC output in **Options → MIDI Settings**, enable **Send master sync**, and select **MIDI Clock** if the sync type is shown.

In SamplOS, open the Sequencer or Arranger. To capture notes, arm **SEQ REC** on the MPC, then start FL Studio. SamplOS takes its tempo from the incoming clock and starts on the first pulse after MIDI Start. MIDI Stop ends the take. MIDI Continue resumes from the stopped position. Start a new pass from the beginning when following a DAW. Local PLAY waits for the external transport while MIDI Clock In is enabled. Switch it back to **Off** to use the MPC's own tempo and Play button.

### Send sequenced notes to another instrument
In **Settings → MIDI**, choose **MIDI Out** and press **B2** to cycle through **Off**, **USB-C**, and **TRS**. Set **MIDI Out Channel** to match the receiving instrument. B2 steps up and SHIFT + B2 steps down. Use USB-C for the computer or the MPC's MIDI Out jack for hardware.

Play a sequence to send its notes, or select a track in the Arranger to send the sequence notes on that track. MIDI Out sends sequenced playback at the same time as local playback. The MIDI connection carries notes and timing. Use the receiver's audio path to hear it.

### Route Arranger tracks to different MIDI instruments
On the Arranger, press **SHIFT + MUTE** to open the mixer. Select a MIDI-capable track, press **SHIFT + B3** to open Routing, then **B2** for MIDI Output. Use **K1** to choose playback, **K2** for **USB-C** or **TRS**, and **K3** or the encoder for MIDI channel 1–16.

- **Follow Global** keeps the existing selected-track MIDI Out behavior. The track plays locally.
- **Local Only** plays SamplOS and blocks sequenced MIDI output for this track.
- **External Only** sends its sequenced notes to the chosen device and channel.
- **Local + External** plays SamplOS while sending the same sequence to the chosen device and channel.

Tracks with explicit destinations send notes together even when another track is selected. For example, send bass on USB-C channel 1 and keys on USB-C channel 2, then route those channels to separate instruments in the DAW. Mute and solo also affect MIDI playback. Audio clips and live pad routing keep their own settings. Save the project to keep the track routes. Projects saved with custom track MIDI routing need a build that supports it.

### Play and record MIDI into separate Arranger tracks

Open Arranger Mixer with **SHIFT + MUTE**. Select a sequence track, then press **SHIFT + B3** for Routing, **B2** for MIDI Output and **B3** for MIDI Input. Set the input port with **K1** and the receiving channel with **K2**. For example, choose USB-C channel 1 for bass and USB-C channel 2 for keys, and send those channels to the MPC MIDI port from your DAW.

Use **K3** or the encoder to choose a fallback sequence for gaps. **Auto** uses the nearest preceding clip, then the next clip or Sequence 1 when the track has no clips. While the playhead is over a sequence clip, incoming notes use that clip's sounds.

Use **B2** to hear incoming notes on this track and **B3** to arm it. Return to the Arranger and press **SEQ REC** to record to every armed input that receives notes. You can move the cursor during recording. Recording in a gap creates a clip on the armed track. You can record with monitoring off. Incoming notes audition locally when monitoring is on and are never forwarded to the MIDI output.

Save the project to keep the input port, channel, fallback sequence and monitor setting. Arm the tracks again after reopening the project. Projects saved with custom MIDI input settings require a build that supports Arranger MIDI Input.

### Route separate FL Studio instruments
To play FL Studio instruments from the Arranger, enable the MPC in **Options → MIDI Settings → Input** and assign a port number. Set each receiving instrument to that same input port and to its own MIDI channel. For example, route bass to channel 1 and keys to channel 2, and use those same channels in the corresponding SamplOS tracks’ MIDI Output settings.

To send notes from FL Studio to SamplOS, enable the MPC in **Options → MIDI Settings → Output** and assign an output port. In the Channel Rack, add a MIDI Out channel for each destination. Set each to the MPC output port and to the channel selected on the corresponding SamplOS track. Arm the tracks in SamplOS to capture both in one take.

### Play pads and 16 Levels into a DAW
In **Settings → MIDI**, set **MIDI Out** to **USB-C**, choose a **MIDI Out Channel**, then turn **Live MIDI Out** on. In the DAW, enable the MPC as a MIDI input and select the instrument you want to play. In FL Studio, choose the MPC in **Options → MIDI Settings → Input**, click **Enable**, and select the instrument in the Channel Rack.

Play the pads directly or open 16 Levels for Pitch, Velocity, Ratchet, Scales, Chords, Progressions, Patterns, or Arpeggiator. Live MIDI Out sends notes even with the SamplOS transport stopped. Chords and progressions send each tone, with the timing of their strums and repeats. Releasing a pad releases the notes it is holding. Pitch mode follows the selected octave, key, and scale. Live and sequenced notes use the same pitches. For sample sequences, the ordinary pads use MIDI notes 48–63 in the active bank.

Live MIDI Out starts **Off** and uses your selected MIDI Out destination and channel. Incoming MIDI is available for playing or recording SamplOS without forwarding it back to the DAW.

## SamplOS Remote

### Connect in Chrome or Edge
On supported Akai 1.4 firmware, connect the USB-C data cable and choose **USB Network Remote** in SamplOS Settings. Press **B2** to choose **View** or **Control**. Open **http://192.168.155.1:8080** on the connected computer once the address appears in Settings. The viewer streams the original 320 × 240 screen pixels and scales them without smoothing. It offers basic mouse and keyboard control in Control mode. Use **Off** to close the connection.

### Full screen and display sharpness
In builds with a **Full screen** button, select it in the 1.4 USB Network Remote viewer and press **Esc** to exit. The viewer enlarges the MPC’s native 320 × 240 picture in whole-pixel steps with smoothing disabled. Black borders preserve the 4:3 shape. Small labels can still look coarse when enlarged.

Keep just one USB Network Remote viewer open. If **Connected over USB** alternates with **Connection lost**, close any other MPC viewer tabs or windows. The MPC serves one viewer at a time.

### USB camera viewer on firmware 1.3
The instructions below for browser webcam and MIDI access apply to USB Screen Sharing on supported 1.3 firmware.

Connect the computer and MPC with a USB-C data cable. Press SHIFT + Pad 8, select USB Screen Sharing, and use B2 to choose Control for mouse and keyboard or View for video only.

Open https://mpcpluginlab.com/remote/camera.html in Chrome or Edge and select **Connect USB camera**. Allow camera access for the screen and MIDI access for control.

### Mouse and control panel
In Control mode, click supported pads, grid and Arranger cells, browser entries, mixer strips and insert rows. Drag supported faders. Scroll over the display to turn the encoder.

The surrounding controls provide pads, B1–B3, encoder push and rotation, modes, knobs, fader and transport. Click Shift once to hold it and again to release it.

### Edit Arranger clips with a pointer
In Control mode, stop transport and close clip or automation dialogs. Click a clip to select it. Drag its body to move it to a compatible track or timeline position. Drag a visible left or right edge to trim it. Release to commit the edit and use SHIFT + Minus to undo. Click an empty cell to move the Arranger cursor. On the Knob FX lane, click a take to select it and drag horizontally with transport stopped. Open the automation editor with the encoder when you want to edit points.

### SamplOS Remote desktop viewer
The separate SamplOS Remote desktop viewer offers **USB Network** and **USB Camera** connection modes. Match the mode to the option shown in Settings. View shows the display. Control adds the on-screen pads, transport, encoder, knobs, mouse and keyboard. Use the viewer’s **Keyboard Shortcuts** button to see its bindings. Close the browser viewer before opening the desktop viewer on the same MPC. UVC camera mode carries video. For sound, choose a separate audio input.

### Studio Controller
**Studio Controller** links the MPC to the shared standalone session in native SamplOS Studio on an Apple silicon Mac. Stop the MPC transport, connect USB-C, choose **Settings → Studio Controller**, then open **SamplOS Studio**. Desktop Studio is the single source of truth for the session: it renders the shared 320 x 240 screen and streams each frame as packed RGB over the USB link to the MPC, which displays that exact screen instead of drawing a second local UI. Every surface button, pad, knob and fader on the MPC is sent to the desktop app, which runs the shared screens and audio engine. At startup Studio syncs the project files from the MPC SD card so the project browser lists them; opening one from either side loads it in desktop Studio and fetches any referenced `/media/SamplOS/...` media from the SD card on demand. Hold **SHIFT** and press **STOP** to leave Controller Mode on the MPC.

### Computer keyboard
Keep the browser tab focused. Space plays and Esc stops. Left or Down turns the encoder back. Right or Up turns it forward. Enter pushes it.

F1, F2 and F3 send B1, B2 and B3. Hold Shift for shifted actions. Minus and Equals or Plus send MPC Minus and Plus. Delete or Backspace sends Erase.

### Play pads from the keyboard
Pad keys from top row to bottom row:

1 2 3 4
Q W E R
A S D F
Z X C V

Click Keyboard shortcuts in Remote for a quick reference. Close that panel before playing.

### Video and control troubleshooting
If the picture is missing, check your USB data cable, camera permission and sharing mode. Close other apps or tabs using the MPC camera. Choose the MPC display in Screen if a picker appears.

If the picture works but controls do not, select Control on the MPC and allow MIDI access. Then disconnect and reconnect. Disconnect Remote before switching to SD Card Access.

### Record an OBS tutorial
The Browser Remote screen feed is video only. Capture the browser window to show the display and controls. To show just the MPC screen, use its USB camera as a Video Capture Device in OBS.

Capture audio separately from an available MPC USB audio route or audio interface. Add your narration mic as a separate input. Record a few pad hits first to check picture and sound alignment.

## Troubleshooting

### Missing sound or wrong playback
Check the selected sequence, pad bank and sample path. Verify pad mute, track mute and solo, track output routing, insert bypass and wet/dry. Check whether Flexer is engaged.

Use the sequencer to edit a source loop and the Arranger to play the song timeline. If an export sounds pitched down, check which pad or preview is playing the exported file.

### Crackles or slow response
Check CPU and MEM on Main. Bounce heavily processed Arranger tracks to audio when you need more headroom. Reduce unusually long overlapping pad tails with mute groups, shorter samples or gated playback.

Use the IN monitoring toggle to isolate whether clicks come from the live input chain or project playback. Check the source selection and cable before changing inserts.

### Missing files, video or audio
Return the SD card from Card Access before opening projects, browsing or recording. If a saved sample is missing, check that its original audio file is still at the expected path.

USB video requires View or Control, a data cable and camera access. USB audio is a separate input on the computer. Quit other apps using the MPC webcam if the video is unavailable.

### Report a bug or request a feature
On mpcpluginlab.com/samplos, open Feedback. Sign in with a verified email and choose Bug report, Feature request or Other feedback.

For bugs, include the SamplOS and MPC firmware versions, steps to reproduce, what you expected and what happened. Your report goes privately to site support. Keep the reference shown after submitting.

