import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import * as yaml from 'js-yaml';
import { readEntries } from './catalog.js';
import { readCompat } from './compat.js';
import { computeFirmwareStatus, normalizeCompatibleFirmware } from './build-data.js';
import { request, optionalRequest, markdownText } from './check-star-list.js';
import { bootFirmwareState } from '../src/lib/boots-matrix.js';

const LAUNCHERS = new Map([['SampleBoot', 'sampleboot'], ['MP Selector', 'mpselector'], ['HS Boot', 'hs-boot'], ['Antonio the Bouncer', 'atb']]);
const FIELDS = ['Entry', 'Launcher', 'Firmware', 'Entry version', 'Launcher version', 'Result', 'Notes'];
const MARKER = '<!-- boot-report-bot -->';
const REPORTS_PER_AUTHOR_PER_WEEK = 5;

export function parseBootReport(body, entries) {
	const fields = {};
	for (const section of (body ?? '').split(/^### /m).slice(1)) {
		const [heading, ...lines] = section.split(/\r?\n/);
		if (!FIELDS.includes(heading)) continue;
		if (Object.hasOwn(fields, heading)) throw new Error(`Please keep only one ${heading} field.`);
		fields[heading] = lines.join('\n').trim().replace(/^_No response_$/, '');
	}
	let id = fields.Entry ?? '';
	if (/^(?:https?:\/\/|\/)/.test(id)) {
		try {
			const url = new URL(id, 'https://samplemods.com');
			id = url.hostname === 'samplemods.com' ? decodeURIComponent(url.pathname.split('/').filter(Boolean).at(-1) ?? '') : '';
		} catch { id = ''; }
	}
	const entry = entries.find((entry) => entry.id === id);
	if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || !entry) throw new Error('Please enter a Sample Mods project URL or an existing project ID.');
	const launcherId = LAUNCHERS.get(fields.Launcher);
	const launcher = entries.find((entry) => entry.id === launcherId && entry.section === 'tools');
	if (!launcher) throw new Error('Please choose SampleBoot, MP Selector, HS Boot or Antonio the Bouncer as the launcher.');
	if (id === launcherId) throw new Error('Please enter the project you launched, rather than the launcher itself.');
	const firmware = fields.Firmware;
	if (!['1.3', '1.4'].includes(firmware)) throw new Error('Please choose firmware 1.3 or 1.4 before a PR can be opened.');
	if (!computeFirmwareStatus(launcher.record.firmware).firmware_lines.includes(firmware)) {
		throw new Error(`Please check the firmware: ${fields.Launcher} does not list firmware ${firmware}.`);
	}
	if (!['Booted', "Didn't boot"].includes(fields.Result)) throw new Error('Please choose Booted or Didn\'t boot as the result.');
	return { id, name: entry.record.name, launcherId, firmware, result: fields.Result, fields };
}

// Only the catalog's block maps and one-line firmware lists are edited; other styles need review.
export function editBootReport(text, report, number, importedRow = null) {
	const record = yaml.load(text);
	const { id, firmware, result } = report;
	if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || !['1.3', '1.4'].includes(firmware)
		|| !['Booted', "Didn't boot"].includes(result) || !Number.isSafeInteger(number) || number < 1) throw new Error('Invalid boot report.');
	const field = result === 'Booted' ? 'compatible_firmware' : 'no_boot';
	// Keep imported success separate from no_boot so a failure cannot hide a conflict.
	const importedBoot = bootFirmwareState({
		compatible: [id], firmware_lines: computeFirmwareStatus(record.firmware).firmware_lines
	}, id, firmware, importedRow) === 'ok';
	const booted = record.compatible_firmware?.[id]?.map(String).includes(firmware) || importedBoot;
	const failed = record.no_boot?.[id]?.map(String).includes(firmware);
	if (result === 'Booted' ? failed : booted) {
		return { review: true, message: `This conflicts with an existing report for firmware ${firmware}. A maintainer needs to review both reports; no YAML was changed.` };
	}
	if (result === 'Booted' ? booted : failed) return { message: 'This result is already recorded. No PR is needed.' };
	if (result === "Didn't boot" && !record.compatible?.includes(id) && !importedRow) {
		return { message: 'This project is not listed for that launcher, so the chart already shows no support. Nothing needs changing.' };
	}
	const expected = structuredClone(record);
	const newline = text.includes('\r\n') ? '\r\n' : '\n';
	const comment = `  # Boot report #${number}${newline}`;
	const insert = (key, content) => {
		const header = new RegExp(`^${key}:[ \\t]*(?:#[^\\r\\n]*)?(?:\\r?\\n|$)`, 'm');
		if (!Object.hasOwn(record, key)) text += `${text.endsWith('\n') ? '' : newline}${key}:${newline}${content}`;
		else if (header.test(text)) text = text.replace(header, (line) => `${line.endsWith('\n') ? line : line + newline}${content}`);
		else throw new Error(`Please review the ${key} YAML formatting; the bot left it unchanged.`);
	};
	if (!record.compatible?.includes(id)) {
		expected.compatible = [id, ...(record.compatible ?? [])];
		insert('compatible', `${comment}  - ${id}${newline}`);
	}
	const values = [...(record[field]?.[id] ?? []), Number(firmware)].sort((a, b) => Number(a) - Number(b));
	expected[field] = { ...record[field], [id]: values };
	if (record[field]?.[id]) {
		const start = text.search(new RegExp(`^${field}:`, 'm'));
		const rest = text.slice(start + field.length + 1);
		const next = rest.search(/^[^\s#][^\r\n]*:/m);
		const end = next < 0 ? text.length : start + field.length + 1 + next;
		const block = text.slice(start, end);
		const row = new RegExp(`^(  ${id}:[ \\t]*)\\[[^\\r\\n\\]]*\\]([ \\t]*(?:#[^\\r\\n]*)?)(?=\\r?$)`, 'm');
		if (start < 0 || !row.test(block)) throw new Error('Please use a one-line firmware list for this project; the bot left the YAML unchanged.');
		text = text.slice(0, start) + block.replace(row, (_, prefix, suffix) => `${comment}${prefix}[${values.map((value) => JSON.stringify(value)).join(', ')}]${suffix}`) + text.slice(end);
	} else insert(field, `${comment}  ${id}: [${firmware}]${newline}`);
	if (!isDeepStrictEqual(yaml.load(text), expected)) throw new Error('The YAML edit would change other fields; a maintainer needs to review it.');
	return { text };
}

export async function syncBootReport(token, repository, number, entries, { api = request, compat = {} } = {}) {
	if (!/^[\w.-]+\/[\w.-]+$/.test(repository) || !Number.isSafeInteger(number) || number < 1) throw new Error('Invalid repository or issue number.');
	const base = `repos/${repository}`;
	const issue = await api(`${base}/issues/${number}`, token);
	if (issue.pull_request || issue.state !== 'open' || !issue.labels?.some((label) => label.name === 'boot-report')) return 'Not an open boot report.';
	const reply = async (message, review = false) => {
		if (review) {
			if (!await optionalRequest(`${base}/labels/needs-review`, token, api)) {
				await api(`${base}/labels`, token, 'POST', { name: 'needs-review', color: 'fbca04', description: 'Needs a maintainer decision' });
			}
			await api(`${base}/issues/${number}/labels`, token, 'POST', { labels: ['needs-review'] });
		}
		const body = `${MARKER}\n${message}`;
		for (let page = 1; ; page++) {
			const comments = await api(`${base}/issues/${number}/comments?per_page=100&page=${page}`, token);
			const previous = comments.find((comment) => comment.user?.type === 'Bot' && comment.body?.startsWith(MARKER));
			if (previous) {
				if (previous.body !== body) await api(`${base}/issues/comments/${previous.id}`, token, 'PATCH', { body });
				return message;
			}
			if (comments.length < 100) break;
		}
		await api(`${base}/issues/${number}/comments`, token, 'POST', { body });
		return message;
	};
	let report;
	try { report = parseBootReport(issue.body, entries); }
	catch (error) { return reply(error.message); }
	const branch = `auto/boot-report-${number}`;
	const pulls = await api(`${base}/pulls?state=all&head=${encodeURIComponent(`${repository.split('/')[0]}:${branch}`)}&per_page=1`, token);
	if (pulls.length) return reply(`A PR already exists: ${pulls[0].html_url}. Report edits have not changed its branch; please review that PR.`);
	if (await optionalRequest(`${base}/git/ref/heads/${branch}`, token, api)) {
		return reply(`The branch ${branch} already exists without a PR. A maintainer needs to review it; the bot will not overwrite it.`, true);
	}
	// Anyone can open reports, so cap how many PRs one account can make the bot open in a week.
	// Closed reports still count: closing an issue leaves its bot PR open.
	const login = issue.user?.login;
	if (login) {
		const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
		let recent = 0;
		// Newest first: page until the cap is hit or the reports are older than a week.
		for (let page = 1; recent < REPORTS_PER_AUTHOR_PER_WEEK; page++) {
			const mine = await api(`${base}/issues?state=all&labels=boot-report&creator=${encodeURIComponent(login)}&per_page=100&page=${page}`, token);
			recent += mine.filter((item) => !item.pull_request && item.number < number && Date.parse(item.created_at) > weekAgo).length;
			if (mine.length < 100 || !(Date.parse(mine.at(-1).created_at) > weekAgo)) break;
		}
		if (recent >= REPORTS_PER_AUTHOR_PER_WEEK) {
			return reply(`You have sent ${REPORTS_PER_AUTHOR_PER_WEEK} or more other boot reports this week. A maintainer will look at this one by hand.`, true);
		}
	}
	const main = await api(`${base}/git/ref/heads/main`, token);
	const filePath = `data/tools/${report.launcherId}/tool.yaml`;
	const file = await api(`${base}/contents/${filePath}?ref=${main.object.sha}`, token);
	if (file.encoding !== 'base64') throw new Error('Expected base64 launcher YAML.');
	let edited;
	try {
		edited = editBootReport(Buffer.from(file.content, 'base64').toString('utf8'), report, number, compat[report.launcherId]?.entries?.[report.id]);
		if (edited.text) normalizeCompatibleFirmware({ id: report.launcherId, record: yaml.load(edited.text), file: filePath }, new Set(entries.map((entry) => entry.id)));
	} catch (error) { return reply(error.message, true); }
	if (!edited.text) return reply(edited.message, edited.review);
	const commit = await api(`${base}/git/commits/${main.object.sha}`, token);
	const tree = await api(`${base}/git/trees`, token, 'POST', {
		base_tree: commit.tree.sha, tree: [{ path: filePath, mode: '100644', type: 'blob', content: edited.text }]
	});
	const next = await api(`${base}/git/commits`, token, 'POST', {
		message: `Record boot report #${number}\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`, tree: tree.sha, parents: [main.object.sha]
	});
	// POST creates a new ref atomically; an existing branch is never updated or forced.
	await api(`${base}/git/refs`, token, 'POST', { ref: `refs/heads/${branch}`, sha: next.sha });
	const body = [
		`Closes #${number}`, '', 'Proposed from the boot report below. Please review before merging. Long answers are shortened; see the issue for the full report.', '',
		...FIELDS.map((field) => `> **${field}:** ${markdownText((report.fields[field] || 'Not supplied').slice(0, 2000))}`), '',
		'🤖 Generated with [Claude Code](https://claude.com/claude-code)'
	].join('\n');
	const pull = await api(`${base}/pulls`, token, 'POST', {
		head: branch, base: 'main', draft: false,
		title: `Boot report: ${report.name} - ${report.fields.Launcher} ${report.firmware}`, body
	});
	return reply(`PR opened for maintainer review: ${pull.html_url}. Nothing changes on the site until it is merged.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
	const { GITHUB_TOKEN: token, GITHUB_REPOSITORY: repository, ISSUE_NUMBER: number } = process.env;
	if (!token || !repository || !/^[1-9]\d*$/.test(number ?? '')) throw new Error('GITHUB_TOKEN, GITHUB_REPOSITORY and a positive ISSUE_NUMBER are required.');
	const dataDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../data');
	syncBootReport(token, repository, Number(number), readEntries(dataDir), { compat: readCompat(dataDir) ?? {} }).then(console.log).catch((error) => {
		console.error(error.message); process.exitCode = 1;
	});
}
