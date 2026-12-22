# SilverVoice

A talking-synth pair for Akai MPC (standalone, VST2), by BIG1990. Play chords and melodies on a keyboard track while you talk into a mic on another track, and the synth takes the shape of your voice: robot voice, choirs, whispers.

- **SilverVoice** (`silvervoice/`) is the vocoder effect. Put it on the mic track. 8/12/16 bands, formant shift and hold, consonant (sibilance) noise, gate, whisper and mix carrier sources, band-zone levels, dry mic, drive and width. Ten presets. Runs as Knob FX on the MPC Sample.
- **SilverVoice Keys** (`silvervoice-keys/`) is the carrier instrument. Put it on a MIDI track. Poly/mono carrier synth with chord memory, ensemble, vibrato, glide and eleven presets. It streams its sound to SilverVoice over one of four shared buses and mutes its own track by default.

Set both to the same bus. The MPC gives instruments MIDI but no audio input and effects audio but no MIDI, so the pair talks over shared memory (the same link VOXTRON Send uses).

## Install
Needs MPC OS 3.10.1 or later with External plugin support on (Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support).
Unzip the hardware zips from `releases/` and copy the `BIG1990 - VST - ...` folders into a `VST2 Plugins` folder on a drive, or install them with the MPC Plugin SDK's `mpc_remote.py`. Then restart the MPC.

The mic needs a preamp: use the MPC's combo input as a track input, and raise Mic Gain in SilverVoice to taste.

Built with the MPC Plugin SDK. MIT license.
