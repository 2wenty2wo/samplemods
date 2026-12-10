import mods from '$lib/data.json';
import compat from '../../../data/compat.json';
import { buildBootsMatrix } from '$lib/boots-matrix.js';

/** @type {import('./$types').PageServerLoad} */
export function load() {
	return { matrix: buildBootsMatrix(mods, compat) };
}
