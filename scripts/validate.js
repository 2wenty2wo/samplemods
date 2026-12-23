import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as yaml from 'js-yaml';
import Ajv2020 from 'ajv/dist/2020.js';
import { readEntries } from './catalog.js';
import { normalizeCompatibleFirmware, pluginFirmwareError, validatePanelFx } from './build-data.js';
import { readCompat } from './compat.js';
import { watchVersionPattern } from './watch.js';
import { normalizeVideos, normalizeYoutubeWatch } from './youtube.js';
import { readMakerProfiles } from './makers.js';

// VALIDATE_ROOT lets tests run this real script against a fixture tree (so c8
// credits scripts/validate.js instead of a copied temp path).
const root = process.env.VALIDATE_ROOT
	? path.resolve(process.env.VALIDATE_ROOT)
	: path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const schema = yaml.load(fs.readFileSync(path.join(root, 'schema', 'mod.yaml'), 'utf8'));
const validate = new Ajv2020({ allErrors: true, strict: false }).compile(schema);
let entries;
try { entries = readEntries(path.join(root, 'data')); }
catch (error) { console.error(error.message); process.exit(1); }
const ids = new Set(entries.map((entry) => entry.id));
/** @type {Map<string, string>} alias → owning entry id */
const redirectAliases = new Map();
let failed = false;
try { readMakerProfiles(path.join(root, 'data'), entries); }
catch (error) { console.error(error.message); failed = true; }
try { readCompat(path.join(root, 'data')); }
catch (error) {
	console.error('data/compat.json: ' + error.message);
	failed = true;
}
// Keep in sync with PRIMARY_LAUNCHER in build-data.js (always first in "Works with").
if (!ids.has('sampleboot')) {
	console.error('Missing required launcher entry "sampleboot" (PRIMARY_LAUNCHER in build-data.js).');
	failed = true;
}
if (fs.existsSync(path.join(root, 'static', 'mods'))) {
	console.error('Legacy static/mods media must live beside the entry YAML in data/<section>/<id>/.');
	failed = true;
}
for (const { id, section, file, dir, record, media } of entries) {
	if (!validate({ ...record, section })) {
		console.error(`${file}: schema validation failed`);
		for (const error of validate.errors ?? []) console.error(`  ${error.instancePath || '/'} ${error.message}`);
		failed = true;
		continue;
	}
	if (!record.repo && !record.website) {
		console.error(`${file}: website is required when repo is absent`);
		failed = true;
	}
	for (const { url, pin_reason } of record.downloads ?? []) {
		if (!url || pin_reason) continue;
		const release = url.match(/^https?:\/\/(?:www\.)?github\.com\/[^/]+\/[^/]+\/releases\/(?:tag|download)\/([^/?#]+)/i);
		const rawZip = url.match(/^https?:\/\/raw\.githubusercontent\.com\/[^/]+\/[^/]+\/(?:refs\/tags\/)?([^/?#]+)\/(?:[^?#]*\/)?([^/?#]+\.zip)(?:[?#]|$)/i);
		const ref = release?.[1] ?? rawZip?.[1];
		const pinnedRef = ref && !/-latest$/i.test(ref) && /(?:^|[-_])v?\d+(?:[._-]|$)/i.test(ref);
		if (pinnedRef || (rawZip && /\d+\.\d+/.test(rawZip[2]))) {
			console.error(`${file}: pinned GitHub download ${url}; omit downloads for the latest release, use a selector, or document pin_reason`);
			failed = true;
		}
	}
	if (!record.repo && record.downloads?.some(row => !row.url)) {
		console.error(`${file}: automatic downloads require repo`);
		failed = true;
	}
	if (record.watch_release_after && (record.repo || record.watch || record.compatible ||
		record.watch_pages?.length !== 1 || !/^\d{1,8}(?:\.\d{1,8}){2,3}(?: [a-z]+| Fix [1-9]\d{0,7})?$/i.test(record.version))) {
		console.error(`${file}: watch_release_after requires one website-only page, a numeric version and no compatibility or feed watch`);
		failed = true;
	}
	if (record.watch_version) {
		try {
			if (!record.watch) throw new Error('watch_version requires watch');
			watchVersionPattern(record.watch_version);
		} catch (error) {
			console.error(`${file}: invalid watch_version (${error.message})`);
			failed = true;
		}
	}
	if (record.released) {
		const date = Date.parse(`${record.released}T00:00:00Z`);
		if (!Number.isFinite(date) || new Date(date).toISOString().slice(0, 10) !== record.released) {
			console.error(`${file}: released must be a valid calendar date (YYYY-MM-DD)`);
			failed = true;
		}
	}
	for (const requirement of record.requires ?? []) {
		if (!ids.has(requirement) || requirement === id) {
			console.error(`${file}: ${requirement === id ? 'cannot require itself' : `requires unknown entry id "${requirement}"`}`);
			failed = true;
		}
	}

	const pluginError = pluginFirmwareError({ section, record, file });
	if (pluginError) {
		console.error(pluginError);
		failed = true;
	}
	for (const hostId of record.hosts ?? []) {
		if (!ids.has(hostId) || hostId === id) {
			console.error(`${file}: ${hostId === id ? 'cannot list itself as host' : `hosts unknown entry id "${hostId}"`}`);
			failed = true;
		}
	}
	for (const baseId of record.based_on ?? []) {
		if (!ids.has(baseId) || baseId === id) {
			console.error(`${file}: ${baseId === id ? 'cannot be based on itself' : `based_on unknown entry id "${baseId}"`}`);
			failed = true;
		}
	}
	for (const compatibleId of record.compatible ?? []) {
		if (!ids.has(compatibleId) || compatibleId === id) {
			console.error(`${file}: ${compatibleId === id ? 'cannot list itself as compatible' : `compatible unknown entry id "${compatibleId}"`}`);
			failed = true;
		}
	}
	for (const alias of record.redirect_from ?? []) {
		if (alias === id || ids.has(alias)) {
			console.error(`${file}: redirect_from "${alias}" ${alias === id ? 'cannot be the entry id' : 'collides with an existing entry id'}`);
			failed = true;
			continue;
		}
		const owner = redirectAliases.get(alias);
		if (owner) {
			console.error(`${file}: redirect_from "${alias}" already claimed by "${owner}"`);
			failed = true;
			continue;
		}
		redirectAliases.set(alias, id);
	}
	for (const versionId of Object.keys(record.compatible_versions ?? {})) {
		if (!record.compatible?.includes(versionId)) {
			console.error(`${file}: compatible_versions entry id "${versionId}" must be listed in compatible`);
			failed = true;
		}
	}
	try {
		validatePanelFx({ section, record, file }, entries);
		normalizeCompatibleFirmware({ id, record, file }, ids);
		normalizeVideos(record.videos, `${file}`);
		if (record.youtube_watch !== undefined) normalizeYoutubeWatch(record.youtube_watch, `${file}`);
	} catch (error) {
		console.error(error.message);
		failed = true;
	}
	for (const asset of media) {
		const bytes = fs.statSync(path.join(dir, asset)).size;
		if (bytes > 500 * 1024) console.warn(`warn: ${id}/${asset} is ${(bytes / 1024).toFixed(1)} KB (guideline: <= 500 KB)`);
	}
}
const sourcesPath = path.join(root, 'data', 'media-sources.json');
if (fs.existsSync(sourcesPath)) {
	const byId = new Map(entries.map((entry) => [entry.id, entry]));
	for (const [id, sources] of Object.entries(JSON.parse(fs.readFileSync(sourcesPath, 'utf8')))) {
		const entry = byId.get(id);
		if (!entry) { console.error(`media-sources.json: unknown entry "${id}"`); failed = true; continue; }
		for (const source of sources) {
			if (!entry.media.includes(source.file)) {
				console.error(`media-sources.json: orphan media ${id}/${source.file}`);
				failed = true;
			}
		}
	}
}
if (failed) { console.error(`Validation failed (${entries.length} entries checked).`); process.exit(1); }
console.log(`Validated ${entries.length} catalog entries.`);