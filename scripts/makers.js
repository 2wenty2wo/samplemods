import fs from 'node:fs';
import path from 'node:path';
import * as yaml from 'js-yaml';
import Ajv2020 from 'ajv/dist/2020.js';
import { makerId } from '../src/lib/makers.js';
import { canonicalRepo } from './release-history.js';
import { entryPath } from '../src/lib/categories.js';
import { releaseDisplayLabel } from '../src/lib/release-label.js';

export function makerNames(entries) {
	const names = new Map();
	for (const entry of entries) {
		const name = entry.author ?? entry.record.author;
		const id = makerId(name);
		if (!id || (names.has(id) && names.get(id) !== name)) {
			throw new Error(`Maker id collision: ${JSON.stringify(name)} and ${JSON.stringify(names.get(id))}`);
		}
		names.set(id, name);
	}
	return names;
}

export function readMakerProfiles(dataDir, entries) {
	const names = makerNames(entries);
	const profiles = {};
	const directory = path.join(dataDir, 'makers');
	if (!fs.existsSync(directory)) return profiles;
	const schema = yaml.load(fs.readFileSync(new URL('../schema/maker.yaml', import.meta.url), 'utf8'));
	const validate = new Ajv2020({ allErrors: true, strict: false }).compile(schema);
	for (const file of fs.readdirSync(directory, { withFileTypes: true })) {
		const id = file.name.replace(/\.yaml$/, '');
		if (!file.isFile() || !file.name.endsWith('.yaml') || !names.has(id)) throw new Error(`data/makers/${file.name}: expected an existing maker id and .yaml filename`);
		const profile = yaml.load(fs.readFileSync(path.join(directory, file.name), 'utf8'));
		if (!validate(profile)) throw new Error(`data/makers/${file.name}: ${JSON.stringify(validate.errors)}`);
		for (const link of Object.values(profile.links ?? {})) {
			try { const url = new URL(link); if (!url.hostname || url.username || url.password) throw new Error(); }
			catch { throw new Error(`data/makers/${file.name}: invalid profile link ${JSON.stringify(link)}`); }
		}
		profiles[id] = profile;
	}
	return profiles;
}

export function buildMakers(entries, history, profiles = {}, entryDetails = {}) {
	return [...makerNames(entries)].map(([id, name]) => {
		const projects = entries.filter((entry) => entry.author === name);
		const repos = new Map(projects.filter((entry) => entry.repo).map((entry) => [canonicalRepo(entry.repo), entry]));
		const owner = projects.map((entry) => entry.repo?.split('/')[0]).find((candidate) => candidate?.toLowerCase() === name.toLowerCase());
		const website = projects.find((entry) => entry.author_url)?.author_url;
		const links = { ...(owner ? { github: `https://github.com/${owner}` } : {}), ...(website ? { website } : {}), ...profiles[id]?.links };
		const knownStars = [...repos.values()].filter((entry) => entry.stars != null);
		const recorded = new Map(history.releases.filter((release) => repos.has(release.repo)).map((release) => [release.key, release]));
		// Non-GitHub projects already have curated/watch releases in the detail cache.
		for (const project of projects.filter((entry) => !entry.repo)) {
			for (const release of entryDetails[project.id]?.releases ?? []) {
				const key = `entry:${project.id}:${release.tag}`;
				recorded.set(key, { ...release, key, repo: null, entryId: project.id });
			}
		}
		const releases = [...recorded.values()].flatMap((release) => {
			const candidates = projects.filter((entry) => release.repo
				? entry.repo && canonicalRepo(entry.repo) === release.repo
				: entry.id === release.entryId);
			// A shared repository's more specific prefix wins; count each tag only once.
			const project = candidates.filter((entry) => !entry.release_prefix || release.tag.startsWith(entry.release_prefix))
				.sort((a, b) => (b.release_prefix?.length ?? 0) - (a.release_prefix?.length ?? 0))[0];
			if (!project) return [];
			return {
				...release, author: name, entryId: project.id, entryName: project.name, entryPath: entryPath(project),
				section: project.section, status: project.status ?? null,
				...((project.repo_unavailable || project.status === 'removed') && project.repo && { html_url: null }),
				label: releaseDisplayLabel(release.tag, release.name, project.release_firmware),
				thumb: project.screenshots?.length ? { kind: 'shot', src: project.screenshots[0] } : { kind: project.logo ? 'logo' : 'splash', src: project.logo ?? null },
				body_html: '', excerpt: '', truncated: false
			};
		}).sort((a, b) => (b.published_at ?? '').localeCompare(a.published_at ?? '') || a.key.localeCompare(b.key));
		return {
			id, name, bio: profiles[id]?.bio ?? null, links,
			avatar: owner ? `https://github.com/${owner}.png?size=160` : null,
			thumbs: projects.map((entry) => entry.thumbs?.[0]).filter(Boolean).slice(0, 4),
			entry_ids: projects.map((entry) => entry.id), sections: [...new Set(projects.map((entry) => entry.section))],
			entry_count: projects.length, release_count: repos.size || releases.length ? releases.length : null,
			stars: knownStars.length ? knownStars.reduce((sum, entry) => sum + entry.stars, 0) : null,
			making_since: projects.map((entry) => entry.added).filter(Boolean).sort()[0] ?? null,
			latest_release_at: releases.find((release) => release.published_at)?.published_at ?? null,
			releases
		};
	}).sort((a, b) => b.entry_count - a.entry_count || a.name.localeCompare(b.name));
}
