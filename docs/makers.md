# Maker data

Maker identities come from the exact `author` label on catalog entries. URLs use a
lowercase kebab-case version of that label. Labels that produce the same URL fail
validation rather than being silently merged. Similar labels remain separate.

Optional overrides live in `data/makers/<id>.yaml`. No override is needed for an
automatically generated profile. The schema is `schema/maker.yaml`.

```yaml
bio: A short biography supplied or verified by the maker.
links:
  github: https://github.com/example
  website: https://example.com
```

Every field is optional. The other supported link keys are `discord`, `youtube`,
`reddit`, `x`, `instagram`, and `bandcamp`. Links must be public HTTP(S) URLs without
embedded credentials. The ID must match a maker already named in the catalog.
No profile metadata should be invented.

GitHub links and avatars fall back to the repository owner only when that owner
matches the author label, ignoring case. Website falls back to `author_url`.
Explicit links replace the corresponding fallback. Missing avatars use initials.

`scripts/release-history.js` reads committed `data/github.json` snapshots through
one streaming `git cat-file --batch` process. It deduplicates repository/tag pairs,
applies the documented hdslave repository rename, then merges current metadata.
Historical titles survive sparse later snapshots. History includes only releases
captured by the catalog, not every release ever published on GitHub. Snapshots
start on 2026-11-14; some captured releases predate that date.

Shallow clones, source archives, unreadable history, snapshots larger than 16 MiB,
or a history stream exceeding 30 seconds fall back to current GitHub metadata and
log a warning. Deployment already checks out full history. Runtime and snapshot
count are printed during the data build. Historical release bodies are not shipped.

Per-maker stars and GitHub release counts count each repository once. Releases from a
shared repository use the most specific matching `release_prefix` for the project
link; tags without a matching prefix use the first project in that repository.
Release counts also include existing curated/watch releases for non-GitHub entries,
deduplicated by entry/tag. This includes the ten cached SourceForge releases for
MPC Simple. Unknown publication dates remain null. Counts describe catalog projects,
not the maker's entire GitHub account. Makers without repository data or recorded
releases have `null` counts rather than invented zeroes. `making_since`
means earliest recorded catalog appearance, not when a person started making.

## Page data

`/maker/<id>/` receives `{ maker, projects, history }`:

- `maker`: `id`, `name`, nullable `bio` and `avatar`, `links`, `entry_ids`, `sections`,
  `entry_count`, nullable `release_count`, `stars`, `making_since`,
  `latest_release_at`, and `releases`.
- `projects`: full existing catalog summaries, suitable for `EntryCard`.
- `history`: `{ complete, snapshots }`. `complete` means full local snapshot
  collection succeeded; it does not mean GitHub's complete release history.
- Each release: `key`, canonical `repo`, `tag`, nullable `name`, `published_at`,
  `html_url`, `prerelease`, `author`, `entryId`, `entryName`, `entryPath`, `section`,
  `status`, `label`, `thumb`, and empty `body_html`/`excerpt` for `ReleaseRow`.

`/makers/` receives `{ makers }`, sorted by entry count descending, then name.
These use the same maker shape without `releases` so the index stays small.

Both routes use the existing default OG image. The site does not currently render
OG images at build time. Custom maker images would need a separate raster-rendering
build step producing 1200×630 files and wiring them into each page's `SeoHead`.
