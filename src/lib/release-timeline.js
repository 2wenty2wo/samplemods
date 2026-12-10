/** Download filenames are not useful release titles. */
export function releaseHistoryTitle(entryName, release) {
	const name = release.name?.trim();
	return !name || name === release.tag || /\.(?:zip|7z|rar|tar(?:\.(?:gz|xz|bz2))?|tgz|img|bin|exe|dmg)$/i.test(name)
		? `${entryName} ${release.label ?? release.tag}`
		: name;
}

/** Positions use publication time, never version order; undated releases stay off the axis. */
export function releaseTimeline(releases) {
	const dated = releases.map((release) => ({ release, time: Date.parse(release.published_at ?? '') }))
		.filter((point) => Number.isFinite(point.time)).sort((a, b) => a.time - b.time);
	const first = dated[0];
	const last = dated.at(-1);
	const span = first && last ? last.time - first.time : 0;
	return {
		first: first?.release ?? null,
		last: last?.release ?? null,
		undated: releases.length - dated.length,
		points: dated.map((point) => ({
			...point.release,
			x: span ? 8 + ((point.time - first.time) / span) * 584 : 300
		}))
	};
}
