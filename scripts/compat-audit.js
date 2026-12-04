import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { readEntries, SECTION_FILES } from './catalog.js';
import { request, optionalRequest, markdownText } from './check-star-list.js';

export const TITLE = 'Compatibility audit';
export const LABEL = 'compat-audit';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const hash = value => createHash('sha256').update(JSON.stringify(value)).digest('hex').slice(0, 24);
const escapeRegex = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const otherModel = /\bMPC\s+(?:Live|One|Key|X|XL|Force|Touch|Studio)\b/i;
const uncertain = /\b(?:beta|alpha|experimental|preview|should|might|untested|unverified)\b|not (?:yet )?tested/i;
const negative = /\b(?:unsupported|incompatible|not supported|not compatible|does not work|doesn't work|cannot boot|can't boot|will not boot|won't boot)\b/i;
const noBuild = /\b(?:no|without|not yet|does not|doesn't)\b[^.]{0,80}\b(?:ZIPs?|binaries|packages?)\b|\b(?:ZIPs?|binaries|packages?)\b[^.]{0,40}\b(?:unavailable|not (?:yet )?available)\b/i;
const clean = text => text.replace(/`([^`]+)`/g, (_, code) => code.replaceAll('<', '&lt;').replaceAll('>', '&gt;'))
	.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
	.replace(/<[^>]+>/g, '').replaceAll('&lt;', '<').replaceAll('&gt;', '>').replace(/[*_`]/g, '').replace(/\s+/g, ' ').trim();

/** Paragraphs keep wrapped claims together; headings supply scope, never proof of support. */
function units(text) {
	const result = [];
	let headings = [], paragraph = [], code = false;
	const flush = () => {
		if (paragraph.length) result.push({ text: clean(paragraph.join(' ')), heading: headings.join(' ') });
		paragraph = [];
	};
	for (const line of (text + '\n\n').split(/\r?\n/)) {
		if (/^\s*(```|~~~)/.test(line)) { flush(); code = !code; continue; }
		if (code) continue;
		const heading = line.match(/^(#{1,6})\s+(.*)/);
		if (heading) { flush(); headings.length = heading[1].length - 1; headings.push(clean(heading[2])); continue; }
		if (!line.trim()) { flush(); continue; }
		if (/^\s*[|]/.test(line)) { flush(); continue; } // Tables often describe other projects.
		if (/^\s*(?:[-*+] |\d+\. )/.test(line)) flush();
		paragraph.push(line.replace(/^\s*(?:[-*+] |\d+\. |>\s*)/, ''));
	}
	return result;
}

function quote(text, needle) {
	const index = Math.max(0, text.toLowerCase().indexOf(needle.toLowerCase()));
	const start = text.length > 200 && index > 65 ? text.lastIndexOf(' ', index - 65) + 1 : 0;
	const excerpt = text.slice(start, start + 194);
	return (start ? '… ' : '') + excerpt + (start + 194 < text.length ? ' …' : '');
}

export function launchersFor(entries, compat = {}) {
	return entries.filter(({ section, record }) => section === 'tools' && record.tags?.includes('boot-menu') && record.status !== 'removed')
		.map(entry => ({ ...entry, listed: [...new Set([...(entry.record.compatible ?? []), ...Object.keys(compat[entry.id]?.entries ?? {})])] }));
}

/** Conservative, generic statements only; absence of documentation is not incompatibility. */
export function scanEntry(entry, source, launchers) {
	const { id, section, record } = entry;
	if (record.status === 'removed') return [];
	const releases = source.releases.filter(release => !release.draft && (!record.release_prefix || release.tag_name.startsWith(record.release_prefix)));
	const documents = [
		{ text: source.readme, url: source.readmeUrl, current: true },
		...releases.map((release, index) => ({ text: release.body || '', url: release.html_url, current: index === 0, prerelease: release.prerelease, tag: release.tag_name }))
	];
	const sampleProject = /\bMPC\s+Sample\b/i.test(source.readme);
	const statements = documents.flatMap(doc => units(doc.text).filter(unit => {
		const context = unit.heading + ' ' + unit.text;
		if (otherModel.test(context)) return false;
		if (source.shared && !doc.tag && !context.toLowerCase().includes(record.name.toLowerCase())) return false;
		return sampleProject || /\bMPC\s+Sample\b/i.test(context);
	}).map(unit => ({ ...unit, ...doc, text: unit.text })));
	const findings = [];
	const add = (kind, subject, evidence, site, suggestion, needle, expected) => findings.push({
		id, section, name: record.name, kind, site, suggestion, url: evidence.url,
		quote: quote(evidence.text, needle),
		qualified: uncertain.test(evidence.text + ' ' + evidence.heading) || evidence.prerelease || !evidence.current || ['beta', 'experimental'].includes(record.status),
		context: evidence.tag ? `Release ${evidence.tag}${evidence.current ? '' : ' (historical)'}` : 'Current README',
		fingerprint: hash([id, kind, subject, expected])
	});

	if (['apps', 'mods', 'games', 'tools'].includes(section) && !record.tags?.some(tag => ['boot-menu', 'emulator'].includes(tag)) && (!record.runs_on || record.runs_on.includes('device'))) {
		for (const launcher of launchers) {
			const name = launcher.record.name;
			const pattern = new RegExp('\\b' + name.split(/[\s-]+/).map(escapeRegex).join('[\\s-]*') + '\\b', 'i');
			const evidence = statements.find(unit => pattern.test(unit.text) && (negative.test(unit.text) || /\b(?:boots?|booting|launch\w*|works?|runs?|running|install\w*|cop(?:y|ied)|autorun|compatible|support\w*|start\w*|select\w*)\b/i.test(unit.text)));
			if (!evidence) continue;
			const denied = evidence.text.split(/(?:[;!?]|\.(?=\s+[A-Z]))\s*/).some(clause => pattern.test(clause) && negative.test(clause));
			const listed = launcher.listed.includes(id);
			if (denied === !listed) continue;
			const file = `data/${launcher.section}/${launcher.id}/${SECTION_FILES[launcher.section]}`;
			const suggestion = denied
				? launcher.record.compatible?.includes(id)
					? `Review removing ${id} from compatible in ${file}; keep any firmware/version qualification.`
					: 'No YAML override: this link comes from the generated compatibility table; review its upstream source.'
				: `Review adding ${id} to compatible in ${file}, with a comment quoting the maker and retaining qualifiers.`;
			add('launcher', launcher.id, evidence, `${name}: ${listed ? 'listed compatible' : 'not listed compatible'}`, suggestion, name, denied);
		}
	}

	if (section === 'plugins') return findings;
	for (const match of String(record.firmware ?? '').matchAll(/\b(1\.[34](?:\.(?:\d+|x)){0,2})\s*\(([^)]+)\)/g)) {
		const [, build, qualifier] = match;
		const relevant = statements.filter(unit => unit.current && unit.text.includes(build));
		const minimum = qualifier.match(/^v?([\w.-]+)\+$/)?.[1];
		if (minimum) {
			for (const evidence of relevant) {
				// A requirement for another launcher is not this project's own minimum version.
				if (launchers.some(launcher => launcher.id !== id && evidence.text.toLowerCase().includes(launcher.record.name.toLowerCase()))) continue;
				const requirements = [...evidence.text.matchAll(/\b(?:use|requires?|needs?|minimum|from|since)\s+v?(\d+\.\d+(?:\.[\w.-]+)?)\s*(?:\+|or later|and later|or newer|onwards)(?=\W|$)/gi)];
				// Do not bind one firmware's minimum to another clause.
				if (new Set(evidence.text.match(/\b1\.[34](?:\.(?:\d+|x)){1,2}\b/g)).size > 1 || requirements.length !== 1) continue;
				const requirement = requirements[0];
				const newer = requirement[1];
				if (newer === minimum || newer === build) continue;
				add('minimum-version', build, evidence, match[0], `Review changing ${build} (v${minimum}+) to ${build} (v${newer}+) in firmware; retain the other builds.`, requirement[0], newer);
				break;
			}
		}
		if (/^source only$/i.test(qualifier)) {
			const latest = releases[0];
			const assets = latest?.assets?.filter(asset => !/\b(?:source|src)\b/i.test(asset.name) && /\.(?:zip|tgz|tar\.(?:gz|xz|bz2)|so|clap|bin|img)$/i.test(asset.name)) ?? [];
			const evidence = relevant.find(unit => unit.tag === latest?.tag_name && !negative.test(unit.text) && !noBuild.test(unit.text) && !/source.only/i.test(unit.text) && /\b(?:ships?|download\w*|packages?|ZIPs?|binaries|SD.card)\b/i.test(unit.text));
			if (assets.length && evidence) add('source-only', build, evidence, match[0], `Review removing (source only) from ${build} in firmware; latest release has ${assets.length} downloadable build asset(s).`, build, false);
		}
	}
	return findings;
}

export function readState(body = '') {
	const match = body.match(/<!-- compat-audit-state\r?\n([\s\S]*?)\r?\n-->/);
	if (!match) {
		if (body) throw new Error('Compatibility audit state marker is missing; refusing to lose dismissal history.');
		return { version: 1, projects: {}, dismissed: [] };
	}
	const state = JSON.parse(match[1]);
	if (state.version !== 1 || !state.projects || !Array.isArray(state.dismissed)) throw new Error('Invalid compatibility audit state.');
	return state;
}

function findingBlock(finding, repository) {
	const yaml = `https://github.com/${repository}/blob/main/data/${finding.section}/${finding.id}/${SECTION_FILES[finding.section]}`;
	return `<!-- compat-finding:${finding.fingerprint} -->\n- [ ] **${markdownText(finding.name)}** · ${finding.kind}${finding.qualified ? ' · qualified claim; review carefully' : ''} · [entry YAML](${yaml})\n  Site: ${markdownText(finding.site)}\n  Maker (${markdownText(finding.context)}):\n  > ${markdownText(finding.quote)}\n\n  [Source](${finding.url}) · Suggested YAML: ${markdownText(finding.suggestion)}\n<!-- /compat-finding -->`;
}

/** Source failures retain old findings; source or relevant YAML changes trigger a fresh scan. */
export function audit(entries, sources, compat, previousBody = '', repository = '2wenty2wo/samplemods', closed = false) {
	previousBody = previousBody.replace(/\r\n/g, '\n');
	const previous = readState(previousBody);
	const blocks = new Map([...previousBody.matchAll(/<!-- compat-finding:([a-f0-9]+) -->\n([\s\S]*?)<!-- \/compat-finding -->/g)].map(match => [match[1], match[0]]));
	const dismissed = new Set(previous.dismissed);
	for (const project of Object.values(previous.projects)) {
		for (const fingerprint of project.fingerprints) {
			if (closed || !/^- \[ \] /m.test(blocks.get(fingerprint) ?? '')) dismissed.add(fingerprint);
		}
	}
	const state = { version: 1, projects: {}, dismissed: [] };
	const visible = [];
	const launchers = launchersFor(entries, compat);
	let analysed = 0;
	for (const entry of entries) {
		if (entry.record.status === 'removed' || !entry.record.repo) continue;
		const source = sources[entry.id];
		const old = previous.projects[entry.id];
		const siteHash = hash([entry.record, launchers.map(launcher => [launcher.id, launcher.listed.includes(entry.id)])]);
		const signature = source && {
			readme_sha: source.readmeSha,
			latest_release_id: source.releases[0]?.id ?? null,
			releases_hash: hash(source.releases),
			site_hash: siteHash
		};
		let fingerprints;
		if (!source || (old && Object.entries(signature).every(([key, value]) => old[key] === value))) {
			if (!old) continue;
			state.projects[entry.id] = old;
			fingerprints = old.fingerprints.filter(key => !dismissed.has(key));
			for (const key of fingerprints) if (blocks.has(key)) visible.push(blocks.get(key));
		} else {
			analysed++;
			const findings = scanEntry(entry, source, launchers).filter(finding => !dismissed.has(finding.fingerprint));
			fingerprints = findings.map(finding => finding.fingerprint);
			visible.push(...findings.map(finding => findingBlock(finding, repository)));
			state.projects[entry.id] = { ...signature, fingerprints };
		}
		state.projects[entry.id].fingerprints = fingerprints;
	}
	state.dismissed = [...dismissed].sort();
	const body = [
		'Review maker statements against catalog YAML. Tick or remove an item to dismiss it permanently. Keep the hidden state marker.',
		'Closing this issue dismisses every item still listed. Tick or delete items one at a time to dismiss only those.',
		'Only explicit statements are reported; beta, experimental and historical claims still need review. New builds and missing repositories have separate alerts.',
		'', ...visible, '', visible.length ? '' : 'No compatibility findings remain.',
		'GitHub READMEs and public releases only. Non-GitHub pages are outside this audit; configured page watches run separately.',
		'', `<!-- compat-audit-state\n${JSON.stringify(state).replaceAll('<', '\\u003c')}\n-->`
	].join('\n');
	if (body.length > 65000) throw new Error('Compatibility issue exceeds GitHub body limit; previous state preserved.');
	return { body, count: visible.length, analysed, state };
}

export async function fetchSources(entries, token) {
	const sources = {}, repos = new Map();
	for (const entry of entries.filter(entry => entry.record.repo && entry.record.status !== 'removed')) {
		const repo = entry.record.repo;
		if (!repos.has(repo)) {
			try {
				const readme = await optionalRequest(`repos/${repo}/readme`, token);
				if (readme && readme.encoding !== 'base64') throw new Error('README content is not base64');
				const releases = [];
				let page = 1, batch;
				do {
					batch = await request(`repos/${repo}/releases?per_page=100&page=${page++}`, token);
					releases.push(...batch.filter(release => !release.draft));
				} while (batch.length === 100);
				releases.sort((a, b) => (b.published_at ?? '').localeCompare(a.published_at ?? ''));
				repos.set(repo, {
					readme: readme ? Buffer.from(readme.content, 'base64').toString('utf8') : '',
					readmeSha: readme?.sha ?? null, readmeUrl: readme?.html_url ?? `https://github.com/${repo}`,
					releases: releases.map(({ id, tag_name, body, html_url, prerelease, published_at, updated_at, assets }) => ({ id, tag_name, body, html_url, prerelease, published_at, updated_at, assets: assets.map(({ name, updated_at }) => ({ name, updated_at })) })),
					shared: entries.filter(entry => entry.record.repo === repo).length > 1
				});
			} catch (error) {
				if ([401, 403, 429].includes(error.status)) throw error;
				console.warn(`${repo}: fetch failed (${error.status ?? error.message}); keeping previous audit state.`);
				repos.set(repo, null);
			}
		}
		const source = repos.get(repo);
		sources[entry.id] = source && { ...source, releases: source.releases.filter(release => !entry.record.release_prefix || release.tag_name.startsWith(entry.record.release_prefix)) };
	}
	return sources;
}

export async function findIssue(token, repository) {
	let page = 1, issues;
	do {
		issues = await request(`repos/${repository}/issues?state=all&labels=${LABEL}&per_page=100&page=${page++}`, token);
		const issue = issues.find(issue => !issue.pull_request && (issue.title === TITLE || issue.body?.includes('<!-- compat-audit-state')));
		if (issue) return issue;
	} while (issues.length === 100);
	return null;
}

export async function syncIssue(token, repository, issue, result) {
	const base = `repos/${repository}`;
	if (!issue) {
		if (!await optionalRequest(`${base}/labels/${LABEL}`, token)) await request(`${base}/labels`, token, 'POST', { name: LABEL, color: 'fbca04', description: 'Maker compatibility claims needing catalog review' });
		issue = await request(`${base}/issues`, token, 'POST', { title: TITLE, body: result.body, labels: [LABEL] });
	}
	const state = result.count ? 'open' : 'closed';
	if (issue.body !== result.body || issue.state !== state) {
		if (state === 'closed' && issue.state !== 'closed') await request(`${base}/issues/${issue.number}/comments`, token, 'POST', { body: 'No compatibility findings remain. Audit state and dismissals are retained for the next run.' });
		await request(`${base}/issues/${issue.number}`, token, 'PATCH', { body: result.body, state });
	}
}

async function main() {
	const token = process.env.GITHUB_TOKEN;
	if (!token) throw new Error('GITHUB_TOKEN is required to read live sources, including --dry-run.');
	const repository = process.env.GITHUB_REPOSITORY || '2wenty2wo/samplemods';
	const entries = readEntries(path.join(root, 'data'));
	const issue = await findIssue(token, repository);
	const sources = await fetchSources(entries, token);
	const compat = JSON.parse(fs.readFileSync(path.join(root, 'data/compat.json'), 'utf8'));
	const result = audit(entries, sources, compat, issue?.body ?? '', repository, issue?.state === 'closed');
	if (process.argv.includes('--dry-run')) console.log(result.body);
	else await syncIssue(token, repository, issue, result);
	console.error(`Compatibility audit: ${result.analysed} projects analysed, ${result.count} findings; ${entries.filter(entry => !entry.record.repo).length} entries without GitHub sources skipped.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
	main().catch(error => { console.error(error.message); process.exitCode = 1; });
}
