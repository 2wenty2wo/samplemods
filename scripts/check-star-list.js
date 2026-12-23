import path from 'node:path';
import fs from 'node:fs';
import os from 'node:os';
import { randomUUID } from 'node:crypto';
import { execFile, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { stripVTControlCharacters } from 'node:util';
import * as yaml from 'js-yaml';
import { readEntries, SECTION_FILES } from './catalog.js';

const TITLE = 'Star list: repos missing from the catalog';
const LABEL = 'star-list';
const TOKEN_HELP = 'Add a STAR_LIST_TOKEN repository secret containing a classic or fine-grained PAT with public read access to the user star list.';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function repoId(name) {
	return name.split('/').at(-1).normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

const matches = (text, pattern) => [...new Set((text.match(pattern) ?? []).map((word) => word.toLowerCase()))];

function runtimeSignals(description, topics, readme, homepage) {
	const text = `${description ?? ''} ${topics.join(' ')}\n${readme}`;
	const browser = /^https?:\/\//.test(homepage ?? '') ? matches(text, /\b(?:web(?:[- ]midi)?|browser|react|vite)\b/gi) : [];
	const desktop = matches(text, /\b(?:electron|desktop|windows|macos|pyside\d*|qt\d*|tauri)\b/gi);
	const device = matches(text, /\b(?:autorun|aarch64|on[- ]device|boot[- ]thingy)\b/gi);
	const sd = matches(text, /\bsd[- ]cards?\b/gi);
	// Exporting files to an SD card does not make a desktop/browser companion a device app.
	if (sd.length && (device.length || (!browser.length && !desktop.length) || /\b(?:runs?|boots?)\b[^.\n]{0,60}\bsd[- ]card\b/i.test(text))) device.push(...sd);
	return { browser, desktop, device };
}

export function guessSection(description = '', topics = [], readme = '', homepage = '') {
	const primary = `${description ?? ''} ${topics.join(' ')}`;
	const blob = `${primary}\n${readme}`;
	const signals = runtimeSignals(description, topics, readme, homepage);
	const library = matches(primary, /\b(?:sdk|library|framework)\b/gi);
	if (library.length) return { section: 'dev', reason: `description/topics: ${library.join(', ')}` };
	const game = matches(primary, /\b(?:games?|doom|emulator)\b/gi);
	if (game.length) return { section: 'games', reason: `description/topics: ${game.join(', ')}` };
	const guide = matches(primary, /\b(?:guide|handbook|manual[- ]only)\b/gi);
	if (guide.length && (!signals.device.length || /\b(?:guide (?:to|for)|handbook|manual[- ]only)\b/i.test(primary))) return { section: 'guides', reason: `description/topics: ${guide.join(', ')}` };
	const plugin = matches(primary, /\b(?:clap|vst[23]?|lv2)\s+plug-?ins?\b|\bplug-?in\s+(?:for|that|instrument|effect)\b/gi);
	const hostApp = matches(primary, /\b(?:replaces|own interface|groovebox|tracker|daw)\b/gi);
	if (plugin.length && !hostApp.length) return { section: 'plugins', reason: `description/topics: ${plugin.join(', ')}` };
	const knobFx = matches(blob, /\bknob\s*fx\b|\binput\s*fx\b|\bcustom\s+plug-?in\s+support\b|\bvst2\s+plugins?\b/gi);
	if (knobFx.length) return { section: 'knob-fx', reason: `Knob FX / Custom Plug-In cues: ${knobFx.join(', ')}` };
	const customOs = matches(blob, /\bcustom\s+os\b|\bin\s+place\s+of\s+akai['’]?s?\s+app\b|\breplaces\s+the\s+stock\s+(?:app|firmware\s+ui)\b|\bruns\s+instead\s+of\b/gi);
	const osWithAutorun = /\bos\b/i.test(`${description ?? ''} ${topics.join(' ')}`) && /\bautorun\b/i.test(blob)
		? matches(blob, /\bos\b|\bautorun\b/gi)
		: [];
	if (customOs.length || osWithAutorun.length) {
		const found = [...customOs, ...osWithAutorun];
		return { section: 'apps', reason: `custom OS / stock-app replacement cues: ${[...new Set(found)].join(', ')}` };
	}
	if (signals.device.length) {
		const app = hostApp.length ? hostApp : matches(primary, /\b(?:replaces|own interface|groovebox|tracker|daw)\b/gi);
		return { section: app.length ? 'apps' : 'mods', reason: `device keywords: ${[...signals.device, ...app].join(', ')}` };
	}
	if (signals.desktop.length || signals.browser.length) return { section: 'tools', reason: `desktop/browser keywords: ${[...signals.desktop, ...signals.browser].join(', ')}` };
	const rules = [
		['games', /\b(?:games?|doom|emulator)\b/gi],
		['guides', /\b(?:guide|manual|handbook)\b/gi],
		['plugins', /\b(?:clap|vst[23]?|lv2)\s+plug-?ins?\b|\bplug-?in\s+(?:for|that|instrument|effect)\b/gi],
		['dev', /\b(?:sdk|library|toolkit|framework)\b/gi],
		['tools', /\b(?:desktop|windows|web[- ]midi|browser)\b/gi],
		['apps', /\b(?:replaces|own interface|groovebox|tracker|daw)\b/gi]
	];
	for (const [source, text] of [['description/topics', `${description ?? ''} ${topics.join(' ')}`], ['README', readme]]) {
		for (const [section, pattern] of rules) {
			const found = matches(text, pattern);
			if (found.length) return { section, reason: `${source}: ${found.join(', ')}` };
		}
	}
	return { section: 'mods', reason: 'No matching keywords; default to mods.' };
}

/** First usable prose sentence(s) from a README, capped near 220 characters. */
export function descriptionFromReadme(readme) {
	const chunks = [];
	for (const raw of String(readme ?? '').split(/\r?\n/)) {
		const trimmed = raw.trim();
		if (!trimmed) continue;
		if (/^#{1,6}\s/.test(trimmed)) continue;
		if (/^(!?\[[^\]]*\]\([^)]*\)\s*)+$/.test(trimmed)) continue;
		if (/^<\/?[a-z][\s\S]*>$/i.test(trimmed) || /^<(?:div|p|img|br|hr|table|thead|tbody|tr|td|th|ul|ol|li)\b/i.test(trimmed)) continue;
		if (/shields\.io|badge\.svg|img\.shields|\/badge\b/i.test(trimmed)) continue;
		if (/^\[!\[/.test(trimmed)) continue;
		let text = trimmed
			.replace(/!\[[^\]]*\]\([^)]*\)/g, '')
			.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
			.replace(/<\/?[^>]+>/g, '')
			.replace(/[*_`#~>]+/g, '')
			.replace(/\s+/g, ' ')
			.trim();
		if (!text || text.length < 24) continue;
		chunks.push(text);
		const joined = chunks.join(' ');
		if (/[.!?]/.test(joined)) break;
	}
	if (!chunks.length) return null;
	let text = chunks.join(' ').replace(/\s+/g, ' ').trim();
	if (text.length > 220) {
		const slice = text.slice(0, 220);
		const end = Math.max(slice.lastIndexOf('. '), slice.lastIndexOf('! '), slice.lastIndexOf('? '));
		text = end >= 40 ? slice.slice(0, end + 1).trim() : `${slice.replace(/\s+\S*$/, '').trim()}…`;
	}
	if (!/[.!?…]$/.test(text)) text += '.';
	return text[0].toUpperCase() + text.slice(1);
}

/** Match README lineage cues to an existing catalog entry by repo or name. */
export function guessBasedOn(readme, catalogEntries = []) {
	if (!catalogEntries.length) return null;
	const text = String(readme ?? '');
	const patterns = [
		/\b(?:started|forked)\s+from\s+\[([^\]]+)\]\((https?:\/\/github\.com\/[^)\s]+)\)/gi,
		/\bbased\s+on\s+\[([^\]]+)\]\((https?:\/\/github\.com\/[^)\s]+)\)/gi,
		/\b(?:started|forked)\s+from\s+([A-Za-z0-9][\w ./-]{0,80}?)(?=\s+by\b|\s*\(|[.,;:]|$)/gi,
		/\bbased\s+on\s+([A-Za-z0-9][\w ./-]{0,80}?)(?=\s+by\b|\s*\(|[.,;:]|$)/gi
	];
	for (const pattern of patterns) {
		for (const match of text.matchAll(pattern)) {
			const label = (match[1] ?? '').replace(/\s+/g, ' ').trim();
			if (/^(?:the|a|an)\b/i.test(label)) continue;
			const urlRepo = match[2] ? githubRepoFromUrl(match[2]) : null;
			const repoNeedle = urlRepo?.toLowerCase() ?? null;
			const labelNeedle = label.toLowerCase();
			const needle = (repoNeedle ?? labelNeedle);
			if (!needle || needle.length < 3) continue;
			const ranked = rankBasedOnMatches(catalogEntries, { repoNeedle, labelNeedle: repoNeedle ? labelNeedle : needle });
			if (!ranked) continue;
			return {
				ids: [ranked.id],
				reason: `README lineage “${match[0].replace(/\s+/g, ' ').trim()}” → ${ranked.id}`
			};
		}
	}
	return null;
}

/** Prefer exact repo, then exact name/id, then repo suffix, then a unique substring. */
function rankBasedOnMatches(catalogEntries, { repoNeedle, labelNeedle }) {
	const exactRepo = repoNeedle || (/^[\w.-]+\/[\w.-]+$/.test(labelNeedle) ? labelNeedle : null);
	const scored = [];
	for (const entry of catalogEntries) {
		const repo = String(entry.record.repo ?? '').toLowerCase();
		const name = String(entry.record.name ?? '').toLowerCase();
		const id = entry.id;
		const idFromLabel = labelNeedle.replace(/\s+/g, '-');
		if (exactRepo && repo === exactRepo) {
			scored.push({ entry, rank: 1 });
			continue;
		}
		if (labelNeedle && (name === labelNeedle || id === labelNeedle || id === idFromLabel)) {
			scored.push({ entry, rank: 2 });
			continue;
		}
		if (labelNeedle && repo.endsWith(`/${labelNeedle}`)) {
			scored.push({ entry, rank: 3 });
			continue;
		}
		if (labelNeedle.length >= 4 && (name.includes(labelNeedle) || labelNeedle.includes(name))) {
			scored.push({ entry, rank: 4 });
		}
	}
	if (!scored.length) return null;
	scored.sort((a, b) => a.rank - b.rank || a.entry.id.localeCompare(b.entry.id));
	const best = scored[0].rank;
	const top = scored.filter((item) => item.rank === best);
	if (best === 4 && top.length !== 1) return null;
	return top[0].entry;
}

export function guessName(metadata, readme = '') {
	const heading = readme.match(/^#\s+(.+?)(?:\s+#+)?\s*$/m)?.[1]
		.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/<[^>]+>|[*`]/g, '').trim();
	if (heading) return { name: heading, reason: 'first README H1' };
	return { name: metadata.full_name.split('/').at(-1).replace(/[._-]+/g, ' ').replace(/\b[a-z]/g, (letter) => letter.toUpperCase()), reason: 'repository name fallback' };
}

/** Lowercased tag vocabulary already used in the catalog, never including `ai`. */
export function catalogTagVocabulary(catalogEntries = []) {
	const vocab = new Set();
	for (const entry of catalogEntries) {
		const tags = entry?.record?.tags ?? entry?.tags ?? [];
		for (const tag of tags) {
			const clean = String(tag).trim().toLowerCase();
			if (clean && clean !== 'ai') vocab.add(clean);
		}
	}
	return vocab;
}

/** owner/repo from a github.com URL, ignoring /releases/... and similar suffixes. */
export function githubRepoFromUrl(url) {
	if (!url || typeof url !== 'string') return null;
	const match = url.match(/^https?:\/\/(?:www\.)?github\.com\/([\w.-]+)\/([\w.-]+)(?:[/?#]|$)/i);
	if (!match) return null;
	const owner = match[1];
	const repo = match[2];
	if (/^(?:settings|orgs|marketplace|topics|collections|explore|login|signup|apps|sponsors)$/i.test(owner)) return null;
	return `${owner}/${repo}`;
}

/** Catalogued nameWithOwner keys from repo:, downloads[].url, and github.com website: URLs. */
export function cataloguedRepoNames(mod) {
	const names = new Set();
	if (mod.repo) names.add(mod.repo.toLowerCase());
	for (const download of mod.downloads ?? []) {
		const linked = githubRepoFromUrl(download?.url);
		if (linked) names.add(linked.toLowerCase());
	}
	const site = githubRepoFromUrl(mod.website);
	if (site) names.add(site.toLowerCase());
	return names;
}

export function guessFields(metadata, readme, section, knownTags = null) {
	const topics = metadata.topics ?? [];
	const text = `${metadata.description ?? ''} ${topics.join(' ')}\n${readme}`;
	const signals = runtimeSignals(metadata.description, topics, readme, metadata.homepage);
	const fields = {};
	const evidence = {};
	if (section === 'knob-fx') {
		fields.runs_on = ['device'];
		evidence.runs_on = 'knob-fx runs on MPC Sample';
		fields.install = 'sd-card';
		evidence.install = 'knob-fx loads from SD card';
		fields.firmware = '1.4.0+';
		evidence.firmware = 'knob-fx requires MPC Sample firmware 1.4.0+';
	} else {
		const runs = section === 'guides' ? ['docs'] : Object.entries(signals).filter(([, words]) => words.length).map(([platform]) => platform);
		if (section === 'guides') signals.docs = ['guide/manual/handbook section'];
		if (runs.length) fields.runs_on = runs;
		evidence.runs_on = runs.length ? runs.map((platform) => `${platform}: ${signals[platform].join(', ')}`).join('; ') : 'no runtime keywords found';
		const webInstaller = matches(text, /\bweb[- ]installer\b/gi);
		const boot = matches(text, /\bboot[- ]thingy\b/gi);
		const sd = matches(text, /\b(?:sd[- ]cards?|autorun)\b/gi);
		if (section === 'guides') { fields.install = 'none'; evidence.install = 'docs-only runtime'; }
		else if (webInstaller.length) { fields.install = 'web-installer'; evidence.install = webInstaller.join(', '); }
		else if (boot.length) { fields.install = 'boot-thingy'; evidence.install = boot.join(', '); }
		else if (runs.includes('device') && sd.length) { fields.install = 'sd-card'; evidence.install = sd.join(', '); }
		else if (runs.includes('desktop') && section !== 'dev') { fields.install = 'desktop'; evidence.install = signals.desktop.join(', '); }
		else if (runs.length === 1 && runs[0] === 'browser') { fields.install = 'none'; evidence.install = 'browser-only runtime'; }
		else evidence.install = 'installation route unclear; omitted';
	}
	fields.audience = section === 'dev' ? ['developer'] : section === 'games' ? ['player', 'musician'] : section === 'guides' ? ['curious'] : ['musician'];
	evidence.audience = `${section} section default`;
	const spdx = typeof metadata.license?.spdx_id === 'string' ? metadata.license.spdx_id.trim() : '';
	if (spdx && spdx.toUpperCase() !== 'NOASSERTION') {
		fields.price = 'free';
		evidence.price = `open-source licence (${spdx})`;
		fields.source = 'open';
		evidence.source = `repository licence: ${spdx}`;
	}
	const generic = new Set(['akai', 'akai-mpc', 'mpc', 'mpc-sample', 'music', 'audio', 'opensource', 'open-source', 'music-production', 'ai']);
	const normalizedTopics = [...new Set(topics.map((topic) => String(topic).trim().toLowerCase()).filter(Boolean))];
	const useVocab = knownTags instanceof Set && knownTags.size > 0;
	const tags = normalizedTopics
		.filter((topic) => topic !== 'ai' && !generic.has(topic) && (!useVocab || knownTags.has(topic)))
		.slice(0, 4);
	if (tags.length) fields.tags = tags;
	evidence.tags = tags.length
		? `${useVocab ? 'repository topics in catalog vocabulary' : 'repository topics'}: ${tags.join(', ')}`
		: (useVocab ? 'no repository topics in catalog vocabulary; omitted' : 'no non-generic repository topics; omitted');
	return { fields, evidence };
}

export function draftEntry(metadata, readme = '', existingIds = new Set(), catalogEntries = [], classification) {
	const [author, repositoryName] = metadata.full_name.split('/');
	const id = repoId(repositoryName);
	if (!id || existingIds.has(id)) return null;
	const guess = classification ?? guessSection(metadata.description, metadata.topics, readme, metadata.homepage);
	const { name, reason: nameReason } = guessName(metadata, readme);
	const text = metadata.description?.replace(/\s+/g, ' ').trim();
	const fromReadme = !text ? descriptionFromReadme(readme) : null;
	const description = text
		? text[0].toUpperCase() + text.slice(1).replace(/[.!?]+$/, '') + '.'
		: (fromReadme ?? 'TODO: describe');
	const record = { name, description, repo: metadata.full_name, author };
	if (metadata.homepage) record.website = metadata.homepage;
	const knownTags = catalogEntries.length ? catalogTagVocabulary(catalogEntries) : null;
	const facts = guessFields(metadata, readme, guess.section, knownTags);
	Object.assign(record, facts.fields);
	const basedOn = guessBasedOn(readme, catalogEntries);
	if (basedOn) record.based_on = basedOn.ids;
	const evidence = {
		section: guess.reason,
		name: nameReason,
		description: text
			? 'repository description, normalized punctuation'
			: (fromReadme ? 'first README prose sentence(s)' : 'description absent; TODO fallback'),
		...facts.evidence,
		...(basedOn ? { based_on: basedOn.reason } : {})
	};
	return { id, ...guess, record, evidence, branch: `auto/add-${id}`, path: `data/${guess.section}/${id}/${SECTION_FILES[guess.section]}`,
		yaml: yaml.dump(record, { lineWidth: 100, noRefs: true }) };
}

export function formatPullRequestBody(draft, listUrl, validation = null) {
	const fields = ['section', 'name', 'description', 'install', 'runs_on', 'audience', 'tags'];
	for (const extra of ['firmware', 'price', 'source', 'based_on', 'hosts', 'requires', 'status']) {
		if (draft.record[extra]) fields.push(extra);
	}
	const lines = [`Draft catalog entry for [${draft.record.repo}](https://github.com/${draft.record.repo}), found in the [star list](${listUrl}).`, '',
		...(draft.review?.length ? ['### Evidence for review (verify against upstream)', '',
			...draft.review.map(line => `- ${markdownText(terminalText(line))}`), ''] : []),
		'Each inferred field below is a **GUESS** to check.', '',
		...fields.map((field) => {
			const value = field === 'section' ? draft.section : draft.record[field];
			return `- **${field}**: ${markdownText(Array.isArray(value) ? value.join(', ') : value ?? 'omitted')} — ${markdownText(draft.evidence[field])}`;
		}), '',
		'- [ ] Section correct', '- [ ] Name correct', '- [ ] Description reads well', '- [ ] Install & runs on correct', '- [ ] Audience correct', '- [ ] Add a splash image to `screenshots/01-*.png` if available', '',
		validation ? `Validation: npm test ${validation.passed ? 'passed.' : 'failed; this PR is a draft.'}` : 'Validation: npm test will run before PR creation.'];
	if (validation && !validation.passed) {
		const error = validation.output.slice(-6000).replace(/[&<>]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[char]);
		lines.push('', '<details><summary>Validation error</summary>', '', `<pre>${error}</pre>`, '', '</details>');
	}
	return lines.join('\n');
}

export async function validateDraft(draft, workspace = root) {
	const file = path.join(workspace, draft.path);
	const dir = path.dirname(file);
	if (fs.existsSync(dir)) throw new Error(`Entry directory already exists: ${dir}`);
	fs.mkdirSync(dir, { recursive: true });
	try {
		fs.writeFileSync(file, draft.yaml, { flag: 'wx' });
		// Keep processing idle GitHub socket closures during long validation runs.
		const windows = process.platform === 'win32';
		return await new Promise(resolve => {
			execFile(windows ? 'cmd.exe' : 'npm', windows ? ['/d', '/s', '/c', 'npm test'] : ['test'], {
				cwd: workspace, encoding: 'utf8', maxBuffer: 1024 * 1024
			}, (error, stdout, stderr) => {
				resolve({ passed: !error, output: [stdout, stderr || error?.message].filter(Boolean).join('\n') });
			});
		});
	} finally {
		if (fs.existsSync(file)) fs.unlinkSync(file);
		fs.rmdirSync(dir);
	}
}

export function runGh(args, token) {
	return execFileSync('gh', args, { encoding: 'utf8', env: { ...process.env, GH_TOKEN: token, GITHUB_TOKEN: token }, maxBuffer: 1024 * 1024 });
}

// Advisory only. A held preview must not suppress a starred project or change its YAML.
export async function submissionReview(metadata, readme, ids, entries, getRelease) {
	if (metadata.private !== false) return [];
	try {
		const { prepareSubmission, sourceExcerpt } = await import('./submission.js');
		const release = await getRelease();
		const preview = await prepareSubmission(metadata, readme, release, ids, entries);
		const stable = release?.draft === false && release.prerelease === false;
		const channel = stable ? `Latest stable release: ${release.tag_name}` : 'No stable release found';
		if (preview.hold) return [`Manual review: ${preview.hold}`, channel,
			sourceExcerpt('README', readme), stable && sourceExcerpt('Release notes', release.body)].filter(Boolean);
		const fields = ['install', 'firmware', 'hosts', 'requires', 'tags'].filter(key => preview.record[key])
			.map(key => `${key}: ${preview.record[key]}`);
		return [`Suggested section: ${preview.section}`, channel, ...fields, ...preview.review];
	} catch {
		return ['Evidence unavailable — verify upstream manually.'];
	}
}

export async function syncPullRequest(token, repository, draft, listUrl, { gh = runGh, validate = validateDraft, review } = {}) {
	if (draft.branch !== `auto/add-${draft.id}` || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(draft.id)) throw new Error('Refusing to write outside auto/add-<id>.');
	const existing = JSON.parse(gh(['pr', 'list', '--repo', repository, '--state', 'open', '--head', draft.branch, '--json', 'url', '--limit', '1'], token));
	if (existing.length) return existing[0].url;
	if (review) draft = { ...draft, review: await review() };
	const base = `repos/${repository}`;
	const branch = await optionalRequest(`${base}/git/ref/heads/${draft.branch}`, token);
	let candidate = draft;
	const previous = branch && await optionalRequest(`${base}/contents/${draft.path}?ref=${encodeURIComponent(draft.branch)}`, token);
	if (previous) candidate = { ...draft, yaml: Buffer.from(previous.content, 'base64').toString('utf8') };
	let validation;
	try { validation = await validate(candidate); }
	catch (error) { validation = { passed: false, output: error.message }; }
	if (!branch) {
		const main = await request(`${base}/git/ref/heads/main`, token);
		await request(`${base}/git/refs`, token, 'POST', { ref: `refs/heads/${draft.branch}`, sha: main.object.sha });
	}
	if (!previous) await request(`${base}/contents/${draft.path}`, token, 'PUT', {
		message: `Add draft entry for ${draft.record.repo}`, branch: draft.branch, content: Buffer.from(draft.yaml).toString('base64')
	});
	await ensureLabel(token, repository);
	return createCatalogPullRequest(token, repository, {
		branch: draft.branch,
		title: `Add ${draft.record.name} (${draft.section})`,
		body: formatPullRequestBody(draft, listUrl, validation),
		label: LABEL,
		isDraft: !validation.passed
	}, gh);
}

export function createCatalogPullRequest(token, repository, { branch, title, body, label, isDraft }, gh = runGh) {
	const bodyFile = path.join(os.tmpdir(), `catalog-pr-${randomUUID()}.md`);
	fs.writeFileSync(bodyFile, body, { flag: 'wx' });
	try {
		return gh(['pr', 'create', '--repo', repository, '--base', 'main', '--head', branch, '--title', title,
			...(label ? ['--label', label] : []), '--body-file', bodyFile, ...(isDraft ? ['--draft'] : [])], token).trim();
	} catch (error) {
		const detail = `${error.message}\n${error.stderr ?? ''}`;
		if (/403|not permitted.*(?:create|approve).*pull requests/i.test(detail)) {
			throw new Error(`${detail}\nEnable "Allow GitHub Actions to create and approve pull requests" in repository Settings > Actions > General > Workflow permissions. The workflow also needs contents, pull-requests and issues write permissions.`);
		}
		throw error;
	} finally { fs.unlinkSync(bodyFile); }
}

/**
 * @param {Array<{ nameWithOwner?: string, databaseId?: number | null }>} starred
 * @param {Array<{ repo?: string, downloads?: Array<{ url?: string }>, website?: string }>} catalog
 * @param {string} [catalogRepo]
 * @param {Record<string, { full_name?: string, database_id?: number | null }>} [github]
 */
export function compareRepositories(starred, catalog, catalogRepo = '2wenty2wo/samplemods', github = {}) {
	const list = new Map(
		starred.filter((repo) => repo.nameWithOwner).map((repo) => [repo.nameWithOwner.toLowerCase(), repo])
	);
	const listIds = new Set(
		starred
			.map((repo) => (repo.databaseId == null ? null : Number(repo.databaseId)))
			.filter((id) => Number.isFinite(id))
	);
	const catalogNames = new Set();
	const catalogIds = new Set();
	const catalogMods = [];
	for (const mod of catalog) {
		const linked = cataloguedRepoNames(mod);
		if (!linked.size && !mod.repo) continue;
		if (mod.repo) catalogMods.push(mod);
		for (const name of linked) catalogNames.add(name);
		if (mod.repo) {
			const snap = github[mod.repo];
			if (snap?.full_name) catalogNames.add(String(snap.full_name).toLowerCase());
			if (snap?.database_id != null && Number.isFinite(Number(snap.database_id))) {
				catalogIds.add(Number(snap.database_id));
			}
		}
	}
	list.delete(catalogRepo.toLowerCase());
	catalogNames.delete(catalogRepo.toLowerCase());

	function inCatalog(repo) {
		const key = repo.nameWithOwner?.toLowerCase();
		if (key && catalogNames.has(key)) return true;
		const id = repo.databaseId == null ? null : Number(repo.databaseId);
		return id != null && Number.isFinite(id) && catalogIds.has(id);
	}

	function inStarList(mod) {
		for (const name of cataloguedRepoNames(mod)) {
			if (list.has(name)) return true;
		}
		if (!mod.repo) return false;
		const snap = github[mod.repo];
		if (snap?.full_name && list.has(String(snap.full_name).toLowerCase())) return true;
		const id = snap?.database_id == null ? null : Number(snap.database_id);
		return id != null && Number.isFinite(id) && listIds.has(id);
	}

	return {
		missing: [...list]
			.filter(([, repo]) => !inCatalog(repo))
			.sort(([a], [b]) => a.localeCompare(b))
			.map(([, repo]) => repo),
		extra: catalogMods
			.filter((mod) => mod.repo.toLowerCase() !== catalogRepo.toLowerCase() && !inStarList(mod))
			.sort((a, b) => a.repo.localeCompare(b.repo))
	};
}

export async function request(endpoint, token, method = 'GET', body) {
	const tree = endpoint.includes('/git/trees/');
	const response = await fetch(`https://api.github.com/${endpoint}`, {
		method,
		...(tree ? { signal: AbortSignal.timeout(5000) } : {}),
		headers: {
			Accept: 'application/vnd.github+json',
			Authorization: `Bearer ${token}`,
			'Content-Type': 'application/json',
			'X-GitHub-Api-Version': '2022-11-28'
		},
		...(body ? { body: JSON.stringify(body) } : {})
	});
	const data = tree ? JSON.parse(await readBody(response)) : await response.json();
	if (!response.ok || data.errors?.length) {
		const detail = data.errors?.map((error) => `${error.type ?? ''} ${error.message}`).join('; ') ?? data.message;
		const error = new Error(`GitHub ${endpoint}: HTTP ${response.status}: ${detail}`);
		error.status = response.status;
		throw error;
	}
	return data;
}

export async function optionalRequest(endpoint, token, api = request) {
	try { return await api(endpoint, token); }
	catch (error) { if (error.status === 404) return null; throw error; }
}

async function ensureLabel(token, repository) {
	if (!await optionalRequest(`repos/${repository}/labels/${LABEL}`, token)) {
		await request(`repos/${repository}/labels`, token, 'POST', { name: LABEL, color: '1d76db', description: 'Starred repositories missing from the catalog' });
	}
}

export async function readStarList(token, user, slug) {
	async function query(query, variables) {
		try {
			return (await request('graphql', token, 'POST', { query, variables })).data;
		} catch (error) {
			if (/HTTP (401|403)|FORBIDDEN|UNAUTHORIZED|permission|scope|credentials|not accessible|authentication/i.test(error.message)) {
				throw new Error(`${error.message}\n${TOKEN_HELP}`);
			}
			throw error;
		}
	}
	let after = null;
	let list;
	do {
		const data = await query(`query($user: String!, $after: String) {
			user(login: $user) { lists(first: 100, after: $after) {
				nodes { id slug } pageInfo { hasNextPage endCursor }
			} }
		}`, { user, after });
		if (!data.user) throw new Error(`GitHub user not found: ${user}`);
		list = data.user.lists.nodes.find((entry) => entry?.slug === slug);
		after = data.user.lists.pageInfo.hasNextPage ? data.user.lists.pageInfo.endCursor : null;
	} while (!list && after);
	if (!list) throw new Error(`Star list '${slug}' not found for '${user}'. Check the name and token access. ${TOKEN_HELP}`);
	const repos = [];
	after = null;
	do {
		const data = await query(`query($id: ID!, $after: String) {
			node(id: $id) { ... on UserList { items(first: 100, after: $after) {
				nodes { ... on Repository { databaseId nameWithOwner description stargazerCount } }
				pageInfo { hasNextPage endCursor }
			} } }
		}`, { id: list.id, after });
		if (!data.node?.items) throw new Error(`Star list unavailable. ${TOKEN_HELP}`);
		repos.push(...data.node.items.nodes.filter((repo) => repo?.nameWithOwner));
		after = data.node.items.pageInfo.hasNextPage ? data.node.items.pageInfo.endCursor : null;
	} while (after);
	return repos;
}

const BODY_CAP = 2 * 1024 * 1024;

/** Read a fetched body, refusing anything over `cap` bytes so one huge upstream page cannot stall the job. */
export async function readBody(response, cap = BODY_CAP) {
	if (Number(response.headers?.get?.('content-length')) > cap) throw new Error(`Body over ${cap} bytes`);
	if (!response.body?.getReader) {
		const text = await response.text();
		if (Buffer.byteLength(text) > cap) throw new Error(`Body over ${cap} bytes`);
		return text;
	}
	const reader = response.body.getReader();
	const chunks = [];
	let size = 0;
	for (;;) {
		const { done, value } = await reader.read();
		if (done) break;
		size += value.byteLength;
		if (size > cap) {
			await reader.cancel().catch(() => {});
			throw new Error(`Body over ${cap} bytes`);
		}
		chunks.push(value);
	}
	return new TextDecoder().decode(Buffer.concat(chunks));
}

/** One line of plain text for an issue row: no row breaks, link brackets, markdown or @mentions. */
export function plainLabel(text) {
	return String(text ?? '').replace(/[\s\[\]()`<>*_#|~\\@]+/g, ' ').trim();
}

/**
 * Attributes and body of each complete <tag ...>...</tag> element, in one pass. A lazy regex such as
 * /<script\b([^>]*)>([\s\S]*?)<\/script\s*>/ rescans to the end of the page for every unclosed tag.
 */
export function elementBlocks(html, tag) {
	const text = String(html ?? '');
	const scan = text.slice(0, text.lastIndexOf('>') + 1);
	const open = new RegExp(`<${tag}\\b([^>]*)>`, 'gi');
	const close = new RegExp(`</${tag}\\s*>`, 'gi');
	const blocks = [];
	let match;
	while ((match = open.exec(scan))) {
		close.lastIndex = open.lastIndex;
		const end = close.exec(scan);
		// No closing tag after this one means none after any later opening tag either.
		if (!end) break;
		blocks.push({ attributes: match[1], body: scan.slice(open.lastIndex, end.index) });
		open.lastIndex = close.lastIndex;
	}
	return blocks;
}

/** An http(s) URL with no credentials, resolved against `base`, or null. */
export function httpUrl(value, base) {
	if (typeof value !== 'string' || !value.trim()) return null;
	try {
		const url = new URL(value, base);
		if (/^https?:$/.test(url.protocol) && !url.username && !url.password) return url;
	} catch {
		// Ignore invalid links.
	}
	return null;
}

function terminalText(text) {
	return stripVTControlCharacters(String(text)).replace(/[\x00-\x09\x0b-\x1f\x7f-\x9f]/g, '');
}

export function markdownText(text) {
	// Strip escape sequences before Markdown escapes their brackets.
	return stripVTControlCharacters(String(text ?? 'No description provided.')).replace(/\s+/g, ' ')
		.replace(/[\\`*_{}\[\]<>#|~]/g, '\\$&').replaceAll('@', '&#64;');
}

export function formatIssueBody({ missing, extra }, listUrl, pulls = {}) {
	const lines = [`Repositories in the [star list](${listUrl}) that need catalog entries:`, ''];
	for (const repo of missing) {
		const pull = pulls[repo.nameWithOwner.toLowerCase()];
		const note = repo.unavailable ? ' · Repository unavailable (404). Will recheck.' : '';
		lines.push(`- [ ] [${repo.nameWithOwner}](https://github.com/${repo.nameWithOwner}): ${markdownText(repo.description)} · ★${repo.stargazerCount}${pull ? ` · [Review PR](${pull})` : ''}${note}`);
	}
	if (extra.length) {
		lines.push('', '## In catalog but not in star list', '', 'For information only; catalog entries are not removed automatically.', '');
		for (const mod of extra) lines.push(`- [${mod.repo}](https://github.com/${mod.repo})`);
	}
	return lines.join('\n');
}

export async function syncIssue(token, repository, { missing }, body) {
	const base = `repos/${repository}`;
	let page = 1;
	let issues;
	let issue;
	do {
		issues = await request(`${base}/issues?state=open&per_page=100&page=${page++}`, token);
		issue = issues.find((entry) => !entry.pull_request && entry.title === TITLE);
	} while (!issue && issues.length === 100);
	if (!missing.length) {
		if (issue) {
			await request(`${base}/issues/${issue.number}/comments`, token, 'POST', { body: 'All starred repos are in the catalog.' });
			await request(`${base}/issues/${issue.number}`, token, 'PATCH', { state: 'closed' });
		}
		return;
	}
	await ensureLabel(token, repository);
	if (!issue) {
		await request(`${base}/issues`, token, 'POST', { title: TITLE, body, labels: [LABEL] });
	} else {
		const labels = issue.labels.map((label) => label.name);
		if (issue.body !== body || !labels.includes(LABEL)) {
			await request(`${base}/issues/${issue.number}`, token, 'PATCH', { body, labels: [...new Set([...labels, LABEL])] });
		}
	}
}

// Retry only a failed upstream read, never a branch, PR or issue write.
async function upstream(endpoint, token) {
	try { return await optionalRequest(endpoint, token); }
	catch (error) {
		if (!(error instanceof TypeError && error.message === 'fetch failed')) throw error;
		return optionalRequest(endpoint, token);
	}
}

async function main() {
	const log = text => console.log(terminalText(text));
	const preview = process.argv.includes('--preview-submissions');
	const dryRun = preview || process.argv.includes('--dry-run');
	const user = process.env.STAR_LIST_USER || '2wenty2wo';
	const slug = process.env.STAR_LIST_SLUG || 'mpc-sample';
	let token = process.env.STAR_LIST_TOKEN || process.env.GITHUB_TOKEN;
	if (!token && dryRun) token = execFileSync('gh', ['auth', 'token'], { encoding: 'utf8' }).trim();
	if (!token) throw new Error(`A GitHub token is required. ${TOKEN_HELP}`);
	if (!dryRun && (!process.env.GITHUB_TOKEN || !process.env.GITHUB_REPOSITORY)) {
		throw new Error('PR and issue updates require GITHUB_TOKEN and GITHUB_REPOSITORY; use --dry-run for local previews.');
	}
	const repository = process.env.GITHUB_REPOSITORY || '2wenty2wo/samplemods';
	const entries = readEntries();
	const ids = new Set(entries.map((entry) => entry.id));
	const githubPath = path.join(root, 'data', 'github.json');
	const github = fs.existsSync(githubPath) ? JSON.parse(fs.readFileSync(githubPath, 'utf8')) : {};
	const result = compareRepositories(
		await readStarList(token, user, slug),
		entries.map(({ record }) => record),
		repository,
		github
	);
	console.log(`missing: ${result.missing.length}\nextra: ${result.extra.length}`);
	for (const mod of result.extra) log(`Extra (info only): ${mod.repo}`);
	const listUrl = `https://github.com/stars/${encodeURIComponent(user)}/lists/${encodeURIComponent(slug)}`;
	const pulls = {};
	let failed = false;
	for (const repo of result.missing) {
		const id = repoId(repo.nameWithOwner);
		if (!id || ids.has(id)) { log(`Skipped ${repo.nameWithOwner}: id "${id}" is unavailable or already in the catalog.`); continue; }
		try {
			if (!/^[\w.-]+\/[\w.-]+$/.test(repo.nameWithOwner)) throw new Error(`Invalid GitHub repository: ${repo.nameWithOwner}`);
			const metadata = await upstream(`repos/${repo.nameWithOwner}`, token);
			if (!metadata) {
				repo.unavailable = true;
				log(`Held ${repo.nameWithOwner}: repository unavailable (404).`);
				continue;
			}
			const readme = await upstream(`repos/${repo.nameWithOwner}/readme`, token);
			const text = readme ? Buffer.from(readme.content, 'base64').toString('utf8') : '';
			let draft;
			if (preview) {
				const { prepareSubmission } = await import('./submission.js');
				const release = await upstream(`repos/${repo.nameWithOwner}/releases/latest`, token);
				draft = await prepareSubmission(metadata, text, release, ids, entries);
				if (draft.hold) { log(`Held ${repo.nameWithOwner}: ${draft.hold}`); continue; }
			} else draft = draftEntry(metadata, text, ids, entries);
			if (!draft) { log(`Skipped ${metadata.full_name}: id already exists or cannot be generated.`); continue; }
			const previousIds = new Set(ids);
			ids.add(draft.id);
			if (dryRun) {
				log(`\nWould open PR: Add ${draft.record.name} (${draft.section})\nBranch: ${draft.branch}\nFile: ${draft.path}\n\n${draft.yaml}\n${formatPullRequestBody(draft, listUrl)}`);
			} else {
				const url = await syncPullRequest(process.env.GITHUB_TOKEN, repository, draft, listUrl, {
						review: () => submissionReview(metadata, text, previousIds, entries,
							() => upstream(`repos/${repo.nameWithOwner}/releases/latest`, token))
					});
				pulls[repo.nameWithOwner.toLowerCase()] = url;
				log(`${repo.nameWithOwner}: ${url}`);
			}
		} catch (error) { failed = true; console.error(terminalText(`${repo.nameWithOwner}: ${error.message}`)); }
	}
	const body = formatIssueBody(result, listUrl, pulls);
	if (dryRun) {
		if (result.missing.length) log(`\n${TITLE}\n\n${body}`);
		console.log('Dry run: no branch, PR or issue changes.');
	} else {
		await syncIssue(process.env.GITHUB_TOKEN, repository, result, body);
	}
	if (failed) process.exitCode = 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
	main().catch((error) => { console.error(terminalText(error.message)); process.exitCode = 1; });
}
