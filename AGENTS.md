# AGENTS.md

House rules for AI agents working on samplemods.com, a community catalog of MPC Sample mods. These are standing maintainer decisions. Follow them without asking. Ask only when a case doesn't fit.

## Before you push

- `npm test` passes. Use `npm run validate` for data-only changes.
- Branch from `origin/main`. Don't push to `main`.
- PRs open as **ready**, not draft. The Codex review bot skips drafts.
- Run `gh pr view <n> --json state` right before you push to an existing PR branch. If it's already merged, open a new PR from `origin/main`.
- After fixing Codex review comments, comment `@codex review` on the PR. It doesn't re-review new pushes by itself.
- Codex's 👍 is not permission to merge. A maintainer merges.
- Don't commit preview or QA screenshots, `artifacts/` or `.screenshots/`. Catalog screenshots under `data/` are the exception.

## What gets in

- **MPC Sample only.** The README or release notes must name the MPC Sample or its firmware (1.3.0.12, 1.4.0.x). "Akai MPC standalone" is not enough. Quote the line in the PR. No explicit support means report it, don't add it.
- If a new repo is a port of an existing entry, update that entry. Don't add a duplicate.
- Skip guides that cover many devices with the Sample as one of them, and dev notes that only summarise entries already in the catalog.
- Paid and closed-source entries are allowed (`price`, `source`).

## Which section

- **Mods:** the stock app keeps running and the project adds features or pages on top.
- **Apps:** it replaces or stops the stock app for the session (a custom OS). Having its own screen doesn't make something an app.
- **Knob FX:** effects loaded through stock 1.4 Custom Plug-In Support. Use `firmware: 1.4.0+`, `install: sd-card`, `runs_on: [device]`.
- **Plugins:** instruments or effects that load inside a host app (Melodee, hdslaveOS) via `hosts:`. They have no `firmware` field; the host entry carries it.
- **Tools:** device add-ons you use from a browser on another device, desktop helpers, and launchers.
- **Dev:** SDKs and libraries, named plainly.

## Entry fields

- **`firmware`:** only builds the maker states, with the quote as a YAML comment. A new build is added alongside 1.3.0.12, never replacing it. Websites and guides have no `firmware`.
- **`firmware_ignore`:** for firmware mentions that aren't support claims. Example CLI output and "not supported" warnings go here, with the reason as a comment.
- **`status: experimental`:** when the maker hasn't recorded a test on an MPC Sample. Quote the line.
- **`based_on`:** when the README says "forked from" or "started from" another project. Quote it.
- **`install: sd-card`:** for anything copied to the card, even if a web installer does part of it.
- **`note`:** almost never. Only use it for a real gotcha the page doesn't show. Never repeat firmware, status or the description.
- **Tags:** never add `ai`, even when the repo topics include it.
- **Repo entries:** no `version` or `released`, and no local `about.md`. The README syncs from GitHub.
- **Renames or moved repos:** move the slug, add `redirect_from`, and update every `compatible:` reference. Don't keep both entries.
- **Contributor credit:** only for people who open the PR themselves. Never set a maker as `--author`.

## Generated data

Never hand-edit generated output: `compat.json`, `github.json`, `data/readme/*`. Never add an entry-specific special case to a generator either. Fix the source YAML or drop the correction.

Compatibility must stay a one-line YAML edit that a stranger can make in GitHub's web editor and CI can validate.

## Screenshots

- Catalog screenshots are **WebP only**, never PNG. Use lossless WebP when it stays small; the guideline is 500 KB or less.
- Use real 320×240 device captures from the emulator. Don't use images of the big MPC's touchscreen, mockups or cropped video frames.
- Only capture publicly released builds. A source-only entry with public source can be built from that source.
- **Knob FX:** capture the normal page and the SHIFT page (`01-<id>.webp`, `02-<id>-shift.webp`). Clear other plugins off the card first.
- In animated WebPs, put the meaningful frame first.

## Tests

Tests use fixtures and invariants. Never assert live catalog facts like entry counts, a named entry's version, or link totals. A community PR or a scheduled refresh would break them.

## Automation

Keep it boring. Automate only high-volume pain. No bots that parse prose and no review churn. Prefer an issue a maintainer can act on over a bot that edits files. Bot PRs from the star list get fixed on their own `auto/add-*` branch.

Discovery sources are read from GitHub secrets. Never name those sites or domains anywhere: code, comments, tests, logs, issues, commits, branch names or PRs.

## Site copy and design

- Use plain words a musician understands. No jargon, evidence tiers or launcher names in labels. What a maker has made is called "Projects".
- Never name a maintainer in site copy. Say "a maintainer".
- Keep the palette in `docs/theme-spec.md`. Accents are only black, white, MPC orange `#ff8a1e` and MPC blue `#008cc1`. Mock up any colour change before building it.
- Icons are Phosphor **Fill** SVGs copied into small Svelte components. No icon package.
- For UI changes, show desktop and 390px previews before merging. "Make X follow Y's styling" means restyle X and keep X's layout.
- Bug reports about a mod belong in that mod's own repo. Reply with a link to its issues page.
