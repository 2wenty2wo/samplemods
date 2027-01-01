<!-- samplemods:readme_path=docs/DESIGN.md -->
<!-- SPDX-License-Identifier: MIT -->
# Design

Approved by Kerem 2026-12-17. All 78 effects have a panel since 2026-12-17: 77 on the kit, and MoodRing's, written
before it, moved in with its own code. Every panel was run on an MPC
Sample (Melodee, firmware 1.3) the same day: fits its effect, every page, every row turned; a draw takes 3 to 6 ms
there on average. QuadBank, Loopsy and TouchEQ-8 were also used live on a track's effect chain.

Since 2026-12-21 there are 92: 14 new effects, and the releases in effects.txt for the rest. These were run on the real
effects on a computer, not yet on an MPC Sample.

Since 2027-01-01 there are 335, each plug-in at its newest release: 76 panels that GreasyCratez wrote with this kit (Sample
Panels 0.1.0), and 167 more, 120 instruments among the whole. Run on the real plug-ins on a computer, not yet on an MPC
Sample.

## Goal

Screens for GreasyCratez's effects on the MPC Sample (320 x 240), in one repository, later served from
ellicstudio.com together with the plug-ins. The plug-ins are used as released and are never changed here.

The instruments were out of scope until 2027-01-01. Still out: games, and helpers that come with another plug-in.

## Approaches considered

1. A hand-written screen per effect, as MoodRing Panel was made (717 lines). Best freedom, too much code for 78 effects.
2. Converting the plug-ins' own 1280 x 628 skins. The pages are too dense to read at 320 pixels.
3. **Picked:** a shared kit that draws and handles everything common, and a short description per effect: pages, rows of
   three controls, colours, knob style, and its own drawing where its pedal needs one.

## Generated panels

167 panels are written by `tools/make_panels.py` from each plug-in's own skin (`tools/skin.py` reads its pages, groups and
colours) and `tools/specs.py`, which holds what a skin does not say. Change those, not the panel.cpp.

- First page SOUNDS: the plug-in's name from its skin, its programs under the wheel, and three knobs that matter most.
- FILES comes second where the plug-in has a file list. The list is the plug-in's; the panel presses its keys. A flip is one
  press, so a fast wheel's presses go out one at a time.
- The host reads a parameter's text again only when its value moves. After a press the panel moves the list's display-only
  lines itself until they say something new, for four seconds at most.
- Big instruments have controls for "the part in hand". Those are on the panel; the same thing once per part is in
  left-out.txt.

## Rules

- One control per parameter, drawn once. K1-K3 turn the row in hand, the wheel picks the row, Minus / Plus the page,
  Push the panel's main switch. On an effect chain the strip shows the row in hand.
- No text under 11 px. Every knob shows its value where the row has room.
- A panel is made for one release tag (effects.txt). screen.json is generated from that release's own parameter list,
  never typed. `make check` fails when a parameter is missing from a panel without a stated reason.
- A picture on a panel shows real values only, with the plug-in's own formula, and says nothing about audio: a companion
  sees parameters and programs, not sound.
- The look comes from each plug-in's own skin source (MIT): colours, knob, layout order.

## Order of work

1. The kit, with Wubz, Squashz, Vinylz, GenLoss and Phatz (21 to 69 parameters). Kerem judges the pictures.
2. The rest in batches.
3. The site: a GreasyCratez group, and an installer that also writes `Melodee/Plugin Screens`.
