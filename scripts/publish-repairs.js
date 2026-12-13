import { execFileSync } from 'node:child_process';
import { findHealth } from './catalog-health.js';

export const git = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 }).trim();

export async function publishRepairs(root, repository, api, plan, unchecked, branchFor) {
	const base = `repos/${repository}`;
	if (git(root, 'status', '--porcelain', '--', 'data')) throw Error('Refusing uncommitted catalog changes');
	const head = git(root, 'rev-parse', 'HEAD');
	const [owner] = repository.split('/');
	const readReport = async () => (await findHealth(repository, api))?.body ?? '';
	let report;
	const skip = async item => {
		report ??= await readReport();
		if (!unchecked(report, item)) return true;
		const branch = branchFor(item);
		const history = await api(`${base}/pulls?state=all&head=${owner}:${branch}&per_page=100`);
		if (history.length) return true;
		try { await api(`${base}/git/ref/heads/${branch}`); }
		catch (error) { if (error.status !== 404) throw error; return false; }
		console.warn(`::warning::Branch ${branch} exists without PR history. Inspect it manually; left untouched.`);
		return true;
	};
	const items = await plan(skip);
	let created = 0;
	for (const item of items) {
		const { tree, title, body } = item;
		if ((await api(`${base}/git/ref/heads/main`)).object.sha !== head) throw Error('main changed; retry next refresh');
		const branch = branchFor(item);
		if (!unchecked(await readReport(), item)) continue;
		const next = await api(`${base}/git/trees`, 'POST', { base_tree: git(root, 'rev-parse', 'HEAD^{tree}'), tree });
		const commit = await api(`${base}/git/commits`, 'POST', { message: title, tree: next.sha, parents: [head] });
		await api(`${base}/git/refs`, 'POST', { ref: `refs/heads/${branch}`, sha: commit.sha });
		await api(`${base}/pulls`, 'POST', { head: branch, base: 'main', title, body, draft: true });
		created++;
	}
	return created;
}
