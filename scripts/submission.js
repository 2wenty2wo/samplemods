import { Lexer } from 'marked';
import { scanEntry } from './firmware-watch.js';
import yaml from 'js-yaml';
import { catalogTagVocabulary, draftEntry, repoId } from './check-star-list.js';
import { sampleClaims, deviceZip, probe } from './discovery-evidence.js';

const sdApp = /^an? (?:(?:mod )?tracker|synth|app|sequencer|sampler) for (?:the )?(?:akai )?mpc sample, run from an sd card[.!]?$/i;
const hostClaim = /^([\w -]+) for (?:the )?(?:akai )?mpc sample \/ ([\w -]+?)(?:,|\.|$)/i;
const knobClaim = /^(?:also )?runs on (?:the )?(?:akai )?mpc sample as (?:a )?knob fx\b/i;
const knobHeading = /^mpc sample \(knob fx\)$/i;

// Give underlined and hash headings the same provenance in the line-based scanner.
function claimText(markdown) {
	function blocks(tokens) {
		return tokens.map(token => {
			if (token.type === 'code') return '\n';
			if (token.type === 'blockquote') return blocks(token.tokens).replace(/^/gm, '> ') + '\n';
			if (token.type === 'heading') return `# ${token.text.replace(/\n/g, ' ')}\n`;
			if (token.type === 'list') return token.items.map(item => blocks(item.tokens)).join('\n') + '\n';
			return token.raw;
		}).join('');
	}
	return blocks(Lexer.lex(markdown));
}

function copyToCard(step) {
	const instruction = step.trim().replace(/^(?:[-*]|\d+[.)])\s+/, '');
	// Require a copy object, if present, to lead directly to the destination.
	const [action, destination, extra] = instruction.split(/\s+(?:to|onto|into)\s+/i, 3);
	if (!destination || extra !== undefined) return false;
	if (/\b(?:not|never|no|from|instead|rather|except|avoid|without|but)\b/i.test(action)) return false;
	const copy = action.replace(/^(?:extract|unzip) the package and /i, '');
	if (!/^copy(?: (?:the )?(?:files?|folders?|plug-?ins?|package|it|them))?$/i.test(copy) &&
		!/^copy the \*\*[\w -]+\*\*(?: and\/or \*\*[\w -]+\*\*)? folders?$/i.test(copy)) return false;
	return /^(?:(?:`[^`]+`|the plugins folder) on )?(?:(?:the|your|an?) )?(?:micro)?sd card[.!]?$/i.test(destination);
}

export async function prepareSubmission(metadata, readme, release, ids, catalog, fetcher = fetch) {
	const repo = metadata.full_name;
	const stable = release?.draft === false && release.prerelease === false;
	const notes = stable ? release.body ?? '' : '';
	const project = repo.split('/')[1];
	const claims = sampleClaims([readme, notes].map(claimText), project, line => {
		const name = line.match(hostClaim)?.[1];
		if (name) return repoId(name) === repoId(project).replace(/-sample$/, '');
		return knobClaim.test(line) || knobHeading.test(line) || sdApp.test(line);
	});
	// A format heading can refine support, but cannot establish it.
	if (!claims.some(({ line, heading }) => !heading && !knobHeading.test(line))) return { hold: 'MPC Sample support unclear or contradicted' };
	const types = new Map();
	for (const claim of claims) {
		const host = claim.line.match(hostClaim)?.[2];
		if (host) types.set(`host:${host.toLowerCase()}`, claim);
		else if (sdApp.test(claim.line)) types.set('apps', claim);
		else if (/\bknob fx\b/i.test(claim.line)) types.set('knob-fx', claim);
	}
	if (types.size > 1) return { hold: 'Conflicting project types' };
	const { line, index } = types.values().next().value ?? claims[0];
	const source = index ? 'Release notes' : 'README';
	const host = line.match(hostClaim)?.[2];
	const section = sdApp.test(line) ? 'apps' : host ? 'plugins' : /\bknob fx\b/i.test(line) ? 'knob-fx' : null;
	const draft = draftEntry(metadata, readme, ids, catalog, section && { section, reason: `${source}: ${line.slice(0, 180)}` });
	if (!draft) return { hold: 'Catalog ID unavailable' };
	if (draft.section === 'mods' && draft.reason.startsWith('No matching')) return { hold: 'Catalog section unclear' };
	const { record, evidence } = draft;
	// A source license does not establish the price of a packaged build.
	delete record.price;
	delete evidence.price;
	const review = [`${source}: ${line.slice(0, 220)}`];
	if (draft.section === 'knob-fx') {
		if (!stable) return { hold: 'No stable release' };
		const url = deviceZip(repo, release);
		if (!url || !await probe(url, fetcher)) return { hold: 'No verified MPC ZIP' };
		review.push(`Latest stable release: ${url.split('/').at(-1)} — ZIP signature checked, not hardware tested.`,
			'Capture Normal and Shift screenshots; skip Shift if identical.');
		const vocab = catalogTagVocabulary(catalog);
		const features = (record.description.toLowerCase().match(/\b(?:delay|echo|reverb|chorus|tape|saturation|distortion|compressor|filter|flanger|phaser|tremolo|overdrive|bitcrusher)\b/g) ?? [])
			.map(word => word === 'echo' ? 'delay' : word).filter(word => vocab.has(word));
		record.tags = [...new Set(['knob-fx', 'effect', ...features])].slice(0, 5);
		evidence.tags = 'Knob FX defaults and catalog terms from the description';
		const sound = record.description.replace(/\s+(?:vst2? )?plug-?in for (?:akai )?mpc standalone.*$/i, '.');
		if (!/mpc|knob fx|TODO/i.test(sound)) record.description = `${sound} Runs as a Knob FX on the MPC Sample.`;
	} else if (draft.section === 'plugins') {
		const hosts = catalog.filter(e => e.section === 'apps' && e.record.status !== 'removed' && e.record.name.toLowerCase() === host?.toLowerCase());
		if (hosts.length !== 1) return { hold: 'Plugin host needs confirmation' };
		record.hosts = [hosts[0].id];
		evidence.hosts = `${source}: ${host}`;
		record.runs_on = ['device'];
		evidence.runs_on = `Hosted by ${host}`;
		if (readme.split(/\n|[.!;]\s+/).some(copyToCard)) {
			record.install = 'sd-card';
			evidence.install = 'README: copy to SD card';
		} else {
			delete record.install;
			evidence.install = 'Device installation route unclear; omitted';
		}
	}
	if (sdApp.test(line)) {
		record.runs_on = ['device'];
		record.install = 'sd-card';
		evidence.runs_on = evidence.install = line;
	}
	if (draft.section !== 'knob-fx') review.push('Check the download and release channel before publishing.');
	const flags = scanEntry(draft, { readme, releases: [{ body: notes, tag: release?.tag_name }] });
	const warning = flag => flag.kind === 'Possible incompatibility';
	flags.sort((a, b) => Number(warning(b)) - Number(warning(a)));
	for (const { kind, build, quote } of flags.slice(0, 4)) {
		if (flags.length === 1 && kind === 'Requirement' && !record.firmware && record.runs_on?.includes('device') &&
			/^requires firmware 1\.\d+\.\d+\+\.?$/i.test(quote.trim()) && build.endsWith('+')) {
			record.firmware = build;
			evidence.firmware = quote;
		} else review.push(`Check firmware (${kind}): ${quote}`);
	}
	if (record.runs_on?.includes('device')) {
		record.status = 'experimental';
		evidence.status = 'Confirm a physical MPC Sample test before changing status';
	}
	return { ...draft, review, yaml: yaml.dump(record, { lineWidth: 100, noRefs: true }) };
}