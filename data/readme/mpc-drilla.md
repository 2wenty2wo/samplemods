# MPC Drilla

Free finger-drumming practice for **Akai MPC Sample (firmware 1.4.0.8)** by Harrys Kavan ([@zwarag](https://x.com/zwarag)). An independent fork of [MPC Quest](https://github.com/mattaereal/mpc-quest/tree/eba98b3103ed545f5d69915990ce083bcd0f8b3e), not affiliated with Akai Professional.

[Watch gameplay](https://zwarag.com/drilla/) · [Download for SampleBoot](https://github.com/zwarag/mpc-drilla/releases/latest/download/mpc-drilla.zip) · [Try the simulator](https://zwarag.com/drilla/game/web/)

**SampleBoot:** Back up your card and saves first. Install [SampleBoot](https://sampleboot.com/) and enable Developer Mode. Extract the `MPC Drilla` folder from the release ZIP into `autorun/mods/` on the card. The result should be `autorun/mods/MPC Drilla/autorun/autorun.sh` with `sampleboot.png` alongside it. Look for the neon highway and choose **MPC Drilla** at startup. Don't replace the card's root `autorun.sh`.

**Upgrading from MPC Quest Practice?** Before first launch, copy `autorun/mods/MPC Quest Practice/MPC-Quest/save.json` to `autorun/mods/MPC Drilla/MPC-Quest/`. The two entries save independently. Keep the `MPC-Quest` data folder name.

**Website:** `python3 tools/build.py site ../zwarag-site/public/drilla/game` builds the hardware package and stages the browser simulator and kits for the [website](https://github.com/zwarag/zwarag-site). Run `npm run dev` in that checkout to preview it.

## Practice modes

The opening logo plays one bar at 80 BPM, then holds for a quarter second. Tap any pad to skip the logo. In the simulator, only beats after you enable audio are audible.

**First Beat** opens automatically if there’s no save. Press B3 and tap the lit pads: P1/P2 for standard, then P4/P3 for mirrored. Choose B2 or B3. Hit the kick when the dot is centered in the moving note: blue above is early, green is on time, yellow below is late, red is a miss. The warm-up doesn’t count. Keep alternating kick and snare when the backing comes in at 72 BPM. On results, LOOP repeats one bar twice, or B3 goes straight to the choice of Beat Highway and 30 Min Practice. B1 skips the tour at any time.

Returning players go straight to the usual menu or recall prompt. To try it from home, press **B1 → Settings → First Beat (P7) → B3**. Replays don’t change your saved layout, scores or recall.

Choose **P1: Beat Highway** or **P4: 30 Min Practice**. Tap the highlighted pad or press B3 to open it. The wheel and −/+ switch between the two.

### 1. Beat Highway (Pad 1, Cyan)

**P1 Learn** opens the 31 **Day One to Pro** charts in order. **P2 Grooves** opens a genre list. Pick a genre, then a song. Use pads or the wheel to select, B3 to open, and B1 to go back one level. On results, B3 moves within the same list. Shared songs keep the same best score in both places.

Complete a chart with at least one matched note to set your recall target. On the next launch, B3 starts a four-click count-in and the same pattern at the saved speed and layout, with no chart, backing, ghost notes or pad prompts. B2 skips to practice. This is a next-launch reminder, not a calendar alarm.

After recall, compare accuracy with the guided run. B2 replays your actual hits with the click, including timing and velocity, until you leave the results. Only the target and guided accuracy are saved. The grade measures sound and timing, not dynamics.

**Aim for the dot:** Strike when the dot inside the target box is centered in the hole of the falling note. Two numbers sharing a hole mean play both pads together. Each half clears independently and the other number stays in place. In Mirrored, either matching hand counts.

**Compare views:** On the Beat Highway lesson intro, hold **SHIFT** and tap **B2** (`Shift+K` in the simulator). The view under the pad map cycles from **Perspective** to **Perspective Fast** to **Classic**. B2 alone still switches between play and demo. The view stays selected across songs and drills until you close the app. Perspective starts each session.

Classic keeps the flat chart. The two depth views bring the notes closer together in the distance and give them more space near the boxes. Both move at a steady speed for the last quarter beat; Fast changes the approach, not the music. A double stripe marks beat 1, single stripes the other beats, and faint dashes the “ands”. Try the same familiar groove at the same speed in each view. The recordings include the view; calibration, grading, pads and audio are the same.

**Read your timing:** Green within 28 ms, blue upper half for early, yellow lower half for late. Hits through 64 ms count. The farther the edge stretches, the farther off you were. A red edge means a strike just outside that window (up to 120 ms); if too early, the note stays playable. A red outline means no matching strike. The pads flash the same colours. Incoming notes always appear in front of the flash.

**Playing together:** `PAIR 2/2`, `1/2` or `0/2` shows how many pads counted on the last paired beat. In drills and two-bar loops the timing meter shows one marker per pad, early on the left and late on the right. **GAP** is the time between your first and last hits, not how late you were. Aim for every note on time and a gap of at most 28 ms. A wide gap doesn't cost extra points.

**Turn the wheel at Results** for each sound's accuracy, average offset (hits only), counts and advice. Accuracy gives 100% credit for on time, 70% for early/late, zero for missed. Extra strikes during the pattern can lower overall accuracy. Play freely in the count-in and after the last note is hit or missed. A valid early first note still counts. The coordination page groups notes due together and shows how often all, some or none landed. B1 returns to the summary.

**Practise a problem bar:** On Results, look for **LOOP: DRILL BAR …** and the lit **LOOP** button (`O`). Press it once to repeat that bar with the original pad assignments. **B2** switches between listening and playing; turn the wheel to slow down; **B3** retries the full chart at the original preset. **B1** leaves the drill. Turn the wheel to the final Coach page for details. With no specific recommendation, LOOP opens the lesson's drills when available, otherwise the Coach.

**Six-run cue test:** Choose a familiar chart such as **Steady Hats (P14)**, set your speed and press **SHIFT + LOOP** (`Shift+O`) on the intro. Start with main volume low. On **Sound Check**, tap pads and press **B2** to hear the count-in followed by a bar at the quieter playing level. The metronome bypasses instrument filters and effects, but follows main volume. Use **K2** for backing and turn **K3** up for clearer pads. Replay with **B2** until you hear both click levels, then press **B3** to confirm. The preview is not recorded or scored.

At **RUN 1/6**, press **B3** to start. Wait for the count-in and play the *entire same part* each time. Press **B3** between runs. The order is visible, hidden, hidden, visible, visible, hidden. Hidden takes show a still screen with no pad prompts. Click, backing and pad sound continue. Keep the volume and audio path the same. **B1** or **STOP** exits. No progression, recall or calibration changes.

After all six, compare the three runs per side. **ON TIME** counts Perfect hits, **MISSES** counts missed targets, and **HIT AVG** excludes misses. An out-of-window tap can be both an extra strike and leave a target missed. If a bar stands out, B3 repeats it. A difference can also reflect memory or practice order, not necessarily display latency.

**Review on a computer:** The MPC keeps a rolling history of up to 32 Highway traces (`highway-00.json` through `highway-31.json` beside the save, separate from `timing-lab.csv`). Copy them after playing. These are performances and device timings, not microphone recordings. Run `python3 tools/audit_highway.py <folder> --detail` for individual runs, or add `--compare` to require a complete cue test. MIDI receipt, estimated PCM playback and LCD transfer times are not direct measurements of contact, sound or visible pixels.

**Optional calibration:** Press TAP BPM (`T` in the simulator) on a Highway intro. Listen to four clicks, then tap any pad on the next eight clicks. This estimates your combined playing and audio offset, not just device latency. Repeat if uneven. Positive offsets compensate for late taps. Wheel fine-tunes ±100 ms, B1 cancels, B2 resets, B3 saves. Save zero to turn it off. This affects Highway cues and grading, not the sound of the click or other modes.

**Timing Lab** — Press **SHIFT + TAP BPM** (`Shift+T`) on any Beat Highway lesson intro, not in Drills. Keep your normal audio path. Set a comfortable BPM with the wheel; B3 starts each run. Wait four beats, then play physical **P7** once per beat for 32 beats. The first four runs mix click alone, screen alone and two click + screen runs in random order. In one, only the screen is shifted. The fifth run is 16 beats of **P4 + P7** together. Pads are silent and there are no live judgments. B1 or STOP exits. Calibration is ignored, not changed. No progress is scored.

Turn the wheel at the end. Bias is the average signed offset from the scheduled beat; jitter is the average absolute distance from that mean. Drift compares the second half with the first. The first strike per requested pad within half a beat counts, even outside ±64 ms (OUT); missing taps (LOST) and wrong/repeated taps (EXTRA) are separate. A dash means insufficient samples. Compare MOVED minus BOTH against the revealed screen shift. Repeat with the same BPM and audio setup: a consistent change in the same direction suggests you follow the screen, not proof of a learned error. The last page shows which pad led and the mean absolute gap for complete pairs.

**Check the hardware separately.** Film the speaker, LCD and pad contact together with sound, ideally at 120 fps or faster. The third count-in click of combined runs has a white flash beside the targets. Keep the original recording; don't assume that flash and click physically coincide. A camera's own audio/video skew can bias comparisons. The MPC writes `timing-lab.csv` beside the Practice save between runs; copy it before the next first run completes. `python3 tools/audit_timing.py timing-lab.csv` checks strikes against an independently reconstructed beat grid and summarizes MIDI dispatch, frame transfers and estimated PCM timing. These are not measurements of finger contact, visible pixels or acoustic output. Events sharing one kernel timestamp cannot be separated.

For comparison with measured footage, pass `--landmarks observations.csv`. Use the header `trial,target_index,click_s,aligned_s,p7_s,p4_s` with one row per observed beat with sound: trial 1–5, target index starting at 0 after the count-in, then recording times in seconds for click onset, centered note and finger contacts. Leave unavailable observations blank except the click. Compare intervals within the same recording, not its absolute time with the MPC clock.

**Day One to Pro:** Use the pads for lessons 1–16 and the wheel for the whole list. Press **LOOP on the lesson intro** to open Drills, or push the wheel from the Learn block of Practice. Turn the wheel to select a stage. B2 demonstrates it; B3 plays it. Ordinary B3 on the intro still launches the full song.

1. **Isolate** the new movement over the click.
2. **Integrate** it with part of the groove.
3. **Repeat** the complete last bar.
4. **Alternate** a simpler bar and the changed bar.
5. **Performance** plays the original chart with backing and the usual speed presets. Only the full chart can change scores or recall.

**Practice Fill:** Press LOOP again in Drills to repeat just the tricky beat or two. Drills loop until you choose B1 (stages) or B3 (next stage). Use the wheel for fine tempo changes, −/+ for 5 BPM steps, PLAY to pause, B2 to switch between demo and playing. In ordinary performance, LOOP still repeats two bars.

- **1–2:** Alternate kick and snare, then add one extra kick after 3.
- **3–6:** One closed hat per click. Add kick alone, snare alone, then both. Stay at 72 BPM until the hat stays even through all four bars.
- **7–10:** Count “1 and 2 and 3 and 4 and” on hats alone. Rebuild the same pairs before playing the full groove.
- **11–14:** Neo-Soul Bounce supplies the hats. In Kick on the And, play eighth hats and add kick, kick, snare on **3 & 4** every bar. Repeat the Ending puts the first two beats back. Start Steady Hats at 80% and play the extra kick only in bar 4. An existing Steady Hats recall now opens lesson 14; use B2 to skip to the plan and pick lesson 12 for the drill.
- **15–17:** Move the kick off the beat before Funk Pocket.
- **18–26:** Build house offbeats, claps and a fill, then switch to half-time and add a trap roll.
- **27–31:** Learn the two-step, open hat and ending at 112 BPM. Play the same break at 136 and 164 BPM.

- **How it plays:** Color-coded notes fall across four lanes matching the pad columns. In a player take, only your strikes play the target sounds, even if you're late or miss. Use **B2** for an audible demonstration. PLAY pauses. Turn the wheel for 60%, 80% or 100% speed. K1 adjusts playing clicks (not count-in, memory recall or comparison tests), K2 backing volume and K3 filter.
- **Real MPC skill:** Builds muscle memory for playing kicks, snares, hats, claps, and chords cleanly over a live groove.

### 2. 30 Min Practice (Pad 4, Lime)

**Today's Session** starts with your last completed Beat Highway pattern with a matched hit, even from Grooves. It shows the tempo, previous accuracy and, when measured, a problem bar and sound. No history? Start with Kick and Snare and see the notes before your first memory attempt.

1. **Warm up (3 min)** — tap once per click. Turn the wheel to set the pulse. The next screen shows how often you were within 28 ms and how early or late you averaged. Only the closest tap per played beat counts; silent beats are not graded.
2. **Recall (5 min)** — start with the notes visible even for a saved pattern. Match at least 70% of the notes to play the next round from memory. Below that, the notes come back. Press B2 during a memory round to restart with notes immediately.
3. **Learn (10 min)** — play with full cues. The wheel on the plan changes the song within its kit. Use −/+ for speed.
4. **Drill (7 min)** — loop the bar flagged by your latest uneven take. If none stands out, practise the ending. B2 demonstrates, the wheel changes BPM, B3 moves on.
5. **Perform (5 min)** — keep full prompts for at least three minutes. Between takes, move to the beat grid, then a 4×4 view of your own strikes. In both stages only the pads you press light up. The final round can go entirely blind; long songs never skip a stage to catch up.

B3 starts each block. The clock includes count-ins and the automatic three-second Results break. PLAY pauses. Turn the wheel for timing details to pause the clock and auto-repeat; B3 resumes from the summary. LOOP opens the highlighted drill. B1 returns to the plan; B2 skips from there. Leave the plan and return to resume the same block. LOOP on the plan opens the separate one-take memory test with replay.

At zero, **LAST** means finish this take or loop. The session can run a little longer rather than cutting you off. Each block after warm-up holds a recap: first, best and last percentages of notes hit, total hits and on-time percentage. Timing excludes free two-bar loops; demos don't count. B3 continues to the plan or session total.

---

## Why 4 lanes by 4 colors works on a 2.4-inch screen

MPC Drilla maps the 4×4 pads to four lanes by column, with pad numbers and row colors. Press `PAD BANK` to toggle layouts.

### Standard layout, Akai MPC and Melodics

| Physical row | Lane 1 | Lane 2 | Lane 3 | Lane 4 |
| --- | --- | --- | --- | --- |
| Row 1, Cyan Core Kit | P1: Kick | P2: Snare | P3: Closed Hat | P4: Open Hat |
| Row 2, Amber Variations | P5: 808 Kick | P6: Clap | P7: Alt Hat | P8: Ride |
| Row 3, Magenta Toms & Perc | P9: Lo Tom | P10: Rimshot | P11: Hi Tom | P12: Perc |
| Row 4, Lime Chops & Chords | P13: Dm9 | P14: G13 | P15: Cmaj9 | P16: A7 |

### Mirrored layout

P4 kick, P3 snare, P7 or P5 closed hat, P8 open hat. Duplicate kick and snare pads P1 and P2 also score.

## Adding grooves and changing settings

- **MPC:** Copy the entire groove folder (including `cartridge.json` and its audio) to `MPC-Quest/cartridges/` next to `01-day-one-beats`. For SampleBoot this is inside `autorun/mods/MPC Drilla/`. Restart Drilla. New songs appear under **Beat Highway → Grooves** by genre, or **Other** if untagged. No index edit needed. Keep `01-day-one-beats` for Learn and Practice.
- **Simulator:** Use **Add Grooves** to try a local JSON file with synth sounds, or list the folder in `cartridges/index.json` for hosted playback with samples. Limits: 8 packs, 48 lessons each, 192 shared saved lesson records. Use unique pack and lesson IDs.
- **Settings (`SHIFT + Pad 16` or `B1` on Home):** Choose from **6 live themes** (`Night Deck`, `MPC Classic`, `Studio Day`, `Vintage LCD`, `Synthwave`, `High Contrast`) and **3 fonts** (`Modern Sans`, `Bold Display`, `Retro Pixel`), change pad layout, or view the pad guide.
- **Power & OS Switcher (`POWER`, `SHIFT + STOP`, or `SHIFT + WHEEL PUSH`):** Launch **Stock MPC App** without rebooting, return to **MP Selector**, **Reboot**, or **Power Off** (with explicit confirmation before reboot/shutdown).
- **Zero-overhead Browser Simulator (`web/`):** Compiles the exact C++17 core engine to `web/mpc_quest.wasm` with the full 25-button AC50 faceplate and WebAudio playback, without linking any browser code into `dist/mpc-quest`.

## Try it in your browser

Run the local build (the upstream online simulator does not include these changes):

```bash
python3 tools/build.py web
python3 tools/build.py serve
```

Visit `http://127.0.0.1:8080/web/` and click **Enable Audio** or tap any pad.

## Install on Akai MPC Sample `1.4.0.8`

Developer Mode must be enabled on Firmware `1.4.0.8` via `SHIFT + Pad 8 -> MIDI Config -> Dev Enhancements`.

### Alternative A: MP Selector 1.3.1 or newer

1. Build `dist/MPC-Drilla-v0.7.0-mpc14.zip` with `python3 tools/build.py mpc`.
2. Copy `autorun/` into `/SD/firmware/mpc-drilla/autorun/` and copy its `cover.rgb565` into `/SD/firmware/mpc-drilla/`.
3. Copy the included `MPC-Quest/` data folder to the root of your microSD card.
4. Pick **MPC Drilla** in MP Selector. Press `POWER` or `SHIFT + STOP` at any time to Launch Stock MPC App, Exit to MP Selector, Reboot, or Power Off.

### Option B: Standalone microSD boot

1. On a card without another boot manager, extract `dist/MPC-Drilla-v0.7.0-mpc14.zip` to the root so `autorun.sh`, `autorun/`, and `MPC-Quest/` sit at top level.
2. Insert the card, power on the MPC Sample, and accept the autorun prompt.

## Building from source

Requires Python 3 and Zig `0.17+` in `PATH`, or the sibling `.sdk-tools/zigenv` toolchain checked by `tools/build.py`.

```bash
python3 tools/build.py test   # Run C++17 core unit tests and cartridge linter
python3 tools/build.py web    # Build web/mpc_quest.wasm for the Browser Simulator
python3 tools/build.py mpc    # Cross-compile ARM64 binary and SD card ZIP
python3 tools/build.py all    # Run all three targets
```

## Contributing new cartridges

See [CONTRIBUTING.md](CONTRIBUTING.md) for cartridge format, validation and simulator playtesting. Beat Highway and 30 Min Practice both use `beat_highway` charts.

## License

The engine and build tools use the [MIT](LICENSE) license. Drilla builds on MPC Quest’s code and lessons. The public kits use synthesized sounds, not third-party sample recordings. Run `python3 tools/gen_genre_packs.py` to regenerate the audio and bundled charts. See each cartridge’s `LICENSE.txt` for credits.
