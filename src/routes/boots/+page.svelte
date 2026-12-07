<script>
	import { afterNavigate } from '$app/navigation';
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import CheckIcon from '$lib/CheckIcon.svelte';
	import ExternalIcon from '$lib/ExternalIcon.svelte';
	import CategoryChip from '$lib/components/CategoryChip.svelte';
	import Comments from '$lib/components/Comments.svelte';
	import RockerSwitch from '$lib/components/RockerSwitch.svelte';
	import SeoHead from '$lib/SeoHead.svelte';
	import { absoluteUrl, defaultShareImage } from '$lib/seo.js';
	import { SITE_NAME } from '$lib/site.js';
	import {
		firmwareFilterGlow,
		firmwareFromParam,
		githubBootReportIssueUrl,
		initials
	} from '$lib/categories.js';
	import { filterBootsMatrix } from '$lib/boots-matrix.js';
	import { assetUrl } from '$lib/media.js';

	let { data } = $props();
	const matrix = $derived(data.matrix);

	/** Prerender serves ALL; ?fw= syncs after hydrate (homepage pattern). */
	let fw = $state('');

	const filtered = $derived(filterBootsMatrix(matrix, fw));
	const dimmed = $derived(new Set(filtered.dimmedLauncherIds));

	const fwOptions = $derived([
		{ value: '', label: 'All', count: matrix.stats.entries, lit: 'var(--mpc-btn-orange)' },
		{
			value: '1.3',
			label: '1.3',
			count: matrix.stats.fw13,
			lit: firmwareFilterGlow('1.3')
		},
		{
			value: '1.4',
			label: '1.4',
			count: matrix.stats.fw14,
			lit: firmwareFilterGlow('1.4')
		}
	]);

	const title = `What boots what · ${SITE_NAME}`;
	const description =
		'Which MPC Sample apps, mods, and games boot from each launcher. Blank means not yet recorded — not incompatible.';
	const bootReportUrl = githubBootReportIssueUrl();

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
	 * @param {typeof matrix.rows[number]['cells'][string]} cell
	 * @param {string} activeFw
	 */
	function cellBoots(cell, activeFw) {
		if (!cell) return false;
		return !activeFw || cell.firmware.includes(activeFw);
	}
</script>

{#snippet entryThumb(entry, w)}
	{@const media = thumb(entry)}
	<span class="bezel-screen entry-thumb" style="width: {w}px; border-width: 1.5px" aria-hidden="true">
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
	{#if cell && cellBoots(cell, fw)}
		<span class="cell-ok" title={cell.titles[fw] ?? 'Boots'}>
			<CheckIcon /><span class="visually-hidden">Boots</span>
		</span>
	{:else}
		<span class="cell-blank" aria-label="Not recorded">—</span>
	{/if}
{/snippet}

<SeoHead {title} {description} url={absoluteUrl('/boots/', base)} image={defaultShareImage(base)} />

<section class="mpc-hero-band boots-hero-band" aria-label="Launcher compatibility overview">
	<div class="mpc-hero-inner">
		<div class="hero-crumb">
			<a href="{base}/">← All projects</a>
		</div>
		<div class="mpc-hero-screen boots-hero-screen">
			<div class="boots-accent-stripe" aria-hidden="true"></div>
			<div class="boots-hero-layout">
				<div class="hero-copy">
					<p class="mpc-hero-kicker">LAUNCHER COMPATIBILITY</p>
					<h1 class="mpc-hero-title">What boots what</h1>
					<p class="mpc-hero-lead">{description}</p>
					<dl class="mpc-hero-stats boots-stats" aria-label="Matrix totals">
						<div class="mpc-stat-box">
							<dt>Projects</dt>
							<dd class="stat-amber">{matrix.stats.entries}</dd>
						</div>
						<div class="mpc-stat-box">
							<dt>Launchers</dt>
							<dd class="stat-white">{matrix.stats.launchers}</dd>
						</div>
					</dl>
				</div>

				<div class="boots-mascot-slot" aria-hidden="true">
					<img
						class="boots-mascot-img"
						src="{base}/mascots/sdcard.svg"
						alt=""
						width="1476"
						height="885"
						aria-hidden="true"
						decoding="async"
					/>
				</div>
			</div>
		</div>
	</div>
</section>

<div class="wrap boots-wrap">
	<section class="filter-bar mpc-panel" aria-label="Firmware view">
		<span class="silk-label">Firmware view</span>
		<RockerSwitch
			ariaLabel="Firmware"
			options={fwOptions}
			value={fw}
			onChange={setFw}
		/>
		<a
			class="hw-btn boot-report-cta"
			href={bootReportUrl}
			target="_blank"
			rel="noopener noreferrer"
		>
			Did it boot? Tell us <ExternalIcon />
		</a>
	</section>

	<div class="matrix-desktop mpc-panel" role="region" aria-label="Compatibility matrix">
		<div class="matrix-scroll mpc-tray">
			<table class="boots-table">
				<thead>
					<tr>
						<th scope="col" class="col-entry">Project · {filtered.rows.length}</th>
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
									{@render entryThumb(row, 40)}
									<span class="entry-text">
										<span class="entry-name">{row.name}</span>
										<CategoryChip section={row.section} />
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
		</div>
		{#if !filtered.rows.length}
			<p class="empty">No projects recorded as booting on firmware {fw} yet.</p>
		{/if}
	</div>

	<ul class="matrix-mobile">
		{#each filtered.rows as row (row.id)}
			<li class="mobile-card mpc-panel">
				<a href="{base}{row.path}" class="entry-link mobile-head">
					{@render entryThumb(row, 44)}
					<span class="entry-text">
						<span class="entry-name">{row.name}</span>
						<CategoryChip section={row.section} />
					</span>
				</a>
				<div class="mobile-grid mpc-tray">
					{#each matrix.columns as col (col.id)}
						<a
							href="{base}{col.path}"
							class="mobile-cell"
							class:is-hit={cellBoots(row.cells[col.id], fw)}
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
		<p class="empty mobile-empty">No projects recorded as booting on firmware {fw} yet.</p>
	{/if}

	<Comments pathname={page.url.pathname} hint="Share boot tips, launcher setups and questions." />
</div>

<style>
	.boots-hero-band {
		position: relative;
		z-index: 2;
		padding-bottom: 1.65rem;
		margin-bottom: 1.55rem;
		overflow-x: clip;
	}

	.boots-hero-screen {
		position: relative;
		overflow: visible;
		padding: 1.45rem 1.55rem;
	}

	.boots-accent-stripe {
		position: absolute;
		top: 0;
		right: 0;
		bottom: 0;
		left: 0;
		/* Same cartoon title-card rays as the home hero, centred behind the mascot. */
		background: repeating-conic-gradient(from 0deg at calc(100% - 185px) 50%, #000 0deg 8deg, #17191f 8deg 16deg);
		border-radius: 7px;
		z-index: 1;
		pointer-events: none;
	}

	.boots-hero-layout {
		position: relative;
		z-index: 2;
		display: grid;
		grid-template-columns: minmax(0, 1fr) 300px;
		align-items: center;
		gap: 1.25rem 2rem;
	}

	.hero-copy {
		min-width: 0;
		display: grid;
		gap: 0.2rem;
		justify-items: start;
	}

	.boots-stats {
		margin-top: 0.7rem;
	}

	.boots-mascot-slot {
		position: relative;
		height: 168px;
		pointer-events: none;
		user-select: none;
	}

	.boots-mascot-img {
		position: absolute;
		right: 2px;
		top: -12px;
		height: 186px;
		width: auto;
		max-width: none;
		display: block;
		filter:
			drop-shadow(1.5px 0 0 #f6f4f0)
			drop-shadow(-1.5px 0 0 #f6f4f0)
			drop-shadow(0 1.5px 0 #f6f4f0)
			drop-shadow(0 -1.5px 0 #f6f4f0)
			drop-shadow(8px 8px 0 #090a0d);
	}

	@media (max-width: 1080px) {
		.boots-accent-stripe {
			background-image: repeating-conic-gradient(from 0deg at calc(100% - 160px) 50%, #000 0deg 8deg, #17191f 8deg 16deg);
		}

		.boots-hero-layout {
			grid-template-columns: minmax(0, 1fr) 256px;
			gap: 1rem 1.4rem;
		}

		.boots-mascot-slot {
			height: 152px;
		}

		.boots-mascot-img {
			right: 2px;
			top: -8px;
			height: 164px;
		}
	}

	.boots-wrap {
		padding-bottom: 3rem;
	}

	.boots-wrap :global(.comments-panel) {
		margin-top: 1.75rem;
	}

	.filter-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.65rem 1rem;
		padding: 0.8rem 1rem;
		margin-bottom: 1.25rem;
	}

	.boot-report-cta {
		margin-left: auto;
		font-size: 0.68rem;
		padding: 0.38rem 0.7rem;
		gap: 0.28rem;
		min-block-size: var(--target-size);
		white-space: nowrap;
	}

	@media (max-width: 640px) {
		.boots-hero-band {
			padding-bottom: 1.15rem;
			margin-bottom: 1.15rem;
		}

		.boots-hero-screen {
			padding: 0.95rem 1rem;
		}

		.boots-accent-stripe {
			background-image: repeating-conic-gradient(from 0deg at calc(100% - 60px) 18%, #000 0deg 9deg, #17191f 9deg 18deg);
		}

		.boots-hero-layout {
			grid-template-columns: minmax(0, 1fr);
			gap: 0;
		}

		.hero-copy .mpc-hero-kicker {
			font-size: 0.64rem;
			margin-bottom: 0.35rem;
		}

		.hero-copy .mpc-hero-title {
			font-size: 1.35rem;
			padding-right: 118px;
			margin-bottom: 0.5rem;
		}

		.boots-mascot-slot {
			position: absolute;
			top: -12px;
			right: -8px;
			width: 116px;
			height: 72px;
		}

		.boots-mascot-img {
			right: 2px;
			top: 0;
			height: 68px;
			filter:
				drop-shadow(1px 0 0 #f6f4f0)
				drop-shadow(-1px 0 0 #f6f4f0)
				drop-shadow(0 1px 0 #f6f4f0)
				drop-shadow(0 -1px 0 #f6f4f0)
				drop-shadow(4px 4px 0 #090a0d);
		}

		.boots-stats {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.boot-report-cta {
			margin-left: 0;
			width: 100%;
		}
	}

	@media (max-width: 380px) {
		.hero-copy .mpc-hero-kicker {
			max-width: calc(100% - 118px);
			font-size: 0.56rem;
			padding-inline: 0.4rem;
		}

		.hero-copy .mpc-hero-title {
			font-size: 1.18rem;
			margin-bottom: 0.78rem;
		}

		.boots-mascot-img {
			right: 0;
			top: 3px;
			height: 62px;
		}
	}

	.matrix-desktop {
		padding: 0.7rem;
	}
	.matrix-scroll {
		overflow-x: auto;
	}
	.boots-table {
		width: 100%;
		border-collapse: collapse;
		font-size: 0.82rem;
	}
	.boots-table th,
	.boots-table td {
		border-bottom: 1px solid rgb(27 28 32 / 0.12);
		border-right: 1px solid rgb(27 28 32 / 0.12);
		padding: 0.55rem 0.6rem;
		vertical-align: middle;
	}
	.boots-table tbody tr:last-child :is(th, td) {
		border-bottom: none;
	}
	.boots-table :is(th, td):last-child {
		border-right: none;
	}
	.boots-table thead th {
		background: color-mix(in srgb, var(--mpc-body-mid) 65%, var(--mpc-body-light));
		border-bottom: 1px solid rgb(27 28 32 / 0.18);
		font-weight: 700;
		text-align: left;
	}
	.col-entry,
	.row-entry {
		position: sticky;
		left: 0;
		z-index: 1;
		min-width: 11rem;
		box-shadow: 1px 0 0 rgb(27 28 32 / 0.14);
		background: color-mix(in srgb, var(--mpc-body-mid) 65%, var(--mpc-body-light));
	}
	.row-entry {
		background: var(--mpc-body-light);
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
		flex-shrink: 0;
		border-radius: 3px;
	}
	.entry-initials {
		font-size: 0.65rem;
		font-weight: 700;
		color: var(--mpc-screen-yellow);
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
	.cell-ok {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		color: #2a9a3a;
		font-size: 1rem;
		line-height: 1;
	}
	.cell-ok :global(.check-icon) {
		margin-right: 0;
		vertical-align: middle;
	}
	.cell-blank {
		color: #9a958e;
		font-weight: 600;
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
		gap: 0.95rem;
	}
	.mobile-card {
		padding: 0.85rem 0.9rem;
	}
	.mobile-head {
		margin-bottom: 0.65rem;
	}
	.mobile-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1px;
		background: rgb(27 28 32 / 0.14);
	}
	.mobile-cell {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.35rem;
		min-height: 3.1rem;
		padding: 0.5rem 0.45rem;
		background: var(--mpc-body-light);
		text-align: center;
		text-decoration: none;
		color: inherit;
		font-size: 0.72rem;
	}
	.mobile-cell.is-hit {
		background: color-mix(in srgb, var(--mpc-body-light) 82%, var(--mpc-screen-white));
	}
	.mobile-launcher {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: 0.25rem;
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
	}
</style>
