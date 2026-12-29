import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { load } from "js-yaml";
import { SECTION_FILES } from "./catalog.js";
import {
  audienceLabel,
  BOOTABLE_SECTIONS,
  bootReportEligible,
  buildNewEntryYaml,
  CATALOG_PAGE_SIZE,
  entryPath,
  firmwareFilterGlow,
  firmwareFilterLabel,
  firmwareFilterParam,
  firmwareFromParam,
  githubBootReportIssueUrl,
  githubChangeEntryIssueUrl,
  githubEditEntryUrl,
  githubNewEntryIssueUrl,
  githubNewEntryUrl,
  hiddenFilterCount,
  newestFirst,
  updatedAt,
  sortEntries,
  sortFromParam,
  sortOptions,
  SORT_OPTIONS,
  LOVED_SORT_OPTION,
  hostnameOf,
  humanizeRepoName,
  initials,
  installLabel,
  matchesFirmwareFilter,
  parseGithubRepoUrl,
  parseProjectUrl,
  priceBadge,
  priceFact,
  runsOnLabel,
  SECTIONS,
  sectionExplainer,
  sectionFromParam,
  sectionGlow,
  sectionLabel,
  sectionSingular,
  sectionSingularLabel,
  sectionTint,
  sectionYamlFile,
  showLimitFromParam,
  slugifyRepoName,
  sourceFact,
  websiteDuplicatesGithubRepo,
  targetsGithubRepo,
} from "../src/lib/categories.js";

assert.equal(firmwareFilterLabel("1.4"), "1.4");
assert.equal(firmwareFilterLabel("mystery"), "mystery");
assert.equal(firmwareFilterParam("1.4"), "1-4");
assert.equal(firmwareFilterParam("mystery"), "mystery");
assert.equal(firmwareFilterGlow("1.4"), "#2EE65A");
assert.equal(firmwareFilterGlow("mystery"), "#FF8A1E");

assert.equal(matchesFirmwareFilter({ firmware_lines: ["1.4"] }, ""), true);
assert.equal(matchesFirmwareFilter({ firmware_lines: [] }, "none"), true);
assert.equal(matchesFirmwareFilter({ firmware_lines: ["1.4"] }, "none"), false);
assert.equal(matchesFirmwareFilter({ firmware_lines: ["1.4"] }, "1.4"), true);
assert.equal(matchesFirmwareFilter({ firmware_lines: ["1.4"] }, "1.3"), false);
assert.equal(matchesFirmwareFilter({}, "none"), true);
assert.equal(matchesFirmwareFilter(null, "1.4"), false);

assert.equal(firmwareFromParam(null), "");
assert.equal(firmwareFromParam(""), "");
assert.equal(firmwareFromParam("1-4"), "1.4");
assert.equal(firmwareFromParam("1.4"), "1.4");
assert.equal(firmwareFromParam("1-3"), "1.3");
assert.equal(firmwareFromParam(" 1.3 "), "1.3");
assert.equal(firmwareFromParam("none"), "none");
assert.equal(firmwareFromParam("NOT-STATED"), "none");
assert.equal(firmwareFromParam("nope"), "");

assert.equal(sectionYamlFile("mods"), "mod.yaml");
assert.equal(sectionYamlFile("unknown-sec"), "unknown-sec.yaml");

assert.equal(
  githubEditEntryUrl({ id: "dfos", section: "apps" }),
  "https://github.com/2wenty2wo/samplemods/edit/main/data/apps/dfos/app.yaml",
);

const newUrl = githubNewEntryUrl("mods");
assert.match(newUrl, /\/new\/main\/data\/mods\?/);
assert.match(newUrl, /filename=your-id%2Fmod\.yaml/);
assert.match(newUrl, /value=name%3A\+My\+Project/);
assert.match(githubNewEntryUrl("apps", "  "), /filename=your-id%2Fapp\.yaml/);
assert.match(githubNewEntryUrl("apps", "dfos"), /filename=dfos%2Fapp\.yaml/);

// Repo URL parsing and pre-filled YAML generation (inline fixtures only).
assert.deepEqual(
  parseGithubRepoUrl("https://github.com/example-maker/echo-box"),
  {
    owner: "example-maker",
    repo: "echo-box",
    id: "echo-box",
  },
);
assert.deepEqual(
  parseGithubRepoUrl("https://www.github.com/Example/STEP-BOX.git/"),
  {
    owner: "Example",
    repo: "STEP-BOX",
    id: "step-box",
  },
);
assert.deepEqual(
  parseGithubRepoUrl("https://github.com/example/my_synth/tree/main/src"),
  {
    owner: "example",
    repo: "my_synth",
    id: "my-synth",
  },
);
assert.deepEqual(parseGithubRepoUrl("github.com/example/tape-delay/"), {
  owner: "example",
  repo: "tape-delay",
  id: "tape-delay",
});
for (const bad of [
  "",
  "not a url",
  "owner/repo",
  "https://gitlab.com/example/echo-box",
  "https://github.com/example",
  "https://github.com/settings/profile",
  "https://github.com/example/---",
]) {
  assert.equal(parseGithubRepoUrl(bad), null, `invalid URL rejected: ${bad}`);
}

assert.equal(slugifyRepoName("My_Cool.FX"), "my-cool-fx");
assert.equal(humanizeRepoName("echo-box"), "Echo Box");
assert.equal(humanizeRepoName("STEP-BOX"), "STEP BOX");

const knobFxYaml = buildNewEntryYaml({
  owner: "example-maker",
  repo: "echo-box",
  section: "knob-fx",
});
assert.match(knobFxYaml, /^name: Echo Box$/m);
assert.match(
  knobFxYaml,
  /^description: # required: one sentence on what it does$/m,
);
assert.match(knobFxYaml, /^repo: example-maker\/echo-box$/m);
assert.match(knobFxYaml, /^author: example-maker$/m);
assert.match(knobFxYaml, /^install: sd-card$/m);
assert.match(knobFxYaml, /^firmware: 1\.4\.0\+$/m);
assert.match(knobFxYaml, /^runs_on: \[device\]$/m);
assert.match(knobFxYaml, /^audience: \[musician\]$/m);

// Non-GitHub http(s) project URLs (inline fixtures only).
assert.deepEqual(parseProjectUrl("https://github.com/example-maker/echo-box"), {
  kind: "github",
  owner: "example-maker",
  repo: "echo-box",
  id: "echo-box",
  name: "Echo Box",
});
assert.deepEqual(parseProjectUrl("https://itch.io/foo"), {
  kind: "website",
  website: "https://itch.io/foo",
  id: "foo",
  name: "Foo",
});
assert.deepEqual(parseProjectUrl("https://gumroad.com/l/bar"), {
  kind: "website",
  website: "https://gumroad.com/l/bar",
  id: "bar",
  name: "Bar",
});
assert.deepEqual(parseProjectUrl("https://patreon.com/posts/baz-123"), {
  kind: "website",
  website: "https://patreon.com/posts/baz-123",
  id: "baz",
  name: "Baz",
});
assert.deepEqual(parseProjectUrl("https://www.example-synth.com/"), {
  kind: "website",
  website: "https://www.example-synth.com/",
  id: "example-synth",
  name: "Example Synth",
});
assert.deepEqual(parseProjectUrl("https://www.cool-tool.co.uk/index.html"), {
  kind: "website",
  website: "https://www.cool-tool.co.uk/index.html",
  id: "cool-tool",
  name: "Cool Tool",
});
for (const bad of [
  "",
  "not a url",
  "owner/repo",
  "ftp://example.com/foo",
  "https://localhost/foo",
  "https://github.com/only-owner",
  "https://github.com/settings/profile",
]) {
  assert.equal(
    parseProjectUrl(bad),
    null,
    `invalid project URL rejected: ${bad}`,
  );
}

const websiteParsed = parseProjectUrl("https://example.itch.io/tape-fx");
const websiteYaml = buildNewEntryYaml({ ...websiteParsed, section: "knob-fx" });
assert.match(websiteYaml, /^name: Tape Fx$/m);
assert.match(
  websiteYaml,
  /^description: # required: one sentence on what it does$/m,
);
assert.match(websiteYaml, /^website: https:\/\/example\.itch\.io\/tape-fx$/m);
assert.match(
  websiteYaml,
  /^# repo: owner\/name\s+# add if there's a GitHub repo$/m,
);
assert.doesNotMatch(websiteYaml, /^repo:/m);
assert.match(websiteYaml, /^author: # required: .*maker/m);
assert.match(websiteYaml, /^firmware: 1\.4\.0\+$/m);

const guideYaml = buildNewEntryYaml({
  owner: "example-maker",
  repo: "field-manual",
  section: "guides",
});
assert.match(guideYaml, /^install: none$/m);
assert.match(guideYaml, /^runs_on: \[docs\]$/m);
assert.match(guideYaml, /^audience: \[curious\]$/m);
assert.doesNotMatch(guideYaml, /^firmware:/m);

const devYaml = buildNewEntryYaml({
  owner: "example-maker",
  repo: "sample-sdk",
  section: "dev",
});
assert.match(devYaml, /^audience: \[developer\]$/m);

const gamesYaml = buildNewEntryYaml({
  owner: "example-maker",
  repo: "pad-runner",
  section: "games",
});
assert.match(gamesYaml, /^audience: \[player, musician\]$/m);

const pluginYaml = buildNewEntryYaml({
  owner: "example-maker",
  repo: "tiny-synth",
  section: "plugins",
});
assert.match(pluginYaml, /^# hosts:/m);

const customNewUrl = new URL(
  githubNewEntryUrl("knob-fx", "echo-box", knobFxYaml),
);
assert.equal(
  customNewUrl.origin + customNewUrl.pathname,
  "https://github.com/2wenty2wo/samplemods/new/main/data/knob-fx",
);
assert.equal(
  customNewUrl.searchParams.get("filename"),
  "echo-box/knob-fx.yaml",
);
assert.equal(customNewUrl.searchParams.get("value"), knobFxYaml);

const form = load(
  readFileSync(new URL("../.github/ISSUE_TEMPLATE/new-entry.yml", import.meta.url), "utf8"),
);
const sectionField = form.body.find((field) => field.id === "section");
assert.deepEqual(sectionField.attributes.options, [
  ...SECTIONS.map(sectionLabel),
  "Not sure",
]);

// The prompt appears before a section has been chosen.
const prompt = sectionField.attributes.description;
for (const section of SECTIONS) {
  assert.ok(!prompt.toLowerCase().includes(sectionLabel(section).toLowerCase()), section);
}
assert.match(prompt, /Not sure/);

const guideRows = readFileSync(new URL("../CONTRIBUTING.md", import.meta.url), "utf8").split("\n");
for (const section of SECTIONS) {
  const file = `data/${section}/<id>/${SECTION_FILES[section]}`;
  const row = guideRows.find((line) => line.includes(file));
  assert.equal(row?.split("|")[1].trim(), sectionLabel(section), file);
}

// Starting without a URL should change the project fields, not the section rules.
function starterDefaults(text) {
  const { name, author, repo, website, description, ...fields } = load(text);
  return fields;
}

for (const section of SECTIONS) {
  const blank = new URL(githubNewEntryUrl(section)).searchParams;
  assert.equal(blank.get("filename"), `your-id/${SECTION_FILES[section]}`);
  const starter = blank.get("value");
  const fields = load(starter);
  assert.equal(fields.repo, "owner/repository");
  assert.equal(fields.firmware, section === "knob-fx" ? "1.4.0+" : undefined);
  if (section === "tools" || section === "dev") {
    assert.equal(fields.install, undefined, section);
    assert.equal(fields.runs_on, undefined, section);
  } else if (section !== "guides") {
    assert.equal(fields.install, "sd-card", section);
    assert.deepEqual(fields.runs_on, ["device"], section);
  }
  assert.equal(fields.author, null);
  assert.match(starter, /^# website: https:\/\//m);
  for (const url of ["https://github.com/example/echo", "https://example.org/echo"]) {
    const project = parseProjectUrl(url);
    const yaml = buildNewEntryYaml({ ...project, section });
    assert.equal(load(yaml).author, project.owner ?? null, url);
    assert.deepEqual(starterDefaults(starter), starterDefaults(yaml), `${section}: ${url}`);
    assert.equal(/^# hosts:/m.test(yaml), section === "plugins");
  }
  assert.equal(/^# hosts:/m.test(starter), section === "plugins", section);
  if (section === "knob-fx") assert.deepEqual(fields.tags, ["knob-fx", "effect"]);
}

assert.equal(
  githubChangeEntryIssueUrl(),
  "https://github.com/2wenty2wo/samplemods/issues/new?template=change-entry.yml",
);
assert.match(
  githubChangeEntryIssueUrl("https://samplemods.com/app/dfos/"),
  /entry=https%3A%2F%2Fsamplemods\.com%2Fapp%2Fdfos%2F/,
);
assert.equal(
  githubNewEntryIssueUrl(),
  "https://github.com/2wenty2wo/samplemods/issues/new?template=new-entry.yml",
);

assert.equal(
  githubBootReportIssueUrl(),
  "https://github.com/2wenty2wo/samplemods/issues/new?template=boot-report.yml",
);
assert.equal(
  githubBootReportIssueUrl(""),
  "https://github.com/2wenty2wo/samplemods/issues/new?template=boot-report.yml",
);

const bootReportUrl = new URL(
  githubBootReportIssueUrl("https://samplemods.com/app/dfos/"),
);
assert.equal(
  bootReportUrl.origin + bootReportUrl.pathname,
  "https://github.com/2wenty2wo/samplemods/issues/new",
);
assert.equal(bootReportUrl.searchParams.get("template"), "boot-report.yml");
assert.equal(
  bootReportUrl.searchParams.get("entry"),
  "https://samplemods.com/app/dfos/",
);
assert.equal(bootReportUrl.searchParams.has("launcher"), false);
const encodedReportUrl = new URL(githubBootReportIssueUrl("project & test?"));
assert.equal(encodedReportUrl.searchParams.get("entry"), "project & test?");
const namedReportUrl = new URL(githubBootReportIssueUrl("/app/player/", "SampleBoot", "1.4", "Player & FX"));
assert.equal(namedReportUrl.searchParams.get("title"), "Boot report: Player & FX - SampleBoot 1.4");
assert.equal(namedReportUrl.searchParams.get("launcher"), "SampleBoot");
assert.equal(namedReportUrl.searchParams.get("firmware"), "1.4");
assert.equal(new URL(githubBootReportIssueUrl("/app/player/", "", "", "Player")).searchParams.get("title"), "Boot report: Player");

assert.deepEqual(BOOTABLE_SECTIONS, ["mods", "apps", "games"]);
assert.equal(bootReportEligible({ install: "sd-card", section: "apps" }), true);
assert.equal(bootReportEligible({ install: "sd-card", section: "mods" }), true);
assert.equal(
  bootReportEligible({ install: "sd-card", section: "games" }),
  true,
);
assert.equal(
  bootReportEligible({ install: "sd-card", section: "plugins" }),
  false,
);
assert.equal(
  bootReportEligible({ install: "sd-card", section: "knob-fx" }),
  false,
);
assert.equal(
  bootReportEligible({ install: "sd-card", section: "guides" }),
  false,
);
assert.equal(bootReportEligible({ install: "sd-card", section: "dev" }), false);
assert.equal(
  bootReportEligible({ install: "sd-card", section: "tools" }),
  false,
);
assert.equal(
  bootReportEligible({ install: "desktop", section: "apps" }),
  false,
);
assert.equal(bootReportEligible(null), false);

assert.equal(
  websiteDuplicatesGithubRepo(
    "https://github.com/Owner/proj/releases/latest",
    "Owner/proj",
  ),
  true,
);
assert.equal(
  websiteDuplicatesGithubRepo(
    "https://www.github.com/Owner/proj",
    "owner/PROJ",
  ),
  true,
);
assert.equal(
  websiteDuplicatesGithubRepo("https://getdfos.com/", "Owner/proj"),
  false,
);
assert.equal(
  websiteDuplicatesGithubRepo("https://github.com/Other/proj", "Owner/proj"),
  false,
);
assert.equal(websiteDuplicatesGithubRepo(null, "Owner/proj"), false);
assert.equal(websiteDuplicatesGithubRepo("https://raw.githubusercontent.com/Owner/proj/main/doc", "Owner/proj"), false);
for (const url of ["not a URL", "https://github.com/owner", "https://github.com/owner/%zz", "https://api.github.com/users/owner", "https://github.com.example.org/owner/proj"]) {
  assert.equal(targetsGithubRepo(url, "owner/proj"), false);
}
assert.equal(targetsGithubRepo("https://github.com/Owner/%70roj#install", "owner/proj"), true);

assert.equal(sectionLabel("mods"), "Mods");
assert.equal(sectionLabel("unknown"), "unknown");
assert.equal(sectionSingular("apps"), "app");
assert.equal(sectionSingular("unknown"), "unknown");
assert.equal(sectionSingularLabel("guides"), "GUIDE");
assert.equal(sectionSingularLabel("weird"), "WEIRD");
assert.match(sectionExplainer("plugins"), /Melodee/);
assert.equal(sectionExplainer("unknown"), "");
assert.equal(sectionGlow("tools"), "#B07CFF");
assert.equal(sectionGlow("unknown"), "#FF9E2C");
assert.equal(sectionTint("dev"), "#98CEE8");
assert.equal(sectionTint("unknown"), "#BEBBB6");

assert.equal(sectionFromParam(null), "");
assert.equal(sectionFromParam("Mods"), "mods");
assert.equal(sectionFromParam("app"), "apps");
assert.equal(sectionFromParam("knob-fx"), "knob-fx");
assert.equal(sectionFromParam("developers"), "dev");
assert.equal(sectionFromParam("developer"), "dev");
assert.equal(sectionFromParam("nope"), "");

assert.equal(entryPath({ id: "mp-doom", section: "games" }), "/game/mp-doom/");

assert.equal(installLabel(null), null);
assert.equal(installLabel("none"), null);
assert.equal(installLabel("sd-card"), "SD card");
assert.equal(installLabel("custom"), "custom");
assert.equal(runsOnLabel("device"), "MPC Sample");
assert.equal(runsOnLabel("tablet"), "tablet");
assert.equal(audienceLabel("musician"), "Musicians");
assert.equal(audienceLabel("alien"), "alien");

assert.equal(hostnameOf(null), null);
assert.equal(hostnameOf("https://www.example.com/path"), "example.com");
assert.equal(hostnameOf("not a url"), null);

assert.equal(priceBadge(null), null);
assert.equal(priceBadge("free"), null);
assert.equal(priceBadge("paid"), "$ Paid");
assert.equal(priceFact(null), "Free");
assert.equal(priceFact("free"), "Free");
assert.equal(priceFact("paid"), "Paid");
assert.equal(priceFact("pay-what-you-want"), "Pay what you want");
assert.equal(priceFact("custom-tier"), "custom-tier");
assert.equal(priceFact("paid", "€9"), "Paid · €9");
assert.equal(sourceFact("closed"), "Closed source");
assert.equal(sourceFact("open"), "Open source");
assert.equal(sourceFact("available"), "Source available");
assert.equal(sourceFact("mixed"), "Mixed source");
assert.equal(sourceFact(null), "Open source");

assert.equal(initials("MPC Sample DOOM"), "DO");
assert.equal(initials("MPC Beat Train"), "BT");
assert.equal(initials("SampQOL"), "SA");
assert.equal(initials("X"), "X");
assert.equal(initials("MPC"), "MP");
assert.equal(initials(""), "?");

console.log(
  "Categories checks passed: firmware filters, section helpers, GitHub URLs, boot-report eligibility, website dedupe, labels, price/source facts and initials.",
);

// Numeric / boolean-like names and owners stay YAML strings.
const numericYaml = buildNewEntryYaml({
  ...parseProjectUrl("https://github.com/123/808"),
  section: "mods",
});
assert.match(numericYaml, /^name: "808"$/m);
assert.match(numericYaml, /^author: "123"$/m);
assert.match(
  buildNewEntryYaml({
    ...parseProjectUrl("https://github.com/a/true"),
    section: "mods",
  }),
  /^name: "True"$/m,
);

// hiddenFilterCount: every firmware x sort value the phone "More filters" badge can see,
// including unknown ones. Invariant: count = (firmware is a real filter) + (sort is valid and not Popular).
{
  const firmwares = ["", "1.4", "1.3", "none", "9.9", "1.4 ", null, undefined];
  const sorts = ["popular", "name", "stars", "added", "released", "updated", "loved", "bogus", "", null, undefined];
  for (const firmware of firmwares) {
    for (const sort of sorts) {
      const count = hiddenFilterCount({ firmware, sort });
      const expected =
        (["1.4", "1.3", "none"].includes(firmware) ? 1 : 0) +
        (["name", "stars", "added", "updated"].includes(sort) ? 1 : 0);
      assert.equal(count, expected, `firmware=${firmware} sort=${sort}`);
      assert.ok(Number.isInteger(count) && count >= 0 && count <= 2);
      assert.equal(count === 0, expected === 0, "badge is off exactly when no hidden filter is on");
    }
  }
  assert.equal(hiddenFilterCount(), 0);
  assert.equal(hiddenFilterCount({ sort: "loved", showLovedSort: true }), 1);
  assert.equal(hiddenFilterCount({ sort: "name", showLovedSort: true }), 1);
  assert.equal(hiddenFilterCount({ firmware: "1.4", sort: "name" }), 2);
  assert.equal(hiddenFilterCount({ firmware: "", sort: "updated" }), 1);
  assert.equal(hiddenFilterCount({ firmware: "none", sort: "stars" }), 2);
}

// newestFirst: newest date first, missing or bad dates last, stable for equal dates.
{
  const dates = ["2026-12-01", null, "2026-12-10T08:00:00Z", "not a date", undefined, "2025-01-05"];
  const sorted = [...dates].sort(newestFirst);
  assert.deepEqual(sorted.slice(0, 3), ["2026-12-10T08:00:00Z", "2026-12-01", "2025-01-05"]);
  assert.ok(sorted.slice(3).every((d) => !d || Number.isNaN(Date.parse(d))), "undated entries sink to the bottom");
  assert.equal(newestFirst("2026-01-01", "2026-01-01"), 0);
  assert.equal(newestFirst(null, undefined), 0);
}

// updatedAt: release date first, then last commit, then last push.
{
  const release = { published_at: "2026-12-01" };
  assert.equal(updatedAt({ latest_release: release, last_commit_at: "2026-12-09" }), "2026-12-01");
  assert.equal(updatedAt({ latest_release: null, last_commit_at: "2026-12-09", pushed_at: "2026-12-10" }), "2026-12-09");
  assert.equal(updatedAt({ pushed_at: "2026-12-10" }), "2026-12-10");
  assert.equal(updatedAt({}), null);
}

// sortEntries: every dropdown option sorts as labelled, ties and unknown sorts fall back to name.
{
  const list = [
    { name: "B", stars: 5, added: "2026-01-01", latest_release: { published_at: "2026-03-01" } },
    { name: "A", stars: 9, added: "2026-02-01", last_commit_at: "2026-01-15" },
    { name: "C", stars: null, added: null }
  ];
  const names = (sort) => sortEntries(list, sort).map((e) => e.name).join("");
  assert.equal(names("name"), "ABC");
  assert.equal(names("stars"), "ABC");
  assert.equal(names("added"), "ABC");
  assert.equal(names("updated"), "BAC");
  assert.equal(names("bogus"), "ABC");
  assert.equal(list[0].name, "B", "sortEntries does not reorder its input");
  assert.deepEqual(SORT_OPTIONS.map((o) => o.value), ["popular", "name", "added", "updated", "stars"]);
  assert.deepEqual(sortOptions(false).map((o) => o.value), ["popular", "name", "added", "updated", "stars"]);
  assert.deepEqual(sortOptions(true).map((o) => o.value), ["popular", "loved", "name", "added", "updated", "stars"]);
  for (const param of [null, "", "bogus"]) {
    assert.equal(sortFromParam(param, false), "popular");
    assert.equal(sortFromParam(param, true), "popular");
  }
  for (const { value } of sortOptions(false)) {
    assert.equal(sortFromParam(value, false), value);
    assert.equal(sortFromParam(value, true), value);
  }
  assert.equal(sortFromParam("loved", false), "popular");
  assert.equal(sortFromParam("loved", true), "loved");
  assert.equal(LOVED_SORT_OPTION.label, "Most loved");

  // "Most loved" breaks ties by name, including projects with zero or missing counts.
  const lovedFixtures = [
    { id: "old-zero", name: "Alpha", added: "2025-01-01" },
    { id: "new-zero", name: "Zeta", added: "2026-12-20" },
    { id: "tied-older", name: "Beta", added: "2026-06-01" },
    { id: "tied-newer", name: "Gamma", added: "2026-12-01" },
    { id: "top", name: "Delta", added: "2025-05-01" }
  ];
  const counts = { top: 24, "tied-older": 7, "tied-newer": 7, "new-zero": 0 };
  assert.deepEqual(
    sortEntries(lovedFixtures, "loved", counts).map((e) => e.id),
    ["top", "tied-older", "tied-newer", "old-zero", "new-zero"]
  );
  // Without counts, "loved" falls back cleanly to alphabetical name order.
  assert.deepEqual(
    sortEntries(lovedFixtures, "loved", null).map((e) => e.name),
    ["Alpha", "Beta", "Delta", "Gamma", "Zeta"]
  );
}

// showLimitFromParam: restores ?show=N only above the default page size.
{
  assert.equal(CATALOG_PAGE_SIZE, 24);
  for (const raw of [null, undefined, "", "0", "-5", "12", "24", "48.5", "48px", "abc", "Infinity"]) {
    assert.equal(showLimitFromParam(raw), CATALOG_PAGE_SIZE, `raw=${raw}`);
  }
  assert.equal(showLimitFromParam("25"), 25);
  assert.equal(showLimitFromParam(" 48 "), 48);
  assert.equal(showLimitFromParam("175"), 175);
  assert.equal(showLimitFromParam("10", 8), 10);
  assert.equal(showLimitFromParam("8", 8), 8);
}
