/** @type {Record<string, string>} */
export const SECTION_LABELS = {
  mods: "Mods",
  apps: "Apps",
  plugins: "Plugins",
  "knob-fx": "Knob FX",
  games: "Games",
  tools: "Tools",
  guides: "Guides",
  dev: "Developer",
};

/** @type {Record<string, string>} */
export const SECTION_SINGULAR = {
  mods: "mod",
  apps: "app",
  plugins: "plugin",
  "knob-fx": "knob-fx",
  games: "game",
  tools: "tool",
  guides: "guide",
  dev: "dev",
};

/** @type {Record<string, string>} */
export const SECTION_SINGULAR_LABELS = {
  mods: "MOD",
  apps: "APP",
  plugins: "PLUGIN",
  "knob-fx": "KNOB FX",
  games: "GAME",
  tools: "TOOL",
  guides: "GUIDE",
  dev: "DEV",
};

/** @type {Record<string, string>} */
export const SECTION_EXPLAINERS = {
  mods: "Mods add features to the stock MPC Sample firmware, keeping its familiar workflow.",
  apps: "Apps run their own workflow and interface on the MPC Sample.",
  plugins:
    "Instruments and effects that load inside a host app such as Melodee or hdslaveOS.",
  "knob-fx":
    "On stock MPC Sample firmware 1.4+, use these effects as Knob FX during playback or as Input FX to process incoming audio while sampling.",
  games: "Games and game runtimes playable directly on the MPC Sample.",
  tools:
    "Launchers, emulators and computer or browser companions for the MPC Sample.",
  guides:
    "Handbooks, hardware references and step-by-step modding instructions.",
  dev: "SDKs, libraries and platform source code for building your own MPC Sample projects.",
};

/** @type {Record<string, string>} */
export const SECTION_GLOW = {
  mods: "#FF4D7D",
  apps: "#2EE65A",
  plugins: "#FF9E2C",
  "knob-fx": "#18E2C4",
  games: "#C8F526",
  tools: "#B07CFF",
  guides: "#E8C811",
  dev: "#1DA1DB",
};

/** @type {Record<string, string>} */
export const SECTION_TINTS = {
  mods: "#E8A0B4",
  apps: "#A8E8B8",
  plugins: "#E8C8A0",
  "knob-fx": "#98E8DC",
  games: "#D8E8A0",
  tools: "#C8B0E8",
  guides: "#E8D888",
  dev: "#98CEE8",
};

/** @type {Record<string, string>} */
export const INSTALL_LABELS = {
  "sd-card": "SD card",
  "boot-thingy": "Boot Thingy",
  "web-installer": "Web installer",
  ssh: "SSH",
  desktop: "Desktop",
  "usb-midi": "USB-MIDI",
  none: "",
};

/** @type {Record<string, string>} */
export const RUNS_ON_LABELS = {
  device: "MPC Sample",
  desktop: "Desktop",
  browser: "Browser",
  docs: "Docs",
};

/** @type {Record<string, string>} */
export const AUDIENCE_LABELS = {
  musician: "Musicians",
  player: "Players",
  developer: "Developers",
  curious: "Curious",
};

export const SECTIONS = Object.keys(SECTION_LABELS);

/** Sections whose projects boot from SD-card launchers (boots-matrix targets). */
export const BOOTABLE_SECTIONS = ["mods", "apps", "games"];

/** @type {Record<string, string>} */
export const FIRMWARE_FILTER_LABELS = {
  1.4: "1.4",
  1.3: "1.3",
  none: "Not stated",
};

/** @type {Record<string, string>} */
export const FIRMWARE_FILTER_PARAMS = {
  1.4: "1-4",
  1.3: "1-3",
  none: "none",
};

export const FIRMWARE_FILTERS = ["1.4", "1.3", "none"];

/** @type {Record<string, string>} */
export const FIRMWARE_FILTER_GLOW = {
  1.4: "#2EE65A",
  1.3: "#F8B800",
  none: "#A0A0A0",
};

/** @param {string} fw */
export function firmwareFilterLabel(fw) {
  return FIRMWARE_FILTER_LABELS[fw] ?? fw;
}

/** @param {string} fw */
export function firmwareFilterParam(fw) {
  return FIRMWARE_FILTER_PARAMS[fw] ?? fw;
}

/** @param {string} fw */
export function firmwareFilterGlow(fw) {
  return FIRMWARE_FILTER_GLOW[fw] ?? "#FF8A1E";
}

/**
 * Homepage filter: membership in `firmware_lines`; `none` = no lines.
 * @param {{ firmware_lines?: string[] } | null | undefined} mod
 * @param {string} firmware
 */
export function matchesFirmwareFilter(mod, firmware) {
  const lines = Array.isArray(mod?.firmware_lines) ? mod.firmware_lines : [];
  if (!firmware) return true;
  if (firmware === "none") return lines.length === 0;
  return lines.includes(firmware);
}

/**
 * Resolve a ?fw= query parameter to the canonical firmware filter key.
 * @param {string | null | undefined} param
 * @returns {string}
 */
export function firmwareFromParam(param) {
  if (!param) return "";
  const clean = String(param).trim().toLowerCase();
  if (clean === "1-4" || clean === "1.4") return "1.4";
  if (clean === "1-3" || clean === "1.3") return "1.3";
  if (clean === "none" || clean === "not-stated") return "none";
  return "";
}

/** Default number of catalog cards shown before pressing "Load more". */
export const CATALOG_PAGE_SIZE = 24;
export const RELEASE_PAGE_SIZE = 50;

/**
 * Resolve a ?show= query parameter to a catalog display limit (at least fallback).
 * @param {string | null | undefined} param
 * @param {number} [fallback]
 * @returns {number}
 */
export function showLimitFromParam(param, fallback = CATALOG_PAGE_SIZE) {
  if (!param) return fallback;
  const clean = String(param).trim();
  if (!/^\d+$/.test(clean)) return fallback;
  const parsed = Number.parseInt(clean, 10);
  if (!Number.isSafeInteger(parsed) || parsed <= fallback) return fallback;
  return parsed;
}

/**
 * When an entry last got something new to download: its latest GitHub release,
 * or its last commit when it doesn't publish releases (people grab the repo).
 * @param {{ latest_release?: { published_at?: string | null } | null, last_commit_at?: string | null, pushed_at?: string | null }} entry
 * @returns {string | null}
 */
export function updatedAt(entry) {
  return entry.latest_release?.published_at || entry.last_commit_at || entry.pushed_at || null;
}

/** The sort dropdown on the catalog and maker pages. */
export const SORT_OPTIONS = [
  { value: "popular", label: "Popular" },
  { value: "name", label: "Name (A–Z)" },
  { value: "added", label: "Newly added" },
  { value: "updated", label: "Recently updated" },
  { value: "stars", label: "GitHub stars (most first)" }
];

/** Offer Most loved once the hearts API is available. */
export const LOVED_SORT_OPTION = { value: "loved", label: "Most loved" };

/** @param {boolean} [includeLoved] */
export function sortOptions(includeLoved = false) {
  if (!includeLoved) return SORT_OPTIONS;
  return [SORT_OPTIONS[0], LOVED_SORT_OPTION, ...SORT_OPTIONS.slice(1)];
}

/** @param {string | null | undefined} value @param {boolean} includeLoved */
export function sortFromParam(value, includeLoved) {
  const options = sortOptions(includeLoved);
  return (options.find((option) => option.value === value) ?? options[0]).value;
}

/**
 * A sorted copy of `entries` for a SORT_OPTIONS value; anything else sorts by name.
 * @template {Parameters<typeof updatedAt>[0] & { id?: string, name: string, popular?: number, stars?: number | null, added?: string | null }} T
 * @param {T[]} entries
 * @param {string} sort
 * @param {Record<string, number> | null} [heartCounts]
 * @returns {T[]}
 */
export function sortEntries(entries, sort, heartCounts = null) {
  const byName = (/** @type {T} */ a, /** @type {T} */ b) => a.name.localeCompare(b.name);
  return [...entries].sort((a, b) => {
    if (sort === "popular") return (b.popular ?? 0) - (a.popular ?? 0) || byName(a, b);
    if (sort === "loved" && heartCounts) {
      const aCount = a.id ? (heartCounts[a.id] ?? 0) : 0;
      const bCount = b.id ? (heartCounts[b.id] ?? 0) : 0;
      return bCount - aCount || byName(a, b);
    }
    if (sort === "stars") return (b.stars ?? -1) - (a.stars ?? -1) || byName(a, b);
    if (sort === "added") return newestFirst(a.added, b.added) || byName(a, b);
    if (sort === "updated") return newestFirst(updatedAt(a), updatedAt(b)) || byName(a, b);
    return byName(a, b);
  });
}

/**
 * Sort comparator for two date strings, newest first. Missing or unparseable dates go last.
 * @param {string | null | undefined} a
 * @param {string | null | undefined} b
 * @returns {number}
 */
export function newestFirst(a, b) {
  const at = a ? Date.parse(a) : NaN;
  const bt = b ? Date.parse(b) : NaN;
  if (Number.isNaN(at)) return Number.isNaN(bt) ? 0 : 1;
  if (Number.isNaN(bt)) return -1;
  return bt - at;
}

/**
 * How many filters behind the phone "More filters" button are on (firmware and sort), 0 to 2.
 * Unknown values and the current default sort count as off.
 * @param {{ firmware?: string | null, sort?: string | null, showLovedSort?: boolean }} [filters]
 * @returns {number}
 */
export function hiddenFilterCount({ firmware, sort, showLovedSort = false } = {}) {
  return (
    (FIRMWARE_FILTERS.includes(/** @type {string} */ (firmware)) ? 1 : 0) +
    (sortFromParam(sort, showLovedSort) !== sortFromParam(null, showLovedSort) ? 1 : 0)
  );
}

/** Catalog YAML filename per section (matches scripts/catalog.js). */
/** @type {Record<string, string>} */
export const SECTION_YAML_FILES = {
  mods: "mod.yaml",
  apps: "app.yaml",
  plugins: "plugin.yaml",
  "knob-fx": "knob-fx.yaml",
  games: "game.yaml",
  tools: "tool.yaml",
  guides: "guide.yaml",
  dev: "dev.yaml",
};

export const CATALOG_GITHUB_REPO = "2wenty2wo/samplemods";
export const EDIT_ENTRY_LABEL = "Edit this page";

/** @param {string} section */
export function sectionYamlFile(section) {
  return SECTION_YAML_FILES[section] ?? `${sectionSingular(section)}.yaml`;
}

/**
 * GitHub web editor for an existing entry YAML (forks + Propose changes for non-collaborators).
 * @param {{ id: string, section: string }} entry
 */
export function githubEditEntryUrl(entry) {
  const file = sectionYamlFile(entry.section);
  return `https://github.com/${CATALOG_GITHUB_REPO}/edit/main/data/${entry.section}/${entry.id}/${file}`;
}

const RESERVED_GITHUB_OWNERS = new Set([
  "about",
  "apps",
  "collections",
  "explore",
  "features",
  "issues",
  "login",
  "marketplace",
  "new",
  "notifications",
  "orgs",
  "pricing",
  "pulls",
  "settings",
  "signup",
  "sponsors",
  "topics",
]);

/**
 * Kebab-case entry ID derived from a repository name (matches scripts/check-star-list.js repoId).
 * @param {string} repo
 */
export function slugifyRepoName(repo) {
  return String(repo ?? "")
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Humanised display name from a repository name (dashes/underscores become spaces).
 * @param {string} repo
 */
export function humanizeRepoName(repo) {
  return String(repo ?? "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
}

/**
 * Parse `owner/repo` from a GitHub repository URL (supports `.git`, trailing slashes, `/tree/...`).
 * @param {string | null | undefined} input
 * @returns {{ owner: string, repo: string, id: string } | null}
 */
export function parseGithubRepoUrl(input) {
  const raw = String(input ?? "").trim();
  if (!raw) return null;
  const candidate = /^(?:www\.)?github\.com\//i.test(raw)
    ? `https://${raw}`
    : raw;
  let parsed;
  try {
    parsed = new URL(candidate);
  } catch {
    return null;
  }
  if (
    !["https:", "http:"].includes(parsed.protocol) ||
    parsed.username ||
    parsed.password
  ) {
    return null;
  }
  const host = parsed.hostname.toLowerCase();
  if (host !== "github.com" && host !== "www.github.com") return null;
  const parts = parsed.pathname.split("/").filter(Boolean);
  if (parts.length < 2) return null;
  const owner = parts[0];
  const repo = parts[1].replace(/\.git$/i, "");
  if (RESERVED_GITHUB_OWNERS.has(owner.toLowerCase())) return null;
  if (!/^[a-z0-9](?:[a-z0-9-]{0,38})$/i.test(owner)) return null;
  if (!repo || repo === "." || repo === ".." || !/^[a-z0-9._-]+$/i.test(repo))
    return null;
  const id = slugifyRepoName(repo);
  if (!id) return null;
  return { owner, repo, id };
}

const GENERIC_PATH_SEGMENTS = new Set([
  "about",
  "download",
  "downloads",
  "en",
  "home",
  "index",
  "latest",
  "page",
  "post",
  "posts",
  "product",
  "products",
  "project",
  "projects",
  "release",
  "releases",
  "shop",
  "store",
  "us",
]);

/**
 * Derive a clean project token from a non-GitHub URL's last meaningful path segment,
 * or fall back to its hostname minus `www.` and TLD.
 * @param {URL} parsed
 */
function inferWebsiteToken(parsed) {
  const segments = parsed.pathname.split("/").filter(Boolean);
  for (let i = segments.length - 1; i >= 0; i -= 1) {
    let seg = segments[i];
    try {
      seg = decodeURIComponent(seg);
    } catch {
      // keep raw segment if percent-encoding is malformed
    }
    seg = seg.replace(/\.(?:html?|php|aspx?)$/i, "").trim();
    if (!seg || seg.length <= 1 || /^\d+$/.test(seg)) continue;
    if (GENERIC_PATH_SEGMENTS.has(seg.toLowerCase())) continue;
    const withoutNumericSuffix = seg.replace(/-\d+$/, "");
    if (withoutNumericSuffix && /[a-z]/i.test(withoutNumericSuffix)) {
      seg = withoutNumericSuffix;
    }
    if (slugifyRepoName(seg)) return seg;
  }
  const host = parsed.hostname
    .toLowerCase()
    .replace(/^www\./, "")
    .replace(/\.(?:co|com|org|net)\.[a-z]{2}$/i, "")
    .replace(/\.[^.]+$/, "");
  return host;
}

/**
 * Parse either a GitHub repo URL or any other http(s) project URL.
 * GitHub URLs keep strict `owner/repo` parsing; other http(s) URLs become `website` entries.
 * @param {string | null | undefined} input
 * @returns {
 *   | { kind: 'github', owner: string, repo: string, id: string, name: string }
 *   | { kind: 'website', website: string, id: string, name: string }
 *   | null
 * }
 */
export function parseProjectUrl(input) {
  const raw = String(input ?? "").trim();
  if (!raw) return null;
  const candidate = /^(?:www\.)?github\.com\//i.test(raw)
    ? `https://${raw}`
    : raw;
  let parsed;
  try {
    parsed = new URL(candidate);
  } catch {
    return null;
  }
  if (
    !["https:", "http:"].includes(parsed.protocol) ||
    parsed.username ||
    parsed.password
  ) {
    return null;
  }
  const host = parsed.hostname.toLowerCase();
  if (host === "github.com" || host === "www.github.com") {
    const gh = parseGithubRepoUrl(raw);
    if (!gh) return null;
    return {
      kind: "github",
      ...gh,
      name: humanizeRepoName(gh.repo) || gh.repo,
    };
  }
  if (!host.includes(".") || host.startsWith(".") || host.endsWith("."))
    return null;
  const token = inferWebsiteToken(parsed);
  const id = slugifyRepoName(token);
  if (!id) return null;
  const name = humanizeRepoName(token.replace(/\./g, " ")) || id;
  return { kind: "website", website: parsed.href, id, name };
}

/** @param {string} value */
function yamlScalar(value) {
  // Quote anything YAML could read as a non-string (808, true, null, 1e3) or that has special chars.
  if (
    !/^[a-z][\w .-]*$/i.test(value) ||
    /^(true|false|yes|no|on|off|null)$/i.test(value) ||
    / $/.test(value)
  ) {
    return JSON.stringify(value);
  }
  return value;
}

/**
 * Build a section starter, optionally filled in from a GitHub repo or website.
 * @param {{ owner?: string, repo?: string, website?: string, name?: string, section: string }} opts
 */
export function buildNewEntryYaml({
  owner,
  repo,
  website,
  name: givenName,
  section,
}) {
  const name =
    givenName || humanizeRepoName(repo ?? "") || repo || "My Project";
  const isGuides = section === "guides";
  const hasRepo = owner && repo;
  const audience =
    section === "dev"
      ? "[developer]"
      : section === "games"
        ? "[player, musician]"
        : isGuides
          ? "[curious]"
          : "[musician]";
  const lines = [
    `name: ${yamlScalar(name)}`,
    "description: # required: one sentence on what it does",
  ];
  if (hasRepo) {
    lines.push(`repo: ${owner}/${repo}`);
  } else if (website) {
    lines.push(
      `website: ${website}`,
      "# repo: owner/name   # add if there's a GitHub repo",
    );
  } else {
    lines.push(
      "repo: owner/repository",
      "# No GitHub repo? Replace the repo line with the project website:",
      "# website: https://example.com/project",
    );
  }
  lines.push(
    hasRepo ? `author: ${yamlScalar(owner)}` : "author: # required: maker’s public name or handle",
  );
  if (isGuides) {
    lines.push("install: none", "runs_on: [docs]");
  } else if (section === "tools" || section === "dev") {
    lines.push(
      `# install: choose one of ${Object.keys(INSTALL_LABELS).join(", ")}`,
      `# runs_on: use brackets and choose from ${Object.keys(RUNS_ON_LABELS).join(", ")}`,
    );
  } else {
    lines.push("install: sd-card", "runs_on: [device]");
  }
  if (section === "knob-fx") {
    lines.push("firmware: 1.4.0+");
  }
  lines.push(`audience: ${audience}`);
  if (section === "plugins") {
    lines.push("# hosts: [melodee-sample]   # required for plugins");
  }
  lines.push(section === "knob-fx" ? "tags: [knob-fx, effect]" : "# tags: [example]");
  return `${lines.join("\n")}\n`;
}

/**
 * GitHub "Create new file" URL with starter YAML for a catalog section.
 * @param {string} section
 * @param {string} [entryId='your-id']
 * @param {string} [yaml]
 */
export function githubNewEntryUrl(section, entryId = "your-id", yaml) {
  const file = sectionYamlFile(section);
  const id = String(entryId || "your-id").trim() || "your-id";
  const params = new URLSearchParams({
    filename: `${id}/${file}`,
    value: yaml ?? buildNewEntryYaml({ section }),
  });
  return `https://github.com/${CATALOG_GITHUB_REPO}/new/main/data/${section}?${params}`;
}

/** Issue form for contributors who prefer not to edit a file. */
export function githubChangeEntryIssueUrl(entryUrl = "") {
  const params = new URLSearchParams({ template: "change-entry.yml" });
  if (entryUrl) params.set("entry", entryUrl);
  return `https://github.com/${CATALOG_GITHUB_REPO}/issues/new?${params}`;
}

export function githubNewEntryIssueUrl() {
  return `https://github.com/${CATALOG_GITHUB_REPO}/issues/new?template=new-entry.yml`;
}

/** Boot report form, optionally prefilling the catalog entry. */
export function githubBootReportIssueUrl(entryUrl = "", launcher = "", firmware = "", name = "") {
  const params = new URLSearchParams({ template: "boot-report.yml" });
  if (entryUrl) params.set("entry", entryUrl);
  if (launcher) params.set("launcher", launcher);
  if (firmware) params.set("firmware", firmware);
  const title = [name, [launcher, firmware].filter(Boolean).join(" ")].filter(Boolean).join(" - ");
  if (title) params.set("title", `Boot report: ${title}`);
  return `https://github.com/${CATALOG_GITHUB_REPO}/issues/new?${params}`;
}

/**
 * Empty "Boots from" / Did-it-boot prompt for SD-card projects that can boot from a launcher.
 * Entries that already have launcher rows still show their box via launcherIds.
 * @param {{ install?: string, section?: string } | null | undefined} entry
 */
export function bootReportEligible(entry) {
  return (
    entry?.install === "sd-card" &&
    BOOTABLE_SECTIONS.includes(entry.section ?? "")
  );
}

/**
 * True when website is on the same GitHub repo as `repo` (e.g. …/releases/latest).
 * @param {string | null | undefined} website
 * @param {string | null | undefined} repo nameWithOwner
 */
export function websiteDuplicatesGithubRepo(website, repo) {
  return targetsGithubRepo(website, repo, false);
}

/**
 * Match a repository by owner and name, not by a URL prefix.
 * @param {string | null | undefined} url
 * @param {string | null | undefined} repo
 * @param {boolean} [includeFiles] Also check GitHub's raw, archive and API hosts.
 */
export function targetsGithubRepo(url, repo, includeFiles = true) {
  if (!url || !repo) return false;
  try {
    const { hostname, pathname } = new URL(url);
    const parts = pathname.split("/").filter(Boolean);
    if (!/^(?:www\.)?github\.com$/i.test(hostname)) {
      if (!includeFiles) return false;
      if (hostname === "api.github.com") {
        if (parts.shift() !== "repos") return false;
      } else if (!["raw.githubusercontent.com", "codeload.github.com"].includes(hostname)) return false;
    }
    const [owner, name] = parts;
    if (!owner || !name) return false;
    return decodeURIComponent(`${owner}/${name}`).replace(/\.git$/i, "").toLowerCase() === repo.toLowerCase();
  } catch {
    return false;
  }
}

/** @param {string} section */
export function sectionLabel(section) {
  return SECTION_LABELS[section] ?? section;
}

/** @param {string} section */
export function sectionSingular(section) {
  return SECTION_SINGULAR[section] ?? section;
}

/** @param {string} section */
export function sectionSingularLabel(section) {
  return SECTION_SINGULAR_LABELS[section] ?? String(section).toUpperCase();
}

/** @param {string} section */
export function sectionExplainer(section) {
  return SECTION_EXPLAINERS[section] ?? "";
}

/**
 * Resolve a ?section= query parameter (singular or plural) to the canonical section key.
 * @param {string | null | undefined} param
 * @returns {string}
 */
export function sectionFromParam(param) {
  if (!param) return "";
  const clean = String(param).trim().toLowerCase();
  if (SECTION_LABELS[clean]) return clean;
  for (const [sec, sing] of Object.entries(SECTION_SINGULAR)) {
    if (sing === clean) return sec;
  }
  if (clean === "developers" || clean === "developer") return "dev";
  return "";
}

/**
 * Canonical detail path with trailing slash, e.g. "/game/mp-doom/".
 * @param {{ id: string, section: string }} entry
 */
export function entryPath(entry) {
  return `/${sectionSingular(entry.section)}/${entry.id}/`;
}

/** @param {string} section */
export function sectionGlow(section) {
  return SECTION_GLOW[section] ?? "#FF9E2C";
}

/** @param {string} section */
export function sectionTint(section) {
  return SECTION_TINTS[section] ?? "#BEBBB6";
}

/**
 * @param {string | null | undefined} install
 * @returns {string | null}
 */
export function installLabel(install) {
  if (!install || install === "none") return null;
  return INSTALL_LABELS[install] ?? install;
}

/** @param {string} target */
export function runsOnLabel(target) {
  return RUNS_ON_LABELS[target] ?? target;
}

/** @param {string} aud */
export function audienceLabel(aud) {
  return AUDIENCE_LABELS[aud] ?? aud;
}

/**
 * Hostname for CTA / credit copy (strips www.).
 * @param {string | null | undefined} url
 * @returns {string | null}
 */
export function hostnameOf(url) {
  if (!url) return null;
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

/**
 * Card/hero chip for any non-free price (paid or pay-what-you-want).
 * @param {string | null | undefined} price
 * @returns {string | null}
 */
export function priceBadge(price) {
  if (!price || price === "free") return null;
  return "$ Paid";
}

/**
 * Quick-facts price line, e.g. "Pay what you want · Suggested €9.99" or "Free".
 * @param {string | null | undefined} price
 * @param {string | null | undefined} note
 */
export function priceFact(price, note) {
  const base =
    !price || price === "free"
      ? "Free"
      : price === "paid"
        ? "Paid"
        : price === "pay-what-you-want"
          ? "Pay what you want"
          : price;
  return note ? `${base} · ${note}` : base;
}

/**
 * Quick-facts source line.
 * @param {string | null | undefined} source
 */
export function sourceFact(source) {
  if (source === "mixed") return "Mixed source";
  if (source === "available") return "Source available";
  return source === "closed" ? "Closed source" : "Open source";
}

/**
 * Initials after stripping leading MPC/Sample prefixes so
 * "MPC Sample DOOM" → "DO", not "MS".
 * @param {string} name
 */
export function initials(name) {
  let cleaned = String(name).trim();
  cleaned = cleaned.replace(/^(mpc\s+sample|mpc|mp)\s+/i, "").trim();
  if (!cleaned) cleaned = String(name).trim();

  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  if (parts.length === 1 && parts[0].length >= 2) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return (parts[0]?.[0] ?? "?").toUpperCase();
}
