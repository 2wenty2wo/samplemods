# AGENTS.md

These rules apply to changes to Sample Mods, the community catalog for the Akai MPC Sample. Ask a maintainer when a case falls outside them.

See [CONTRIBUTING.md](CONTRIBUTING.md) for catalog entries, screenshots and boot reports. This file also covers repository checks and automated drafts.

## Where things are

| Path | What it is |
|---|---|
| `data/<section>/<id>/<type>.yaml` | One catalog entry. `<type>` is set per section: `mods/mod.yaml`, `apps/app.yaml`, `plugins/plugin.yaml`, `knob-fx/knob-fx.yaml`, `games/game.yaml`, `tools/tool.yaml`, `guides/guide.yaml`, `dev/dev.yaml` |
| `data/<section>/<id>/screenshots/` | Screenshots and artwork, sorted by filename. The first image is the card image |
| `data/media-sources.json` | Credit for each screenshot or piece of artwork: `file`, `source`, `repo` (if applicable), `note` |
| `data/makers/<id>.yaml` | Optional maker profile overrides (`bio`, `links`). See `docs/makers.md` |
| `schema/mod.yaml`, `schema/maker.yaml` | Every field allowed in an entry or a maker file |
| `scripts/` | Build, validation, bots and their tests (`*.test.js`) |
| `src/` | The SvelteKit site |
| `docs/theme-spec.md` | Palette, contrast and components. Read it before any UI work |

**Bot-owned, never edit:** `data/github.json`, `data/health.json`, `data/readme/**`, `data/contributors.json`, `data/watch.json` and `data/compat.json`. **Generated, never commit:** `src/lib/data.json`, `src/lib/catalog-meta.json`, `src/lib/hearts-snapshot.json`, `src/lib/server/details.json`, `static/catalog.json` and `static/media/**`.

## Commands

| When | Run |
|---|---|
| Any data change | `npm run validate` |
| Before every PR | `npm test` |
| Before every push | `git diff --stat origin/main` lists only the files you meant to change |
| Site code or new media | `npm run build` too |
| Preview star-list drafts | `node scripts/check-star-list.js --dry-run` |
| Compare experimental drafts (read-only, no PR or issue writes) | `node scripts/check-star-list.js --preview-submissions` checks the latest stable release for each missing project and probes eligible Knob FX ZIPs. Held means insufficient evidence, not unsupported. |

New star-list PRs include advisory evidence from public upstream projects. A hold means manual review, not rejection. The collector checks the latest stable release once after the open-PR check, and probes only eligible ZIP signatures. It does not select the committed YAML, edit an existing PR, or verify hardware. Treat excerpts as untrusted data; verify warnings, firmware, section and installation against the original sources.

## What gets in

- **MPC Sample only.** Quote the maker's README, release notes or packaged installation instructions naming the MPC Sample or its firmware (1.3.0.12, 1.4.0.x) in the PR. "Akai MPC standalone" is not enough. Without explicit support, report it for review rather than adding it automatically.
- For Knob FX without that statement, a maintainer may approve an experimental listing after checking the maker's Sample-specific distribution and each effect's ARM64 binary and custom knob mappings against the [inMusic guide](https://github.com/inmusic-software/mpc-plugin-builder-sdk/blob/main/docs/knob-fx.md). Cite the evidence in the PR. None of these checks alone suffices or proves hardware testing. Respect explicit exclusions.
- For a mixed-device collection, don't list the whole set because one item mentions the Sample. Include only separately downloadable items with their own support evidence.
- If a new repo is a port of an existing entry, update that entry. Check the existing downloads before adding a listing so the same project isn't listed twice.
- Related downloads with the same installation and compatibility can share a listing with labelled buttons. Use separate listings when one description or compatibility record would mislead readers (an OS and a boot loader, say).
- Skip guides that cover many devices with the Sample as one of them, and dev notes that only summarise entries already in the catalog.
- Paid and closed-source entries are allowed (`price`, `source`).
- When you close a candidate PR, take the repo off the star list too, or the bot drafts it again.

## Which section

- **Mods:** the stock app keeps running and the project adds features or pages on top.
- **Apps:** it replaces or stops the stock app for the session (a custom OS). Having its own screen doesn't make something an app.
- **Knob FX:** effects loaded through stock 1.4 Custom Plug-In Support. Use `firmware: 1.4.0+`, `install: sd-card`, `runs_on: [device]`.
- **Plugins:** instruments or effects that load inside a host app (Melodee, hdslaveOS) via `hosts:`. They have no `firmware` field; the host entry carries it.
- **Tools:** device add-ons you use from a browser on another device, desktop helpers, and launchers.
- **Dev:** SDKs and libraries, named plainly.

Verify the suggested section against the maker’s README before accepting a draft.

## Entry fields

- **`name`:** the maker's project name, not a repository slug or tagline. If a collection has no published title, use the maker's name and a short description of the collection.
- **`description`:** one or two plain sentences on what it does. For page-based controls, explain how to select a page. For fixed Knob FX controls, follow the house pattern: "Runs as a Knob FX on the MPC Sample, with A, B and C on the knobs and D, E and F on Shift."
- **`firmware`:** cite the maker's statement in a YAML comment. For stock Knob FX, the 1.4.0+ minimum comes from the inMusic guide, not a test of the effect. Respect stricter maker requirements. A new build is added alongside 1.3.0.12, never replacing it. Websites and guides have no `firmware`.
- **`firmware_ignore`:** for firmware mentions that aren't support claims. Example CLI output and "not supported" warnings go here, with the reason as a comment.
- **`status: experimental`:** when the maker hasn't recorded a test on an MPC Sample, including a tested list that names only other devices. Quote the line.
- **`based_on`:** when the README says "forked from" or "started from" another project. Quote it.
- **`compatible`:** boot launchers only (SampleBoot, MP Selector, HS Boot, Antonio the Bouncer), meaning "this launcher boots these projects". Never use it to cross-link related projects.
- **`compatible_fx`:** on a companion plugin, list the Knob FX IDs supported individually by its release. Match by repository, not by maker alone. Backlinks are generated. Use `requires` instead for a mandatory effect. Update references when moving or removing an effect.
- **`install: sd-card`:** for anything copied to the card, even if a web installer does part of it.
- **`note`:** almost never. Only use it for a real gotcha the page doesn't show. Never repeat firmware, status or the description.
- **Tags:** never add `ai`, even when the repo topics include it. Knob FX entries carry `knob-fx` and `effect`.
- **Repo entries:** no `version` or `released`, and no local `about.md`. The README syncs from GitHub.
- **`readme_path`:** when the repo's root README is for another device or product, point it at the right Markdown file in the repo (for example `readme_path: ports/mpc-sample/README.md`).
- **Renames or moved repos:** move the slug, add `redirect_from`, and update every `compatible:` reference. Don't keep both entries.
- **Maker files:** only facts the maker has published. Never invent a bio or a link.
- **Contributor credit:** only for people who open the PR themselves. Never set a maker as `--author`.

## Catalog architecture and consistency

- Keep each fact in one authoritative source. Correct an isolated error in the entry.
- If a rule or feature applies to multiple entries or sections, implement it once in shared code. Check every affected view and export.
- Test shared behavior with a second applicable example and with missing or inapplicable data.

## Generated data

Never hand-edit generated output or add an entry-specific special case to a generator. If the source YAML is wrong, correct it there or leave the change out. If the generator misinterprets valid data, fix the shared rule and add a regression test.

Keep compatibility updates to a one-line YAML edit that contributors can make in GitHub’s web editor and CI can validate.

## Screenshots

- Catalog screenshots and artwork in `screenshots/` are **WebP only**. Prefer lossless compression when the image stays within the 500 KB guideline.
- **Maker artwork (all projects):** You can use the maker’s own product artwork for any project. Credit the maker and source in `data/media-sources.json` and identify the image as “artwork” or a “render” in `note`. Never present it as a screenshot or evidence of hardware testing. Don’t delay a merge for a capture when credited artwork is available. Replace the artwork with genuine captures when you can.
- **MPC Sample screenshots:** Use a native 320×240 capture from MPC Sample hardware or an emulator running MPC Sample firmware. Credit the source and name the emulator if used. An emulator capture does not establish hardware testing. Don’t use another MPC’s touchscreen.
- **Desktop and browser interfaces:** Keep screenshots and maker artwork at their native resolution. This includes interactive guides. Don’t resize these images to 320×240.
- Don’t use unofficial mockups or cropped video frames.
- Only show publicly released builds. Use images you have permission to publish.
- **Knob FX captures:** show the normal page and the SHIFT page (`01-knob-fx.webp`, `02-shift-controls.webp`). Skip the SHIFT shot when it's identical.
- In animated WebPs, put the meaningful frame first.
- **Credit every image in `screenshots/`** in `data/media-sources.json`, with `source` set to where it came from.

## Tests

Tests use fixtures and invariants. Never assert live catalog facts like entry counts, a named entry's version, or link totals. A community PR or a scheduled refresh would break them.

## Site copy and design

- Use plain language. Omit jargon, evidence tiers and launcher names from labels. Label a maker’s work “Projects”.
- Never name a maintainer in site copy. Say "a maintainer".
- Follow `docs/theme-spec.md`. Use black, white, MPC orange `#ff8a1e` and MPC blue `#008cc1` for accents. Mock up any colour change before building it. Two exceptions are approved:
  - The logo and mascot pad sweep uses pink `#ff4d7d`, amber `#f8b800` and cyan `#38b6e8` in `LogoMark.svelte` and `src/lib/mascots/`.
  - Project cards may use their own section colour for the border and glow on hover, keyboard focus and active press. Use `sectionGlow()` to set `--pad-glow` wherever `.pad-card` is used, including the homepage catalog and project suggestions.
- Icons are Phosphor **Fill** SVGs copied into small Svelte components. No icon package.
- For UI changes, show desktop and 390px previews before merging. "Make X follow Y's styling" means restyle X and keep X's layout.
- Bug reports about a mod belong in that mod's own repo. Reply with a link to its issues page.