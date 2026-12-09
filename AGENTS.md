# AGENTS.md

House rules for AI agents working on samplemods.com, a community catalog of MPC Sample mods. These are standing maintainer decisions. Follow them without asking. Ask only when a case doesn't fit.

`CONTRIBUTING.md` has the full how-to: adding entries, images, boot reports and star-list PRs. This file covers the rules and the mistakes that keep coming up.

## Where things are

| Path | What it is |
|---|---|
| `data/<section>/<id>/<type>.yaml` | One catalog entry. `<type>` is set per section: `mods/mod.yaml`, `apps/app.yaml`, `plugins/plugin.yaml`, `knob-fx/knob-fx.yaml`, `games/game.yaml`, `tools/tool.yaml`, `guides/guide.yaml`, `dev/dev.yaml` |
| `data/<section>/<id>/screenshots/` | Catalog screenshots, sorted by filename. The first one is the card image |
| `data/media-sources.json` | Credit for every screenshot: `file`, `source`, `repo`, `note` |
| `data/makers/<id>.yaml` | Optional maker profile overrides (`bio`, `links`). See `docs/makers.md` |
| `schema/mod.yaml`, `schema/maker.yaml` | Every field allowed in an entry or a maker file |
| `scripts/` | Build, validation, bots and their tests (`*.test.js`) |
| `src/` | The SvelteKit site |
| `docs/theme-spec.md` | Palette, contrast and components. Read it before any UI work |

**Bot-owned, never edit:** `data/github.json`, `data/readme/**`, `data/contributors.json`, `data/watch.json` and `data/compat.json`. **Generated, never commit:** `src/lib/data.json`, `src/lib/server/details.json`, `static/catalog.json` and `static/media/**`.

## Commands

| When | Run |
|---|---|
| Any data change | `npm run validate` |
| Before every PR | `npm test` |
| Site code or new media | `npm run build` too |
| Preview star-list drafts | `node scripts/check-star-list.js --dry-run` |

## Before you push

- Branch from `origin/main`. Don't push to `main`.
- PRs open as **ready**, not draft. The Codex review bot skips drafts.
- Run `gh pr view <n> --json state` right before you push to an existing PR branch. If it's already merged, open a new PR from `origin/main`.
- Codex's 👍 is not permission to merge. A maintainer merges.
- Don't commit preview or QA screenshots, `artifacts/` or `.screenshots/`. Catalog screenshots under `data/` are the exception.

## What gets in

- **MPC Sample only.** The README or release notes must name the MPC Sample or its firmware (1.3.0.12, 1.4.0.x). "Akai MPC standalone" is not enough. Quote the line in the PR. No explicit support means report it, don't add it.
- A set made for other MPCs where only one item mentions the Sample stays out.
- If a new repo is a port of an existing entry, update that entry. If an entry's `downloads` already links the repo, it's already covered. Don't add a duplicate either way.
- One repo with several separate products (an OS and a boot loader, say) becomes one entry per product.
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

The bot's section guess is wrong more often than anything else. Check it against the README every time.

## Entry fields

- **`name`:** the product name the README uses, as written. Never the repo slug, and never "Name: tagline".
- **`description`:** one or two plain sentences on what it does. For Knob FX, follow the house pattern: "Runs as a Knob FX on the MPC Sample, with A, B and C on the knobs and D, E and F on Shift."
- **`firmware`:** only builds the maker states, with the quote as a YAML comment. A new build is added alongside 1.3.0.12, never replacing it. Websites and guides have no `firmware`.
- **`firmware_ignore`:** for firmware mentions that aren't support claims. Example CLI output and "not supported" warnings go here, with the reason as a comment.
- **`status: experimental`:** when the maker hasn't recorded a test on an MPC Sample, including a tested list that names only other devices. Quote the line.
- **`based_on`:** when the README says "forked from" or "started from" another project. Quote it.
- **`compatible`:** boot launchers only (SampleBoot, MP Selector, HS Boot), meaning "this launcher boots these projects". Never use it to cross-link related projects.
- **`install: sd-card`:** for anything copied to the card, even if a web installer does part of it.
- **`note`:** almost never. Only use it for a real gotcha the page doesn't show. Never repeat firmware, status or the description.
- **Tags:** never add `ai`, even when the repo topics include it. Knob FX entries carry `knob-fx` and `effect`.
- **Repo entries:** no `version` or `released`, and no local `about.md`. The README syncs from GitHub.
- **Renames or moved repos:** move the slug, add `redirect_from`, and update every `compatible:` reference. Don't keep both entries.
- **Maker files:** only facts the maker has published. Never invent a bio or a link.
- **Contributor credit:** only for people who open the PR themselves. Never set a maker as `--author`.

## Generated data

Never hand-edit generated output, and never add an entry-specific special case to a generator. Fix the source YAML or drop the correction.

Compatibility must stay a one-line YAML edit that a stranger can make in GitHub's web editor and CI can validate.

## Screenshots

- Catalog screenshots are **WebP only**, never PNG, even though `CONTRIBUTING.md` lists other formats. Use lossless WebP when it stays small; the guideline is 500 KB or less.
- Use real 320×240 device captures from the emulator. Don't use images of the big MPC's touchscreen, mockups or cropped video frames.
- Only capture publicly released builds. A source-only entry with public source can be built from that source.
- **Knob FX:** capture the normal page and the SHIFT page (`01-<id>.webp`, `02-<id>-shift.webp`). Skip the SHIFT shot when it's identical. Clear other plugins off the card first.
- In animated WebPs, put the meaningful frame first.
- **Credit every screenshot** in `data/media-sources.json`. Emulator shots use the note `Captured by Sample Mods in Virtual MPC Sample (firmware <build>)`, with `source` set to the release that was captured.

## Tests

Tests use fixtures and invariants. Never assert live catalog facts like entry counts, a named entry's version, or link totals. A community PR or a scheduled refresh would break them.

## Site copy and design

- Use plain words a musician understands. No jargon, evidence tiers or launcher names in labels. What a maker has made is called "Projects".
- Never name a maintainer in site copy. Say "a maintainer".
- Keep the palette in `docs/theme-spec.md`. Accents are only black, white, MPC orange `#ff8a1e` and MPC blue `#008cc1`. Mock up any colour change before building it.
- Icons are Phosphor **Fill** SVGs copied into small Svelte components. No icon package.
- For UI changes, show desktop and 390px previews before merging. "Make X follow Y's styling" means restyle X and keep X's layout.
- Bug reports about a mod belong in that mod's own repo. Reply with a link to its issues page.
