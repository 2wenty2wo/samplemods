<script>
	import { base } from '$app/paths';
	import SeoHead from '$lib/SeoHead.svelte';
	import SearchIcon from '$lib/SearchIcon.svelte';
	import StarIcon from '$lib/StarIcon.svelte';
	import { absoluteUrl, defaultShareImage } from '$lib/seo.js';
	import { sectionGlow, sectionSingularLabel, initials } from '$lib/categories.js';

	let { data } = $props();
	let query = $state('');
	/** @type {'projects' | 'stars' | 'releases'} */
	let sortBy = $state('projects');

	const totalProjects = $derived(data.makers.reduce((sum, maker) => sum + maker.entry_count, 0));
	const multiProjectCount = $derived(data.makers.filter((maker) => maker.entry_count > 1).length);

	/** @param {{ name: string, entry_count: number, stars: number | null, release_count: number | null }} a
	 *  @param {{ name: string, entry_count: number, stars: number | null, release_count: number | null }} b */
	function compareMakers(a, b) {
		let primary = 0;
		if (sortBy === 'stars') primary = (b.stars ?? 0) - (a.stars ?? 0);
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
	description="The makers behind the MPC Sample community catalog, ordered by number of projects."
	url={absoluteUrl('/makers/', base)}
	image={defaultShareImage(base)}
/>

<section class="page-hero-band" aria-label="Makers overview">
	<div class="hero-inner">
		<div class="hero-crumb">
			<a href="{base}/">← All entries</a>
		</div>
		<div class="maker-screen">
			<div class="hero-top">
				<div class="hero-copy">
					<p class="hero-kicker">MPC SAMPLE COMMUNITY</p>
					<h1 class="hero-title">Makers</h1>
					<p class="hero-lead">
						The people and teams behind the catalog, ordered by number of projects.
					</p>
				</div>
				<dl class="hero-stats" aria-label="Maker directory statistics">
					<div class="stat-box">
						<dt>MAKERS</dt>
						<dd class="stat-val amber">{data.makers.length}</dd>
					</div>
					<div class="stat-box">
						<dt>PROJECTS</dt>
						<dd class="stat-val white">{totalProjects}</dd>
					</div>
					<div class="stat-box">
						<dt>MULTI-PROJECT</dt>
						<dd class="stat-val cyan">{multiProjectCount}</dd>
					</div>
				</dl>
			</div>
		</div>
	</div>
</section>

<div class="wrap makers-content">
	<search class="makers-controls" aria-label="Sort and filter makers">
		<div class="controls-left">
			<span class="silk-label">Sort by</span>
			<div class="fw-seg" role="group" aria-label="Sort makers">
				<button
					type="button"
					class:is-on={sortBy === 'projects'}
					aria-pressed={sortBy === 'projects'}
					onclick={() => (sortBy = 'projects')}>Projects</button
				>
				<button
					type="button"
					class:is-on={sortBy === 'stars'}
					aria-pressed={sortBy === 'stars'}
					onclick={() => (sortBy = 'stars')}>Stars</button
				>
				<button
					type="button"
					class:is-on={sortBy === 'releases'}
					aria-pressed={sortBy === 'releases'}
					onclick={() => (sortBy = 'releases')}>Releases</button
				>
			</div>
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
		<ul class="makers-grid">
			{#each visibleMakers as maker (maker.id)}
				<li>
					<a class="maker-row" href="{base}/maker/{maker.id}/">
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
									<span
										class="chip chip-category maker-chip"
										style="--pad-glow: {sectionGlow(sec)}">{sectionSingularLabel(sec)}</span
									>
								{/each}
							</div>
						</div>
						<div class="maker-metrics">
							<span class="metric-projects"
								>{maker.entry_count} {maker.entry_count === 1 ? 'project' : 'projects'}</span
							>
							<div class="metric-badges">
								{#if maker.release_count !== null && maker.release_count > 0}
									<span class="screen-badge date metric-badge">{maker.release_count} rel</span>
								{/if}
								{#if maker.stars !== null && maker.stars > 0}
									<span class="screen-badge stars metric-badge"
										><StarIcon />{maker.stars}</span
									>
								{/if}
							</div>
						</div>
					</a>
				</li>
			{/each}
		</ul>
	{:else}
		<div class="empty-box">
			<p>No makers match "{query.trim()}".</p>
			<button type="button" class="hw-btn" onclick={() => (query = '')}>Clear search</button>
		</div>
	{/if}
</div>

<style>
	/* —— Makers Directory Hero Band —— */
	.page-hero-band {
		background: var(--mpc-bezel-black);
		color: var(--mpc-screen-text);
		border-bottom: 4px solid var(--mpc-body-recess);
		padding: 1.05rem 0 1.45rem;
		margin-bottom: 1.35rem;
	}

	.hero-inner {
		width: min(1200px, 100% - 2rem);
		margin-inline: auto;
	}

	.hero-crumb {
		margin-bottom: 0.65rem;
	}

	.hero-crumb a {
		display: inline-flex;
		align-items: center;
		min-block-size: var(--target-size, 24px);
		font-family: var(--font-sans);
		font-size: 0.74rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--mpc-screen-cyan);
		text-decoration: none;
	}

	.hero-crumb a:hover {
		text-decoration: underline;
	}

	.maker-screen {
		background: #000;
		border: 1px solid #404048;
		border-radius: 8px;
		padding: 1.25rem 1.4rem;
		box-shadow: 0 1px 0 rgb(255 255 255 / 0.06);
	}

	.hero-top {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem 1.5rem;
	}

	.hero-copy {
		max-width: 58ch;
	}

	.hero-kicker {
		display: inline-block;
		margin: 0 0 0.5rem;
		padding: 0.16rem 0.52rem;
		border-radius: 1px;
		background: var(--mpc-screen-white);
		color: #000;
		font-family: var(--font-screen);
		font-size: 0.7rem;
		font-weight: 600;
		letter-spacing: 0.04em;
	}

	.hero-title {
		margin: 0 0 0.3rem;
		font-family: var(--font-display);
		font-weight: 700;
		font-size: clamp(1.5rem, 3vw, 2.05rem);
		line-height: 1.1;
		color: var(--mpc-screen-white);
	}

	.hero-lead {
		margin: 0;
		font-size: 0.94rem;
		color: #d5d8e0;
	}

	.hero-stats {
		margin: 0;
		display: flex;
		flex-wrap: wrap;
		gap: 0.55rem;
	}

	.stat-box {
		background: #181818;
		border: 1px solid #404048;
		border-radius: 2px;
		padding: 0.44rem 0.74rem;
		min-width: 90px;
	}

	.stat-box dt {
		font-family: var(--font-screen);
		font-size: 0.7rem;
		font-weight: 500;
		color: var(--mpc-screen-grey);
		margin-bottom: 0.1rem;
	}

	.stat-box dd {
		margin: 0;
		font-family: var(--font-screen);
		font-size: 1.02rem;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
	}

	.stat-val.amber {
		color: var(--mpc-screen-amber);
	}

	.stat-val.white {
		color: var(--mpc-screen-white);
	}

	.stat-val.cyan {
		color: var(--mpc-screen-cyan);
	}

	/* —— Quiet Controls Bar (Issue 1A) —— */
	.makers-content {
		display: grid;
		gap: 0.9rem;
	}

	.makers-controls {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.65rem 1rem;
		padding: 0.7rem 0.9rem;
		background: #dcd8d3;
		border: 1px solid #b8b3ac;
		border-radius: var(--radius);
	}

	.controls-left {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem 0.7rem;
	}

	/* Same segmented control as /boots/ firmware view */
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

	.search-wrap {
		position: relative;
		display: flex;
		align-items: center;
		flex: 1 1 240px;
		max-width: 340px;
	}

	.search-wrap :global(.search-icon) {
		position: absolute;
		left: 0.68rem;
		width: 14px;
		height: 14px;
		color: var(--mpc-screen-cyan);
		pointer-events: none;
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

	/* —— Makers Directory Grid (Quiet Hairline Cards) —— */
	.makers-grid {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.65rem;
	}

	.makers-grid > li {
		min-width: 0;
	}

	.maker-row {
		display: flex;
		align-items: center;
		gap: 0.8rem;
		padding: 0.72rem 0.85rem;
		background: #efede9;
		border: 1px solid #b8b3ac;
		border-radius: 6px;
		text-decoration: none;
		color: inherit;
		height: 100%;
		transition: border-color 120ms var(--ease-out), background-color 120ms var(--ease-out);
	}

	.maker-row:hover {
		background: #f5f3ef;
		border-color: #282b34;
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

	.maker-chip {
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
		align-items: center;
		gap: 0.28rem;
	}

	.metric-badge {
		font-size: 0.64rem;
		padding: 0.08rem 0.34rem;
		line-height: 1.15;
	}

	.empty-box {
		background: #efede9;
		border: 1px solid #b8b3ac;
		border-radius: var(--radius);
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
		.hero-inner {
			width: calc(100% - 1.25rem);
		}

		.maker-screen {
			padding: 0.95rem 1rem;
		}

		.hero-stats {
			width: 100%;
			display: grid;
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}

		.stat-box {
			min-width: 0;
			padding: 0.4rem 0.55rem;
		}

		.search-wrap {
			max-width: none;
		}

		.maker-row {
			padding: 0.62rem 0.7rem;
			gap: 0.65rem;
		}

		.avatar {
			width: 40px;
			height: 40px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.maker-row {
			transition: none;
		}
	}
</style>
