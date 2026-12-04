<script>
	import { afterNavigate } from '$app/navigation';
	import { base } from '$app/paths';
	import CheckIcon from '$lib/CheckIcon.svelte';
	import SeoHead from '$lib/SeoHead.svelte';
	import { absoluteUrl, defaultShareImage } from '$lib/seo.js';
	import { SITE_NAME } from '$lib/site.js';
	import {
		firmwareFromParam,
		initials,
		sectionGlow,
		sectionSingularLabel
	} from '$lib/categories.js';
	import { filterBootsMatrix } from '$lib/boots-matrix.js';
	import { assetUrl } from '$lib/media.js';

	let { data } = $props();
	const matrix = $derived(data.matrix);

	/** Prerender serves ALL; ?fw= syncs after hydrate (homepage pattern). */
	let fw = $state('');

	const filtered = $derived(filterBootsMatrix(matrix, fw));
	const dimmed = $derived(new Set(filtered.dimmedLauncherIds));

	const title = `What boots what · ${SITE_NAME}`;
	const description =
		'Which MPC Sample apps, mods, and games boot from each launcher. Blank means not yet recorded — not incompatible.';

	afterNavigate(() => {
		if (typeof window === 'undefined') return;
		fw = firmwareFromParam(new URLSearchParams(window.location.search).get('fw'));
	});

	/** @param {string} next */
	function setFw(next) {
		fw = next;
		if (typeof window === 'undefined') return;
		const url = new URL(window.location.href);
		if (!next) url.searchParams.delete('fw');
		else url.searchParams.set('fw', next);
		window.history.replaceState(window.history.state, '', url);
	}

	/** @param {{ logo?: string | null, screenshot?: string | null }} entry */
	function thumb(entry) {
		if (entry.screenshot) return { kind: 'shot', src: assetUrl(entry.screenshot) };
		if (entry.logo) return { kind: 'logo', src: assetUrl(entry.logo) };
		return { kind: 'splash', src: null };
	}

	/**
	 * @param {NonNullable<typeof matrix.rows[number]['cells'][string]>} cell
	 * @param {string} activeFw
	 */
	function cellBadges(cell, activeFw) {
		if (!activeFw) return cell.badges;
		return cell.badges.filter((b) => b.fw === activeFw);
	}

	const hint = $derived.by(() => {
		if (fw === '1.4') return 'Showing explicit 1.4 compatibility records. Blank = not yet recorded.';
		if (fw === '1.3') return 'Showing explicit 1.3 compatibility records. Blank = not yet recorded.';
		return `1.3 / 1.4 shown only where explicitly scoped (${matrix.stats.scopedCells} cells). Plain ✓ = listed compatible without per-firmware split.`;
	});
</script>

{#snippet entryThumb(entry, w, h)}
	{@const media = thumb(entry)}
	<span class="entry-thumb" aria-hidden="true">
		{#if media.src}
			<img src={media.src} alt="" width={w} height={h} class:is-logo={media.kind === 'logo'} loading="lazy" />
		{:else}
			<span class="entry-initials">{initials(entry.name)}</span>
		{/if}
	</span>
{/snippet}

{#snippet launcherThumb(entry)}
	{@const media = thumb(entry)}
	<span class="bezel-screen" style="width: 2.75rem; border-width: 2px" aria-hidden="true">
		{#if media.src}
			<img
				class="screen-img"
				class:is-logo={media.kind === 'logo'}
				src={media.src}
				alt=""
				loading="lazy"
			/>
		{:else}
			<span class="entry-initials">{initials(entry.name)}</span>
		{/if}
	</span>
{/snippet}

{#snippet cellBody(cell)}
	{#if cell}
		{@const badges = cellBadges(cell, fw)}
		<span class="cell-inner">
			{#if badges.length}
				{#each badges as badge}
					<span class="compat-chip fw-{badge.fw.replace('.', '-')}">
						{#if !fw}<span class="fw-tag">{badge.fw}:</span>{/if}{badge.version}
					</span>
				{/each}
			{:else if cell.plainVersion}
				<span class="plain-ok"><CheckIcon />{cell.plainVersion}</span>
			{:else}
				<span class="plain-ok" title="Compatible"><CheckIcon /><span class="sr-only">Works</span></span>
			{/if}
		</span>
	{:else}
		<span class="cell-blank" aria-label="Not recorded">—</span>
	{/if}
{/snippet}

<SeoHead {title} {description} url={absoluteUrl('/boots/', base)} image={defaultShareImage(base)} />

<section class="page-hero-band">
	<div class="page-hero-inner">
		<a class="back-link" href="{base}/">← All entries</a>
		<div class="page-screen-box">
			<div class="hero-copy">
				<p class="page-kicker">LAUNCHER COMPATIBILITY</p>
				<h1 class="page-title">What boots what</h1>
				<p class="page-lead">{description}</p>
			</div>
			<dl class="hero-stats" aria-label="Matrix totals">
				<div>
					<dt>Entries</dt>
					<dd class="stat-entries">{matrix.stats.entries}</dd>
				</div>
				<div>
					<dt>Launchers</dt>
					<dd>{matrix.stats.launchers}</dd>
				</div>
				<div>
					<dt>Links</dt>
					<dd class="stat-links">{matrix.stats.links}</dd>
				</div>
			</dl>
		</div>
	</div>
</section>

<div class="wrap boots-wrap">
	<section class="filter-bar" aria-label="Firmware view">
		<span class="silk-label">Firmware view</span>
		<div class="fw-seg" role="group" aria-label="Firmware">
			<button type="button" class:is-on={fw === ''} aria-pressed={fw === ''} onclick={() => setFw('')}
				>All · {matrix.stats.entries}</button
			>
			<button
				type="button"
				class:is-on={fw === '1.3'}
				aria-pressed={fw === '1.3'}
				onclick={() => setFw('1.3')}>1.3 · {matrix.stats.fw13}</button
			>
			<button
				type="button"
				class:is-on={fw === '1.4'}
				aria-pressed={fw === '1.4'}
				onclick={() => setFw('1.4')}>1.4 · {matrix.stats.fw14}</button
			>
		</div>
		<p class="filter-hint">{hint}</p>
	</section>

	<div class="matrix-desktop" role="region" aria-label="Compatibility matrix">
		<table class="boots-table">
			<thead>
				<tr>
					<th scope="col" class="col-entry">Entry · {filtered.rows.length}</th>
					{#each matrix.columns as col (col.id)}
						<th
							scope="col"
							class="col-launcher"
							class:is-archived={col.archived}
							class:is-dimmed={dimmed.has(col.id)}
						>
							<a href="{base}{col.path}" class="launcher-head">
								{@render launcherThumb(col)}
								<span class="launcher-name">{col.name}</span>
								{#if col.firmware_label}
									<span class="launcher-fw">{col.firmware_label}</span>
								{/if}
							</a>
						</th>
					{/each}
				</tr>
			</thead>
			<tbody>
				{#each filtered.rows as row (row.id)}
					<tr>
						<th scope="row" class="row-entry">
							<a href="{base}{row.path}" class="entry-link">
								{@render entryThumb(row, 40, 30)}
								<span class="entry-text">
									<span class="entry-name">{row.name}</span>
									<span class="chip chip-category" style="--pad-glow: {sectionGlow(row.section)}"
										>{sectionSingularLabel(row.section)}</span
									>
								</span>
							</a>
						</th>
						{#each matrix.columns as col (col.id)}
							<td
								class="cell"
								class:is-archived={col.archived}
								class:is-dimmed={dimmed.has(col.id)}
							>
								{@render cellBody(row.cells[col.id])}
							</td>
						{/each}
					</tr>
				{/each}
			</tbody>
		</table>
		{#if !filtered.rows.length}
			<p class="empty">No entries have an explicit {fw} compatibility record yet.</p>
		{/if}
	</div>

	<ul class="matrix-mobile">
		{#each filtered.rows as row (row.id)}
			<li class="mobile-card">
				<a href="{base}{row.path}" class="entry-link mobile-head">
					{@render entryThumb(row, 44, 33)}
					<span class="entry-text">
						<span class="entry-name">{row.name}</span>
						<span class="chip chip-category" style="--pad-glow: {sectionGlow(row.section)}"
							>{sectionSingularLabel(row.section)}</span
						>
					</span>
				</a>
				<div class="mobile-grid">
					{#each matrix.columns as col (col.id)}
						<a
							href="{base}{col.path}"
							class="mobile-cell"
							class:is-hit={Boolean(row.cells[col.id])}
							class:is-dimmed={dimmed.has(col.id)}
						>
							<span class="mobile-launcher">
								{col.name}
								{#if col.archived}
									<span class="badge-status archived">Archived</span>
								{/if}
							</span>
							{@render cellBody(row.cells[col.id])}
						</a>
					{/each}
				</div>
			</li>
		{/each}
	</ul>
	{#if !filtered.rows.length}
		<p class="empty mobile-empty">No entries have an explicit {fw} compatibility record yet.</p>
	{/if}
</div>

<style>
	.page-hero-band {
		background: var(--mpc-bezel-black);
		color: var(--mpc-screen-text);
		border-bottom: 4px solid var(--mpc-body-recess);
		padding: 1.15rem 0 1.5rem;
		margin-bottom: 1.25rem;
	}
	.page-hero-inner {
		width: min(1200px, 100% - 2rem);
		margin-inline: auto;
	}
	.back-link {
		display: inline-block;
		margin-bottom: 0.75rem;
		font-size: 0.76rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.09em;
		color: var(--mpc-screen-cyan);
		text-decoration: none;
	}
	.page-screen-box {
		display: flex;
		flex-wrap: wrap;
		gap: 1.25rem 1.75rem;
		align-items: flex-end;
		justify-content: space-between;
		background: var(--mpc-screen-bg);
		border: 2px solid #252934;
		border-left: 4px solid var(--mpc-btn-blue-light);
		border-radius: 8px;
		padding: 1.25rem;
	}
	.hero-copy {
		flex: 1 1 16rem;
		min-width: 0;
	}
	.page-kicker {
		display: inline-block;
		margin: 0 0 0.7rem;
		padding: 0.2rem 0.6rem;
		border-radius: 1px;
		background: var(--mpc-screen-white);
		color: #000;
		font-family: var(--font-screen);
		font-size: 0.72rem;
		font-weight: 600;
		letter-spacing: 0.04em;
	}
	.page-title {
		margin: 0 0 0.45rem;
		font-family: var(--font-display);
		font-weight: 600;
		font-variation-settings: 'wdth' 100, 'wght' 600;
		font-size: clamp(1.5rem, 3.2vw, 2.15rem);
		color: var(--mpc-screen-white);
		letter-spacing: -0.01em;
	}
	.page-lead {
		margin: 0;
		max-width: 54ch;
		font-size: 0.95rem;
	}
	.hero-stats {
		display: grid;
		grid-template-columns: repeat(3, minmax(4.5rem, auto));
		gap: 0.55rem;
		margin: 0;
	}
	.hero-stats > div {
		background: #12141a;
		border: 1px solid #2a2e38;
		border-radius: 4px;
		padding: 0.55rem 0.7rem;
		min-width: 4.75rem;
	}
	.hero-stats dt {
		margin: 0;
		font-size: 0.62rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--mpc-screen-grey);
	}
	.hero-stats dd {
		margin: 0.15rem 0 0;
		font-family: var(--font-screen);
		font-size: 1.35rem;
		font-weight: 700;
		line-height: 1;
	}
	.stat-entries {
		color: var(--mpc-btn-orange);
	}
	.stat-links {
		color: var(--mpc-screen-cyan);
	}

	.boots-wrap {
		width: min(1200px, 100% - 2rem);
		padding-bottom: 3rem;
	}

	.filter-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.65rem 1rem;
		margin-bottom: 1rem;
	}
	.fw-seg {
		display: inline-flex;
		background: #2a2d36;
		border: 1px solid #1b1d24;
		border-radius: 6px;
		overflow: hidden;
		box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.08);
	}
	.fw-seg button {
		appearance: none;
		border: 0;
		margin: 0;
		padding: 0.48rem 0.85rem;
		background: transparent;
		color: #d8d4ce;
		font: 700 0.72rem/1.2 var(--font-sans);
		letter-spacing: 0.04em;
		text-transform: uppercase;
		cursor: pointer;
	}
	.fw-seg button + button {
		border-left: 1px solid #1b1d24;
	}
	.fw-seg button.is-on {
		background: var(--mpc-btn-orange);
		color: var(--mpc-pad-text);
	}
	.filter-hint {
		margin: 0;
		flex: 1 1 14rem;
		font-size: 0.78rem;
		color: var(--mpc-silkscreen-muted);
	}

	.matrix-desktop {
		border: 1px solid #b8b3ac;
		border-radius: var(--radius);
		background: color-mix(in srgb, var(--mpc-body-light) 88%, white);
		overflow-x: auto;
	}
	.boots-table {
		width: 100%;
		border-collapse: collapse;
		font-size: 0.82rem;
	}
	.boots-table th,
	.boots-table td {
		border-bottom: 1px solid #b8b3ac;
		border-right: 1px solid #b8b3ac;
		padding: 0.55rem 0.6rem;
		vertical-align: middle;
	}
	.boots-table :is(th, td):last-child {
		border-right: none;
	}
	.boots-table thead th {
		background: color-mix(in srgb, var(--mpc-body-mid) 70%, white);
		font-weight: 700;
		text-align: left;
	}
	.col-entry,
	.row-entry {
		position: sticky;
		left: 0;
		z-index: 1;
		min-width: 11rem;
		box-shadow: 1px 0 0 #b8b3ac;
		background: color-mix(in srgb, var(--mpc-body-mid) 70%, white);
	}
	.row-entry {
		background: color-mix(in srgb, var(--mpc-body-light) 88%, white);
		text-align: left;
		font-weight: 600;
	}
	.col-launcher {
		min-width: 7.5rem;
		text-align: center;
	}
	.col-launcher.is-archived,
	.cell.is-archived {
		background: color-mix(in srgb, var(--mpc-body-recess) 22%, transparent);
	}
	.is-dimmed {
		opacity: 0.38;
	}

	.launcher-head {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.3rem;
		text-align: center;
		text-decoration: none;
		color: inherit;
	}
	.launcher-head:hover .launcher-name {
		text-decoration: underline;
	}
	.launcher-name {
		font-weight: 700;
		font-size: 0.78rem;
		line-height: 1.2;
	}
	.launcher-fw {
		font-size: 0.68rem;
		font-weight: 600;
		color: var(--mpc-silkscreen-muted);
	}

	.entry-thumb {
		display: grid;
		place-items: center;
		width: 40px;
		height: 30px;
		overflow: hidden;
		flex-shrink: 0;
		border-radius: 3px;
		background: var(--mpc-bezel-black);
	}
	.entry-thumb img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.entry-thumb img.is-logo {
		object-fit: contain;
		padding: 3px;
		background: #111;
	}
	.entry-initials {
		font-size: 0.65rem;
		font-weight: 700;
		color: var(--mpc-screen-text);
	}
	.entry-link {
		display: flex;
		align-items: center;
		gap: 0.65rem;
		min-width: 0;
		text-decoration: none;
		color: inherit;
	}
	.entry-link:hover .entry-name {
		text-decoration: underline;
	}
	.entry-text {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.35rem 0.5rem;
		min-width: 0;
	}
	.entry-name {
		font-weight: 700;
		overflow-wrap: anywhere;
	}

	.cell {
		text-align: center;
	}
	.cell-inner {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.25rem;
	}
	/* Light green version chip + coloured LED (amber 1.3 / green 1.4), mono text */
	.compat-chip {
		display: inline-flex;
		align-items: center;
		gap: 0.32rem;
		max-width: 11rem;
		padding: 0.16rem 0.42rem;
		border-radius: 999px;
		border: 1px solid color-mix(in srgb, #2ee65a 45%, #b8b3ac);
		background: color-mix(in srgb, #c8f526 28%, white);
		color: #1b3a12;
		font-family: var(--font-mono);
		font-size: 0.7rem;
		font-weight: 650;
		line-height: 1.25;
		overflow-wrap: anywhere;
	}
	.compat-chip::before {
		content: '';
		width: 5px;
		height: 5px;
		border-radius: 50%;
		flex-shrink: 0;
		background: currentColor;
		box-shadow: 0 0 4px currentColor;
	}
	.compat-chip.fw-1-3::before {
		color: var(--mpc-screen-amber);
		background: var(--mpc-screen-amber);
	}
	.compat-chip.fw-1-4::before {
		color: var(--mpc-btn-green);
		background: var(--mpc-btn-green);
	}
	.fw-tag {
		opacity: 0.75;
	}
	.plain-ok {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.1rem;
		color: #1f6b28;
		font-family: var(--font-mono);
		font-size: 0.75rem;
		font-weight: 650;
		overflow-wrap: anywhere;
	}
	.plain-ok :global(.check-icon) {
		color: #2a9a3a;
		margin-right: 0.15em;
	}
	.cell-blank {
		color: #9a958e;
		font-weight: 600;
	}
	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip: rect(0, 0, 0, 0);
		white-space: nowrap;
		border: 0;
	}
	.empty {
		margin: 1rem;
		color: var(--mpc-silkscreen-muted);
	}

	.matrix-mobile {
		display: none;
		list-style: none;
		margin: 0;
		padding: 0;
		gap: 0.75rem;
	}
	.mobile-card {
		border: 1px solid #b8b3ac;
		border-radius: var(--radius);
		padding: 0.75rem;
		background: color-mix(in srgb, var(--mpc-body-light) 88%, white);
	}
	.mobile-head {
		margin-bottom: 0.65rem;
	}
	.mobile-head .entry-thumb {
		width: 44px;
		height: 33px;
	}
	.mobile-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.45rem;
	}
	.mobile-cell {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		min-height: 3.6rem;
		padding: 0.45rem 0.5rem;
		border: 1px solid #b8b3ac;
		border-radius: 4px;
		background: color-mix(in srgb, var(--mpc-body-recess) 18%, white);
		text-decoration: none;
		color: inherit;
		font-size: 0.72rem;
	}
	.mobile-cell.is-hit {
		border-color: color-mix(in srgb, #2ee65a 35%, #b8b3ac);
	}
	.mobile-launcher {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.3rem;
		font-size: 0.62rem;
		font-weight: 800;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: var(--mpc-silkscreen-muted);
	}
	.mobile-empty {
		display: none;
	}

	@media (max-width: 820px) {
		.matrix-desktop {
			display: none;
		}
		.matrix-mobile {
			display: grid;
		}
		.mobile-empty {
			display: block;
		}
		.hero-stats {
			width: 100%;
			grid-template-columns: repeat(3, 1fr);
		}
	}
</style>
