import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { performance } from 'node:perf_hooks';
import { releaseDisplayLabel } from '../src/lib/release-label.js';

// Repository rename recorded in catalog commit b3b0bb0. Tags retain their case.
const REPO_ALIASES = {
	'hdslave/hdslave-mpcsample-synths-and-drum-machines': 'hdslave/hdslave-Synths-and-Drum-Machines'
};
export function canonicalRepo(repo) {
	return (REPO_ALIASES[String(repo).toLowerCase()] ?? repo).toLowerCase();
}

/** Merge oldest to newest; a sparse latest_release must not erase a known title. */
export function mergeReleaseSnapshot(releases, snapshot) {
	for (const [repo, metadata] of Object.entries(snapshot)) {
		for (const release of [metadata.latest_release, ...(metadata.releases ?? [])]) {
			if (!release?.tag) continue;
			const key = `${canonicalRepo(repo)}:${release.tag}`;
			const previous = releases.get(key) ?? {};
			releases.set(key, {
				key, repo: canonicalRepo(repo), tag: release.tag,
				name: release.name || previous.name || null,
				published_at: release.published_at || previous.published_at || null,
				html_url: release.html_url || previous.html_url || `https://github.com/${repo}/releases/tag/${encodeURIComponent(release.tag)}`,
				prerelease: release.prerelease ?? previous.prerelease ?? false
			});
		}
	}
}

// Explicit channels keep their own prefix semantics. Unscoped siblings get only unclaimed tags.
export function releaseMatcher(entry, records) {
	if (entry.release_prefix) return tag => String(tag ?? '').startsWith(entry.release_prefix);
	const prefixes = records.filter(r => r.release_prefix && r.repo && entry.repo && canonicalRepo(r.repo) === canonicalRepo(entry.repo));
	return tag => !prefixes.some(r => String(tag ?? '').startsWith(r.release_prefix));
}

/** Small per-entry records; release bodies stay in the existing recent-release cache. */
export function buildEntryReleaseHistories(entries, history, entryDetails = {}) {
	const byRepo = new Map();
	for (const release of history.releases) {
		const repo = canonicalRepo(release.repo);
		if (!byRepo.has(repo)) byRepo.set(repo, []);
		byRepo.get(repo).push(release);
	}
	return Object.fromEntries(entries.map((entry) => {
		const matches = releaseMatcher(entry, entries);
		const recorded = new Map();
		const historic = entry.repo ? byRepo.get(canonicalRepo(entry.repo)) ?? [] : [];
		for (const release of [...historic, ...(entryDetails[entry.id]?.releases ?? [])]) {
			if (!release.tag || !matches(release.tag)) continue;
			const previous = recorded.get(release.tag);
			const name = release.name || previous?.name || null;
			const published = release.published_at || previous?.published_at || null;
			recorded.set(release.tag, {
				tag: release.tag, name,
				label: releaseDisplayLabel(release.tag, name, entry.release_firmware),
				published_at: published && Number.isFinite(Date.parse(published)) ? published : null,
				html_url: entry.repo_unavailable || entry.status === 'removed' ? null : release.html_url || previous?.html_url || null,
				prerelease: release.prerelease ?? previous?.prerelease ?? false
			});
		}
		return [entry.id, [...recorded.values()].sort((a, b) =>
			(Date.parse(b.published_at) || 0) - (Date.parse(a.published_at) || 0) || a.tag.localeCompare(b.tag))];
	}));
}

/** Stream git's length-delimited blobs. Memory is bounded by one snapshot plus unique tags. */
async function readSnapshots(root, revisions, releases) {
	const child = spawn('git', ['cat-file', '--batch'], { cwd: root, stdio: ['pipe', 'pipe', 'pipe'] });
	let timedOut = false;
	const timeout = setTimeout(() => {
		timedOut = true;
		child.kill();
	}, 120_000);
	let errorText = '';
	child.stderr.on('data', (chunk) => { errorText = (errorText + chunk).slice(-2000); });
	child.stdin.on('error', () => {}); // A killed process may close stdin before the pending write.
	const done = new Promise((resolve, reject) => {
		child.on('error', reject);
		child.on('close', (code) => code === 0 ? resolve() : reject(new Error(errorText || `git cat-file exited ${code}`)));
	});
	// Attach rejection handling immediately, including while stdout is being consumed.
	done.catch(() => {});
	child.stdin.end(revisions.map((revision) => `${revision}:data/github.json\n`).join(''));
	let buffer = Buffer.alloc(0);
	let size = null;
	let snapshots = 0;
	try {
		for await (const chunk of child.stdout) {
			buffer = Buffer.concat([buffer, chunk]);
			while (true) {
				if (size === null) {
					const end = buffer.indexOf(10);
					if (end < 0) break;
					const header = buffer.subarray(0, end).toString('utf8');
					buffer = buffer.subarray(end + 1);
					const match = header.match(/^[0-9a-f]+ blob (\d+)$/);
					if (!match) throw new Error(`Cannot read history blob: ${header}`);
					size = Number(match[1]);
					if (size > 16 * 1024 * 1024) throw new Error('History snapshot exceeds 16 MiB');
				}
				if (buffer.length < size + 1) break;
				mergeReleaseSnapshot(releases, JSON.parse(buffer.subarray(0, size).toString('utf8')));
				buffer = buffer.subarray(size + 1);
				size = null;
				snapshots++;
			}
		}
		await done;
		if (snapshots !== revisions.length || buffer.length) throw new Error('Incomplete release history stream');
		return snapshots;
	} catch (error) {
		if (timedOut) throw new Error('git cat-file timeout');
		throw error;
	} finally {
		clearTimeout(timeout);
		if (child.exitCode === null) child.kill();
	}
}

export async function collectReleaseHistory(root, current, { entries, warn = console.warn, cache = path.join(root, '.release-history-v1.json') } = {}) {
	const started = performance.now();
	let revisions = [];
	const releases = new Map();
	let snapshots = 0;
	let complete = false;
	let cacheSaved = false;
	try {
		const git = (args) => execFileSync('git', args, { cwd: root, encoding: 'utf8', timeout: 10_000, maxBuffer: 4 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] }).trim();
		if (git(['rev-parse', '--is-shallow-repository']) === 'true') throw new Error('shallow checkout');
		revisions = git(['log', '--reverse', '--format=%H', '--', 'data/github.json']).split(/\r?\n/).filter(Boolean);
		snapshots = revisions.length ? await readSnapshots(root, revisions, releases) : 0;
		complete = snapshots > 0;
		if (!complete) throw new Error('no committed GitHub snapshots');
		// Cache only committed tags, never working-tree edits or generated listings.
		const temp = `${cache}.${process.pid}.tmp`;
		try {
			fs.writeFileSync(temp, JSON.stringify({ snapshots, revision: revisions.at(-1), releases: [...releases.values()] }), { flag: 'wx' });
			fs.renameSync(temp, cache);
			cacheSaved = true;
		} catch (error) {
			warn(`Cannot save release history (${error.message}).`);
		}
	} catch (error) {
		releases.clear();
		try {
			const saved = JSON.parse(fs.readFileSync(cache, 'utf8'));
			if (!Number.isInteger(saved.snapshots) || !saved.revision || revisions[saved.snapshots - 1] !== saved.revision || !Array.isArray(saved.releases)) throw new Error('invalid history');
			for (const release of saved.releases) {
				if (typeof release.tag !== 'string' || !release.tag || release.key !== `${release.repo}:${release.tag}` ||
					typeof release.html_url !== 'string' || !/^https:\/\/github\.com\//i.test(release.html_url) ||
					typeof release.prerelease !== 'boolean' || typeof (release.name ?? '') !== 'string' ||
					typeof (release.published_at ?? '') !== 'string') throw new Error('invalid release');
				releases.set(release.key, release);
			}
			snapshots = saved.snapshots;
		} catch {
			releases.clear();
			snapshots = 0;
		}
		const source = snapshots ? 'last good history plus current data/github.json' : 'current data/github.json only';
		warn(`Release history unavailable (${error.message}); using ${source}.`);
	}
	mergeReleaseSnapshot(releases, current);
	if (!complete) {
		// Metadata may still contain a project removed since the last enrichment.
		const repos = entries ? entries.filter(e => e.repo && e.status !== 'removed').map(e => e.repo) : Object.keys(current);
		const active = new Set(repos.map(canonicalRepo));
		for (const [key, release] of releases) if (!active.has(release.repo)) releases.delete(key);
	}
	return {
		releases: [...releases.values()].sort((a, b) => (b.published_at ?? '').localeCompare(a.published_at ?? '') || a.key.localeCompare(b.key)),
		complete, cacheSaved, snapshots, elapsed_ms: Math.round(performance.now() - started)
	};
}
