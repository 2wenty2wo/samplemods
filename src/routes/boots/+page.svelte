<script>
	import { afterNavigate } from '$app/navigation';
	import { base } from '$app/paths';
	import CheckIcon from '$lib/CheckIcon.svelte';
	import SeoHead from '$lib/SeoHead.svelte';
	import { absoluteUrl, defaultShareImage } from '$lib/seo.js';
	import { SITE_NAME } from '$lib/site.js';
	import {
		firmwareFilterGlow,
		firmwareFromParam,
		initials,
		sectionGlow,
		sectionSingularLabel
	} from '$lib/categories.js';
	import { filterBootsMatrix } from '$lib/boots-matrix.js';
	import { assetUrl } from '$lib/media.js';

	let { data } = $props();
	const matrix = $derived(data.matrix);

	/** Prerender serves the ALL view; ?fw= syncs after hydrate (same pattern as homepage). */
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
		if (fw === '1.4') {
			return 'Showing explicit 1.4 compatibility records. Blank = not yet recorded.';
		}
		if (fw === '1.3') {
			return 'Showing explicit 1.3 compatibility records. Blank = not yet recorded.';
		}
		return `1.3 / 1.4 shown only where explicitly scoped (${matrix.stats.scopedCells} cells). Plain ✓ = listed compatible without per-firmware split.`;
	});
</script>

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
					<dd class="stat-launchers">{matrix.stats.launchers}</dd>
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
		<div class="filter-group">
			<span class="silk-label">Firmware view</span>
			<div class="hw-buttons" role="group" aria-label="Firmware">
				<button
					type="button"
					class="hw-btn"
					style="--btn-lit: #FF8A1E"
					aria-pressed={fw === ''}
					onclick={() => setFw('')}
				>
					All <span class="btn-count">{matrix.stats.entries}</span>
				</button>
				<button
					type="button"
					class="hw-btn"
					style="--btn-lit: {firmwareFilterGlow('1.3')}"
					aria-pressed={fw === '1.3'}
					onclick={() => setFw('1.3')}
				>
					1.3 <span class="btn-count">{matrix.stats.fw13}</span>
				</button>
				<button
					type="button"
					class="hw-btn"
					style="--btn-lit: {firmwareFilterGlow('1.4')}"
					aria-pressed={fw === '1.4'}
					onclick={() => setFw('1.4')}
				>
					1.4 <span class="btn-count">{matrix.stats.fw14}</span>
				</button>
			</div>
		</div>
		<p class="filter-hint">{hint}</p>
	</section>

	<!-- Desktop: hairline table -->
	<div class="matrix-desktop" role="region" aria-label="Compatibility matrix">
		<table class="boots-table">
			<thead>
				<tr>
					<th scope="col" class="col-entry">Entry · {filtered.rows.length}</th>
					{#each matrix.columns as col (col.id)}
						{@const media = thumb(col)}
						<th
							scope="col"
							class="col-launcher"
							class:is-archived={col.archived}
							class:is-dimmed={dimmed.has(col.id)}
						>
							<a href="{base}{col.path}" class="launcher-head">
								<span class="launcher-thumb" aria-hidden="true">
									{#if media.src}
										<img
											src={media.src}
											alt=""
											width="36"
											height="36"
											class:is-logo={media.kind === 'logo'}
											loading="lazy"
										/>
									{:else}
										<span class="launcher-initials">{initials(col.name)}</span>
									{/if}
								</span>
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
					{@const media = thumb(row)}
					<tr>
						<th scope="row" class="row-entry">
							<a href="{base}{row.path}" class="entry-link">
								<span class="entry-thumb" aria-hidden="true">
									{#if media.src}
										<img
											src={media.src}
											alt=""
											width="40"
											height="30"
											class:is-logo={media.kind === 'logo'}
											loading="lazy"
										/>
									{:else}
										<span class="entry-initials">{initials(row.name)}</span>
									{/if}
								</span>
								<span class="entry-text">
									<span class="entry-name">{row.name}</span>
									<span
										class="chip chip-category"
										style="--pad-glow: {sectionGlow(row.section)}"
										>{sectionSingularLabel(row.section)}</span
									>
								</span>
							</a>
						</th>
						{#each matrix.columns as col (col.id)}
							{@const cell = row.cells[col.id]}
							<td
								class="cell"
								class:is-hit={Boolean(cell)}
								class:is-archived={col.archived}
								class:is-dimmed={dimmed.has(col.id)}
							>
								{#if cell}
									{@const badges = cellBadges(cell, fw)}
									<span class="cell-inner">
										{#if badges.length}
											{#each badges as badge}
												<span class="fw-badge"
													>{#if !fw}<span class="fw-tag">{badge.fw}:</span
													>{/if}
													{badge.version}</span
												>
											{/each}
										{:else if cell.plainVersion}
											<span class="plain-ok"><CheckIcon />{cell.plainVersion}</span>
										{:else}
											<span class="plain-ok" title="Compatible"
												><CheckIcon /><span class="sr-only">Works</span></span
											>
										{/if}
									</span>
								{:else}
									<span class="cell-blank" aria-label="Not recorded">—</span>
								{/if}
							</td>
						{/each}
					</tr>
				{/each}
			</tbody>
		</table>
		{#if filtered.rows.length === 0}
			<p class="empty">No entries have an explicit {fw} compatibility record yet.</p>
		{/if}
	</div>

	<!-- Mobile: stacked cards, 2×2 launcher grid -->
	<ul class="matrix-mobile">
		{#each filtered.rows as row (row.id)}
			{@const media = thumb(row)}
			<li class="mobile-card">
				<a href="{base}{row.path}" class="mobile-head">
					<span class="entry-thumb" aria-hidden="true">
						{#if media.src}
							<img
								src={media.src}
								alt=""
								width="44"
								height="33"
								class:is-logo={media.kind === 'logo'}
								loading="lazy"
							/>
						{:else}
							<span class="entry-initials">{initials(row.name)}</span>
						{/if}
					</span>
					<span class="entry-text">
						<span class="entry-name">{row.name}</span>
						<span
							class="chip chip-category"
							style="--pad-glow: {sectionGlow(row.section)}"
							>{sectionSingularLabel(row.section)}</span
						>
					</span>
				</a>
				<div class="mobile-grid">
					{#each matrix.columns as col (col.id)}
						{@const cell = row.cells[col.id]}
						{@const badges = cell ? cellBadges(cell, fw) : []}
						<a
							href="{base}{col.path}"
							class="mobile-cell"
							class:is-hit={Boolean(cell)}
							class:is-archived={col.archived}
							class:is-dimmed={dimmed.has(col.id)}
						>
							<span class="mobile-launcher">
								{col.short_label}{#if col.archived}
									<span class="arch-tag">Arch.</span>{/if}
							</span>
							{#if cell}
								{#if badges.length}
									{#each badges as badge}
										<span class="fw-badge"
											>{#if !fw}<span class="fw-tag">{badge.fw}:</span>{/if}
											{badge.version}</span
										>
									{/each}
								{:else if cell.plainVersion}
									<span class="plain-ok"><CheckIcon />{cell.plainVersion}</span>
								{:else}
									<span class="plain-ok"><CheckIcon />Works</span>
								{/if}
							{:else}
								<span class="cell-blank">—</span>
							{/if}
						</a>
					{/each}
				</div>
			</li>
		{/each}
	</ul>
	{#if filtered.rows.length === 0}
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
		color: var(--mpc-screen-text);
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
	.stat-launchers {
		color: var(--mpc-screen-text);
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
		gap: 0.75rem 1.25rem;
		margin-bottom: 1rem;
		padding: 0.85rem 1rem;
		border: 1px solid var(--mpc-body-recess);
		border-radius: var(--radius);
		background: color-mix(in srgb, var(--mpc-body-mid) 55%, transparent);
	}

	.filter-group {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.55rem 0.85rem;
	}

	.filter-hint {
		margin: 0;
		flex: 1 1 14rem;
		font-size: 0.78rem;
		color: var(--mpc-silkscreen-muted);
	}

	.matrix-desktop {
		overflow-x: auto;
		border: 1px solid #b8b3ac;
		border-radius: var(--radius);
		background: color-mix(in srgb, var(--mpc-body-light) 88%, white);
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

	.boots-table th:last-child,
	.boots-table td:last-child {
		border-right: none;
	}

	.boots-table thead th {
		background: color-mix(in srgb, var(--mpc-body-mid) 70%, white);
		font-weight: 700;
		text-align: left;
	}

	.col-entry {
		min-width: 11rem;
		position: sticky;
		left: 0;
		z-index: 1;
		background: color-mix(in srgb, var(--mpc-body-mid) 70%, white);
		box-shadow: 1px 0 0 #b8b3ac;
	}

	.col-launcher {
		min-width: 7.5rem;
		text-align: center;
	}

	.col-launcher.is-archived,
	.cell.is-archived {
		background: color-mix(in srgb, var(--mpc-body-recess) 28%, transparent);
	}

	.col-launcher.is-dimmed,
	.cell.is-dimmed {
		opacity: 0.38;
	}

	.launcher-head {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.3rem;
		text-decoration: none;
		color: inherit;
		text-align: center;
	}

	.launcher-head:hover .launcher-name {
		text-decoration: underline;
	}

	.launcher-thumb,
	.entry-thumb {
		display: grid;
		place-items: center;
		overflow: hidden;
		background: var(--mpc-bezel-black);
		border-radius: 3px;
		flex-shrink: 0;
	}

	.launcher-thumb {
		width: 36px;
		height: 36px;
	}

	.launcher-thumb img,
	.entry-thumb img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.launcher-thumb img.is-logo,
	.entry-thumb img.is-logo {
		object-fit: contain;
		padding: 3px;
		background: #111;
	}

	.launcher-initials,
	.entry-initials {
		font-size: 0.65rem;
		font-weight: 700;
		color: var(--mpc-screen-text);
	}

	.launcher-name {
		font-weight: 700;
		font-size: 0.78rem;
		line-height: 1.2;
	}

	.launcher-fw {
		font-size: 0.68rem;
		color: var(--mpc-silkscreen-muted);
		font-weight: 600;
	}

	.row-entry {
		position: sticky;
		left: 0;
		z-index: 1;
		background: color-mix(in srgb, var(--mpc-body-light) 88%, white);
		box-shadow: 1px 0 0 #b8b3ac;
		text-align: left;
		font-weight: 600;
	}

	.entry-link,
	.mobile-head {
		display: flex;
		align-items: center;
		gap: 0.65rem;
		text-decoration: none;
		color: inherit;
		min-width: 0;
	}

	.entry-link:hover .entry-name,
	.mobile-head:hover .entry-name {
		text-decoration: underline;
	}

	.entry-thumb {
		width: 40px;
		height: 30px;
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

	.cell.is-hit {
		background: color-mix(in srgb, #c8f526 18%, white);
	}

	.cell-inner {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.25rem;
	}

	.fw-badge {
		display: inline-block;
		max-width: 11rem;
		padding: 0.18rem 0.4rem;
		border-radius: 999px;
		background: color-mix(in srgb, #c8f526 42%, white);
		color: #1b3a12;
		font-size: 0.72rem;
		font-weight: 650;
		line-height: 1.25;
		overflow-wrap: anywhere;
	}

	.fw-tag {
		opacity: 0.75;
		margin-right: 0.15rem;
	}

	.plain-ok {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.1rem;
		color: #1f6b28;
		font-weight: 650;
		font-size: 0.78rem;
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
		gap: 0.25rem;
		min-height: 3.6rem;
		padding: 0.45rem 0.5rem;
		border-radius: 4px;
		border: 1px solid #b8b3ac;
		background: color-mix(in srgb, var(--mpc-body-recess) 22%, white);
		text-decoration: none;
		color: inherit;
		font-size: 0.72rem;
	}

	.mobile-cell.is-hit {
		background: color-mix(in srgb, #c8f526 22%, white);
		border-color: color-mix(in srgb, #c8f526 45%, #b8b3ac);
	}

	.mobile-cell.is-dimmed {
		opacity: 0.4;
	}

	.mobile-launcher {
		font-size: 0.62rem;
		font-weight: 800;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: var(--mpc-silkscreen-muted);
	}

	.arch-tag {
		margin-left: 0.25rem;
		font-weight: 700;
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

		.page-screen-box {
			align-items: stretch;
		}

		.hero-stats {
			width: 100%;
			grid-template-columns: repeat(3, 1fr);
		}
	}
</style>
