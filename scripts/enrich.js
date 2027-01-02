import { inspectControls, runInspections } from './plugin-controls.js';
import { contentsPath, PACKAGE_PATH, resolvePackages } from './downloads.js';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GITHUB_REPO_RE, readEntries } from './catalog.js';
import { updateCompat } from './compat.js';
import {
	CATALOG_REPO,
	addPullRequestAuthors,
	normalizeCatalogContributors
} from './catalog-contributors.js';
import { open404Entries } from './enrich-404-issue.js';
import { README_PATH_RE, cachedReadmePath, markReadme } from './readme-cache.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'data', 'github.json');
const contributorsOutput = path.join(root, 'data', 'contributors.json');
const readmeDir = path.join(root, 'data', 'readme');
const headers = { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

// The last core response measures the refresh credential, including on a fatal HTTP error.
let coreHeaders;
process.once('exit', () => {
	const [remaining, limit, reset] = ['remaining', 'limit', 'reset'].map(key =>
		Number(coreHeaders?.get(`x-ratelimit-${key}`) || NaN));
	if (![remaining, limit, reset].every(Number.isSafeInteger) || limit <= 0 || remaining < 0 || remaining > limit || reset <= 0) {
		console.log('ENRICH_QUOTA status=unknown');
		return;
	}
	const low = remaining * 5 < limit;
	const details = `remaining=${remaining} limit=${limit} reset=${reset}`;
	console.log(`ENRICH_QUOTA status=${low ? 'low' : 'ok'} ${details}`);
	if (!low) return;
	if (process.env.REPORT_REFRESH_QUOTA === '1' && process.env.GITHUB_OUTPUT) {
		fs.appendFileSync(process.env.GITHUB_OUTPUT, `low_quota=${details}\n`);
	} else {
		console.log(`::warning title=ENRICH_QUOTA_LOW::GitHub core quota below 20%: ${details}`);
	}
});

// Actions keeps this job alive across a reset. Retry the interrupted GET, not the
// catalog; a permission failure is never a reason to wait. Bound total idle time.
let waitBudget = process.env.ENRICH_WAIT_FOR_RESET === '1' ? 2 * 60 * 60 * 1000 : 0;
async function pause(delay, reason) {
	if (delay > waitBudget) throw new Error('GitHub quota wait exceeds the refresh time budget');
	waitBudget -= delay;
	console.log(`${reason}. Resuming at ${new Date(Date.now() + delay).toISOString()}.`);
	await new Promise(resolve => setTimeout(resolve, delay));
}

function quotaDelay(response) {
	if (![403, 429].includes(response.status)) return 0;
	const retry = Number(response.headers.get('retry-after'));
	const reset = Number(response.headers.get('x-ratelimit-reset'));
	const exhausted = response.headers.get('x-ratelimit-remaining') === '0';
	const untilReset = exhausted && Number.isSafeInteger(reset) && reset > 0 ? reset * 1000 - Date.now() : 0;
	const after = Number.isSafeInteger(retry) && retry > 0 ? retry * 1000 : 0;
	const delay = Math.max(untilReset, after, 0);
	if (delay) return delay + 2000;
	return response.status === 429 || exhausted ? 60000 : 0;
}

async function request(endpoint, optional = false) {
	// Leave the last 10% for other repository workflows, including Pages.
	if (process.env.ENRICH_WAIT_FOR_RESET === '1' && coreHeaders) {
		const remaining = Number(coreHeaders.get('x-ratelimit-remaining') ?? NaN);
		const limit = Number(coreHeaders.get('x-ratelimit-limit'));
		const reset = Number(coreHeaders.get('x-ratelimit-reset'));
		const delay = reset * 1000 - Date.now() + 2000;
		if (limit > 0 && remaining * 10 <= limit && Number.isSafeInteger(reset) && delay > 0) {
			await pause(delay, 'GitHub quota reserve reached');
		}
	}
	let waits = 0;
	let retriedServerError = false;
	for (;;) {
		const response = await fetch(`https://api.github.com/repos/${endpoint}`, { headers });
		if (response.headers.get('x-ratelimit-resource') === 'core') coreHeaders = response.headers;
		const delay = quotaDelay(response);
		if (delay && delay <= waitBudget && waits < 2) {
			waits++;
			await response.body?.cancel();
			await pause(delay, 'GitHub rate limited this request');
			continue;
		}
		if (optional && [404, 409].includes(response.status)) return null;
		if (response.status >= 500 && response.status <= 599 && !retriedServerError) {
			retriedServerError = true;
			await new Promise((resolve) => setTimeout(resolve, 2000));
			continue;
		}
		if (!response.ok) {
			const reset = response.headers.get('x-ratelimit-reset');
			const retry = response.headers.get('retry-after');
			const limit = response.status === 429 || response.headers.get('x-ratelimit-remaining') === '0' || retry;
			throw new Error(`GitHub ${endpoint}: HTTP ${response.status}${limit ? `; rate limited, retry ${retry ? `after ${retry} seconds` : reset ? `after ${new Date(Number(reset) * 1000).toISOString()}` : 'later'}. Use GITHUB_TOKEN for authenticated limits.` : ''}`);
		}
		return { data: response.status === 204 ? [] : await response.json(), headers: response.headers };
	}
}

function writeIfChanged(file, text) {
	if (fs.existsSync(file) && fs.readFileSync(file, 'utf8') === text) return;
	const temporary = `${file}.tmp`;
	fs.writeFileSync(temporary, text);
	fs.renameSync(temporary, file);
}

/** Fetch every page of a list endpoint (`endpoint` already carries a query string). */
async function requestAll(endpoint) {
	const items = [];
	for (let page = 1; ; page += 1) {
		const result = await request(`${endpoint}&per_page=100&page=${page}`);
		const batch = Array.isArray(result.data) ? result.data : [];
		items.push(...batch);
		const link = result.headers.get('link') ?? '';
		if (!link.includes('rel="next"') || batch.length === 0) break;
	}
	return items;
}

/** Commit contributors for the catalog repo, plus merged-PR authors GitHub couldn't match to a commit. */
async function fetchCatalogContributors() {
	const users = await requestAll(`${CATALOG_REPO}/contributors?anon=0`);
	const pulls = await requestAll(`${CATALOG_REPO}/pulls?state=closed`);
	return addPullRequestAuthors(normalizeCatalogContributors(users), pulls);
}

const entries = readEntries();
// A NUL-delimited Git diff, even an empty one, means incremental. Shared
// repositories still need every sibling's release selectors and package rules.
const scope = process.env.ENRICH_PATHS;
const changed = scope ? new Set(fs.readFileSync(scope, 'utf8').split('\0').filter(Boolean)) : null;
const affected = entries.filter(({ file }) => !changed || changed.has(path.relative(root, file).split(path.sep).join('/')));
const repos = [...new Set(affected.map(({ record }) => record.repo).filter(Boolean))].sort();
const selected = new Set(repos);
const allRepos = [...new Set(entries.map(({ record }) => record.repo).filter(Boolean))].sort();
const prefixRepos = new Set(
	entries.filter(({ record }) => record.repo && record.release_prefix).map(({ record }) => record.repo)
);
const previous = fs.existsSync(output) ? JSON.parse(fs.readFileSync(output, 'utf8')) : {};
const github = Object.fromEntries(allRepos.filter(repo => !selected.has(repo) && Object.hasOwn(previous, repo))
	.map(repo => [repo, previous[repo]]));
const readmes = new Map();
const retainedRepos = new Set();
const missingRepos = new Set();
function keepPreviousSnapshot(repo, status) {
	const label = status === 404 ? '404' : `HTTP ${status}`;
	console.warn(`::warning::GitHub ${repo}: ${label}, keeping previous snapshot`);
	if (previous[repo]) github[repo] = previous[repo];
	retainedRepos.add(repo);
	if (status === 404) missingRepos.add(repo);
}
const inspectionBudget = { left: 12, queue: [] };
for (const repo of repos) {
	if (!GITHUB_REPO_RE.test(repo)) throw new Error(`Invalid GitHub repository: ${repo}`);
	const releaseLimit = prefixRepos.has(repo) ? 10 : 3;
	const projects = entries.filter(({ record }) => record.repo === repo && record.status !== 'removed');
	const rows = projects
		.flatMap(({ record }) => record.downloads ?? []).filter(row => !row.url);
	try {
		const { data: metadata } = await request(repo);
		const latest = await request(`${repo}/releases/latest`, true);
		const releases = await request(`${repo}/releases?per_page=${prefixRepos.has(repo) || rows.some(row => row.release_prefix) ? 100 : releaseLimit}`, true);
		// A busy sibling project can push a valid download out of the first ten releases.
		const listed = (releases?.data ?? []).filter(item => !item.draft);
		const retained = new Set(listed.slice(0, releaseLimit));
		for (const { record } of projects) {
			if (!record.release_prefix) continue;
			const matches = listed.filter(r => r.tag_name.startsWith(record.release_prefix));
			matches.sort((a, b) => {
				const aTime = Date.parse(a.published_at ?? '');
				const bTime = Date.parse(b.published_at ?? '');
				if (!Number.isFinite(aTime)) return Number.isFinite(bTime) ? 1 : 0;
				return Number.isFinite(bTime) ? bTime - aTime : -1;
			});
			for (const item of matches.slice(0, 3)) retained.add(item);
		}
		const readme = await request(`${repo}/readme`, true);
		const contributors = await request(`${repo}/contributors?anon=true&per_page=1`, true);
		const commits = await request(`${repo}/commits?per_page=1`, true);
		const directories = {};
		const sha = commits?.data[0]?.sha;
		if (/^[a-f0-9]{40}$/.test(sha)) {
			for (const { path } of rows) {
				const match = path && PACKAGE_PATH.exec(path);
				if (!match) continue;
				const folder = match[1] ?? '';
				if (Object.hasOwn(directories, folder)) continue;
				const result = await request(repo + contentsPath(folder, sha), true);
				directories[folder] = Array.isArray(result?.data) ? { sha, files: result.data } : null;
			}
		}
		const lastPage = contributors?.headers.get('link')?.match(/[?&]page=(\d+)[^>]*>; rel="last"/);
		const release = latest?.data;
		if (readme) {
			if (readme.data.encoding !== 'base64') throw new Error(`GitHub ${repo}/readme: expected base64 content`);
			readmes.set(repo, Buffer.from(readme.data.content, 'base64').toString('utf8').replace(/\r\n/g, '\n'));
		}
		const fullName = metadata.full_name ?? repo;
		const packages = resolvePackages(repo, rows, previous[repo]?.packages, releases?.data ?? [], directories);
		const inspections = await inspectControls(projects, packages, release, previous[repo]?.inspections, inspectionBudget);
		github[repo] = {
			full_name: fullName,
			database_id: metadata.id ?? null,
			stars: metadata.stargazers_count,
			forks: metadata.forks_count,
			pushed_at: metadata.pushed_at,
			last_commit_at: commits?.data[0]?.commit.committer?.date ?? commits?.data[0]?.commit.author?.date ?? null,
			contributors: contributors ? lastPage ? Number(lastPage[1]) : contributors.data.length : 0,
			// GitHub's repository counter includes open pull requests.
			open_issues: metadata.open_issues_count,
			license: metadata.license?.spdx_id === 'NOASSERTION' ? null : metadata.license?.spdx_id ?? null,
			description: metadata.description,
			default_branch: metadata.default_branch,
			readme_path: readme?.data.path ?? null,
			latest_release: release ? { tag: release.tag_name, published_at: release.published_at } : null,
			releases: listed.filter(item => retained.has(item)).map((item) => {
				const body = item.body ?? '';
				const limit = 12000;
				const end = body.length > limit ? body.lastIndexOf('\n\n', limit) : body.length;
				return { tag: item.tag_name, name: item.name, prerelease: item.prerelease, published_at: item.published_at, html_url: item.html_url,
					body: body.slice(0, end > limit / 2 ? end : limit), truncated: body.length > limit };
			}),
			...(rows.length ? { packages } : {}),
			...(Object.keys(inspections).length ? { inspections } : {}),
			archived: metadata.archived
		};
		if (fullName.toLowerCase() !== repo.toLowerCase()) {
			for (const { id, record } of entries) {
				if (record.repo === repo) {
					console.warn(`::warning::${id}: repo renamed to ${fullName}; update repo:`);
				}
			}
		}
		console.log(`Fetched ${repo}.`);
	} catch (error) {
		if (!(error instanceof Error)) throw error;
		const status = Number(error.message.match(/HTTP (\d+)/)?.[1]);
		if (status === 404 || (status >= 500 && status <= 599)) {
			keepPreviousSnapshot(repo, status);
			continue;
		}
		throw error;
	}
}

await runInspections(inspectionBudget);

// readme_path overrides: one file per entry from the repo's default branch, so entries sharing a repo can differ.
const overrides = new Map();
for (const { id, record } of entries) {
	if (!selected.has(record.repo) || !record.readme_path || record.readme_link_only || retainedRepos.has(record.repo)) continue;
	if (!README_PATH_RE.test(record.readme_path)) throw new Error(`${id}: invalid readme_path ${record.readme_path}`);
	const branch = github[record.repo]?.default_branch;
	const file = record.readme_path.split('/').map(encodeURIComponent).join('/');
	try {
		const result = await request(`${record.repo}/contents/${file}${branch ? `?ref=${encodeURIComponent(branch)}` : ''}`, true);
		if (!result) throw new Error('not found on the default branch');
		if (result.data?.type !== 'file' || result.data.encoding !== 'base64') throw new Error('not a base64 file');
		overrides.set(id, Buffer.from(result.data.content, 'base64').toString('utf8').replace(/\r\n/g, '\n'));
	} catch (error) {
		// Auth and rate-limit failures stop the job, as they do for the repo fetches above.
		if (!(error instanceof Error) || /HTTP (?:401|403|429)/.test(error.message)) throw error;
		overrides.set(id, null);
		console.warn(`::warning::${id}: could not fetch readme_path ${record.readme_path} from ${record.repo} (${error.message}); keeping the last good copy of that file, if any`);
	}
}

let contributors;
if (!changed) {
	const { data: catalogRepo } = await request(CATALOG_REPO);
	contributors = { stars: catalogRepo.stargazers_count, contributors: await fetchCatalogContributors() };
	console.log(`Fetched ${contributors.contributors.length} catalog contributor(s); ★${contributors.stars}.`);
}

// Fetch everything before changing either cache, so API failures preserve the previous snapshot.
fs.mkdirSync(readmeDir, { recursive: true });
const keep = new Set();
for (const { id, dir, record } of entries) {
	if (!record.repo || record.readme_link_only) continue;
	if (!selected.has(record.repo) || retainedRepos.has(record.repo)) {
		const file = `${id}.md`;
		const cached = path.join(readmeDir, file);
		// Keep the copy only if it is the file this entry asks for (the root README or its readme_path).
		if (fs.existsSync(cached) && cachedReadmePath(fs.readFileSync(cached, 'utf8')) === (record.readme_path ?? null)) keep.add(file);
		continue;
	}
	if (fs.existsSync(path.join(dir, 'about.md'))) continue;
	const file = `${id}.md`;
	if (record.readme_path) {
		const text = overrides.get(id);
		const cached = path.join(readmeDir, file);
		if (text != null) {
			keep.add(file);
			writeIfChanged(cached, markReadme(record.readme_path, text));
		} else if (fs.existsSync(cached) && cachedReadmePath(fs.readFileSync(cached, 'utf8')) === record.readme_path) {
			keep.add(file);
		}
		// Otherwise no file: an empty About beats showing the root README by mistake.
		continue;
	}
	if (!readmes.has(record.repo)) continue;
	keep.add(file);
	writeIfChanged(path.join(readmeDir, file), readmes.get(record.repo));
}
for (const file of fs.readdirSync(readmeDir)) {
	if (file.endsWith('.md') && !keep.has(file)) fs.unlinkSync(path.join(readmeDir, file));
}
updateCompat(path.join(root, 'data'), entries);
const ordered = Object.fromEntries(allRepos.filter(repo => Object.hasOwn(github, repo)).map(repo => [repo, github[repo]]));
writeIfChanged(output, JSON.stringify(ordered, null, 2) + '\n');
if (contributors) writeIfChanged(contributorsOutput, JSON.stringify(contributors, null, 2) + '\n');
// An unvisited repository is neither healthy nor missing. Publish global
// evidence only on a complete sweep.
if (!changed && process.env.CATALOG_HEALTH === '1') {
	const { repoState } = await import('./catalog-health.js');
	const { checkDownloads } = await import('./health-downloads.js');
	const file = path.join(root, 'data', 'health.json');
	const old = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
	const repos = repoState(entries, missingRepos, retainedRepos, old.repos);
	const downloads = await checkDownloads(entries, github, old.downloads);
	const failed = {};
	for (const { id, record: { repo, readme_path, readme_link_only } } of entries) {
		if (!repo || !readme_path || readme_link_only) continue;
		// A skipped request is not a recovery. Only retain evidence for the same source.
		const prior = old.failed?.[id];
		if (overrides.get(id) === null || (retainedRepos.has(repo) && prior?.repo === repo && prior.path === readme_path)) {
			failed[id] = { repo, path: readme_path };
		}
	}
	writeIfChanged(file, JSON.stringify({ repos, downloads, failed }, null, 2) + '\n');
}
if (!changed && process.env.ENRICH_404_PATH) {
	const rows = open404Entries(entries, missingRepos);
	fs.mkdirSync(path.dirname(process.env.ENRICH_404_PATH), { recursive: true });
	fs.writeFileSync(process.env.ENRICH_404_PATH, JSON.stringify(rows, null, 2) + '\n');
}
console.log(`Enriched ${repos.length} GitHub repositories and ${keep.size} READMEs.`);