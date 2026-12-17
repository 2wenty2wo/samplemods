import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
	channelVideoDates,
	collectManualVideos,
	decideWatchUpdate,
	diffPageWatchLines,
	extractElementById,
	extractPageWatchText,
	fingerprint,
	manualReleases,
	mergeYoutubeVideos,
	pageWatchDisplay,
	pageWatchFingerprint,
	pageWatchChangedIssueTitle,
	pageWatchIssueBody,
	pageWatchMissingIssueTitle,
	pageWatchStateKey,
	parseFeedItems,
	parseYoutubeFeed,
	parseYoutubeVideoDate,
	resolveVideoDate,
	runWatch,
	serializeState,
	watchVersionPattern,
	youtubeVideoPageUrl
} from './watch.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const rssA = `<?xml version="1.0"?>
<rss version="2.0"><channel>
<title>Files</title>
<pubDate>Mon, 01 Jan 2026 00:00:00 GMT</pubDate>
<lastBuildDate>Mon, 01 Jan 2026 00:00:00 GMT</lastBuildDate>
<item>
<title><![CDATA[/MPC-Simple-1.0-Beta-1.zip]]></title>
<link>https://sourceforge.net/projects/mpcsimple/files/MPC-Simple-1.0-Beta-1.zip/download</link>
<pubDate>Sat, 15 Nov 2026 12:00:00 GMT</pubDate>
</item>
</channel></rss>`;

const rssSameItemNewChannelDate = `<?xml version="1.0"?>
<rss version="2.0"><channel>
<title>Files</title>
<pubDate>Tue, 02 Jan 2026 00:00:00 GMT</pubDate>
<lastBuildDate>Wed, 03 Jan 2026 12:34:56 GMT</lastBuildDate>
<item>
<title><![CDATA[/MPC-Simple-1.0-Beta-1.zip]]></title>
<link>https://sourceforge.net/projects/mpcsimple/files/MPC-Simple-1.0-Beta-1.zip/download</link>
<pubDate>Sat, 15 Nov 2026 12:00:00 GMT</pubDate>
</item>
</channel></rss>`;

const rssNewFirstItem = `<?xml version="1.0"?>
<rss version="2.0"><channel>
<title>Files</title>
<item>
<title><![CDATA[/MPC-Simple-1.0-Beta-2.zip]]></title>
<link>https://sourceforge.net/projects/mpcsimple/files/MPC-Simple-1.0-Beta-2.zip/download</link>
<pubDate>Sun, 16 Nov 2026 09:00:00 UT</pubDate>
</item>
<item>
<title><![CDATA[/MPC-Simple-1.0-Beta-1.zip]]></title>
<link>https://sourceforge.net/projects/mpcsimple/files/MPC-Simple-1.0-Beta-1.zip/download</link>
<pubDate>Sat, 15 Nov 2026 12:00:00 GMT</pubDate>
</item>
</channel></rss>`;

const fpA = fingerprint(rssA, 'application/rss+xml');
const fpB = fingerprint(rssSameItemNewChannelDate, 'application/rss+xml');
const fpC = fingerprint(rssNewFirstItem, 'application/rss+xml');
assert.equal(fpA, '/MPC-Simple-1.0-Beta-1.zip | Sat, 15 Nov 2026 12:00:00 GMT');
assert.equal(fpA, fpB, 'channel pubDate must not affect fingerprint');
assert.notEqual(fpA, fpC, 'new first item must change fingerprint');

assert.deepEqual(parseFeedItems(rssNewFirstItem, 'application/rss+xml'), [
	{
		title: '/MPC-Simple-1.0-Beta-2.zip',
		published_at: '2026-11-16T09:00:00.000Z',
		html_url: 'https://sourceforge.net/projects/mpcsimple/files/MPC-Simple-1.0-Beta-2.zip/download'
	},
	{
		title: '/MPC-Simple-1.0-Beta-1.zip',
		published_at: '2026-11-15T12:00:00.000Z',
		html_url: 'https://sourceforge.net/projects/mpcsimple/files/MPC-Simple-1.0-Beta-1.zip/download'
	}
]);
assert.equal(parseFeedItems('[{"modified_gmt":"2026-11-07T20:08:26"}]', 'application/json'), null);
assert.equal(watchVersionPattern(String.raw`(?:Download )?v(?<version>[\d.]+)\(zip\)`).exec('v1.2.3(zip)')[1], '1.2.3');
assert.throws(() => watchVersionPattern('['), SyntaxError);
assert.throws(() => watchVersionPattern('(?:v1)'), /exactly one capture group/);
assert.throws(() => watchVersionPattern('(v)(1)'), /exactly one capture group/);

const jsonBody = '[{"modified_gmt":"2026-11-07T20:08:26"}]';
assert.equal(
	fingerprint(jsonBody, 'application/json'),
	JSON.stringify(JSON.parse(jsonBody))
);

assert.equal(decideWatchUpdate({ previous: null, url: 'https://a.example/', fingerprint: 'x' }).action, 'baseline');
assert.equal(
	decideWatchUpdate({
		previous: { url: 'https://a.example/', fingerprint: 'x' },
		url: 'https://b.example/',
		fingerprint: 'x'
	}).action,
	'rebaseline'
);
assert.deepEqual(
	decideWatchUpdate({
		previous: { url: 'https://a.example/', fingerprint: 'old' },
		url: 'https://a.example/',
		fingerprint: 'new'
	}),
	{ action: 'changed', oldFingerprint: 'old' }
);
assert.equal(
	decideWatchUpdate({
		previous: { url: 'https://a.example/', fingerprint: 'same' },
		url: 'https://a.example/',
		fingerprint: 'same'
	}).action,
	'unchanged'
);

const htmlFp = fingerprint('<html><script>x</script><style>y</style><p>Hello   world</p></html>', 'text/html');
assert.match(htmlFp, /^[a-f0-9]{64}$/);

// runWatch state handling (no network: stubbed upstream fetch and GitHub API).
const entry = { id: 'demo', section: 'apps', record: { name: 'Demo', watch: 'https://a.example/feed' } };
const upstream = (body) => async () => new Response(body, { headers: { 'content-type': 'application/rss+xml' } });
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'watch-test-'));
const statePath = path.join(tmp, 'watch.json');
const quiet = { log: console.log, warn: console.warn };
console.log = console.warn = () => {};
try {
	await runWatch({ entries: [entry], statePath, fetchImpl: upstream(rssA), token: null, repository: null, now: () => 'T1' });
	const baseline = fs.readFileSync(statePath, 'utf8');
	assert.deepEqual(JSON.parse(baseline).demo.items, [
		{
			title: '/MPC-Simple-1.0-Beta-1.zip',
			published_at: '2026-11-15T12:00:00.000Z',
			html_url: 'https://sourceforge.net/projects/mpcsimple/files/MPC-Simple-1.0-Beta-1.zip/download'
		}
	]);

	// Unchanged upstream must leave the file byte-identical (no commit / redeploy every 6 h).
	await runWatch({ entries: [entry], statePath, fetchImpl: upstream(rssSameItemNewChannelDate), token: null, repository: null, now: () => 'T2' });
	assert.equal(fs.readFileSync(statePath, 'utf8'), baseline, 'unchanged run must not rewrite state');

	// A change whose issue can't be opened must keep the old fingerprint so the next run retries.
	const realFetch = globalThis.fetch;
	globalThis.fetch = async () => new Response('{"message":"forbidden"}', { status: 403 });
	try {
		await runWatch({ entries: [entry], statePath, fetchImpl: upstream(rssNewFirstItem), token: 't', repository: 'o/r', now: () => 'T3' });
	} finally {
		globalThis.fetch = realFetch;
	}
	assert.equal(JSON.parse(fs.readFileSync(statePath, 'utf8')).demo.fingerprint, fpA, 'failed issue must not advance state');

	const versionedEntry = {
		...entry,
		record: { ...entry.record, version: '1.0 Beta 1', watch_version: String.raw`MPC-Simple-(.+?)\.zip` }
	};
	const entryYaml = [
		'name: Demo',
		'# Release info from the upstream feed',
		'version: "1.0 Beta 1" # Keep "version" note',
		'released: "2026-11-15" # SourceForge file date for MPC-Simple-1.0-Beta-1.zip.',
		'description: "Contains # and : characters"',
		''
	].join('\n');
	const releaseYaml = entryYaml.replace('1.0 Beta 1', '1.0 Beta 2')
		.replace('2026-11-15', '2026-11-16').replace('Beta-1.zip', 'Beta-2.zip');
	const branch = 'auto/watch-demo-1-0-beta-2';
	const pulls = [];
	const commits = [];
	const issues = [];
	const newRefs = [];
	const updatedPulls = [];
	let branchYaml = null;
	let existingPull = null;
	const watchChange = async (target, feed = rssNewFirstItem) => {
		fs.writeFileSync(statePath, baseline);
		await runWatch({
			entries: [target], statePath, fetchImpl: upstream(feed), token: 't', repository: 'o/r',
			gh(args) {
				assert.deepEqual(args.slice(0, 2), ['pr', 'create']);
				const arg = (name) => args[args.indexOf(name) + 1];
				pulls.push({ branch: arg('--head'), title: arg('--title'), body: fs.readFileSync(arg('--body-file'), 'utf8') });
				return 'https://github.com/o/r/pull/1\n';
			}
		});
	};

	globalThis.fetch = async (input, { method, body }) => {
		const url = new URL(input);
		const endpoint = url.pathname;
		const data = body && JSON.parse(body);
		const json = (value, status = 200) => Response.json(value, { status });
		if (endpoint === '/repos/o/r/pulls') {
			assert.equal(url.searchParams.get('head'), `o:${branch}`);
			return json(existingPull ? [existingPull] : []);
		}
		if (endpoint === '/repos/o/r/pulls/1' && method === 'PATCH') {
			updatedPulls.push(data);
			return json({});
		}
		if (endpoint === `/repos/o/r/git/ref/heads/${branch}`) return json({}, branchYaml ? 200 : 404);
		if (endpoint === '/repos/o/r/git/ref/heads/main') return json({ object: { sha: 'main-tip' } });
		if (endpoint === '/repos/o/r/git/refs' && method === 'POST') {
			newRefs.push(data);
			return json({});
		}
		if (endpoint === '/repos/o/r/contents/data/apps/demo/app.yaml') {
			if (method === 'GET') {
				const onBranch = url.searchParams.get('ref') === branch;
				return json({ content: Buffer.from(onBranch ? branchYaml : entryYaml).toString('base64'), sha: onBranch ? 'branch-file' : 'main-file' });
			}
			assert.equal(method, 'PUT');
			assert.equal(data.branch, branch);
			assert.equal(data.sha, branchYaml ? 'branch-file' : 'main-file');
			branchYaml = Buffer.from(data.content, 'base64').toString('utf8');
			commits.push(branchYaml);
			return json({});
		}
		if (endpoint.endsWith('/labels/release-watch')) return json({ description: 'Upstream release or page change detected for a catalog entry' });
		if (endpoint === '/search/issues') return json({ items: [] });
		if (endpoint === '/repos/o/r/issues' && method === 'POST') {
			issues.push(data);
			return json({});
		}
		throw new Error(`Unexpected API call: ${method} ${url}`);
	};
	try {
		await watchChange(versionedEntry);
		assert.equal(issues.length, 0, 'matching release must use a PR');
		assert.deepEqual(newRefs, [{ ref: `refs/heads/${branch}`, sha: 'main-tip' }]);
		assert.deepEqual(commits, [releaseYaml], 'only version, date and file source note should change');
		assert.equal(pulls.length, 1);
		assert.equal(pulls[0].branch, branch);
		assert.equal(pulls[0].title, 'Update Demo to 1.0 Beta 2');
		assert.match(pulls[0].body, /MPC-Simple-1\.0-Beta-2\.zip\/download/);
		assert.equal(JSON.parse(fs.readFileSync(statePath, 'utf8')).demo.fingerprint, fpC);

		existingPull = { number: 1, title: pulls[0].title, body: pulls[0].body };
		branchYaml += '# Maintainer note\n';
		const linkOnlyVersion = rssNewFirstItem.replace('<![CDATA[/MPC-Simple-1.0-Beta-2.zip]]>', 'Download the latest beta')
			.replace('Sun, 16 Nov 2026', 'Mon, 17 Nov 2026');
		await watchChange(versionedEntry, linkOnlyVersion);
		assert.equal(commits[1], releaseYaml.replace('2026-11-16', '2026-11-17') + '# Maintainer note\n');
		assert.equal(pulls.length, 1, 'open PR must not be duplicated');
		assert.equal(newRefs.length, 1);
		assert.equal(updatedPulls.length, 1);
		assert.match(updatedPulls[0].body, /Download the latest beta/);

		await watchChange({ ...versionedEntry, record: { ...versionedEntry.record, version: '1.0 Beta 2' } });
		await watchChange(entry);
		await watchChange(versionedEntry, rssNewFirstItem.replace(/<pubDate>(.*?)<\/pubDate>/g, '<updated>$1</updated>'));
		await watchChange({ ...versionedEntry, record: { ...versionedEntry.record, watch_version: 'Release (.+)' } });
		assert.equal(pulls.length, 1);
		assert.equal(commits.length, 2);
		assert.deepEqual(issues.map(({ title }) => title), Array(4).fill('Release watch: Demo changed upstream'));
	} finally {
		globalThis.fetch = realFetch;
	}
} finally {
	Object.assign(console, quiet);
	fs.rmSync(tmp, { recursive: true, force: true });
}

// Page watch: extract visible text, fragment scope, ignore markup-only churn, line diff.
const pageHtml = `<html><body>
<aside id="nav"><a href="/">Home</a></aside>
<section id="works-with">
  <h2>Works with</h2>
  <table><tr><td class="name">MPC Simple</td><td>1.0 Beta 2</td></tr></table>
</section>
<footer>ignore me</footer>
</body></html>`;
const pageHtmlMarkupOnly = `<html><body>
<aside id="nav" class="new"><a href="/">Home</a></aside>
<section id="works-with" data-x="1">
  <h2 class="title">Works with</h2>
  <table><tr><td class="name renamed">MPC Simple</td><td>1.0 Beta 2</td></tr></table>
</section>
<footer class="f">ignore me</footer>
</body></html>`;
const pageHtmlContentChange = `<html><body>
<aside id="nav"><a href="/">Home</a></aside>
<section id="works-with">
  <h2>Works with</h2>
  <table>
    <tr><td>MPC Simple</td><td>1.0 Beta 3</td></tr>
    <tr><td>MPCTRACKER</td><td>0.1.0</td></tr>
  </table>
</section>
<footer>ignore me</footer>
</body></html>`;

const scopedA = extractPageWatchText(pageHtml, 'https://sampleboot.com/#works-with');
const scopedMarkup = extractPageWatchText(pageHtmlMarkupOnly, 'https://sampleboot.com/#works-with');
const scopedB = extractPageWatchText(pageHtmlContentChange, 'https://sampleboot.com/#works-with');
const whole = extractPageWatchText(pageHtml, 'https://sampleboot.com/');
assert.match(scopedA, /Works with/);
assert.match(scopedA, /MPC Simple/);
assert.doesNotMatch(scopedA, /Home|ignore me/);
assert.equal(pageWatchFingerprint(scopedA), pageWatchFingerprint(scopedMarkup), 'markup-only change must not alter page fingerprint');
assert.notEqual(pageWatchFingerprint(scopedA), pageWatchFingerprint(scopedB), 'content change must alter page fingerprint');
assert.match(whole, /Home/);
assert.match(whole, /ignore me/);
assert.throws(
	() => extractPageWatchText('<html></html>', 'https://sampleboot.com/#works-with'),
	/No element with id/
);

const { added, removed } = diffPageWatchLines(scopedA, scopedB);
assert.ok(added.some((line) => /MPCTRACKER/.test(line)), 'diff should list added MPCTRACKER line');
assert.ok(
	added.some((line) => /Beta 3/.test(line)) || removed.some((line) => /Beta 2/.test(line)),
	'diff should reflect version line change'
);
assert.equal(pageWatchStateKey('sampleboot', 'https://sampleboot.com/#works-with'), 'page:sampleboot:https://sampleboot.com/#works-with');

// A curated website version must be compared even on the first successful fetch.
{
	const url = 'https://maker.example/#download';
	const record = { name:'Example', version:'0.3.0 Beta', watch_pages:[url], watch_release_after:'The download is a later build,' };
	const entry = { id:'demo', section:'apps', record };
	const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'release-page-'));
	const statePath = path.join(dir, 'watch.json');
	const key = pageWatchStateKey(entry.id,url);
	const original = globalThis.fetch;
	const alerts = [];
	let fail = false;
	globalThis.fetch = async (target, options) => {
		if (target.includes('/labels/')) return Response.json({name:'release-watch'});
		if (target.includes('search/issues')) return Response.json({items:[]});
		assert.ok(target.endsWith('/issues'));
		if (fail) return new Response('',{status:503});
		alerts.push(JSON.parse(options.body).body);
		return Response.json({number:1});
	};
	const run = (text, dryRun=false) => runWatch({entries:[entry],statePath,token:'fixture',repository:'owner/catalog',dryRun,
		fetchImpl:async () => new Response(`<p>V9.9.9</p><section id="download">${text}</section>`)});
	const notes = 'Notes for V.0.2.0. The download is a later build, V.0.3.51: details';
	try {
		await run(notes,true);
		assert.equal(fs.existsSync(statePath),false);
		assert.equal(alerts.length,0);
		const offline = await runWatch({entries:[entry],statePath,token:'',repository:'',fetchImpl:async()=>new Response(`<section id="download">${notes}</section>`)});
		assert.equal(offline.state[key],undefined);
		const first = await run(notes);
		assert.equal(alerts.length,1);
		assert.match(alerts[0],/0\.3\.0 Beta.*0\.3\.51/);
		assert.match(alerts[0],/The download is a later build/);
		record.version = '0.3.0';
		assert.equal((await run(notes)).results[0].decision.action, 'unchanged');
		assert.equal(alerts.length, 1);
		const repeat = await run(notes+'<p>Donate today</p>');
		assert.deepEqual(repeat.state,first.state);
		assert.equal(alerts.length,1);
		fail=true;
		const newer = notes.replace('51','52');
		assert.deepEqual((await run(newer)).state,first.state);
		fail=false;
		await run(newer);assert.equal(alerts.length,2);
		assert.match(alerts[1],/0\.3\.52/);
		record.watch_release_after='PUBLIC BETA';record.version='0.4.0.01';
		const card='<p>PUBLIC BETA</p><p>V0.4.0.01</p><p>FW 1.4.0.8</p>';
		const legacy = JSON.stringify({[key]:{url,text:'legacy',fingerprint:'old'}});
		fs.writeFileSync(statePath, legacy);
		await run(card);assert.equal(alerts.length,2);
		fs.writeFileSync(statePath, legacy);
		await run(card.replace('01','02'));assert.match(alerts[2],/0\.4\.0\.02/);
		await run(card+card);assert.match(alerts[3],/cannot identify/i);
		await run('FW 1.4.0.8');assert.equal(alerts.length,4);
		await run(card);assert.equal(alerts.length,4);
		await run(card.replace('0.4.0.01','0.3.0.99'));assert.match(alerts[4],/older/i);
		for (const separator of [' / ', ', ', ' or ', ' and ', ' | ', ' ']) {
			const clear = await run('PUBLIC BETA V0.4.0.01, previous release V0.3.0.99');
			assert.equal(clear.results[0].decision.action, 'baseline');
			const before = alerts.length;
			await run(`PUBLIC BETA V0.4.0.01${separator}V0.4.0.02`);
			assert.equal(alerts.length, before + 1, separator);
			assert.match(alerts.at(-1), /cannot identify/i);
		}

		// A numbered fix can change without the base version changing.
		const fixed = (n) => card.replace('PUBLIC BETA', `PUBLIC BETA · FIX ${n}`);
		record.version = '0.4.0.01 Fix 6';
		const baseline = await run(fixed(6));
		assert.equal(baseline.results[0].decision.action, 'baseline');
		assert.match(baseline.state[key].text, /website 0\.4\.0\.01 Fix 6 \(matches catalog\)/);
		const before = alerts.length;
		await run(fixed(10));
		assert.equal(alerts.length, before + 1);
		assert.match(alerts.at(-1), /website 0\.4\.0\.01 Fix 10 \(verify change\)/);
		assert.equal((await run(fixed(10) + '<p>Donate</p>')).results[0].decision.action, 'unchanged');
		assert.equal(alerts.length, before + 1);
		await run(fixed(5));
		assert.match(alerts.at(-1), /Fix 5 \(older; do not downgrade\)/);
		await run(card.replace('0.4.0.01', '0.4.0.02'));
		assert.match(alerts.at(-1), /0\.4\.0\.02 \(verify change\)/);
		await run(card);
		assert.match(alerts.at(-1), /website 0\.4\.0\.01 \(older; do not downgrade\)/);
		record.version = '0.4.0.01';
		await run(fixed(6));
		assert.match(alerts.at(-1), /Fix 6 \(verify change\)/);
		for (const bad of [
			fixed('six'), fixed('6 / 7'), fixed('6.1'), fixed(6) + fixed(7),
			fixed(6).replace('01</p>', '01 or V0.4.0.02</p>'),
			fixed(6).replace('01</p>', '01 · FIX 7 V0.4.0.02</p>'),
			fixed(6).replace('01</p>', '01 · V0.4.0.02</p>')
		]) {
			assert.match((await run(bad)).state[key].text, /cannot identify/i);
		}
	} finally { globalThis.fetch=original; fs.rmSync(dir,{recursive:true,force:true}); }
}

const pageEntry = {
	id: 'sampleboot',
	section: 'tools',
	record: {
		name: 'SampleBoot',
		compatible: ['mpc-simple'],
		watch_pages: ['https://sampleboot.com/#works-with']
	}
};
const sampleBody = pageWatchIssueBody(pageEntry, 'https://sampleboot.com/#works-with', scopedA, scopedB);
assert.match(sampleBody, /Likely catalog field: `compatible`/);
assert.match(sampleBody, /MPCTRACKER/);

const pageTmp = fs.mkdtempSync(path.join(os.tmpdir(), 'page-watch-test-'));
const pageStatePath = path.join(pageTmp, 'watch.json');
const pageQuiet = { log: console.log, warn: console.warn };
console.log = console.warn = () => {};
try {
	const htmlFetch = (body) => async () => new Response(body, { headers: { 'content-type': 'text/html' } });
	await runWatch({
		entries: [pageEntry],
		statePath: pageStatePath,
		fetchImpl: htmlFetch(pageHtml),
		token: null,
		repository: null,
		now: () => 'P1'
	});
	const key = pageWatchStateKey('sampleboot', 'https://sampleboot.com/#works-with');
	const baselineState = JSON.parse(fs.readFileSync(pageStatePath, 'utf8'));
	assert.equal(baselineState[key].fingerprint, pageWatchFingerprint(scopedA));
	assert.ok(baselineState[key].text.includes('MPC Simple'));

	const baselineFile = fs.readFileSync(pageStatePath, 'utf8');
	await runWatch({
		entries: [pageEntry],
		statePath: pageStatePath,
		fetchImpl: htmlFetch(pageHtmlMarkupOnly),
		token: null,
		repository: null,
		now: () => 'P2'
	});
	assert.equal(
		JSON.parse(fs.readFileSync(pageStatePath, 'utf8'))[key].fingerprint,
		baselineState[key].fingerprint,
		'markup-only page change must leave fingerprint unchanged'
	);
	assert.equal(fs.readFileSync(pageStatePath, 'utf8'), baselineFile, 'markup-only must not rewrite state');
	assert.equal(baselineFile, serializeState(baselineState));

	// Missing #fragment after a successful fetch: alert once, keep previous state.
	const missingHtml = '<html><body><section id="other">Nope</section></body></html>';
	const githubCalls = [];
	const realFetchMissing = globalThis.fetch;
	globalThis.fetch = async (url, opts = {}) => {
		const href = String(url);
		const method = opts.method ?? 'GET';
		githubCalls.push({ href, method, body: opts.body ?? null });
		if (href.includes('/labels/')) {
			return new Response(JSON.stringify({ name: 'release-watch', description: 'ok', color: 'fbca04' }), {
				headers: { 'content-type': 'application/json' }
			});
		}
		if (href.includes('search/issues')) {
			return new Response(JSON.stringify({ items: [] }), { headers: { 'content-type': 'application/json' } });
		}
		if (method === 'POST' && /\/repos\/[^/]+\/[^/]+\/issues$/.test(href)) {
			return new Response(JSON.stringify({ number: 7 }), { status: 201, headers: { 'content-type': 'application/json' } });
		}
		return new Response(JSON.stringify({ message: 'unexpected' }), { status: 500 });
	};
	try {
		const beforeMissing = fs.readFileSync(pageStatePath, 'utf8');
		const missingResult = await runWatch({
			entries: [pageEntry],
			statePath: pageStatePath,
			fetchImpl: htmlFetch(missingHtml),
			token: 't',
			repository: 'o/r',
			now: () => 'P3'
		});
		assert.equal(fs.readFileSync(pageStatePath, 'utf8'), beforeMissing, 'missing fragment must keep previous state');
		assert.equal(missingResult.results.at(-1)?.missingFragment, true);
		const opened = githubCalls.find((call) => call.method === 'POST' && /\/issues$/.test(call.href));
		assert.ok(opened, 'missing fragment must open a GitHub issue');
		assert.match(opened.body, /not found/);
		assert.match(opened.body, /works-with/);
	} finally {
		globalThis.fetch = realFetchMissing;
	}

	// Second content change with an existing issue: comment, do not PATCH the issue body.
	fs.writeFileSync(pageStatePath, serializeState({
		[key]: {
			url: 'https://sampleboot.com/#works-with',
			fingerprint: pageWatchFingerprint(scopedA),
			text: scopedA,
			checked_at: 'P1'
		}
	}));
	const commentCalls = [];
	const changedTitle = pageWatchChangedIssueTitle(pageEntry, 'https://sampleboot.com/#works-with');
	const realFetchComment = globalThis.fetch;
	globalThis.fetch = async (url, opts = {}) => {
		const href = String(url);
		const method = opts.method ?? 'GET';
		commentCalls.push({ href, method, body: opts.body ?? null });
		if (href.includes('/labels/')) {
			return new Response(JSON.stringify({ name: 'release-watch', description: 'ok', color: 'fbca04' }), {
				headers: { 'content-type': 'application/json' }
			});
		}
		if (href.includes('search/issues')) {
			return new Response(JSON.stringify({
				items: [{ number: 99, title: changedTitle }]
			}), { headers: { 'content-type': 'application/json' } });
		}
		if (method === 'POST' && href.endsWith('/issues/99/comments')) {
			return new Response(JSON.stringify({ id: 1 }), { status: 201, headers: { 'content-type': 'application/json' } });
		}
		if (method === 'PATCH' && href.endsWith('/issues/99')) {
			return new Response(JSON.stringify({ number: 99 }), { headers: { 'content-type': 'application/json' } });
		}
		return new Response(JSON.stringify({ message: 'unexpected' }), { status: 500 });
	};
	try {
		await runWatch({
			entries: [pageEntry],
			statePath: pageStatePath,
			fetchImpl: htmlFetch(pageHtmlContentChange),
			token: 't',
			repository: 'o/r',
			now: () => 'P4'
		});
		assert.ok(
			commentCalls.some((call) => call.method === 'POST' && call.href.endsWith('/issues/99/comments')),
			'existing page-watch issue must receive a comment'
		);
		assert.ok(
			!commentCalls.some((call) => call.method === 'PATCH' && call.href.endsWith('/issues/99')),
			'existing page-watch issue body must not be patched'
		);
		assert.match(
			commentCalls.find((call) => call.method === 'POST' && call.href.endsWith('/issues/99/comments')).body,
			/MPCTRACKER/
		);
	} finally {
		globalThis.fetch = realFetchComment;
	}
} finally {
	Object.assign(console, pageQuiet);
	fs.rmSync(pageTmp, { recursive: true, force: true });
}

assert.match(pageWatchMissingIssueTitle(pageEntry, 'https://sampleboot.com/#works-with'), /not found$/);

// Entries without a repo: feed items win; otherwise one row from version/released. Betas are pre-releases.
const feedRows = manualReleases({ website: 'https://x.test' }, [{ title: '/MPC-Simple-1.0-Beta-10.zip', published_at: '2026-11-24T04:06:03Z', html_url: 'https://dl.test/b10' }]);
assert.equal(feedRows.length, 1);
assert.equal(feedRows[0].tag, '1.0 Beta 10');
assert.equal(feedRows[0].prerelease, true);
const manualRows = manualReleases({ version: '0.1.93 Beta', released: '2026-11-25', website: 'https://getdfos.com/' }, []);
assert.deepEqual(manualRows.map(({ tag, published_at, html_url, prerelease }) => ({ tag, published_at, html_url, prerelease })), [{ tag: '0.1.93 Beta', published_at: '2026-11-25', html_url: 'https://getdfos.com/', prerelease: true }]);
assert.equal(manualReleases({ version: '1.01', website: 'https://p.test' }, [])[0].prerelease, false);
assert.equal(manualReleases({ version: 'r30d-beta3' }, [])[0].prerelease, true);
assert.deepEqual(manualReleases({ website: 'https://none.test' }, []), []);

assert.throws(
	() => fingerprint('{not-json', 'application/json'),
	/Invalid JSON body/,
	'content-type json with invalid body must throw'
);
assert.match(
	fingerprint('{not-json', 'text/plain'),
	/^[a-f0-9]{64}$/,
	'non-json content-type still hashes invalid JSON-looking text'
);

assert.equal(pageWatchDisplay('https://sampleboot.com/#works-with'), 'sampleboot.com#works-with');
assert.equal(pageWatchDisplay('not a url'), 'not a url');

// Page issues are matched by title. Two documents on one host need separate threads.
for (const pair of [['setup.md', 'community.md'], ['a/guide#notes', 'b/guide#notes'], ['guide?v=1', 'guide?v=2']]) {
	const urls = pair.map(path => `https://example.org/${path}`);
	const entry = { record: { name: 'Example', watch_pages: urls } };
	assert.notEqual(pageWatchChangedIssueTitle(entry, urls[0]), pageWatchChangedIssueTitle(entry, urls[1]));
	assert.notEqual(pageWatchMissingIssueTitle(entry, urls[0]), pageWatchMissingIssueTitle(entry, urls[1]));
	assert.equal(pageWatchDisplay(urls[0], [urls[0]]), pageWatchDisplay(urls[0]));
	assert.ok(!pageWatchDisplay(urls[0], urls).includes('?'));
}
{
	const urls = ['https://example.org/#first', 'https://example.org/#second'];
	assert.equal(pageWatchDisplay(urls[0], urls), 'example.org#first');
	assert.equal(pageWatchDisplay(urls[1], urls), 'example.org#second');
}

assert.equal(
	extractElementById('<meta id="x" content="1"><p id="y">hi</p>', 'x'),
	'<meta id="x" content="1">',
	'void elements return the opening tag only'
);
assert.equal(extractElementById('<p id="y">hi</p>', 'missing'), null);

const atomLinkOnly = `<?xml version="1.0"?><rss version="2.0"><channel>
<item><title>t</title><link href="https://example.com/via-href"/><guid>not-a-url</guid></item>
</channel></rss>`;
assert.equal(
	parseFeedItems(atomLinkOnly, 'application/rss+xml')[0].html_url,
	'https://example.com/via-href',
	'link href attribute is used when link text is empty'
);

const guidLink = `<?xml version="1.0"?><rss version="2.0"><channel>
<item><title>t</title><guid>https://example.com/via-guid</guid></item>
</channel></rss>`;
assert.equal(
	parseFeedItems(guidLink, 'application/rss+xml')[0].html_url,
	'https://example.com/via-guid',
	'http(s) guid is used when link is absent'
);

{
	const fixtureDir = fs.mkdtempSync(path.join(os.tmpdir(), 'watch-cli-'));
	try {
		const dataDir = path.join(fixtureDir, 'data');
		const entryDir = path.join(dataDir, 'apps', 'cli-watch-fixture');
		const statePath = path.join(dataDir, 'watch.json');
		const url = 'https://watch.example.test/rss';
		const contentType = 'application/rss+xml';
		fs.mkdirSync(entryDir, { recursive: true });
		fs.writeFileSync(path.join(entryDir, 'app.yaml'), `name: CLI Watch Fixture\nwatch: ${url}\n`);
		const state = {
			'cli-watch-fixture': { url, fingerprint: fingerprint(rssA, contentType), items: parseFeedItems(rssA, contentType) }
		};
		const before = Buffer.from(`${JSON.stringify(state)}\n\n`);
		fs.writeFileSync(statePath, before);

		const fetchStub = `
globalThis.fetch = async (url) => {
  if (url !== ${JSON.stringify(url)}) throw new Error('Unexpected watch fetch: ' + url);
  return new Response(${JSON.stringify(rssA)}, { headers: { 'content-type': ${JSON.stringify(contentType)} } });
};
`;
		const dryCli = spawnSync(
			process.execPath,
			['--import', `data:text/javascript,${encodeURIComponent(fetchStub)}`, path.join(root, 'scripts', 'watch.js'), '--dry-run'],
			{
				encoding: 'utf8',
				cwd: fixtureDir,
				env: { ...process.env, WATCH_ROOT: fixtureDir, GITHUB_TOKEN: '', GITHUB_REPOSITORY: '' }
			}
		);
		assert.equal(dryCli.status, 0, dryCli.stderr || dryCli.stdout);
		assert.match(dryCli.stdout, /^cli-watch-fixture: unchanged$/m, dryCli.stderr);
		assert.match(dryCli.stdout, /Dry run: state not written/);
		assert.equal(dryCli.stderr, '');
		assert.deepEqual(fs.readFileSync(statePath), before, 'dry-run must leave fixture state untouched');
	} finally {
		fs.rmSync(fixtureDir, { recursive: true, force: true });
	}
}

// ---- YouTube channel watch (`youtube_watch`): one public feed fetch per channel, cached in watch.json ----
{
	const CH_A = 'UC3r0pH_hFFBhU8iv73BTQaA';
	const CH_B = 'UCaaaaaaaaaaaaaaaaaaaaaa';
	const feedUrl = (channel) => `https://www.youtube.com/feeds/videos.xml?channel_id=${channel}`;
	const ytFeed = (videos, channel = CH_A) => `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns:yt="http://www.youtube.com/xml/schemas/2015" xmlns:media="http://search.yahoo.com/mrss/" xmlns="http://www.w3.org/2005/Atom">
 <link rel="self" href="http://www.youtube.com/feeds/videos.xml?channel_id=${channel}"/>
 <id>yt:channel:${channel.slice(2)}</id>
 <yt:channelId>${channel.slice(2)}</yt:channelId>
 <title>fomoPhil</title>
 <published>2020-01-01T00:00:00+00:00</published>
${videos.map(({ id, title, published, updated }) => ` <entry>
  <id>yt:video:${id}</id>
  <yt:videoId>${id}</yt:videoId>
  <yt:channelId>${channel}</yt:channelId>
  <title>${title}</title>
  <link rel="alternate" href="https://www.youtube.com/watch?v=${id}"/>
  <published>${published}</published>
  <updated>${updated ?? published}</updated>
  <media:group><media:title>${title}</media:title></media:group>
 </entry>`).join('\n')}
</feed>`;
	const v1 = { id: 'aaaaaaaaaa1', title: 'MP Selector Day One Update', published: '2026-12-01T01:00:00+00:00' };
	const v2 = { id: 'bbbbbbbbbb2', title: 'Tom &amp; Jerry&#39;s &quot;Doom ported&quot; demo', published: '2026-12-03T01:00:00+00:00', updated: '2026-12-09T09:00:00+00:00' };
	const v3 = { id: 'cccccccccc3', title: 'Unrelated upload', published: '2026-12-05T01:00:00+00:00' };
	const v4 = { id: 'dddddddddd4', title: 'MP Selector v2', published: '2026-12-07T01:00:00+00:00' };

	// Parser: decoded titles, publication (not update) dates, link-derived IDs, channel check.
	assert.deepEqual(parseYoutubeFeed(ytFeed([v2, v1]), 'text/xml; charset=UTF-8', CH_A), [
		{ id: 'bbbbbbbbbb2', title: 'Tom & Jerry\'s "Doom ported" demo', published_at: '2026-12-03T01:00:00.000Z' },
		{ id: 'aaaaaaaaaa1', title: 'MP Selector Day One Update', published_at: '2026-12-01T01:00:00.000Z' }
	]);
	assert.deepEqual(parseYoutubeFeed(ytFeed([]), 'text/xml', CH_A), [], 'a feed with no entries is valid');
	assert.deepEqual(
		parseYoutubeFeed(ytFeed([v1]).replace(`<yt:channelId>${CH_A.slice(2)}</yt:channelId>`, `<yt:channelId>${CH_A}</yt:channelId>`), 'text/xml', CH_A).map((v) => v.id),
		['aaaaaaaaaa1'],
		'a header carrying the full channel ID is accepted too'
	);
	assert.throws(() => parseYoutubeFeed(ytFeed([v1], CH_B), 'text/xml', CH_A), /not the feed for channel/);
	assert.throws(() => parseYoutubeFeed('<html>blocked</html>', 'text/html', CH_A), /not the feed for channel/);
	assert.throws(() => parseYoutubeFeed('{"a":1}', 'application/json', CH_A), /not the feed for channel/);
	assert.throws(
		() => parseYoutubeFeed(ytFeed([v1]).replace('watch?v=aaaaaaaaaa1', 'watch?v=bad'), 'text/xml', CH_A),
		/no valid video links/
	);
	assert.deepEqual(
		parseYoutubeFeed(ytFeed([v1, v2]).replace('https://www.youtube.com/watch?v=aaaaaaaaaa1', 'https://evil.example/watch?v=aaaaaaaaaa1'), 'text/xml', CH_A).map((v) => v.id),
		['bbbbbbbbbb2'],
		'entries linking outside YouTube are dropped'
	);

	// Merge caches only active matches: the feed's current title decides for videos still in it,
	// aged-out matches stay while they match, and everything else is dropped.
	assert.deepEqual(
		mergeYoutubeVideos(
			{ videos: [
				{ id: v1.id, title: 'Doom old title', published_at: '2026-12-01T01:00:00.000Z' },
				{ id: 'iiiiiiiiii9', title: 'Doom aged out', published_at: '2026-11-01T00:00:00.000Z' },
				{ id: 'jjjjjjjjjj0', title: 'No longer eligible', published_at: '2026-11-02T00:00:00.000Z' },
				{ id: v3.id, title: 'Doom retitled later', published_at: '2026-12-02T00:00:00.000Z' }
			] },
			[
				{ id: v2.id, title: 'Doom two', published_at: '2026-12-03T01:00:00.000Z' },
				{ id: v1.id, title: 'Doom new title', published_at: null },
				{ id: v3.id, title: 'Now unrelated', published_at: '2026-12-02T00:00:00.000Z' },
				{ id: v4.id, title: 'Unrelated upload', published_at: '2026-12-07T01:00:00.000Z' }
			],
			[{ keywords: ['doom'] }]
		),
		[
			{ id: v2.id, title: 'Doom two', published_at: '2026-12-03T01:00:00.000Z' },
			{ id: v1.id, title: 'Doom new title', published_at: '2026-12-01T01:00:00.000Z' },
			{ id: 'iiiiiiiiii9', title: 'Doom aged out', published_at: '2026-11-01T00:00:00.000Z' }
		]
	);

	// Rules stay separate per project: "any" needs one phrase, "all" needs every one of its own, and
	// phrases are never pooled across projects ("Pulse" alone must not pass because another rule has it).
	{
		const rules = [{ keywords: ['Cloud Desk'] }, { keywords: ['Pulse', 'Ported'], match: 'all' }];
		const pub = (day) => `2026-12-${day}T00:00:00.000Z`;
		assert.deepEqual(
			mergeYoutubeVideos(
				{ videos: [
					{ id: 'hhhhhhhhhh1', title: 'Pulse ported long ago', published_at: pub('01') },
					{ id: 'hhhhhhhhhh2', title: 'Only Pulse long ago', published_at: pub('02') },
					{ id: 'hhhhhhhhhh3', title: 'Cloud Desk long ago', published_at: pub('03') },
					{ id: 'hhhhhhhhhh4', title: 'Pulse ported but retitled', published_at: pub('04') }
				] },
				[
					{ id: 'ffffffffff1', title: 'Cloud Desk news', published_at: pub('11') },
					{ id: 'ffffffffff2', title: 'PULSE, finally ported!', published_at: pub('12') },
					{ id: 'ffffffffff3', title: 'Pulse gameplay only', published_at: pub('13') },
					{ id: 'ffffffffff4', title: 'Ported to somewhere else', published_at: pub('14') },
					{ id: 'hhhhhhhhhh4', title: 'Pulse retitled', published_at: pub('04') }
				],
				rules
			).map((video) => video.id),
			['ffffffffff2', 'ffffffffff1', 'hhhhhhhhhh3', 'hhhhhhhhhh1'],
			'an all rule needs every phrase; aged-out matches of either rule stay; one phrase of an all rule and a retitled video do not pass'
		);
		assert.deepEqual(
			mergeYoutubeVideos(null, [{ id: 'ffffffffff3', title: 'Pulse gameplay only', published_at: pub('13') }], rules),
			[],
			'phrases of an all rule are not pooled into the any rule'
		);
	}

	const rule = (id, channel = CH_A, keywords = ['MP Selector'], match) => ({ id, section: 'tools', record: { name: id, youtube_watch: { channel, keywords, ...(match ? { match } : {}) } } });
	const entries = [
		rule('shares-a-1'),
		rule('shares-a-2', CH_A, ['Doom ported']),
		rule('other-channel', CH_B),
		rule('bad-channel', '@fomoPhil'),
		{ id: 'no-rule', section: 'tools', record: { name: 'No rule' } }
	];
	const fetched = [];
	const feeds = { [feedUrl(CH_A)]: ytFeed([v1, v2, v3]), [feedUrl(CH_B)]: ytFeed([v3], CH_B) };
	const ytFetch = (override = {}) => async (url) => {
		fetched.push(url);
		const body = { ...feeds, ...override }[url];
		if (body instanceof Response) return body;
		if (body === undefined) throw new Error(`Unexpected fetch ${url}`);
		return new Response(body, { headers: { 'content-type': 'text/xml; charset=UTF-8' } });
	};

	const ytTmp = fs.mkdtempSync(path.join(os.tmpdir(), 'watch-yt-'));
	const ytState = path.join(ytTmp, 'watch.json');
	const ytQuiet = { log: console.log, warn: console.warn };
	const realFetchYt = globalThis.fetch;
	console.log = console.warn = () => {};
	// No GitHub API traffic is allowed: YouTube watching never opens issues or pull requests.
	globalThis.fetch = async (url) => { throw new Error(`Unexpected GitHub request ${url}`); };
	try {
		fs.writeFileSync(ytState, serializeState({ demo: { url: 'https://a.example/feed', fingerprint: 'x' } }));
		await runWatch({ entries, statePath: ytState, fetchImpl: ytFetch(), token: 't', repository: 'o/r', now: () => 'Y1' });
		assert.deepEqual([...fetched].sort(), [feedUrl(CH_A), feedUrl(CH_B)].sort(), 'one fetch per unique valid channel, none for entries without a rule');
		const first = JSON.parse(fs.readFileSync(ytState, 'utf8'));
		assert.deepEqual(first.demo, { url: 'https://a.example/feed', fingerprint: 'x' }, 'other watch state is untouched');
		assert.equal(first[`youtube:${CH_A}`].url, feedUrl(CH_A));
		assert.equal(first[`youtube:${CH_A}`].checked_at, 'Y1');
		assert.deepEqual(first[`youtube:${CH_A}`].videos.map((v) => v.id), ['bbbbbbbbbb2', 'aaaaaaaaaa1'], 'only matches of any project on the channel are cached, newest first (the unrelated upload is not)');
		assert.equal(first[`youtube:${CH_A}`].videos[0].title, 'Tom & Jerry\'s "Doom ported" demo');
		assert.deepEqual(Object.keys(first).sort(), ['demo', `youtube:${CH_A}`].sort(), 'a channel with no matching video writes no cache');
		const baseline = fs.readFileSync(ytState, 'utf8');

		// Unchanged feed: no rewrite, no timestamp churn.
		fetched.length = 0;
		await runWatch({ entries, statePath: ytState, fetchImpl: ytFetch(), token: 't', repository: 'o/r', now: () => 'Y2' });
		assert.equal(fs.readFileSync(ytState, 'utf8'), baseline, 'unchanged feed must not rewrite state');
		assert.equal(fetched.length, 2, 'still one fetch per channel on a repeat run');

		// Failures keep the cache byte-for-byte: HTTP error, wrong channel, not a feed, unusable entries.
		for (const [label, response] of [
			['HTTP 500', new Response('oops', { status: 500 })],
			['wrong channel', new Response(ytFeed([v4], CH_B), { headers: { 'content-type': 'text/xml' } })],
			['consent page', new Response('<html><body>Before you continue</body></html>', { headers: { 'content-type': 'text/html' } })],
			['no valid links', new Response(ytFeed([v4]).replace('watch?v=dddddddddd4', 'watch?v=x'), { headers: { 'content-type': 'text/xml' } })]
		]) {
			await runWatch({ entries, statePath: ytState, fetchImpl: ytFetch({ [feedUrl(CH_A)]: response }), token: 't', repository: 'o/r', now: () => 'Y3' });
			assert.equal(fs.readFileSync(ytState, 'utf8'), baseline, `${label} must keep the previous cache`);
		}
		const thrown = await runWatch({ entries, statePath: ytState, fetchImpl: async (url) => { if (url === feedUrl(CH_A)) throw new Error('network down'); return new Response(ytFeed([v3], CH_B), { headers: { 'content-type': 'text/xml' } }); }, token: null, repository: null, now: () => 'Y3' });
		assert.equal(fs.readFileSync(ytState, 'utf8'), baseline, 'a thrown fetch keeps the previous cache');
		assert.ok(thrown.results.some((r) => r.kind === 'youtube' && /network down/.test(r.error)));

		// A new upload; v1 has aged out of the feed's window but stays cached.
		await runWatch({ entries, statePath: ytState, fetchImpl: ytFetch({ [feedUrl(CH_A)]: ytFeed([v4, v3, v2]) }), token: 't', repository: 'o/r', now: () => 'Y4' });
		const aged = JSON.parse(fs.readFileSync(ytState, 'utf8'))[`youtube:${CH_A}`];
		assert.deepEqual(aged.videos.map((v) => v.id), ['dddddddddd4', 'bbbbbbbbbb2', 'aaaaaaaaaa1'], 'aged-out matches persist');
		assert.equal(aged.checked_at, 'Y4');

		// An unrelated upload on its own leaves state byte-identical, so the workflow commits and deploys nothing.
		const agedBytes = fs.readFileSync(ytState, 'utf8');
		const v5 = { id: 'eeeeeeeeee5', title: 'Brand new unrelated video', published: '2026-12-08T01:00:00+00:00' };
		await runWatch({ entries, statePath: ytState, fetchImpl: ytFetch({ [feedUrl(CH_A)]: ytFeed([v5, v4, v3, v2]) }), token: 't', repository: 'o/r', now: () => 'Y4b' });
		assert.equal(fs.readFileSync(ytState, 'utf8'), agedBytes, 'an unrelated upload must not change state');

		// A cached video whose feed title no longer matches is removed.
		await runWatch({ entries, statePath: ytState, fetchImpl: ytFetch({ [feedUrl(CH_A)]: ytFeed([v5, v4, v3, { ...v2, title: 'Tom retitled, off topic' }]) }), token: 't', repository: 'o/r', now: () => 'Y4c' });
		const retitled = JSON.parse(fs.readFileSync(ytState, 'utf8'))[`youtube:${CH_A}`];
		assert.deepEqual(retitled.videos.map((v) => v.id), ['dddddddddd4', 'aaaaaaaaaa1'], 'a video that stops matching is removed from the cache');
		assert.equal(retitled.checked_at, 'Y4c');

		// Dry run reports but never writes.
		const afterAged = fs.readFileSync(ytState, 'utf8');
		await runWatch({ entries, statePath: ytState, dryRun: true, fetchImpl: ytFetch({ [feedUrl(CH_A)]: ytFeed([v4, v3, v2, { ...v1, title: 'MP Selector renamed' }]) }), token: null, repository: null, now: () => 'Y5' });
		assert.equal(fs.readFileSync(ytState, 'utf8'), afterAged, 'dry run must not write state');

		// A corrupt cache is replaced by a clean one from the next good response.
		fs.writeFileSync(ytState, serializeState({ [`youtube:${CH_A}`]: { url: feedUrl(CH_A), videos: [null, { id: 'bad id', title: 'x' }] } }));
		await runWatch({ entries: [rule('only')], statePath: ytState, fetchImpl: ytFetch(), token: null, repository: null, now: () => 'Y6' });
		assert.deepEqual(JSON.parse(fs.readFileSync(ytState, 'utf8'))[`youtube:${CH_A}`].videos.map((v) => v.id), ['aaaaaaaaaa1']);

		const before0 = fs.readFileSync(ytState, 'utf8');
		// Mixed any/all rules on one channel: one fetch, a title is cached when ANY rule passes.
		const w = (n, title, day) => ({ id: `mmmmmmmmmm${n}`, title, published: `2026-12-${day}T01:00:00+00:00` });
		const w1 = w(1, 'Cloud Desk news', '01');
		const w2 = w(2, 'Pulse ported demo', '02');
		const w3 = w(3, 'Pulse gameplay only', '03');
		const w4 = w(4, 'Ported to somewhere else', '04');
		const w5 = w(5, 'PULSE, finally ported!', '05');
		const mixed = [rule('any-project', CH_A, ['Cloud Desk']), rule('all-project', CH_A, ['Pulse', 'Ported'], 'all')];
		const cachedIds = () => JSON.parse(fs.readFileSync(ytState, 'utf8'))[`youtube:${CH_A}`]?.videos.map((v) => v.id);
		fs.writeFileSync(ytState, serializeState({}));
		fetched.length = 0;
		await runWatch({ entries: mixed, statePath: ytState, fetchImpl: ytFetch({ [feedUrl(CH_A)]: ytFeed([w1, w2, w3, w4, w5]) }), token: null, repository: null, now: () => 'M1' });
		assert.deepEqual(fetched, [feedUrl(CH_A)], 'still one fetch for the channel');
		assert.deepEqual(cachedIds(), [w5.id, w2.id, w1.id], 'any-rule and all-rule matches are cached; one phrase of the all rule is not enough');
		const mixedBytes = fs.readFileSync(ytState, 'utf8');

		// Matches that aged out of the feed window are kept while a rule still passes them; unrelated uploads change nothing.
		await runWatch({ entries: mixed, statePath: ytState, fetchImpl: ytFetch({ [feedUrl(CH_A)]: ytFeed([w3, w4]) }), token: null, repository: null, now: () => 'M2' });
		assert.equal(fs.readFileSync(ytState, 'utf8'), mixedBytes, 'an unchanged cache is not rewritten');

		// Dropping the all rule drops its historical matches, but the any rule's stay.
		await runWatch({ entries: [mixed[0]], statePath: ytState, fetchImpl: ytFetch({ [feedUrl(CH_A)]: ytFeed([w3, w4]) }), token: null, repository: null, now: () => 'M3' });
		assert.deepEqual(cachedIds(), [w1.id], 'history no longer matched by any remaining rule is dropped');

		// An all rule alone keeps its own aged-out matches and ignores the any rule's.
		fs.writeFileSync(ytState, serializeState({}));
		await runWatch({ entries: mixed, statePath: ytState, fetchImpl: ytFetch({ [feedUrl(CH_A)]: ytFeed([w1, w2, w5]) }), token: null, repository: null, now: () => 'M4' });
		await runWatch({ entries: [mixed[1]], statePath: ytState, fetchImpl: ytFetch({ [feedUrl(CH_A)]: ytFeed([w3]) }), token: null, repository: null, now: () => 'M5' });
		assert.deepEqual(cachedIds(), [w5.id, w2.id], 'an all-only channel keeps its aged-out matches and drops the any rule\'s');

		// No youtube_watch rules anywhere: nothing is fetched and state is left alone.
		fs.writeFileSync(ytState, before0);
		fetched.length = 0;
		const before = fs.readFileSync(ytState, 'utf8');
		await runWatch({ entries: [entries[4]], statePath: ytState, fetchImpl: ytFetch(), token: null, repository: null, now: () => 'Y7' });
		assert.equal(fetched.length, 0);
		assert.equal(fs.readFileSync(ytState, 'utf8'), before);
	} finally {
		globalThis.fetch = realFetchYt;
		Object.assign(console, ytQuiet);
		fs.rmSync(ytTmp, { recursive: true, force: true });
	}
}

// ---- Manual video dates (`videos:`): cached under `youtube-video:<id>`, no repeated HTTP ----
{
	const A = 'aaaaaaaaaa1';
	const B = 'bbbbbbbbbb2';
	const C = 'cccccccccc3';
	const D = 'dddddddddd4';
	const pageUrl = (id) => `https://www.youtube.com/watch?v=${id}`;
	const micro = (id, date) => `<html><head><meta itemprop="videoId" content="${id}"><meta itemprop="datePublished" content="${date}"></head></html>`;
	const playerJson = (id, field, date) => `<html><link rel="canonical" href="${pageUrl(id)}"><script>var d={"microformat":{"${field}":"${date}"}};</script></html>`;

	// Parser: structured dates only, for this video only.
	assert.equal(parseYoutubeVideoDate(micro(A, '2026-11-30T08:15:00-08:00'), A), '2026-11-30T16:15:00.000Z');
	assert.equal(parseYoutubeVideoDate(micro(A, '2026-11-30'), A), '2026-11-30T00:00:00.000Z', 'a date-only value is kept as that day');
	assert.equal(parseYoutubeVideoDate(`<html><meta content='2026-10-02T01:02:03-07:00' itemprop='datePublished'><meta content="${A}" itemprop="videoId"></html>`, A), '2026-10-02T08:02:03.000Z', 'attribute order and quote style do not matter');
	assert.equal(parseYoutubeVideoDate(`<html><link href="${pageUrl(A)}" rel="canonical"><meta itemprop="datePublished" content="2026-10-03T00:00:00Z"></html>`, A), '2026-10-03T00:00:00.000Z', 'the canonical link identifies the page');
	assert.equal(parseYoutubeVideoDate(`<html><meta property="og:url" content="${pageUrl(A)}"><meta itemprop="datePublished" content="2026-10-04"></html>`, A), '2026-10-04T00:00:00.000Z', 'og:url identifies the page');
	assert.throws(() => parseYoutubeVideoDate(playerJson(A, 'publishDate', '2026-10-02T01:02:03-07:00'), A), /no publication date/, 'player JSON dates are not used');
	assert.throws(() => parseYoutubeVideoDate(playerJson(A, 'uploadDate', '2026-10-03'), A), /no publication date/, 'upload dates are not used');
	assert.throws(() => parseYoutubeVideoDate(`<html><meta itemprop="datePublished" content="2026-10-02"><script>"videoId":"${A}"</script></html>`, A), /not the watch page/, 'a videoId inside script data does not identify the page');
	assert.throws(() => parseYoutubeVideoDate(micro(A, '1700000000'), A), /no publication date/, 'numeric strings are not dates');
	assert.throws(() => parseYoutubeVideoDate(micro(A, 'November 30, 2026'), A), /no publication date/, 'only ISO-shaped values are accepted');
	assert.throws(() => parseYoutubeVideoDate(micro(B, '2026-11-30'), A), /not the watch page/, 'another video page is rejected');
	assert.throws(() => parseYoutubeVideoDate('<html><body>Before you continue to YouTube</body></html>', A), /not the watch page/);
	assert.throws(() => parseYoutubeVideoDate(micro(A, 'last Tuesday'), A), /no publication date/);
	assert.throws(() => parseYoutubeVideoDate(`<html><meta itemprop="videoId" content="${A}"><h1>Posted 3 days ago</h1></html>`, A), /no publication date/, 'prose is never read');

	// Collection: normalised, deduped across entries and link styles, bad lists skipped.
	const withVideos = (id, videos) => ({ id, section: 'tools', record: { name: id, videos } });
	const manual = [
		withVideos('one', [{ title: 'A', url: pageUrl(A) }, { title: 'B', url: `https://youtu.be/${B}` }]),
		withVideos('two', [{ title: 'A again', url: `https://www.youtube.com/embed/${A}` }, { title: 'C', url: pageUrl(C) }]),
		withVideos('broken', [{ title: 'no link' }]),
		{ id: 'none', section: 'tools', record: { name: 'None' } }
	];
	const realWarn = console.warn;
	const warned = [];
	console.warn = (message) => warned.push(String(message));
	let collected;
	try { collected = collectManualVideos(manual); } finally { console.warn = realWarn; }
	assert.deepEqual([...collected], [[A, pageUrl(A)], [B, pageUrl(B)], [C, pageUrl(C)]], 'one canonical URL per distinct video, first listing wins');
	assert.ok(warned.some((message) => /broken: videos\[0\]/.test(message)), 'a bad list is reported and skipped');
	assert.equal(youtubeVideoPageUrl(A), pageUrl(A));

	// Channel cache dates: valid ones only, first wins.
	assert.deepEqual([...channelVideoDates({
		'youtube:UC3r0pH_hFFBhU8iv73BTQaA': { videos: [{ id: A, title: 'x', published_at: '2026-12-01T01:00:00.000Z' }, { id: B, title: 'y', published_at: null }, { id: C, title: 'z', published_at: 'soon' }] },
		'youtube:UCaaaaaaaaaaaaaaaaaaaaaa': { videos: [{ id: A, title: 'x', published_at: '2020-01-01T00:00:00.000Z' }] },
		'youtube-video:ignored1': { url: 'u', published_at: '2026-01-01T00:00:00.000Z' }
	})], [[A, '2026-12-01T01:00:00.000Z']]);

	// resolveVideoDate: reuse > channel > one fetch; failures throw.
	const never = async () => { throw new Error('unexpected fetch'); };
	assert.equal(await resolveVideoDate({ id: A, url: pageUrl(A), previous: { url: pageUrl(A), published_at: '2026-01-01T00:00:00.000Z', checked_at: 'k' }, channelDate: '2026-02-02T00:00:00.000Z', fetchImpl: never, checkedAt: 'n' }), null, 'a dated cache is left alone');
	assert.deepEqual(await resolveVideoDate({ id: A, url: pageUrl(A), previous: null, channelDate: '2026-02-02T00:00:00.000Z', fetchImpl: never, checkedAt: 'n' }), { url: pageUrl(A), published_at: '2026-02-02T00:00:00.000Z', checked_at: 'n' }, 'the channel date is used before any fetch');
	await assert.rejects(resolveVideoDate({ id: A, url: pageUrl(A), previous: null, channelDate: undefined, fetchImpl: async () => new Response('no', { status: 429 }), checkedAt: 'n' }), /HTTP 429/);

	const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'watch-vd-'));
	const statePath = path.join(tmp, 'watch.json');
	const fetched = [];
	const pages = { [pageUrl(B)]: micro(B, '2026-11-20T10:00:00Z'), [pageUrl(D)]: micro(D, '2026-11-25T10:00:00Z') };
	const pageFetch = (override = {}) => async (url) => {
		fetched.push(url);
		const body = { ...pages, ...override }[url];
		if (body instanceof Response) return body;
		if (body === undefined) throw new Error(`Unexpected fetch ${url}`);
		return new Response(body, { headers: { 'content-type': 'text/html' } });
	};
	const entries = [...manual, withVideos('three', [{ title: 'D', url: pageUrl(D) }, { title: 'B twice', url: `https://www.youtube.com/shorts/${B}` }])];
	const quiet = { log: console.log, warn: console.warn };
	const realFetch = globalThis.fetch;
	console.log = console.warn = () => {};
	globalThis.fetch = async (url) => { throw new Error(`Unexpected GitHub request ${url}`); };
	try {
		// A is dated by a cached channel feed; B and D need a page; C's page fails on the first run.
		const channelCache = { url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UC3r0pH_hFFBhU8iv73BTQaA', videos: [{ id: A, title: 'MP Selector one', published_at: '2026-12-01T01:00:00.000Z' }], checked_at: 'c0' };
		fs.writeFileSync(statePath, serializeState({ demo: { url: 'https://a.example/feed', fingerprint: 'x' }, 'youtube:UC3r0pH_hFFBhU8iv73BTQaA': channelCache, [`youtube-video:${C}`]: { url: pageUrl(C), published_at: 'not a date', checked_at: 'old' } }));
		const failing = pageFetch({ [pageUrl(C)]: new Response('boom', { status: 500 }) });
		const first = await runWatch({ entries, statePath, fetchImpl: failing, token: 't', repository: 'o/r', now: () => 'V1' });
		assert.deepEqual([...fetched].sort(), [pageUrl(B), pageUrl(C), pageUrl(D)].sort(), 'no fetch for the channel-dated video; one per other distinct video (B and D are listed twice)');
		const s1 = JSON.parse(fs.readFileSync(statePath, 'utf8'));
		assert.deepEqual(s1[`youtube-video:${A}`], { url: pageUrl(A), published_at: '2026-12-01T01:00:00.000Z', checked_at: 'V1' });
		assert.deepEqual(s1[`youtube-video:${B}`], { url: pageUrl(B), published_at: '2026-11-20T10:00:00.000Z', checked_at: 'V1' });
		assert.deepEqual(s1[`youtube-video:${D}`], { url: pageUrl(D), published_at: '2026-11-25T10:00:00.000Z', checked_at: 'V1' });
		assert.deepEqual(s1[`youtube-video:${C}`], { url: pageUrl(C), published_at: 'not a date', checked_at: 'old' }, 'a failed fetch keeps the previous entry untouched and does not block the others');
		assert.deepEqual(s1.demo, { url: 'https://a.example/feed', fingerprint: 'x' }, 'other state is untouched');
		assert.deepEqual(s1['youtube:UC3r0pH_hFFBhU8iv73BTQaA'], channelCache, 'the channel cache is only read');
		assert.ok(first.results.some((r) => r.kind === 'youtube-video' && r.id === `youtube-video:${C}` && /HTTP 500/.test(r.error)));
		const baseline = fs.readFileSync(statePath, 'utf8');

		// Dated entries are never fetched again and state is byte-identical; only the failed one retries.
		fetched.length = 0;
		await runWatch({ entries, statePath, fetchImpl: failing, token: 't', repository: 'o/r', now: () => 'V2' });
		assert.deepEqual(fetched, [pageUrl(C)], 'only the undated video is retried');
		assert.equal(fs.readFileSync(statePath, 'utf8'), baseline, 'no churn when nothing new was learned');

		// Bad responses keep the cache: consent page, wrong video, no date.
		for (const [label, body] of [
			['consent page', '<html><body>Before you continue</body></html>'],
			['another video', micro(D, '2026-11-25')],
			['no date', `<html><meta itemprop="videoId" content="${C}"></html>`]
		]) {
			await runWatch({ entries, statePath, fetchImpl: pageFetch({ [pageUrl(C)]: body }), token: 't', repository: 'o/r', now: () => 'V3' });
			assert.equal(fs.readFileSync(statePath, 'utf8'), baseline, `${label} must keep the previous cache`);
		}
		await runWatch({ entries, statePath, fetchImpl: async (url) => { throw new Error('network down'); }, token: null, repository: null, now: () => 'V3' });
		assert.equal(fs.readFileSync(statePath, 'utf8'), baseline, 'a thrown fetch keeps the previous cache');

		// Dry run fetches but never writes.
		await runWatch({ entries, statePath, dryRun: true, fetchImpl: pageFetch({ [pageUrl(C)]: micro(C, '2026-11-01') }), token: null, repository: null, now: () => 'V4' });
		assert.equal(fs.readFileSync(statePath, 'utf8'), baseline, 'dry run must not write state');

		// The retry finally works: C is dated, replacing the unusable entry.
		await runWatch({ entries, statePath, fetchImpl: pageFetch({ [pageUrl(C)]: micro(C, '2026-11-01') }), token: 't', repository: 'o/r', now: () => 'V5' });
		assert.deepEqual(JSON.parse(fs.readFileSync(statePath, 'utf8'))[`youtube-video:${C}`], { url: pageUrl(C), published_at: '2026-11-01T00:00:00.000Z', checked_at: 'V5' });

		// No `videos:` anywhere: nothing is fetched and state is left alone.
		fetched.length = 0;
		const before = fs.readFileSync(statePath, 'utf8');
		await runWatch({ entries: [manual[3]], statePath, fetchImpl: pageFetch(), token: null, repository: null, now: () => 'V6' });
		assert.equal(fetched.length, 0);
		assert.equal(fs.readFileSync(statePath, 'utf8'), before);
	} finally {
		globalThis.fetch = realFetch;
		Object.assign(console, quiet);
		fs.rmSync(tmp, { recursive: true, force: true });
	}
}

console.log(
	'Watch checks passed: RSS channel dates ignored, first-item change, JSON, decideWatchUpdate, HTML hash, no-op runs, alert retry, page watch extract/diff, YouTube channel cache, manual video dates, CLI dry-run.'
);

// Feed links reach release hrefs only as http(s), resolved against the feed URL.
const feedXml = (link) => `<?xml version="1.0"?><rss><channel><item><title>v2.zip</title><link>${link}</link></item></channel></rss>`;
for (const bad of ['javascript:alert(1)', 'java\tscript:alert(1)', ' JAVASCRIPT:alert(1)', 'data:text/html,x', 'https://user:pw@x.test/']) {
	const [item] = parseFeedItems(feedXml(bad), 'application/rss+xml') ?? [{ title: 'v2.zip', html_url: bad }];
	assert.equal(manualReleases({ watch: 'https://maker.test/feed' }, [{ ...item, html_url: item.html_url }])[0].html_url, null, bad);
	assert.equal(manualReleases({ watch: 'https://maker.test/feed' }, [{ title: 'v2.zip', html_url: bad }])[0].html_url, null, `stored ${bad}`);
}
assert.equal(parseFeedItems(feedXml('javascript:alert(1)'), 'application/rss+xml')[0].html_url, null, 'feed parser drops other schemes');
assert.equal(manualReleases({ watch: 'https://maker.test/feed/' }, [{ title: 'v2.zip', html_url: 'files/v2.zip' }])[0].html_url, 'https://maker.test/feed/files/v2.zip');
assert.equal(manualReleases({ watch: 'https://maker.test/feed' }, [{ title: 'v2.zip', html_url: 'https://dl.test/v2.zip' }])[0].html_url, 'https://dl.test/v2.zip');
assert.equal(manualReleases({ version: '1.0', website: 'javascript:alert(1)' }, [])[0].html_url, null);

// A page line of backticks cannot close the diff fence and turn later lines into markdown.
const fenced = pageWatchIssueBody(pageEntry, 'https://sampleboot.com/', 'old', 'safe\n```\n@owner [x](https://evil.test)\n````');
const fence = fenced.match(/^(`{3,})$/m)[1];
assert.ok(fence.length > 4, 'fence is longer than any backtick run in the page');
const [, inside] = fenced.split(/### Added lines\n/);
assert.ok(inside.indexOf('@owner') < inside.indexOf(`\n${fence}\n`, inside.indexOf(fence) + 1), 'hostile line stays inside the fence');

// Huge or hostile bodies: capped, and unclosed tags cost one pass, not one pass per tag.
const unclosed = `<?xml version="1.0"?><rss>${'<item><title>'.repeat(150_000)}`;
let started = Date.now();
assert.deepEqual(parseFeedItems(unclosed, 'application/rss+xml'), []);
fingerprint(`<?xml version="1.0"?><rss><item><title>a</title></item>${'<item>'.repeat(200_000)}</rss>`, 'application/rss+xml');
fingerprint(`<html>${'<script>'.repeat(200_000)}${'<a'.repeat(200_000)}`, 'text/html');
extractPageWatchText(`<div id="x">${'<div'.repeat(200_000)}`, 'https://p.test/#x');
extractPageWatchText(`<p>${'<br'.repeat(200_000)}${'<style>'.repeat(100_000)}`);
assert.ok(Date.now() - started < 3000, `hostile bodies parse in linear time (${Date.now() - started} ms)`);
assert.equal(fingerprint('<p>a <b>b</b> <script>x</script> c<d', 'text/html'), fingerprint('<p>a b  c<d', 'text/html'), 'tag stripping unchanged');
const { readBody } = await import('./check-star-list.js');
await assert.rejects(readBody(new Response('x'.repeat(11)), 10), /Body over 10 bytes/);
assert.equal(await readBody(new Response('héllo'), 10), 'héllo');
await assert.rejects(readBody({ headers: new Headers({ 'content-length': '999' }), text: async () => 'x' }, 10), /Body over/);
const many = `<?xml version="1.0"?><rss>${Array.from({ length: 12 }, (_, i) => `<item><title>v${i}.zip</title></item>`).join('')}</rss>`;
assert.equal(parseFeedItems(many, 'application/rss+xml').length, 10, 'feed items stop at the limit');
assert.equal(parseFeedItems(many, 'application/rss+xml', 1)[0].title, 'v0.zip');
