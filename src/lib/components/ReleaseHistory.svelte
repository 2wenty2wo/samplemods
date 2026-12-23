<script>
	import { releaseDisplayLabel } from '#lib/release-label.js';
	import { formatCatalogDate } from '#lib/format-date.js';
	import { releaseTimeline, releaseHistoryTitle } from '#lib/release-timeline.js';
	/** @typedef {import('#lib/release-timeline.js').HistoryRelease} HistoryRelease */
	/** @type {{ mod: { id: string, name: string, status?: string | null, release_firmware?: Record<string, string> }, history: HistoryRelease[] }} */
	let { mod, history } = $props();
	/** Keep raw history tags unless the release has a firmware restriction.
	 * @param {HistoryRelease} release */
	function historyTag(release) {
		return releaseDisplayLabel(release.tag, null, mod.release_firmware);
	}
	let hydrated = $state(false);
	let expanded = $state(false);
	const timeline = $derived(releaseTimeline(history));
	const listId = $derived(`release-history-${mod.id}`);
	$effect(() => { mod.id; expanded = false; });
	$effect(() => { hydrated = true; });
</script>

{#snippet releaseContents(/** @type {HistoryRelease} */ release)}
	{const title = $derived(releaseHistoryTitle(mod.name, release))}
	{const tag = $derived(historyTag(release))}
	<div class="history-identity">
		<span class={['screen-badge date history-tag', { qualified: tag !== release.tag }]} title={tag}>{tag}</span>
		<span class="history-name" {title}>{title}</span>
	</div>
	{#if formatCatalogDate(release.published_at)}
		<time datetime={release.published_at}>{formatCatalogDate(release.published_at)}</time>
	{:else}<span class="unknown-date">Date unknown</span>{/if}
{/snippet}

<div class={['release-history mpc-panel', { hydrated, 'is-expanded': expanded }]}>
	<div class="history-header">
		<h3>{history.length} known releases</h3>
		{#if hydrated}
			<button type="button" class="hw-btn history-toggle" aria-expanded={expanded} aria-controls={listId} onclick={() => expanded = !expanded}>
				{expanded ? 'Show fewer releases' : `Show all ${history.length} releases`}
			</button>
		{/if}
	</div>
	{#if timeline.points.length > 1 && timeline.first && timeline.last}
		<div class="history-axis mpc-lcd">
			<svg viewBox="0 0 600 44" preserveAspectRatio="none" role="img"
				aria-label="{timeline.points.length} dated releases from {formatCatalogDate(timeline.first.published_at)} to {formatCatalogDate(timeline.last.published_at)}">
				<line class="axis-line" x1="8" y1="22" x2="592" y2="22" />
				{#each timeline.points as point (point.tag)}
					<line class={['release-mark', { 'is-newest': point.tag === timeline.last.tag }]}
						x1={point.x} x2={point.x} y1="12" y2="32" vector-effect="non-scaling-stroke">
						<title>{historyTag(point)} · {formatCatalogDate(point.published_at)}</title>
					</line>
				{/each}
			</svg>
			<div class="axis-labels">
				<span>{formatCatalogDate(timeline.first.published_at)} <span class="axis-tag">({historyTag(timeline.first)})</span></span>
				<span class="latest-label">{formatCatalogDate(timeline.last.published_at)} <span class="axis-tag">({historyTag(timeline.last)})</span></span>
			</div>
		</div>
	{/if}
	{#if timeline.undated}
		<p class="undated-note">{timeline.undated} {timeline.undated === 1 ? 'release has' : 'releases have'} no recorded publication date.</p>
	{/if}
	<!-- Keep every row in SSR and the DOM; collapse only after hydration. -->
	<ul id={listId} class="history-list mpc-tray mpc-tray-list" aria-label="All known releases">
		{#each history as release (release.tag)}
			<li class="history-row" data-history-tag={release.tag}>
				{#if release.html_url && mod.status !== 'removed'}
					<a href={release.html_url} target="_blank" rel="noopener noreferrer">{@render releaseContents(release)}</a>
				{:else}<div class="unlinked">{@render releaseContents(release)}</div>{/if}
			</li>
		{/each}
	</ul>
</div>

<style>
	.release-history { display: grid; gap: 0.85rem; width: 100%; min-width: 0; margin-top: 0.55rem; padding: 1rem 1.15rem; border-left: 4px solid var(--pad-glow, var(--mpc-btn-orange)); }
	.history-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.6rem 0.75rem; }
	h3 { margin: 0; font: 800 1rem var(--font-display); }
	.history-toggle { font-size: 0.72rem; padding: 0.42rem 0.7rem; }
	.history-axis { padding: 0.75rem 0.85rem 0.6rem; }
	svg { display: block; width: 100%; height: 44px; }
	.axis-line { stroke: var(--mpc-btn-grey); stroke-width: 1; }
	.release-mark { stroke: var(--mpc-screen-cyan); stroke-width: 2; stroke-linecap: round; }
	.release-mark.is-newest { stroke: var(--mpc-btn-orange); stroke-width: 3; }
	.axis-labels { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 0.7rem; margin-top: 0.35rem; color: var(--mpc-screen-grey); font: 0.68rem/1.5 var(--font-mono); overflow-wrap: anywhere; }
	.axis-tag { display: block; }
	.latest-label { text-align: right; color: var(--mpc-btn-orange); }
	.undated-note { margin: 0; font-size: 0.75rem; color: var(--mpc-silkscreen-muted); }
	.history-row a, .unlinked { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 0.7rem; padding: 0.55rem 0.65rem; color: var(--mpc-silkscreen); text-decoration: none; }
	.history-row a:hover { background: rgb(27 28 32 / 0.04); }
	.history-row a:hover .history-name { text-decoration: underline; }
	.history-identity { display: flex; align-items: center; gap: 0.45rem; min-width: 0; }
	.history-tag { display: block; flex-shrink: 0; max-width: 50%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
	.history-tag.qualified { white-space: normal; overflow-wrap: anywhere; }
	.history-name { min-width: 0; font: 700 0.82rem var(--font-display); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
	time, .unknown-date { font: 0.68rem var(--font-mono); color: var(--mpc-silkscreen-muted); white-space: nowrap; }
	.release-history.hydrated:not(.is-expanded) .history-list { display: none; }
	@media (max-width: 520px) {
		.release-history { padding: 0.85rem 0.9rem; }
		h3 { font-size: 0.95rem; }
		.history-toggle { padding: 0.36rem 0.62rem; }
		.history-row a, .unlinked { gap: 0.45rem; }
	}
</style>