# Sample Mods

[![Deploy](https://img.shields.io/github/actions/workflow/status/2wenty2wo/samplemods/deploy.yml?branch=main&label=deploy)](https://github.com/2wenty2wo/samplemods/actions/workflows/deploy.yml)
[![codecov](https://codecov.io/gh/2wenty2wo/samplemods/graph/badge.svg)](https://codecov.io/gh/2wenty2wo/samplemods)
[![Catalog entries](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fsamplemods.com%2Fcatalog.json&query=%24.length&label=catalog&suffix=%20entries)](https://samplemods.com/catalog.json)
[![Catalog data: CC BY 4.0](https://img.shields.io/badge/catalog%20data-CC%20BY%204.0-lightgrey)](LICENSE)

[![Sample Mods: mods, apps, games & tools for the Akai MPC Sample](static/og-default.png)](https://samplemods.com)

**[samplemods.com](https://samplemods.com)** is an independent, community-maintained catalog of mods, apps, games, tools, guides and developer resources for the Akai MPC Sample.

Not affiliated with or endorsed by Akai Professional / inMusic Brands.

## Contribute

The best way to contribute is a pull request made in GitHub's web editor. You don't need to install anything, and you're credited as a contributor once it's merged.

| I want to… | Do this |
|---|---|
| Add a project | On the [Submit page](https://samplemods.com/submit/), pick a section and fill in the starter template |
| Fix, update or remove a listing | Use **Edit on GitHub** at the bottom of the entry page |
| Skip the pull request | Use the ["Suggest a project"](https://github.com/2wenty2wo/samplemods/issues/new?template=new-entry.yml) or ["Fix or update a listing"](https://github.com/2wenty2wo/samplemods/issues/new?template=change-entry.yml) form, and a maintainer adds it for you |

Both routes need a free GitHub account. Issue forms don't count as contributions on GitHub. For entry fields, images and local edits, see [CONTRIBUTING.md](CONTRIBUTING.md).

[Code of Conduct](CODE_OF_CONDUCT.md) · [Security policy](SECURITY.md) · [Accessibility](ACCESSIBILITY.md) · [Licence](LICENSE)

## How it works

- Each entry is a small YAML file in `data/<section>/<id>/`, with optional `logo.*` and `screenshots/` beside it.
- Sections: `mods`, `apps`, `plugins`, `knob-fx`, `games`, `tools`, `guides`, `dev`.
- GitHub stars, READMEs and releases are refreshed automatically every 6 hours for entries with a `repo`.
- The site is built with SvelteKit as a static site and deployed to GitHub Pages on every push to `main`.

## Feeds and reuse

- [samplemods.com/catalog.json](https://samplemods.com/catalog.json): the whole catalog as JSON.
- [samplemods.com/releases.xml](https://samplemods.com/releases.xml): an RSS feed of new releases, also shown on the [Releases page](https://samplemods.com/releases/).

The catalog data (entry YAML, `about.md` files and the compiled metadata) is licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). You can reuse it if you credit Sample Mods with a link to [samplemods.com](https://samplemods.com/). The website code and design are all rights reserved, and third-party material such as logos and screenshots belongs to its owners. See [LICENSE](LICENSE) for details.
