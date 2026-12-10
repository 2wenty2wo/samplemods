<script>
	import { afterNavigate } from '$app/navigation';
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import BootFirmwareStatus from '$lib/components/BootFirmwareStatus.svelte';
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
		'Which MPC Sample apps, mods, and games boot from each launcher on firmware 1.3 and 1.4.';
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

{#snippet cellBody(row, col, line, chip = false)}
	{@const cell = row.cells[col.id]}
	<BootFirmwareStatus
		state={cell?.states[line] ?? 'none'}
		firmware={chip ? line : undefined}
		title={cell?.titles[line] ?? `Not listed on ${line}`}
		reportUrl={githubBootReportIssueUrl(absoluteUrl(row.path, base), col.name, line, row.name)}
	/>
{/snippet}

<SeoHead {title} {description} url={absoluteUrl('/boots/', base)} image={defaultShareImage(base)} />

<section class="mpc-hero-band boots-hero-band" aria-label="Launcher compatibility overview">
	<div class="mpc-hero-inner">
		<div class="hero-crumb">
			<a href="{base}/">← Catalog</a>
		</div>
		<div class="mpc-hero-screen boots-hero-screen">
			<div class="boots-accent-stripe" aria-hidden="true"></div>
			<div class="boots-hero-layout">
				<div class="hero-copy">
					<p class="mpc-hero-kicker">LAUNCHER COMPATIBILITY</p>
					<h1 class="mpc-hero-title">What boots what</h1>
					<p class="mpc-hero-lead">{description}</p>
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

	<div class="matrix-legend" aria-label="Compatibility key">
		<span><BootFirmwareStatus state="ok" /> Boots</span>
		<span><BootFirmwareStatus state="fail" /> Didn't boot</span>
		<span><BootFirmwareStatus state="unknown" /> Not confirmed</span>
		<span><BootFirmwareStatus state="none" /> Not listed</span>
	</div>

	<div class="matrix-desktop mpc-panel" role="region" aria-label="Compatibility matrix">
		<div class="matrix-scroll mpc-tray">
			<table class="boots-table">
				<colgroup span="1"></colgroup>
				{#each filtered.columns as col (col.id)}
					<colgroup span={col.firmware_lines.length}></colgroup>
				{/each}
				<thead>
					<tr>
						<th scope="col" rowspan="2" class="col-entry">Project · {filtered.rows.length}</th>
						{#each filtered.columns as col (col.id)}
							<th
								scope="colgroup"
								colspan={col.firmware_lines.length}
								class="col-launcher"
								class:is-archived={col.archived}
							>
								<a href="{base}{col.path}" class="launcher-head">
									{@render launcherThumb(col)}
									<span class="launcher-name">{col.name}</span>
									{#if col.archived}
										<span class="launcher-fw">Archived</span>
									{/if}
								</a>
							</th>
						{/each}
					</tr>
					<tr>
						{#each filtered.columns as col (col.id)}
							{#each col.firmware_lines as line, index (line)}
								<th scope="col" class="col-fw" class:launcher-start={index === 0}>FW {line}</th>
							{/each}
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
							{#each filtered.columns as col (col.id)}
								{#each col.firmware_lines as line, index (line)}
									<td class="cell" class:launcher-start={index === 0} class:is-archived={col.archived}>
										{@render cellBody(row, col, line)}
									</td>
								{/each}
							{/each}
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
		{#if !filtered.rows.length}
			<p class="empty">No projects listed for launchers on firmware {fw} yet.</p>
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
					{#each filtered.columns as col (col.id)}
						<div class="mobile-cell">
							<a href="{base}{col.path}" class="mobile-launcher">
								{col.name}
								{#if col.archived}
									<span class="badge-status archived">Archived</span>
								{/if}
							</a>
							<div class="mobile-firmware">
								{#each col.firmware_lines as line (line)}
									{@render cellBody(row, col, line, true)}
								{/each}
							</div>
						</div>
					{/each}
				</div>
			</li>
		{/each}
	</ul>
	{#if !filtered.rows.length}
		<p class="empty mobile-empty">No projects listed for launchers on firmware {fw} yet.</p>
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
		/* Same cartoon title-card rays as the home hero, fanning up from behind the mascot. */
		background: repeating-conic-gradient(from 0deg at calc(100% - 200px) 100%, #000 0deg 8deg, #17191f 8deg 16deg);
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

	/* Like the home hero: the mascot peeks up from behind the bottom edge and
	   his waving hand breaks out of the top. This window does the clipping. */
	.boots-mascot-slot {
		position: absolute;
		right: 0;
		top: -64px;
		bottom: -1.45rem;
		width: 500px;
		overflow: hidden;
		pointer-events: none;
		user-select: none;
	}

	.boots-mascot-img {
		position: absolute;
		right: 24px;
		top: 0;
		height: 215px;
		width: auto;
		max-width: none;
		display: block;
		filter:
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

		/* Too narrow to peek without crowding the text: sit him inside the box. */
		.boots-mascot-slot {
			position: relative;
			top: auto;
			bottom: auto;
			right: auto;
			width: auto;
			height: 152px;
			overflow: visible;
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
			background-image: repeating-conic-gradient(from 0deg at calc(100% - 64px) 37px, #000 0deg 9deg, #17191f 9deg 18deg);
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
			padding-right: 135px;
			margin-bottom: 0.5rem;
		}

		.boots-mascot-slot {
			position: absolute;
			top: -12px;
			right: -8px;
			width: 134px;
			height: 84px;
		}

		.boots-mascot-img {
			right: 2px;
			top: 0;
			height: 80px;
			filter:
				drop-shadow(4px 4px 0 #090a0d);
		}

		.boot-report-cta {
			margin-left: 0;
			width: 100%;
		}
	}

	@media (max-width: 380px) {
		.hero-copy .mpc-hero-kicker {
			max-width: calc(100% - 135px);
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
			height: 74px;
		}
	}

	.matrix-legend {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1.2rem;
		margin: 0 0 0.8rem;
		font-size: 0.78rem;
		color: var(--mpc-silkscreen-muted);
	}
	.matrix-legend > span {
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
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
		border-left: 1px solid rgb(27 28 32 / 0.2);
	}
	.boots-table .col-fw {
		text-align: center;
		font-size: 0.7rem;
		white-space: nowrap;
	}
	.boots-table .launcher-start {
		border-left: 1px solid rgb(27 28 32 / 0.2);
	}
	.col-launcher.is-archived,
	.cell.is-archived {
		background: color-mix(in srgb, var(--mpc-body-recess) 22%, transparent);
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
		min-width: 4rem;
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
		gap: 1px;
		background: rgb(27 28 32 / 0.14);
	}
	.mobile-cell {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.35rem;
		min-height: 3.1rem;
		padding: 0.5rem 0.45rem;
		background: var(--mpc-body-light);
		text-align: center;
		text-decoration: none;
		color: inherit;
		font-size: 0.72rem;
	}
	.mobile-firmware {
		display: flex;
		gap: 0.4rem;
		flex-shrink: 0;
	}
	.mobile-launcher {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: flex-start;
		gap: 0.25rem;
		min-height: 2.75rem;
		font-size: 0.72rem;
		font-weight: 800;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: var(--mpc-silkscreen-muted);
		text-align: left;
		text-decoration: none;
	}
	.mobile-launcher:hover {
		text-decoration: underline;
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
