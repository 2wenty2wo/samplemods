<script>
	import { withBase, basePath } from '#lib/site-paths.js';
	import { page } from '$app/state';
	import SeoHead from '#lib/SeoHead.svelte';
	import { absoluteUrl, defaultShareImage } from '#lib/seo.js';
	import { sectionLabel, initials, sortOptions, sortEntries } from '#lib/categories.js';
	import { formatCatalogDate } from '#lib/format-date.js';
	import { sumHeartCounts } from '#lib/hearts.js';
	import { hearts, HEARTS_SNAPSHOT_READY } from '#lib/hearts.svelte.js';
	import GithubLogo from '#lib/GithubLogo.svelte';
	import HeartIcon from '#lib/HeartIcon.svelte';
	import { createCatalogSort } from '#lib/catalog-sort.svelte.js';
	import EntryCard from '#lib/components/EntryCard.svelte';
	import SectionFilterButtons from '#lib/components/SectionFilterButtons.svelte';
	import ReleaseRow from '#lib/components/ReleaseRow.svelte';
	import MakerLinks from '#lib/components/MakerLinks.svelte';

	let { data } = $props();
	const maker = $derived(data.maker);
	let section = $state('');
	const sort = createCatalogSort(HEARTS_SNAPSHOT_READY ? 'loved' : 'name');
	let showAll = $state(false);
	/** @type {Record<string, boolean>} */
	let pixelatedUrls = $state({});

	$effect(() => {
		data.maker.id;
		section = '';
		showAll = false;
	});

	const availableSorts = $derived(sortOptions(hearts.available));
	const projects = $derived(
		sortEntries(
			data.projects.filter((entry) => !section || entry.section === section),
			sort.value,
			hearts.available ? hearts.rankCounts : null
		)
	);
	// JSON widens the thumbnail discriminator to string.
	/** @typedef {import('svelte').ComponentProps<typeof ReleaseRow>['rel']['thumb']['kind']} ThumbKind */
	const activity = $derived.by(() => {
		const rows = showAll ? maker.releases : maker.releases.slice(0, 5);
		return /** @type {typeof rows & Array<{ thumb: { kind: ThumbKind } }>} */ (rows);
	});

	const makerHearts = $derived(
		hearts.available ? sumHeartCounts(maker.entry_ids, hearts.counts) : 0
	);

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
	url={absoluteUrl(`/maker/${maker.id}/`, basePath())}
	image={defaultShareImage(basePath())}
/>

<section class="mpc-hero-band" aria-label="Maker overview">
	<div class="mpc-hero-inner">
		<div class="hero-crumb">
			<a href={withBase('/makers/')}>← All makers</a>
		</div>
		<div class="mpc-hero-screen maker-screen">
			<div class="maker-identity">
				{#if maker.avatar}
					<img class="avatar" src={maker.avatar} alt="" width="72" height="72" />
				{:else}
					<span class="avatar monogram" aria-hidden="true">{initials(maker.name)}</span>
				{/if}
				<div class="maker-text">
					<p class="mpc-hero-kicker maker-kicker">MPC SAMPLE MAKER</p>
					<h1 class="mpc-hero-title maker-name">{maker.name}</h1>
					{#if maker.bio}
						<p class="mpc-hero-lead maker-bio">{maker.bio}</p>
					{/if}
					<MakerLinks links={maker.links} />
				</div>
			</div>

			<p class="maker-stats" aria-label="Maker highlights">
				<span class="maker-stat" style="--accent: var(--mpc-btn-orange)">
					<strong class="maker-stat-num">{maker.entry_count}</strong>
					<span class="maker-stat-word">{maker.entry_count === 1 ? 'project' : 'projects'}</span>
				</span>
				{#if hearts.available && makerHearts > 0}
					<span class="maker-stat-sep" aria-hidden="true">/</span>
					<span class="maker-stat" style="--accent: var(--mpc-btn-orange)">
						<strong class="maker-stat-num maker-stat-icon-num">
							<HeartIcon />{makerHearts}
						</strong>
						<span class="maker-stat-word">{makerHearts === 1 ? 'heart' : 'hearts'}</span>
					</span>
				{/if}
				{#if maker.release_count !== null}
					<span class="maker-stat-sep" aria-hidden="true">/</span>
					<span class="maker-stat" style="--accent: var(--mpc-btn-blue)">
						<strong class="maker-stat-num">{maker.release_count}</strong>
						<span class="maker-stat-word">{maker.release_count === 1 ? 'release' : 'releases'}</span>
					</span>
				{/if}
				{#if maker.stars !== null}
					<span class="maker-stat-sep" aria-hidden="true">/</span>
					<span class="maker-stat" style="--accent: var(--mpc-screen-white)" title="GitHub stars">
						<strong class="maker-stat-num maker-stat-icon-num">
							<GithubLogo />{maker.stars}
						</strong>
						<span class="visually-hidden">
							GitHub {maker.stars === 1 ? 'star' : 'stars'}
						</span>
					</span>
				{/if}
				{#if maker.making_since}
					<span class="maker-stat-sep" aria-hidden="true">/</span>
					<span
						class="maker-stat"
						style="--accent: var(--mpc-screen-white)"
						title="Date this maker's first project was listed in the Sample Mods catalog."
					>
						<span class="maker-stat-word">listed</span>
						<strong class="maker-stat-date">{formatCatalogDate(maker.making_since)}</strong>
					</span>
				{/if}
			</p>
		</div>
	</div>
</section>

<div class="wrap maker-content">
	<section aria-labelledby="projects-heading">
		<div class="projects-bar">
			<h2 id="projects-heading" class="silk-heading hw-band-title">
				<span>Projects <span class="projects-sub">· {projectsSubtitle}</span></span>
			</h2>
			{#if maker.sections.length > 1}
				<SectionFilterButtons
					sections={maker.sections}
					selected={section}
					totalCount={maker.entry_count}
					counts={Object.fromEntries(
						maker.sections.map((s) => [s, data.projects.filter((entry) => entry.section === s).length])
					)}
					onSelect={(next) => (section = next)}
					layout="compact"
					ariaLabel="Filter projects by section"
				/>
			{/if}
			{#if data.projects.length > 1}
				<div class="sort-field">
					<label class="silk-label" for="maker-sort">SORT ORDER</label>
					<select id="maker-sort" class="hw-select sort-select" bind:value={sort.value}>
						{#each availableSorts as option (option.value)}
							<option value={option.value}>{option.label}</option>
						{/each}
					</select>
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
		<section class="activity-panel mpc-panel" aria-labelledby="activity-heading">
			<div class="activity-head">
				<h2 id="activity-heading" class="silk-heading hw-band-title">Release activity</h2>
				<span class="activity-count"
					>{maker.release_count} recorded {maker.release_count === 1 ? 'release' : 'releases'}</span
				>
			</div>
			<p class="history-note">
				Recorded releases for this maker's catalog projects. Shared repositories count once.
				{#if !data.history.complete}
					Some older releases may be missing.
				{/if}
			</p>
			<ul id="maker-releases" class="activity-list mpc-tray mpc-tray-list">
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
	.maker-screen {
		display: grid;
		gap: 1.05rem;
	}

	.maker-identity {
		display: flex;
		align-items: flex-start;
		gap: 1rem;
		min-width: 0;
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
		color: var(--mpc-btn-orange);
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
		margin-bottom: 0.4rem;
	}

	.maker-name {
		margin-bottom: 0;
		overflow-wrap: anywhere;
	}

	.maker-bio {
		margin-top: 0.45rem;
		max-width: 58ch;
	}

	/* Scene-style inline stats directly on the OLED hero screen (no stat boxes). */
	.maker-stats {
		margin: 0;
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.45rem 0.85rem;
		line-height: 1.1;
	}

	.maker-stat {
		display: inline-flex;
		align-items: baseline;
		gap: 0.35rem;
		color: inherit;
	}

	.maker-stat-num {
		font-family: var(--font-screen);
		font-size: 1.85rem;
		font-weight: 700;
		letter-spacing: -0.02em;
		font-variant-numeric: tabular-nums;
		color: var(--accent);
	}

	.maker-stat-icon-num {
		display: inline-flex;
		align-items: center;
		gap: 0.24em;
	}

	.maker-stat-icon-num :global(svg) {
		width: 0.78em;
		height: 0.78em;
		margin-right: 0;
		vertical-align: 0;
	}

	.maker-stat-word {
		font-family: var(--font-sans);
		font-size: 0.88rem;
		font-weight: 600;
		color: #d6dce8;
	}

	.maker-stat-date {
		font-family: var(--font-screen);
		font-size: 1.05rem;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
		color: var(--accent);
	}

	.maker-stat-sep {
		color: #4b5263;
		font-family: var(--font-screen);
		font-size: 1.15rem;
		user-select: none;
	}

	/* —— Projects Section (Tactile EntryCard Grid) —— */
	.maker-content {
		display: grid;
		gap: 2.15rem;
	}

	.projects-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.65rem 1rem;
		margin-bottom: 0.95rem;
	}

	.sort-field {
		display: flex;
		align-items: center;
		gap: 0.55rem;
	}

	/* Same size as the catalog's sort dropdown. */
	.sort-select {
		width: auto;
		min-width: 175px;
		min-height: 36px;
		padding: 0.38rem 0.65rem;
		font-size: 0.82rem;
	}

	.projects-sub {
		color: var(--mpc-silkscreen-muted);
		font-weight: 600;
	}

	.card-grid {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 270px), 1fr));
		gap: 1.25rem;
		align-items: stretch;
	}

	.card-item {
		display: flex;
		min-width: 0;
	}

	/* —— Release Activity Panel (Hybrid MPC Chassis + Hairline Tray) —— */
	.activity-panel {
		padding: 1.1rem 1.2rem;
		display: grid;
		gap: 0.75rem;
	}

	.activity-head {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.4rem 1rem;
		padding-bottom: 0.5rem;
		border-bottom: 1px solid rgb(27 28 32 / 0.14);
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

	.activity-footer {
		display: flex;
		justify-content: flex-start;
	}

	.show-all-btn {
		font-size: 0.74rem;
		padding: 0.4rem 0.78rem;
	}

	@media (max-width: 640px) {
		.avatar {
			width: 54px;
			height: 54px;
		}

		.monogram {
			font-size: 1.2rem;
		}

		.maker-stats {
			gap: 0.45rem 1rem;
		}

		.maker-stat-num {
			font-size: 1.45rem;
		}

		.maker-stat-word {
			font-size: 0.82rem;
		}

		.maker-stat-date {
			font-size: 0.92rem;
		}

		.maker-stat-sep {
			display: none;
		}

		.activity-panel {
			padding: 0.85rem 0.9rem;
		}

		.show-all-btn {
			width: 100%;
			justify-content: center;
		}

		/* Project cards are compact rows on phones (EntryCard), so the gap shrinks with them. */
		.card-grid {
			grid-template-columns: 1fr;
			gap: 0.65rem;
		}

		/* Phones: heading, then the section buttons as an even 2-up grid, then a full-width sort. */
		.projects-bar {
			display: grid;
			gap: 0.7rem;
		}

		.projects-bar :global(.section-filter-group) {
			display: grid;
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.projects-bar :global(.section-filter-group .hw-btn) {
			width: 100%;
			justify-content: center;
		}

		.projects-bar :global(.section-filter-group .hw-btn:last-child:nth-child(odd)) {
			grid-column: 1 / -1;
		}

		.sort-field {
			display: grid;
			gap: 0.35rem;
		}

		.sort-select {
			width: 100%;
		}
	}
</style>
