# Vesperz

![Vesperz](docs/screenshots/vesperz.png)

A dark desk reverb for standalone Akai MPCs (and Knob FX on the MPC Sample). The room is made of tape: sixteen tape loops on one motor, so when you turn Size the whole
tail bends in pitch. Decay runs from a click to a tail that never ends. Freeze holds it and Tune plays it. Our own code and artwork; modelled on a desktop reverb unit.

**Status: 0.1.1, first public release (2026-12-28). Tested on the MPC Key 61 (MPC OS 3.11.0.12).**

## Install

Copy the folder `GreasyCratez - VST - Vesperz/` into a `VST2 Plugins` folder on a drive. The MPC needs **MPC OS 3.10.1 or later** and External plugins switched on (Preferences >
Enhancements (Beta) > Enable Enhancements and External Plugin Support).

**MPC Sample:** Vesperz runs as Knob FX (firmware v1.4.0 or later; MIDI Config > Dev Enhancements (Beta), then Custom Plug-In Support), installed through the MPC Sample's microSD
card in SD Card Access mode.

## Controls

**VESPER**, the panel:

| Control | What it does |
|---|---|
| Gain | Input level, 0 to +24 dB, into a soft tape ceiling. Compensate with Volume |
| Volume | Output level, off to 0 dB |
| Pre-Delay | 4 to 200 ms before the first reflection |
| Size | From a tiny box to beyond any building. Turning it bends the pitch of everything that is ringing |
| Shape | How the early echoes are spread. High: separate, grainy attacks |
| Spin | Movement in the room, up to a thick chorus |
| Feedback | The decay, up to 1000 s. Size and the two dampers change it too; the display shows the result |
| Early / Late | Near reflections against the far tail |
| Low-Damp, Hi-Damp | How much faster lows and highs die than the middle |
| Stereo | 0 % mono, 100 % stereo, 200 % wide |
| Dry/Wet, Bass, Treble | Balance, and the tone of the reverb only |
| BYPASS | Lit = no reverb. Gain and Volume still work: with both at 0 dB your signal is untouched |
| FREEZE | Lit = the tail is held for ever, new sound stays out of it |
| Data, Back | Data picks a program, Back undoes (8 steps). The display adds a star when you change the program, and says Magic after Magic |
| Lamps | The level, left and right |

**NIGHT**, the menu laid out:

| Control | What it does |
|---|---|
| Tune, and the 25 keys | Plays Size in semitones, -12 to +12. Press Freeze first, then play the tail |
| Mode | TAPE, or DIRTY: bucket-brigade delays. Each pass gets darker and grittier, more so at large Sizes |
| Magic | A new random but usable setting. Back returns |
| Morph | How long a newly picked program takes to arrive, 0.1 to 10 s |
| Mix Type | ANALOG: equal loudness across Dry/Wet, with a touch of the old circuit. DIGITAL: plain |
| Gate, Duck | Gate shuts the tail after you stop. Duck pulls it down while you play |
| Sync | Pre-Delay in notes instead of ms |
| Low Keep | Keeps the lows out of the reverb, so a kick stays dry |

**BENT** (nothing here works until BEND is up): Melt (a tired motor), Flutter, Snag (sticking tape), Shed (oxide holes), Burn (hot record amplifier), Ghost (tail backwards), Wire
(NORM / CROSS / HOT).

## Pages and Q-Links (columns)

| Page | Column 1 | Column 2 | Column 3 | Column 4 |
|---|---|---|---|---|
| VESPER | Gain, Bypass, Spin, Low-Damp | Pre-Delay, Shape, Early / Late, Hi-Damp | Size, Feedback, Dry/Wet, Bass | Volume, Freeze, Stereo, Treble |
| NIGHT | Tune, Duck, Gate, Low Keep | Data, Magic, Back, Morph | Mode, Mix Type, Sync, Freeze | |
| BENT | Melt, Flutter, Snag, Shed | Burn, Ghost, Wire, Bend | | |

The panel has 18 controls and a page has 16 Q-Links: Data and Back are touch only on VESPER and have knobs on NIGHT.

## Programs

Init, First Star, Moth Hall, Lamp Room, Snare Cupboard, Vocal Dusk, Keys By Night, Tin Lantern, Drainpipe, Boom Bap Air, Shut The Door, Slow Pulse, Dust On Wings, Velvet Cellar,
Grain Silo, Paper Lanterns, Owl Light, Rising Tide, Moon Gate, Night Garden, Chorus Of Wings, Long Goodbye, Ground Drone, Endless Evening, Sky Without Floor, High Moonbeams, Under
The Hill, Hot Filament, Tuned Bottles, Send: Vespers, Bent: Hot Wax, Bent: Lampshade, Bent: Moth Holes, Bent: Last Light.

Send: Vespers is fully wet, for a send or return track.

## MPC Sample (Knob FX)

| | Knob 1 | Knob 2 | Knob 3 |
|---|---|---|---|
| Knob | Size | Feedback | Dry/Wet |
| SHIFT | Shape | Spin | Freeze |

The rest cannot be reached on the MPC Sample.

## CPU

Measured on a Windows PC, not on an MPC: 2.3 % of one core for the dearest program (Bent: Moth Holes).

## Good to know

- Frozen sound loses a little each time Tune moves (about 4 dB after 40 moves). Held without moving, it stays for ever.
- After loud playing, a very long tail can stay level for a while before it falls.
- From Feedback 84 up, Spin only moves the copies behind the reverb, not the tail inside it.
- The shortest reverb is about 9 ms. Below Size 12, Tune cannot go the full octave up.

## Not in it

User preset slots (save the MPC project or a preset instead), MIDI control of Size (MPC effects receive no MIDI: Tune does it), knob catch, foot switch.

## Changes

- **0.1.1** (2026-12-28): first public release.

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

MIT, (c) 2026 GreasyCratez. Fonts: Barlow Semi Condensed, Jura, Montserrat and Sedgwick Ave (SIL OFL 1.1, texts in `tools/fonts/`). No samples, no borrowed DSP code.
