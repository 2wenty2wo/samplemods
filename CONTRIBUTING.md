# Contributing

## Preferred: open a pull request

Use GitHub's web editor so your change becomes a pull request and you're credited as a contributor after squash-merge:

- **New entry:** on the [Submit page](https://samplemods.com/submit/), pick a section — that opens `data/<section>/<your-id>/<type>.yaml` with a starter template (`Propose changes` → PR).
- **Edit a listing:** on any entry page, use **Edit this entry on GitHub** (same editor flow).

Screenshots belong in `data/<section>/<id>/screenshots/`. Catalog PR checks run `npm test` on every PR (including forks).

Rather not edit a file? [Suggest a project](https://github.com/2wenty2wo/samplemods/issues/new?template=new-entry.yml) or [Fix or update a listing](https://github.com/2wenty2wo/samplemods/issues/new?template=change-entry.yml) via an issue form (still needs a GitHub account; issues don't count as contributions) — a maintainer applies those by hand.

## Boot reports

Know GitHub? Add the project id under `compatible:` in the launcher's file and open a PR: [SampleBoot](https://github.com/2wenty2wo/samplemods/edit/main/data/tools/sampleboot/tool.yaml), [MP Selector](https://github.com/2wenty2wo/samplemods/edit/main/data/tools/mpselector/tool.yaml), [HS Boot](https://github.com/2wenty2wo/samplemods/edit/main/data/tools/hs-boot/tool.yaml).
For a successful boot, add one line such as `  - your-project-id`; Shaun reviews and merges the PR.
Record its firmware in `compatible_firmware:`, or a failed boot in `no_boot:`, as `your-project-id: [1.3]` or `[1.3, 1.4]`, with a source quote/link or boot-report number in a comment above. The id must also be in `compatible:`; omit untested lines. Quoted firmware lines work too, and builds normalize them to strings. Keep existing upstream matrix records in `compat.json` bot-managed.
Prefer a form? Use **Did it boot? Tell us** in the entry's launcher box. A bot proposes a source YAML PR for a new result on firmware 1.3 or 1.4; Shaun reviews it before merging. Conflicts get `needs-review`, and unclear or already recorded results get a reply without a PR. Maintainers can re-run **Propose boot report update** with the issue number or re-add `boot-report`; existing PR branches are left untouched.
Change source YAML only; never edit `compat.json` or other generated files.

## Files you shouldn't edit

Pull requests must leave bot-owned `data/github.json`, `data/readme/**`, `data/contributors.json`, and `data/watch.json` untouched. The refresh job updates these every 6 hours. Generated outputs (`src/lib/data.json`, `src/lib/server/details.json`, `static/catalog.json`, and `static/media/**`) are also blocked; edit the source YAML and entry media instead. The **Catalog PR checks** status checks these paths and runs `npm test`. To undo an accidental change, use `git checkout origin/main -- <file>`; remove newly added generated files from the PR as well.

## Add an entry

1. Pick the section matching what the project does. Create a unique kebab-case entry directory; IDs must be unique across all sections.

   | Section | Record path | Purpose |
   |---|---|---|
   | Mods | `data/mods/<id>/mod.yaml` | Extend the stock workflow, including add-ons |
   | Apps | `data/apps/<id>/app.yaml` | Separate music apps with their own workflow |
   | Plugins | `data/plugins/<id>/plugin.yaml` | Instruments and effects that load inside a host app |
   | Games | `data/games/<id>/game.yaml` | Games and game runtimes |
   | Tools | `data/tools/<id>/tool.yaml` | Launchers, converters, emulators and companion tools |
   | Guides | `data/guides/<id>/guide.yaml` | Handbooks, references and modding instructions |
   | Developers | `data/dev/<id>/dev.yaml` | SDKs, libraries and platform sources |

2. Add the YAML record. The folder supplies `id` and `section`; omit both from YAML. Do not add the old `category` field.

   ```yaml
   name: My Project
   description: A concise description of what the project does and where it runs.
   repo: owner/repository
   author: owner
   tags: [sequencer, midi]
   install: sd-card
   ```

   A public GitHub `repo` is preferred — it powers stars, README, and releases on the detail page. Optional fields include `requires` (entry IDs from any section), `hosts` (Plugins need `hosts` — catalog IDs of host apps it runs in; reverse `plugins` is computed — or `firmware` when they run in the stock Akai plug-in support), `based_on` (entry IDs this project was forked or built from and runs instead of; use `requires` if the original must be installed first; the reverse `derived` list is computed), `compatible` (entry IDs a launcher is confirmed to work with; reverse `launchers` is computed), `redirect_from` (former entry IDs after a rename or repo move), `firmware`, `website`, `reddit` (the project's subreddit URL, shown as a Reddit button), and `status` (`stable`, `beta`, `experimental`, `archived`, `removed`, `concept`; `removed` marks entries whose author deleted the source repository while preserving the last captured catalog snapshot). State firmware compatibility only when the project documents it. GitHub stars/releases/activity are enriched automatically when `repo` is set.

   When a product is renamed or moves repo, move the entry folder/slug to the new id, add `redirect_from: [old-id]` (more than one old id is fine), and update every `compatible` / works-with reference to the new id. Old URLs under the canonical section and legacy `/mod/` prerender as redirect stubs.

   For paid or closed releases that are not on GitHub, omit `repo` and set `website` instead (required without a repo). Set `author_url` for a maker's website or profile. GitHub enrichment and star-list matching skip entries without `repo`.

   Entries may include a hand-written `about.md` beside their YAML. It fills the detail page's About section through the same Markdown sanitizer as GitHub READMEs; relative links and images resolve against `website` (or the repo when present). A local `about.md` overrides the cached GitHub README, which is useful when a repo's README is thin. When the right page is another Markdown file in the repo (a port's own guide, say), set `readme_path` to its path from the repo root, such as `readme_path: ports/mpc-sample/README.md`. Its relative links and images resolve from that file's folder. If that file can't be fetched, the last good copy stays; with no copy, About stays empty rather than showing the root README.

Optional `videos` adds YouTube selections under the screenshots. Each item needs a `title` and a `url`, which can be a `youtube.com/watch?v=`, `youtu.be/`, `youtube.com/shorts/` or `/embed/` link, or the bare 11-character video ID. Anything else, including other hosts or the same video listed twice, fails validation. The title labels the play button and player for assistive technology. Videos load only after a reader clicks:

```yaml
videos:
  - title: Full walkthrough
    url: https://youtu.be/dQw4w9WgXcQ
```

To pick up a project's new uploads automatically, add `youtube_watch` with the maker's canonical channel ID (it starts with `UC`; a `@handle` will not work) and one or more title phrases. By default, a title must contain any phrase as whole words, ignoring case and punctuation (`MP Selector` matches "MP Selector: Day One" but not "MP Selectors"). Add `match: all` to require every listed phrase, in any order. In the example below, both `Melodee` and `Sample` must appear. Omit `match` for the default behavior; other values are rejected.

The 6-hourly refresh job reads each channel's public feed once, without an API key. It caches videos that satisfy at least one project's complete rule in `data/watch.json`; each project's build applies its own rule to that cache. Manual and matched videos share newest-first order using cached publication dates. Manual titles win duplicates; undated videos follow in YAML order. Contributors never need to enter dates.

The feed only lists a channel's most recent uploads, so the cache keeps earlier matches as they age out and drops videos whose edited titles no longer match any active rule. Editing or removing a rule takes effect on the next build; a broader rule can find older videos only while they are still in the feed or cache.

```yaml
youtube_watch:
  channel: UCuJ9BbutHrMuYXZr_j-nDhw
  keywords: ["Melodee", "Sample"]
  match: all
```

   For repo-less entries, optional `version: "1.2.3"` and `released: "2026-11-07"` provide a hand-maintained latest release linked to `website`. Quote the date and use a real YYYY-MM-DD calendar date. Record a source note when using a product-page update date. GitHub release metadata remains authoritative for entries with `repo`. Optional `watch: https://…` points at an upstream URL the refresh job polls every 6 hours and reports changes in a `release-watch` issue by default. Prefer an RSS/Atom feed or a stable JSON endpoint over a plain HTML page. Add `watch_version` alongside `watch` to propose a PR when its regex, with exactly one capture group, captures a different version in the newest feed item's title or link and the item has a publication date, with captured hyphens converted to spaces.

   Optional `watch_pages: [https://example.com/#section-id]` watches partner HTML pages (any entry, with or without `repo`). A URL `#fragment` fingerprints only that element's visible text; without a fragment, the whole page text is used. Markup-only churn is ignored. On text change, a `release-watch` issue includes added/removed lines so maintainers can update fields such as `compatible`.


   Use `price: free`, `paid`, or `pay-what-you-want`; omitted prices default to `free`. Optional `price_note` adds a short clarification such as `Suggested €9.99` (up to 160 characters). Use `source: open` or `closed`; the default is `open` with a repository and `closed` without one. Set it explicitly when the repository hosts only downloads or documentation for closed-source software. These labels describe access to the project; its licence may have additional conditions.

   Add documented quick facts: `runs_on: [device]` (`device`, `desktop`, `browser`, `docs`) and `audience: [musician]` (`musician`, `player`, `developer`, `curious`). Installation choices are `sd-card`, `boot-thingy`, `web-installer`, `ssh`, `desktop`, `usb-midi`, and `none`. Describe the primary installation route; a browser installer does not mean the installed project runs in a browser. Leave uncertain facts out.

3. Put optional media beside the YAML, credit its upstream source in `data/media-sources.json`, then run `npm test` and `npm run build` before opening a pull request.

### Automatic MPC ZIP downloads

For a single GitHub release page, omit `downloads` entirely. The default button follows the synced release. Keep rolling links such as `/releases/latest` for separate firmware repositories. If compatibility requires a specific version, explain why with `pin_reason` beside that button’s `url`.

For entries with a `repo`, select a release attachment or a file in the default branch’s `downloads/` folder. Use `url` instead for a fixed button.

```yaml
downloads:
  - label: Echo — MPC ZIP
    release_prefix: Echo-v
    asset_pattern: "*-mpc.zip"
  - label: Delay — MPC ZIP
    path: downloads/delay-*-mpc.zip
```

Enrichment checks the highest stable `X.Y.Z` tag after the prefix among the latest 100 releases. Exactly one uploaded, nonempty MPC ZIP must match. Narrow `asset_pattern` with a literal prefix if needed. For `path`, `*` is the version and the selected URL is pinned to the checked commit.

Until the first successful sync, unresolved buttons are omitted. Later failures keep the previous link and emit an Actions warning. This checks metadata, not ZIP contents or hardware compatibility.

### Knob FX controls

The metadata refresh reads `plugin.json` from automatic MPC ZIPs or one unambiguous `-MPC.zip`, `-MPC-Sample.zip` or `-mpc-sdk.zip` on the latest stable release. It skips fixed downloads, ambiguous builds and unconfigured product prefixes. No binaries are run. The Controls section shows the manifest labels in order, ARM build files present, and label changes since the previous inspected package. It is not evidence of hardware testing.

The inspector uses Python 3’s standard library and existing release metadata. It processes up to 12 changed packages per refresh (8 MiB per ZIP, 64 KiB per manifest). Unchanged files are not fetched again. Actions warnings identify unreadable packages. No ZIPs are committed.

## Discovery checklist

The daily discovery job groups candidates in the catalog bot’s **Discovery candidates** issue. Preview with `node scripts/discover.js --dry-run` using a GitHub token with read access to the star list, issues and pull requests. The preview reads existing decisions without editing the issue.

- **Ready** is a request for human review. The README or latest stable release must explicitly support MPC Sample, and a single matching uploaded MPC ZIP must return a ZIP signature. This does not establish archive integrity, a successful install or hardware testing.
- **Waiting** keeps unresolved projects beyond the search window. Up to ten GitHub candidates are checked per run in a rotating window. External links, source-only tools and nonstandard packages may need manual review. A missing result is not a rejection.
- **In progress** links a matching catalog PR. A closed, unmerged proposal can return for review if it is not already handled by the star list.
- **Dismissed** keeps checked rows. Tick only permanent skips, not projects awaiting a release. **Published** matches leave the active queue automatically.

Discovery does not star, publish or merge anything. Star a ready project to request a draft, or submit an entry directly, not both.

## Add images

| Entry-relative path | Purpose |
|---|---|
| `logo.svg` (or `.png`, `.webp`, `.jpg`, `.jpeg`, `.gif`) | Project logo |
| `screenshots/01-splash.webp` | Screenshots or photos, sorted by filename; first image becomes the card image |

For example, an app's image belongs at `data/apps/<id>/screenshots/01-splash.webp`. Use WebP for catalog screenshots. Prefer lossless WebP when the file stays at or below **500 KB**. Validation warns for larger files. Media directories without the correct YAML record, duplicate IDs, unknown sections and incorrect record filenames fail validation.

The media-source `file` value stays relative to the entry directory, such as `screenshots/01-splash.webp`; retain `source`, `repo` and any existing notes. Use media you have permission to publish and preserve applicable notices.

`scripts/build-data.js` copies source images into generated `static/media/<id>/` and writes those URLs into the public catalog. Do not edit or commit generated media, `src/lib/data.json`, `src/lib/server/details.json` or `static/catalog.json`. The originals remain beside the YAML.

MPC Sample screen captures (320x240, or similar 4:3 images) and device photos are both supported. Existing entry IDs and dependency references should remain unchanged when moving an entry between sections.

## Refreshed project content

Run `npm run enrich` with `GITHUB_TOKEN` set to refresh `data/github.json` and the committed raw Markdown caches in `data/readme/<id>.md`. The daily enrichment workflow commits both. Unchanged content is not rewritten; API failures preserve the previous snapshot. Do not edit the README caches manually.

The cache records the default branch and README path, the latest three release descriptions (up to 12,000 characters each), contributors, open issues and last default-branch commit date. The GitHub open-issue counter includes pull requests. Contributors include anonymous contributors where GitHub reports them; GitHub may cache the count.

Builds sanitize README/release Markdown, resolve relative links and images against the source repository, remove badges and matching duplicate titles, and keep full content in server-only detail data. Only canonical detail pages receive rich content; redirect pages return just an ID and canonical URL. The public catalog and homepage import contain summaries and quick facts only. Dependency cards receive only referenced entries' IDs, sections, names and thumbnail paths. A release's `truncated` flag links readers back to its full GitHub page; empty or absent READMEs produce empty HTML.

## Entries from the star list

The daily star-list workflow opens one `star-list` pull request per missing repository on `auto/add-<id>`. It guesses a section from repository metadata, then README keywords, and adds a draft YAML record for review. It skips IDs already used in any section and existing open PRs. Each candidate runs `npm test`; a failure produces a draft PR with the error log. Existing remote files are preserved on retries. The tracking issue links to the PRs and closes once every starred repository is in the catalog.

Review the guessed section and description, and add a screenshot when available, before merging. Automation writes only `auto/add-*` branches and never updates `main` directly. In **Settings > Actions > General > Workflow permissions**, enable **Allow GitHub Actions to create and approve pull requests**. The workflow needs contents, pull-requests and issues write permissions; `STAR_LIST_TOKEN` remains an optional separate token for reading the list.

Preview locally with `node scripts/check-star-list.js --dry-run` (uses the local `gh` login when no token is set). Dry run prints proposed YAML and PR bodies without changing files, branches, PRs or issues. Section guesses and descriptions are starting points, not verified project research.