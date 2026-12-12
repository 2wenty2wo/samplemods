import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { packageKey } from './downloads.js';

const limit = 8 * 1024 * 1024;

async function readZip(url) {
	const signal = AbortSignal.timeout(20000);
	let response = await fetch(url, { signal, redirect: 'manual' });
	if (response.status === 302) {
		const target = new URL(response.headers.get('location'));
		if (target.origin !== 'https://release-assets.githubusercontent.com') throw new Error('redirect');
		response = await fetch(target, { signal, redirect: 'error' });
	}
	if (!response.ok || Number(response.headers.get('content-length')) > limit) throw new Error('download');
	const chunks = [];
	let bytes = 0;
	for await (const part of response.body) {
		bytes += part.length;
		if (bytes > limit) throw new Error('size');
		chunks.push(part);
	}
	const script = fileURLToPath(new URL('./inspect-plugin.py', import.meta.url));
	const result = spawnSync('python3', ['-I', script], { input: Buffer.concat(chunks), timeout: 5000, maxBuffer: 65536, env: { PATH: process.env.PATH } });
	if (result.error) throw result.error;
	if (result.status === 65) return null; // Invalid package, not a failed inspector.
	if (result.status !== 0) throw new Error('inspector failed');
	return JSON.parse(result.stdout);
}

function changes(old, current) {
	const result = [];
	if (!old || old.name !== current.name) return result;
	for (const [bank, label] of [['knobs', 'Normal'], ['shiftKnobs', 'Shift']]) {
		for (let i = 0; i < Math.max(old[bank].length, current[bank].length); i++) {
			const from = old[bank][i] ?? '—';
			const to = current[bank][i] ?? '—';
			if (from !== to) result.push(`${label} ${i + 1}: ${from} → ${to}`);
		}
	}
	return result;
}

function candidates(record, packages, release) {
	if (record.downloads) return record.downloads.filter(row => !row.url).map(row => {
		const key = packageKey(row);
		return [key, packages[key]];
	});
	if (record.release_prefix) return [];
	return [['latest', latestPackage(record, release)]];
}

function latestPackage(record, release) {
	if (!release || release.draft || release.prerelease) return;
	const assets = release.assets?.filter(a => /^[\w.-]+-mpc(?:-sample|-sdk)?\.zip$/i.test(a.name)) ?? [];
	if (assets.length !== 1) return;
	const [asset] = assets;
	const url = `https://github.com/${record.repo}/releases/download/${release.tag_name}/${asset.name}`;
	if (asset.state !== 'uploaded' || asset.size <= 0 || asset.size > limit || asset.browser_download_url !== url) return;
	return { url, fingerprint: asset.digest || `${asset.id}:${asset.updated_at}` };
}

export async function inspectControls(entries, packages, release, previous, budget, load = readZip) {
	const results = {};
	const queue = budget.queue ?? [];
	for (const { id, section, record } of entries) {
		if (section !== 'knob-fx' || record.status === 'removed') continue;
		for (const [key, pkg] of candidates(record, packages, release)) {
			const old = previous?.[id]?.[key];
			if (!pkg || pkg.held) {
				if (old) (results[id] ??= {})[key] = old.controls ? { baseline: old.controls } : old;
				continue;
			}
			const fingerprint = pkg.fingerprint || pkg.url;
			if (old?.fingerprint === fingerprint) {
				(results[id] ??= {})[key] = old;
				continue;
			}
			const baseline = old?.controls ?? old?.baseline;
			const pending = { attempts: old?.attempts ?? 0 };
			if (baseline) pending.baseline = baseline;
			(results[id] ??= {})[key] = pending;
			queue.push({ id, key, pkg, fingerprint, pending, results, load });
		}
	}
	if (!budget.queue) await runInspections(budget, queue);
	return results;
}

// Rank across repositories so repeated failures cannot monopolize the budget.
export async function runInspections(budget, queue = budget.queue) {
	queue.sort((a, b) => a.pending.attempts - b.pending.attempts);
	for (const { id, key, pkg, fingerprint, pending, results, load } of queue) {
		if (budget.left <= 0) break;
		budget.left--;
		try {
			const controls = await load(pkg.url);
			if (controls) controls.changes = changes(pending.baseline, controls);
			else console.warn(`::warning::${id}: invalid ZIP or missing plugin controls (${key})`);
			const result = { fingerprint, controls };
			if (!controls && pending.baseline) result.baseline = pending.baseline;
			results[id][key] = result;
		} catch {
			pending.attempts++;
			console.warn(`::warning::${id}: package inspection failed (${key}); will retry`);
		}
	}
}
