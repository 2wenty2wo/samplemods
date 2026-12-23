import { Lexer } from 'marked';
import { scanEntry } from './firmware-watch.js';
import * as yaml from 'js-yaml';
import { catalogTagVocabulary, draftEntry, repoId } from './check-star-list.js';
import { sampleClaims, deviceZip, probe } from './discovery-evidence.js';

const sdApp = /^an? (?:(?:mod )?tracker|synth|app|sequencer|sampler) for (?:the )?(?:akai )?mpc sample, run from an sd card[.!]?$/i;
const hostClaim = /^([\w -]+) for (?:the )?(?:akai )?mpc sample \/ ([\w -]+?)(?:,|\.|$)/i;
const knobClaim = /^(?:also )?runs on (?:the )?(?:akai )?mpc sample as (?:a )?knob fx\b/i;
const knobSetup = /^(?:mpc sample \(knob fx\): firmware 1\.4\.0 or later, (?:midi config > dev enhancements \(beta\) > )?custom plug-in support[.!]?$|requires mpc sample firmware 1\.4\.0 or later with custom plug-in support enabled\.)/i;
const osRequirement = /^needs mpc os \d+(?:\.\d+)*(?: or later)?(?:,? with (?:preferences > enhancements \(beta\) > )?external plugin support on(?: \(preferences > enhancements \(beta\)\))?)?\. /i;
const sampleFx = /^(?:external plugin support\)\. )?(?:on the mpc sample it runs as|it (?:also )?runs on the mpc sample as) (?:a )?knob fx\b/i;
const untested = /\bnot tested on (?:a 64-bit mpc or )?(?:on )?(?:an? |the )?(?:akai )?mpc sample\b/i;

// Mask only narrow non-compatibility phrases, leaving the original quote and any withdrawal intact.
function vetoText(line) {
	return line.replace(/\brecover an mpc sample that fails to boot\b/gi, '')
		.replace(/^fixed crashes on the mpc sample\b/i, '')
		.replace(/\b(?:doesn['’]t|isn['’]t|won['’]t|future release|coming soon|cancelled|canceled|disabled|broken|fails?|crashes|can[’']t)\b/gi, 'not')
		.replace(/\bno (?:plugin screen|screen|skin|midi in or out)\b/gi, '')
		.replace(/\bnot (?:affiliated with|endorsed by|made, endorsed or supported by) (?:akai|inmusic)\b/gi, '')
		.replace(/\bnot on a knob\b|^no change to\b|\bcpu usage have not been measured\b/gi, '')
		.replace(/\bcpu use (?:on the mpc )?was not measured\b/gi, '')
		.replace(untested, '');
}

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
	return blocks(Lexer.lex(markdown)).replace(/(on the mpc sample it)\n[ \t]*(runs as (?:a )?knob fx)/gi, '$1 $2');
}

export function sourceExcerpt(label, markdown) {
	const line = claimText(markdown ?? '').replace(/<!--[\s\S]*?(?:-->|$)/g, '\n')
		.split('\n').find(line => /\bmpc sample\b/i.test(line));
	return line && `${label}: ${line.trim().slice(0, 220)}`;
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
	const architectures = new Set();
	const documents = [readme, notes].map(claimText);
	const mentions = new Map();
	const claims = sampleClaims(documents, project, (line, index, heading) => {
		if (!heading && !line.startsWith('>') && untested.test(line)) {
			const start = Math.max(0, line.search(untested) - 60);
			mentions.set(index ? 'Release notes' : 'README', line.slice(start, start + 220));
		}
		const target = line.match(/^mpc sample: use the `?-mpc-(aarch64|armv7)\.zip`? build\.?$/i);
		if (target && !heading) architectures.add(target[1].toLowerCase());
		const subject = line.match(/^([\w &.-]+?) (?:also )?runs on the mpc sample as (?:a )?knob fx[.!:]/i)?.[1];
		if (subject && repoId(subject.replaceAll('&', 'and')).replaceAll('-', '') === repoId(project).replaceAll('-', '')) return true;
		const name = line.match(hostClaim)?.[1];
		if (name) return repoId(name) === repoId(project).replace(/-sample$/, '');
		return knobClaim.test(line) || knobHeading.test(line) || sdApp.test(line) || knobSetup.test(line) || sampleFx.test(line.replace(osRequirement, ''));
	}, vetoText);
	// A format heading can refine support, but cannot establish it.
	if (!claims.some(({ line, heading }) => !heading && !knobHeading.test(line))) return { hold: 'MPC Sample support unclear or contradicted' };
	const types = new Map();
	for (const claim of claims) {
		const host = claim.line.match(hostClaim)?.[2];
		if (host) types.set(`host:${host.toLowerCase()}`, claim);
		else if (sdApp.test(claim.line)) types.set('apps', claim);
		else if (knobSetup.test(claim.line) || /\bknob fx\b/i.test(claim.line)) {
			if (!types.has('knob-fx') || (!claim.heading && !knobHeading.test(claim.line))) types.set('knob-fx', claim);
		}
	}
	if (types.size > 1) return { hold: 'Conflicting project types' };
	const { line, index } = types.values().next().value ?? claims[0];
	const source = index ? 'Release notes' : 'README';
	const host = line.match(hostClaim)?.[2];
	const section = sdApp.test(line) ? 'apps' : host ? 'plugins' : types.has('knob-fx') ? 'knob-fx' : null;
	const draft = draftEntry(metadata, readme, ids, catalog, section && { section, reason: `${source}: ${line.slice(0, 180)}` });
	if (!draft) return { hold: 'Catalog ID unavailable' };
	if (draft.section === 'mods' && draft.reason.startsWith('No matching')) return { hold: 'Catalog section unclear' };
	const { record, evidence } = draft;
	// A source license does not establish the price of a packaged build.
	delete record.price;
	delete evidence.price;
	const review = [`${source}: ${line.slice(0, 220)}`];
	for (const [origin, excerpt] of mentions) review.push(`Possible untested hardware mention — verify (${origin}): ${excerpt}`);
	if (draft.section === 'knob-fx') {
		if (!stable) return { hold: 'No stable release' };
		if (architectures.has('armv7')) return { hold: 'Check conflicting MPC Sample architecture' };
		const explicitFx = types.has('knob-fx') && !knobHeading.test(line) && !types.get('knob-fx').heading;
		const url = deviceZip(repo, release, { allowSdk: explicitFx, aarch64: architectures.has('aarch64') });
		// A collection's latest release can be a different product from the one described.
		const product = url?.split('/').at(-1).match(/^(.+?)(?:-v?\d+(?:\.\d+)*)?-mpc-(?:sdk|aarch64)\.zip$/i)?.[1];
		if (product && repoId(product).replaceAll('-', '') !== repoId(project).replaceAll('-', '')) {
			return { hold: 'Check ZIP product against repository' };
		}
		if (!url && Array.isArray(release.assets) && release.assets.some(a => /-mpc-(?:armv7|aarch64)\.zip$/i.test(a?.name))) {
			return { hold: 'No unambiguous MPC ZIP; check architecture-specific builds' };
		}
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
