<script>
	import { padSweepOnView } from '#lib/padSweep.js';
	import { fromAction } from 'svelte/attachments';
	import crownMascot from '#lib/mascots/crown.svg?raw';
	import autoAnimate from '@formkit/auto-animate';
	import { withBase, basePath } from '#lib/site-paths.js';
	import SeoHead from '#lib/SeoHead.svelte';
	import SearchIcon from '#lib/SearchIcon.svelte';
	import GithubLogo from '#lib/GithubLogo.svelte';
	import HeartIcon from '#lib/HeartIcon.svelte';
	import RockerSwitch from '#lib/components/RockerSwitch.svelte';
	import CategoryChip from '#lib/components/CategoryChip.svelte';
	import { absoluteUrl, defaultShareImage } from '#lib/seo.js';
	import { initials } from '#lib/categories.js';
	import { assetUrl } from '#lib/media.js';
	import { sumHeartCounts } from '#lib/hearts.js';
	import { hearts } from '#lib/hearts.svelte.js';

	let { data } = $props();
	let query = $state('');
	/** @type {'projects' | 'loved' | 'stars' | 'releases' | 'name'} */
	let sortBy = $state('projects');

	const baseSortOptions = [
		{ value: 'projects', label: 'Projects', lit: 'var(--mpc-btn-orange)' },
		{ value: 'stars', label: 'Stars', lit: 'var(--mpc-screen-magenta)' },
		{ value: 'releases', label: 'Releases', lit: 'var(--mpc-screen-cyan)' },
		{ value: 'name', label: 'Name', lit: 'var(--mpc-screen-yellow)' }
	];
	// "Most loved" appears only once heart counts have loaded.
	const sortOptions = $derived(
		hearts.available
			? [baseSortOptions[0], { value: 'loved', label: 'Most loved', lit: 'var(--mpc-btn-orange)' }, ...baseSortOptions.slice(1)]
			: baseSortOptions
	);
	$effect(() => {
		if (!hearts.available && sortBy === 'loved') sortBy = 'projects';
	});
	/** @param {{ entry_ids: string[] }} maker */
	const makerHearts = (maker) => sumHeartCounts(maker.entry_ids, hearts.rankCounts);


	/** @param {{ name: string, entry_ids: string[], entry_count: number, stars: number | null, release_count: number | null }} a
	 *  @param {{ name: string, entry_ids: string[], entry_count: number, stars: number | null, release_count: number | null }} b */
	function compareMakers(a, b) {
		let primary = 0;
		if (sortBy === 'name') return a.name.localeCompare(b.name, undefined, { sensitivity: 'base' });
		if (sortBy === 'loved') primary = makerHearts(b) - makerHearts(a);
		else if (sortBy === 'stars') primary = (b.stars ?? 0) - (a.stars ?? 0);
		else if (sortBy === 'releases') primary = (b.release_count ?? 0) - (a.release_count ?? 0);
		else primary = b.entry_count - a.entry_count;
		if (primary !== 0) return primary;
		return a.name.localeCompare(b.name, undefined, { sensitivity: 'base' });
	}

	const visibleMakers = $derived.by(() => {
		const q = query.trim().toLowerCase();
		const filtered = data.makers.filter((maker) => {
			if (!q) return true;
			const hay = `${maker.name} ${maker.sections.join(' ')}`.toLowerCase();
			return hay.includes(q);
		});
		return [...filtered].sort(compareMakers);
	});
</script>

<SeoHead
	title="Makers · Sample Mods"
	description="The makers behind the MPC Sample community catalog."
	url={absoluteUrl('/makers/', basePath())}
	image={defaultShareImage(basePath())}
/>

<section class="mpc-hero-band" aria-label="Makers overview">
	<div class="mpc-hero-inner">
		<div class="hero-crumb">
			<a href={withBase('/')}>← Catalog</a>
		</div>
		<div class="mpc-hero-screen makers-screen">
			<div class="makers-rays" aria-hidden="true"></div>
			<div class="makers-mascot-slot" aria-hidden="true">
				<div class="makers-mascot-img mascot" style="aspect-ratio: 1089 / 1264" {@attach padSweepOnView}>{@html crownMascot}</div>
			</div>
			<div class="mpc-hero-top">
				<div class="hero-copy">
					<p class="mpc-hero-kicker">MPC SAMPLE COMMUNITY</p>
					<h1 class="mpc-hero-title">Makers</h1>
					<p class="mpc-hero-lead">
						The people and teams behind the catalog.
					</p>
				</div>
			</div>
		</div>
	</div>
</section>

<div class="wrap makers-content">
	<search class="makers-controls mpc-panel" aria-label="Sort and filter makers">
		<div class="controls-left">
			<span class="silk-label">Sort by</span>
			<RockerSwitch bind:value={sortBy} options={sortOptions} ariaLabel="Sort makers" />
		</div>

		<div class="search-wrap">
			<label class="visually-hidden" for="maker-search">Search makers</label>
			<SearchIcon />
			<input
				id="maker-search"
				type="search"
				bind:value={query}
				placeholder="Filter makers by name or section…"
				autocomplete="off"
				autocapitalize="off"
				spellcheck="false"
			/>
			{#if query}
				<button type="button" class="search-clear" onclick={() => (query = '')}>Clear</button>
			{/if}
		</div>
	</search>

	{#if visibleMakers.length}
		<p class="results-line" role="status" aria-live="polite">
			Showing <strong>{visibleMakers.length}</strong> of {data.makers.length} makers
		</p>
		<ul class="makers-grid" {@attach fromAction(autoAnimate, () => ({ duration: 200, easing: 'ease-out' }))}>
			{#each visibleMakers as maker (maker.id)}
				<li>
					<a class="maker-row mpc-panel" href={withBase(`/maker/${maker.id}/`)}>
						{#if maker.thumbs?.length}
							<div class="maker-bg-collage" aria-hidden="true">
								<div class={['collage-track', { 'is-single': maker.thumbs.length === 1 }]}>
									{#each maker.thumbs as thumb (thumb)}
										<span class="collage-tile">
											<img
												src={assetUrl(thumb)}
												alt=""
												loading="lazy"
												decoding="async"
												aria-hidden="true"
											/>
										</span>
									{/each}
								</div>
							</div>
						{/if}
						{#if maker.avatar}
							<img
								class="avatar"
								src={maker.avatar}
								alt=""
								width="46"
								height="46"
								loading="lazy"
							/>
						{:else}
							<span class="avatar monogram" aria-hidden="true">{initials(maker.name)}</span>
						{/if}
						<div class="identity">
							<strong class="maker-name">{maker.name}</strong>
							<div class="section-chips">
								{#each maker.sections as sec (sec)}
									<CategoryChip section={sec} class="maker-chip" />
								{/each}
							</div>
						</div>
						<div class="maker-metrics">
							<span class="metric-projects"
								>{maker.entry_count} {maker.entry_count === 1 ? 'project' : 'projects'}</span
							>
							<div class="metric-badges">
								{#if maker.release_count !== null && maker.release_count > 0}
									<span class="screen-badge date metric-badge"
										>{maker.release_count} {maker.release_count === 1 ? 'release' : 'releases'}</span
									>
								{/if}
								{#if maker.stars !== null && maker.stars > 0}
									<span class="screen-badge gh-stars metric-badge" title="GitHub stars"
										><GithubLogo />{maker.stars}<span class="visually-hidden">
											GitHub {maker.stars === 1 ? 'star' : 'stars'}</span
										></span
									>
								{/if}
								{#if hearts.available}
									{const makerHearts = $derived(sumHeartCounts(maker.entry_ids, hearts.counts))}
									{#if makerHearts > 0}
										<span class="screen-badge hearts-badge metric-badge" title="Hearts"
											><HeartIcon />{makerHearts}<span class="visually-hidden">
												{makerHearts === 1 ? ' heart' : ' hearts'}</span
											></span
										>
									{/if}
								{/if}
							</div>
						</div>
					</a>
				</li>
			{/each}
		</ul>
	{:else}
		<div class="empty-box mpc-panel">
			<p>No makers match "{query.trim()}".</p>
			<button type="button" class="hw-btn" onclick={() => (query = '')}>Clear search</button>
		</div>
	{/if}
</div>

<style>
	/* Same hero style as about/submit: crown breaks out of the top, body runs under the box bottom. */
	.makers-screen {
		position: relative;
		padding-right: 290px;
	}

	.makers-screen > :not(.makers-rays, .makers-mascot-slot) {
		position: relative;
		z-index: 2;
	}

	.makers-rays {
		position: absolute;
		inset: 0;
		background: repeating-conic-gradient(from 0deg at calc(100% - 145px) 100%, #000 0deg 8deg, #17191f 8deg 16deg);
		border-radius: 7px;
		z-index: 1;
		pointer-events: none;
	}

	.makers-mascot-slot {
		position: absolute;
		z-index: 1;
		right: 10px;
		top: -40px;
		bottom: 0;
		width: 300px;
		overflow: hidden;
		pointer-events: none;
	}

	.makers-mascot-img {
		position: absolute;
		right: 22px;
		top: 0;
		height: 309px;
		width: auto;
		max-width: none;
		filter: drop-shadow(10px 10px 0 #090a0d);
	}

	/* Narrower: fit him inside the box, centred. */
	@media (max-width: 900px) {
		.makers-screen {
			padding-right: 150px;
		}

		.makers-rays {
			background-image: repeating-conic-gradient(from 0deg at calc(100% - 71px) 50%, #000 0deg 8deg, #17191f 8deg 16deg);
		}

		.makers-mascot-slot {
			right: 8px;
			top: 10px;
			bottom: 10px;
			width: 125px;
			overflow: visible;
		}

		.makers-mascot-img {
			position: static;
			width: 100%;
			height: 100%;
			object-fit: contain;
		}
	}

	@media (max-width: 720px) {
		.makers-screen {
			padding-right: 115px;
		}

		.makers-rays {
			background-image: repeating-conic-gradient(from 0deg at calc(100% - 58px) 50%, #000 0deg 9deg, #17191f 9deg 18deg);
		}

		.makers-mascot-slot {
			width: 100px;
		}

		.makers-mascot-img {
			filter: drop-shadow(5px 5px 0 #090a0d);
		}
	}

	.hero-copy {
		max-width: 58ch;
	}

	/* —— Makers Controls Bar (Hybrid MPC Chassis) —— */
	.makers-content {
		display: grid;
		gap: 1.1rem;
	}

	.makers-controls {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.65rem 1rem;
		padding: 0.85rem 1rem;
	}

	.controls-left {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem 0.7rem;
	}

	.search-wrap {
		position: relative;
		display: flex;
		align-items: center;
		flex: 1 1 240px;
		max-width: 340px;
	}

	.search-wrap input[type='search'] {
		width: 100%;
		min-height: 36px;
		font-family: var(--font-sans);
		font-size: 0.84rem;
		color: var(--mpc-screen-text);
		background: var(--mpc-screen-bg);
		border: 2px solid #282b34;
		border-radius: 5px;
		padding: 0.38rem 3.4rem 0.38rem 2rem;
		box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.8);
	}

	.search-wrap input[type='search']::placeholder {
		color: #848d9f;
	}

	.search-clear {
		position: absolute;
		right: 0.35rem;
		background: #232836;
		color: var(--mpc-screen-text);
		border: 1px solid #3a4154;
		border-radius: 4px;
		padding: 0.16rem 0.46rem;
		font-size: 0.66rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		cursor: pointer;
	}

	.results-line {
		margin: 0;
		font-family: var(--font-screen);
		font-size: 0.72rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: var(--mpc-silkscreen-muted);
	}

	.results-line strong {
		color: var(--mpc-silkscreen);
	}

	/* —— Makers Directory Grid (Hybrid MPC Chassis Rows) —— */
	.makers-grid {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.85rem;
	}

	.makers-grid > li {
		min-width: 0;
	}

	.maker-row {
		position: relative;
		overflow: hidden;
		isolation: isolate;
		display: flex;
		align-items: center;
		gap: 0.8rem;
		padding: 0.78rem 0.92rem;
		text-decoration: none;
		color: inherit;
		height: 100%;
		transition: border-color 120ms var(--ease-out), background-color 120ms var(--ease-out);
	}

	.maker-row > :not(.maker-bg-collage) {
		position: relative;
		z-index: 2;
	}

	.maker-bg-collage {
		position: absolute;
		inset: 0;
		z-index: 1;
		pointer-events: none;
		overflow: hidden;
		border-radius: inherit;
		-webkit-mask-image: linear-gradient(
			90deg,
			transparent 0%,
			transparent 24%,
			rgb(0 0 0 / 0.52) 44%,
			rgb(0 0 0 / 1) 60%,
			rgb(0 0 0 / 0.58) 80%,
			rgb(0 0 0 / 0.22) 100%
		);
		mask-image: linear-gradient(
			90deg,
			transparent 0%,
			transparent 24%,
			rgb(0 0 0 / 0.52) 44%,
			rgb(0 0 0 / 1) 60%,
			rgb(0 0 0 / 0.58) 80%,
			rgb(0 0 0 / 0.22) 100%
		);
	}

	.collage-track {
		position: absolute;
		top: -18%;
		bottom: -18%;
		right: 2%;
		width: 64%;
		display: grid;
		grid-auto-flow: column;
		grid-auto-columns: 1fr;
		gap: 3px;
		transform: rotate(-6deg);
		transform-origin: center;
		opacity: 0.3;
		filter: saturate(0.9) contrast(1.05);
	}

	.collage-track.is-single {
		width: 52%;
		right: 8%;
	}

	.collage-tile {
		position: relative;
		overflow: hidden;
		background: #14161c;
		border: 1px solid rgb(20 21 24 / 0.35);
		border-radius: 3px;
	}

	.collage-tile img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}

	.maker-row:hover {
		background: color-mix(in srgb, var(--mpc-body-mid) 72%, var(--mpc-body-light));
		border-color: var(--mpc-btn-orange);
		text-decoration: none;
	}

	.maker-row:hover .maker-name {
		text-decoration: underline;
	}

	.avatar {
		width: 46px;
		height: 46px;
		border-radius: 6px;
		border: 1.5px solid #282b34;
		background: #14161c;
		object-fit: cover;
		flex-shrink: 0;
		display: block;
	}

	.monogram {
		display: grid;
		place-items: center;
		color: var(--mpc-screen-amber);
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 0.95rem;
		line-height: 1;
	}

	.identity {
		min-width: 0;
		flex: 1;
		display: grid;
		gap: 0.28rem;
	}

	.maker-name {
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 0.95rem;
		line-height: 1.2;
		color: var(--mpc-pad-text);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.section-chips {
		display: flex;
		flex-wrap: wrap;
		gap: 0.26rem;
	}

	.section-chips :global(.maker-chip) {
		font-size: 0.6rem;
		padding: 0.05rem 0.3rem;
		border-bottom-width: 2px;
		line-height: 1.15;
	}

	.maker-metrics {
		display: grid;
		justify-items: end;
		gap: 0.25rem;
		flex-shrink: 0;
	}

	.metric-projects {
		font-family: var(--font-screen);
		font-size: 0.76rem;
		font-weight: 700;
		color: var(--mpc-pad-text);
		white-space: nowrap;
		font-variant-numeric: tabular-nums;
	}

	.metric-badges {
		display: inline-flex;
		flex-wrap: wrap;
		justify-content: flex-end;
		align-items: center;
		gap: 0.28rem;
	}

	.metric-badge {
		font-size: 0.64rem;
		padding: 0.08rem 0.34rem;
		line-height: 1.15;
	}

	.metric-badge.gh-stars {
		color: #d6dce8;
	}

	.metric-badge.gh-stars :global(svg) {
		width: 0.95em;
		height: 0.95em;
		margin-right: 0.24em;
		vertical-align: -0.1em;
	}

	.metric-badge.hearts-badge {
		color: var(--mpc-btn-orange);
		border-color: rgb(255 138 30 / 0.4);
		gap: 0.24em;
	}

	.metric-badge.hearts-badge :global(.heart-icon) {
		width: 0.92em;
		height: 0.92em;
	}

	.empty-box {
		padding: 1.4rem;
		display: grid;
		justify-items: start;
		gap: 0.65rem;
	}

	.empty-box p {
		margin: 0;
		font-size: 0.9rem;
		color: var(--mpc-silkscreen-muted);
	}

	@media (max-width: 820px) {
		.makers-grid {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 640px) {
		.search-wrap {
			max-width: none;
		}

		.controls-left {
			width: 100%;
		}

		/* Fit all sort options in one row, like the catalog FIRMWARE rocker. */
		.controls-left :global(.rocker) {
			width: 100%;
			display: grid;
			grid-auto-flow: column;
			grid-auto-columns: minmax(0, 1fr);
		}

		.controls-left :global(.rocker-btn) {
			padding: 0.32rem 0.15rem;
			font-size: 0.6rem;
			letter-spacing: 0.02em;
		}

		.maker-row {
			padding: 0.62rem 0.7rem;
			gap: 0.65rem;
		}

		.avatar {
			width: 40px;
			height: 40px;
		}

		.maker-bg-collage {
			-webkit-mask-image: linear-gradient(
				90deg,
				transparent 0%,
				transparent 22%,
				rgb(0 0 0 / 0.88) 54%,
				rgb(0 0 0 / 0.34) 80%,
				rgb(0 0 0 / 0.16) 100%
			);
			mask-image: linear-gradient(
				90deg,
				transparent 0%,
				transparent 22%,
				rgb(0 0 0 / 0.88) 54%,
				rgb(0 0 0 / 0.34) 80%,
				rgb(0 0 0 / 0.16) 100%
			);
		}

		.collage-track {
			width: 72%;
			right: 0;
			opacity: 0.22;
		}

		.collage-track.is-single {
			width: 60%;
			right: 4%;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.maker-row {
			transition: none;
		}
	}
</style>
