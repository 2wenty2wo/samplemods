<script>
	import { base } from '$app/paths';
	import SeoHead from '$lib/SeoHead.svelte';
	import { absoluteUrl, defaultShareImage } from '$lib/seo.js';
	import { sectionGlow, sectionLabel, initials } from '$lib/categories.js';
	import { formatCatalogDate } from '$lib/format-date.js';
	import EntryCard from '$lib/components/EntryCard.svelte';
	import ReleaseRow from '$lib/components/ReleaseRow.svelte';
	import MakerLinks from '$lib/components/MakerLinks.svelte';

	let { data } = $props();
	const maker = $derived(data.maker);
	let section = $state('');
	let showAll = $state(false);
	/** @type {Record<string, boolean>} */
	let pixelatedUrls = $state({});

	$effect(() => {
		data.maker.id;
		section = '';
		showAll = false;
	});

	const projects = $derived(data.projects.filter((entry) => !section || entry.section === section));
	const activity = $derived(showAll ? maker.releases : maker.releases.slice(0, 5));

	/** @param {string[]} sections */
	function formatSectionList(sections) {
		const labels = sections.map(sectionLabel);
		if (labels.length <= 1) return labels[0] ?? '';
		if (labels.length === 2) return `${labels[0]} & ${labels[1]}`;
		return `${labels.slice(0, -1).join(', ')} & ${labels[labels.length - 1]}`;
	}

	const projectsSubtitle = $derived.by(() => {
		const countWord = maker.entry_count === 1 ? 'project' : 'projects';
		const prep = maker.sections.length === 1 ? 'in' : 'across';
		return `${maker.entry_count} ${countWord} ${prep} ${formatSectionList(maker.sections)}`;
	});

	/** @param {Event} event @param {string | null} src */
	function onScreenImageLoad(event, src) {
		const img = /** @type {HTMLImageElement} */ (event.currentTarget);
		if (src && img.naturalWidth > 0 && img.naturalWidth <= 400) {
			pixelatedUrls[src] = true;
		}
	}
</script>

<SeoHead
	title="{maker.name} · Makers · Sample Mods"
	description="Explore {maker.entry_count} MPC Sample {maker.entry_count === 1 ? 'project' : 'projects'} by {maker.name} and their recorded releases."
	url={absoluteUrl(`/maker/${maker.id}/`, base)}
	image={defaultShareImage(base)}
/>

<section class="page-hero-band" aria-label="Maker overview">
	<div class="hero-inner">
		<div class="hero-crumb">
			<a href="{base}/makers/">← All makers</a>
		</div>
		<div class="maker-screen">
			<div class="maker-top">
				<div class="maker-identity">
					{#if maker.avatar}
						<img class="avatar" src={maker.avatar} alt="" width="72" height="72" />
					{:else}
						<span class="avatar monogram" aria-hidden="true">{initials(maker.name)}</span>
					{/if}
					<div class="maker-text">
						<p class="maker-kicker">MPC SAMPLE MAKER</p>
						<h1 class="maker-name">{maker.name}</h1>
						{#if maker.bio}
							<p class="maker-bio">{maker.bio}</p>
						{/if}
						<MakerLinks links={maker.links} />
					</div>
				</div>

				<dl class="maker-stats" aria-label="Maker statistics">
					<div class="stat-box">
						<dt>ENTRIES</dt>
						<dd class="stat-val amber">{maker.entry_count}</dd>
					</div>
					{#if maker.release_count !== null}
						<div class="stat-box">
							<dt>RELEASES</dt>
							<dd class="stat-val cyan">{maker.release_count}</dd>
						</div>
					{/if}
					{#if maker.stars !== null}
						<div class="stat-box">
							<dt>STARS</dt>
							<dd class="stat-val white">{maker.stars}</dd>
						</div>
					{/if}
					{#if maker.making_since}
						<div
							class="stat-box"
							title="Date this maker's first project was listed in the Sample Mods catalog."
						>
							<dt>LISTED SINCE</dt>
							<dd class="stat-val green">{formatCatalogDate(maker.making_since)}</dd>
						</div>
					{/if}
				</dl>
			</div>
		</div>
	</div>
</section>

<div class="wrap maker-content">
	<section aria-labelledby="projects-heading">
		<div class="projects-bar">
			<h2 id="projects-heading" class="silk-heading projects-heading">
				Projects <span class="projects-sub">· {projectsSubtitle}</span>
			</h2>
			{#if maker.sections.length > 1}
				<div class="section-filters" role="group" aria-label="Filter projects by section">
					<button
						type="button"
						class="hw-btn filter-btn"
						style="--btn-lit: #FF8A1E"
						aria-pressed={section === ''}
						onclick={() => (section = '')}
					>
						<span>All</span>
						<span class="btn-count">{maker.entry_count}</span>
					</button>
					{#each maker.sections as value (value)}
						<button
							type="button"
							class="hw-btn filter-btn"
							style="--btn-lit: {sectionGlow(value)}"
							aria-pressed={section === value}
							onclick={() => (section = value)}
						>
							<span>{sectionLabel(value)}</span>
							<span class="btn-count"
								>{data.projects.filter((entry) => entry.section === value).length}</span
							>
						</button>
					{/each}
				</div>
			{/if}
		</div>

		<ul class="card-grid">
			{#each projects as mod (mod.id)}
				<li class="card-item">
					<EntryCard {mod} {pixelatedUrls} {onScreenImageLoad} />
				</li>
			{/each}
		</ul>
	</section>

	{#if maker.releases.length}
		<section class="activity-panel" aria-labelledby="activity-heading">
			<div class="activity-head">
				<h2 id="activity-heading" class="silk-heading activity-title">Release activity</h2>
				<span class="activity-count"
					>{maker.release_count} recorded {maker.release_count === 1 ? 'release' : 'releases'}</span
				>
			</div>
			<p class="history-note">
				Recorded releases for this maker's catalog projects. Shared repositories count once.
				{#if !data.history.complete}
					Only current release metadata is available in this build.
				{/if}
			</p>
			<ul id="maker-releases" class="activity-list">
				{#each activity as rel (rel.key)}
					<li class="activity-row">
						<ReleaseRow {rel} compact={true} />
					</li>
				{/each}
			</ul>
			{#if maker.releases.length > 5}
				<div class="activity-footer">
					<button
						type="button"
						class="hw-btn show-all-btn"
						aria-expanded={showAll}
						aria-controls="maker-releases"
						onclick={() => (showAll = !showAll)}
					>
						{showAll ? 'Show fewer' : `Show all ${maker.releases.length} releases`}
					</button>
				</div>
			{/if}
		</section>
	{/if}
</div>

<style>
	/* —— Maker Hero Band (matches HomeHero MPC screen grammar) —— */
	.page-hero-band {
		background: var(--mpc-bezel-black);
		color: var(--mpc-screen-text);
		border-bottom: 4px solid var(--mpc-body-recess);
		padding: 1.05rem 0 1.45rem;
		margin-bottom: 1.45rem;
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
		padding: 1.3rem 1.45rem;
		box-shadow: 0 1px 0 rgb(255 255 255 / 0.06);
	}

	.maker-top {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-start;
		justify-content: space-between;
		gap: 1.1rem 1.5rem;
	}

	.maker-identity {
		display: flex;
		align-items: flex-start;
		gap: 1rem;
		min-width: 0;
		flex: 1 1 320px;
	}

	.avatar {
		width: 72px;
		height: 72px;
		flex-shrink: 0;
		border-radius: 8px;
		border: 2px solid #404048;
		background: #14161c;
		object-fit: cover;
		display: block;
	}

	.monogram {
		display: grid;
		place-items: center;
		color: var(--mpc-screen-amber);
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 1.55rem;
		line-height: 1;
	}

	.maker-text {
		min-width: 0;
		flex: 1;
	}

	.maker-kicker {
		display: inline-block;
		margin: 0 0 0.4rem;
		padding: 0.16rem 0.52rem;
		border-radius: 1px;
		background: var(--mpc-screen-white);
		color: #000;
		font-family: var(--font-screen);
		font-size: 0.7rem;
		font-weight: 600;
		letter-spacing: 0.04em;
	}

	.maker-name {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 700;
		font-variation-settings: 'wdth' 105, 'wght' 700;
		font-size: clamp(1.5rem, 3vw, 2.15rem);
		line-height: 1.1;
		color: var(--mpc-screen-white);
		letter-spacing: -0.01em;
		overflow-wrap: anywhere;
	}

	.maker-bio {
		margin: 0.45rem 0 0;
		font-size: 0.94rem;
		line-height: 1.48;
		color: #d5d8e0;
		max-width: 58ch;
	}

	.maker-stats {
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
		letter-spacing: 0.02em;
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

	.stat-val.cyan {
		color: var(--mpc-screen-cyan);
	}

	.stat-val.white {
		color: var(--mpc-screen-white);
	}

	.stat-val.green {
		color: var(--mpc-btn-green);
		font-size: 0.92rem;
	}

	/* —— Projects Section (Tactile EntryCard Grid) —— */
	.maker-content {
		display: grid;
		gap: 1.85rem;
	}

	.projects-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.65rem 1rem;
		margin-bottom: 0.95rem;
	}

	.projects-heading {
		margin: 0;
		font-size: 0.82rem;
		letter-spacing: 0.09em;
	}

	.projects-sub {
		color: var(--mpc-silkscreen-muted);
		font-weight: 600;
	}

	.section-filters {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}

	.filter-btn {
		padding: 0.34rem 0.62rem;
		font-size: 0.72rem;
		gap: 0.35rem;
	}

	.btn-count {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		font-family: var(--font-screen);
		font-size: 0.66rem;
		font-weight: 700;
		line-height: 1;
		opacity: 0.86;
		padding: 0.12rem 0.3rem;
		border-radius: 3px;
		background: rgb(0 0 0 / 0.22);
	}

	.filter-btn[aria-pressed='true'] .btn-count {
		background: rgb(0 0 0 / 0.16);
		opacity: 0.95;
	}

	.card-grid {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 270px), 1fr));
		gap: 1.05rem;
		align-items: stretch;
	}

	.card-item {
		display: flex;
		min-width: 0;
	}

	/* —— Release Activity Panel (Issue 1A Quiet Chrome + Hairline Rows) —— */
	.activity-panel {
		background: #efede9;
		border: 1px solid #b8b3ac;
		border-radius: var(--radius);
		padding: 1rem 1.15rem;
		display: grid;
		gap: 0.65rem;
	}

	.activity-head {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.4rem 1rem;
	}

	.activity-title {
		margin: 0;
		font-size: 0.8rem;
		letter-spacing: 0.09em;
	}

	.activity-count {
		font-family: var(--font-screen);
		font-size: 0.74rem;
		color: var(--mpc-silkscreen-muted);
		font-variant-numeric: tabular-nums;
	}

	.history-note {
		margin: 0;
		font-size: 0.8rem;
		line-height: 1.4;
		color: var(--mpc-silkscreen-muted);
	}

	.activity-list {
		list-style: none;
		margin: 0;
		padding: 0;
		background: var(--mpc-body-light);
		border: 1px solid #d4d0ca;
		border-radius: 5px;
		overflow: hidden;
	}

	.activity-row + .activity-row {
		border-top: 1px solid #d7d3cd;
	}

	.activity-list :global(.release-row.is-compact) {
		background: transparent;
		border: none;
		border-radius: 0;
		box-shadow: none;
		padding: 0.36rem 0.65rem;
	}

	.activity-list :global(.release-row.is-compact:hover) {
		background: #efede9;
	}

	.activity-footer {
		display: flex;
		justify-content: flex-start;
	}

	.show-all-btn {
		font-size: 0.74rem;
		padding: 0.4rem 0.78rem;
	}

	@media (max-width: 640px) {
		.hero-inner {
			width: calc(100% - 1.25rem);
		}

		.maker-screen {
			padding: 0.95rem 1rem;
		}

		.avatar {
			width: 54px;
			height: 54px;
		}

		.monogram {
			font-size: 1.2rem;
		}

		.maker-stats {
			width: 100%;
			display: grid;
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.stat-box {
			min-width: 0;
		}

		.activity-panel {
			padding: 0.85rem 0.9rem;
		}

		.activity-list :global(.release-row.is-compact) {
			padding: 0.42rem 0.55rem;
		}

		.show-all-btn {
			width: 100%;
			justify-content: center;
		}
	}
</style>
