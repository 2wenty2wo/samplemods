import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { packageKey } from './downloads.js';

const inspectionLimit = 24 * 1024 * 1024;
const repairLimit = 8 * 1024 * 1024;
const inspectorVersion = 3;

export async function downloadZip(url, fetcher, repair = true) {
	const limit = repair ? repairLimit : inspectionLimit;
	const signal = AbortSignal.timeout(20000);
	let response = await fetcher(url, { signal, credentials: 'omit', redirect: 'manual' });
	if (response.status === 302) {
		const target = new URL(response.headers.get('location'));
		if (target.username || target.password || target.origin !== 'https://release-assets.githubusercontent.com') throw new Error('redirect');
		response = await fetcher(target, { signal, credentials: 'omit', redirect: 'error' });
	}
	if (!response.ok || Number(response.headers.get('content-length')) > limit) throw new Error('download');
	// One allocation even for fragmented streams or a missing Content-Length.
	const buffer = Buffer.alloc(limit);
	let bytes = 0;
	for await (const part of response.body) {
		if (bytes + part.length > limit) throw new Error('size');
		buffer.set(part, bytes);
		bytes += part.length;
	}
	return buffer.subarray(0, bytes);
}

export async function readZip(url, fetcher = fetch, repair = false) {
	const input = await downloadZip(url, fetcher, repair);
	const script = fileURLToPath(new URL('./inspect-plugin.py', import.meta.url));
	const args = ['-I', script];
	if (repair) args.push('--repair');
	const result = spawnSync('python3', args, { input, timeout: 5000, maxBuffer: 256 * 1024, env: { PATH: process.env.PATH } });
	if (result.error) throw result.error;
	if (result.status === 65) return null; // Invalid package, not a failed inspector.
	if (result.status !== 0) throw new Error('inspector failed');
	return JSON.parse(result.stdout);
}

function changes(baseline, current) {
	const old = [baseline].flat().find(plugin => plugin?.name === current.name);
	const result = [];
	if (!old) return result;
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
	const zips = release.assets?.filter(a => /\.zip$/i.test(a.name)) ?? [];
	const assets = zips.filter(a => /^[\w.-]+-mpc(?:-sample|-sdk)?\.zip$/i.test(a.name));
	if (assets.length > 1) return;
	if (!assets.length && (zips.length !== 1 || !/^[a-z0-9][\w.-]*\.zip$/i.test(zips[0].name)
		|| !/\bMPC Sample effects\b/i.test(release.body))) return;
	const asset = assets[0] ?? zips[0];
	const url = `https://github.com/${record.repo}/releases/download/${release.tag_name}/${asset.name}`;
	if (asset.state !== 'uploaded' || asset.size <= 0 || asset.size > inspectionLimit || asset.browser_download_url !== url) return;
	return { url, multiOnly: !assets.length, fingerprint: asset.digest || `${asset.id}:${asset.updated_at}` };
}

// A rename can change eligibility without changing the asset digest.
function cachedResult(pkg, result, fingerprint) {
	if (result?.fingerprint !== fingerprint) return;
	if (!result.controls && result.inspectorVersion !== inspectorVersion) return;
	if (result.multiOnly && !pkg.multiOnly) return;
	if (pkg.multiOnly && result.controls && !Array.isArray(result.controls)) {
		return { fingerprint: result.fingerprint, controls: null, inspectorVersion, hiddenSingle: true, baseline: result.controls };
	}
	if (!pkg.multiOnly && result.hiddenSingle) return { fingerprint: result.fingerprint, controls: result.baseline };
	return result;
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
			const cached = cachedResult(pkg, old, fingerprint);
			if (cached) {
				(results[id] ??= {})[key] = cached;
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
			const loaded = await load(pkg.url);
			const single = loaded && !Array.isArray(loaded);
			const invalidBundle = Array.isArray(loaded) && (loaded.length < 2 || loaded.length > 32);
			const controls = invalidBundle || (single && pkg.multiOnly) ? null : loaded;
			if (controls) {
				for (const plugin of [controls].flat()) plugin.changes = changes(pending.baseline, plugin);
			} else console.warn(`::warning::${id}: invalid ZIP or missing plugin controls (${key})`);
			const result = { fingerprint, controls };
			if (!controls) {
				if (single) result.multiOnly = true;
				result.inspectorVersion = inspectorVersion;
				if (pending.baseline) result.baseline = pending.baseline;
			}
			results[id][key] = result;
		} catch {
			pending.attempts++;
			console.warn(`::warning::${id}: package inspection failed (${key}); will retry`);
		}
	}
}
