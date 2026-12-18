## Instrument and sound

EMBER-8 adds a hybrid synthesizer to the MPC Sample's normal sampling and
beat-making workflow. The synth and the original MPC beat can play together.

- Each voice can combine three sources, A, B and C. Slots offer Analog, FM,
  Wavetable or Granular synthesis, or can be switched off. Eight voices are
  shared across the instrument. The images show an Ember Stack preset in the
  HYBRID editor.
- Wavetable and Granular sources can use samples assigned to pads in a saved
  MPC project. The sample picker auditions the selected source; save pad
  changes before importing them.

## Sequence and export

The LIVE sequencer records melodies from pads or a MIDI keyboard, with count-in
and overdubbing. Patterns support up to 64 steps; STEP EDIT provides an
alternative to live recording.

SAVE WAV exports a complete synth loop and its effects as stereo 44.1 kHz PCM16
audio. Wait for WAV READY, return to the MPC view with B3, then load the file
from `EMBER-8/Exports` onto a free pad through the normal sample browser. Export
does not assign it automatically.

## Stock MPC integration

Loading restarts the MPC application once to attach the synth; it is not a
firmware installation. Hold PAD FX while pressing KNOB FX to show or hide the
synth. B3 returns to the normal MPC view without unloading it.

## Requirements

- Use the package that matches your firmware. The maker’s installation guide
  covers **1.3.0.12**, shown as **1.3.0** on the device.
- An **exFAT microSD card** with the download's `autorun` folder, copied according
  to the maker's installation instructions.
- Saved projects and a backup before installing or updating.

## Beta and availability

The [v0.9 user guide](https://mpctoolkit.com/wp-content/uploads/2026/11/EMBER-8-v0.9-User-Guide-EN.pdf)
explains the controls. In that beta, the sequencer runs independently of the
MPC clock, so playback can drift. The images are software-rendered previews.

[Get it from mpctoolkit.com](https://mpctoolkit.com/downloads/ember-8-hybrid-synthesizer-mod-for-akai-mpc-sample/).
