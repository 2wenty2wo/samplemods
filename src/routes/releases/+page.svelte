<script>
	import { padSweepOnView } from '#lib/padSweep.js';
	import { fromAction } from 'svelte/attachments';
	import { afterNavigate } from '$app/navigation';
	import releaseMascot from '#lib/mascots/release.svg?raw';
	import autoAnimate from '@formkit/auto-animate';
	import { withBase, basePath } from '#lib/site-paths.js';
	import { SITE_NAME } from '#lib/site.js';
	import SeoHead from '#lib/SeoHead.svelte';
	import { absoluteUrl, defaultShareImage } from '#lib/seo.js';
	import { RELEASE_PAGE_SIZE, SECTIONS, sectionFromParam, sectionLabel, sectionSingular } from '#lib/categories.js';
	import { createPagination } from '#lib/pagination.svelte.js';
	import LoadMore from '#lib/components/LoadMore.svelte';
	import ReleaseRow from '#lib/components/ReleaseRow.svelte';
	import SectionFilterButtons from '#lib/components/SectionFilterButtons.svelte';
	import RssIcon from '#lib/RssIcon.svelte';
	import { formatCatalogDate, utcDayKey } from '#lib/format-date.js';

	let { data } = $props();
	const releases = $derived(data.releases ?? []);

	const filterSections = $derived(
		SECTIONS.filter((s) => releases.some((r) => r.section === s))
	);

	let section = $state('');
	const paging = createPagination(RELEASE_PAGE_SIZE);
	/** @type {HTMLDivElement | undefined} */
	let feed = $state();

	afterNavigate(() => {
		const params = new URLSearchParams(window.location.search);
		const selected = sectionFromParam(params.get('section'));
		section = filterSections.includes(selected) ? selected : '';
		paging.restore(params);
	});

	/** @param {string} next */
	function selectSection(next) {
		section = next;
		paging.setFilter('section', next ? sectionSingular(next) : '');
	}

	const sectionCounts = $derived(
		Object.fromEntries(
			filterSections.map((s) => [s, releases.filter((r) => r.section === s).length])
		)
	);

	const filtered = $derived(
		section ? releases.filter((r) => r.section === section) : releases
	);

	let todayUtcDay = $state('');
	let yesterdayUtcDay = $state('');

	$effect(() => {
		const now = new Date();
		todayUtcDay = utcDayKey(now);
		yesterdayUtcDay = utcDayKey(
			new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - 1))
		);
	});

	/** @param {string} day */
	function formatDayHeading(day) {
		if (!day || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return 'Unknown date';
		if (todayUtcDay && day === todayUtcDay) return 'Today';
		if (yesterdayUtcDay && day === yesterdayUtcDay) return 'Yesterday';
		return (
			formatCatalogDate(day, {
				locale: 'en-GB',
				day: 'numeric',
				month: 'short',
				year: 'numeric'
			}) ?? 'Unknown date'
		);
	}

	const grouped = $derived.by(() => {
		/** @type {Array<{ day: string, label: string, items: typeof releases }>} */
		const groups = [];
		// Group the whole visible prefix so a split day keeps a single heading.
		for (const rel of filtered.slice(0, paging.limit)) {
			const day = rel.day || 'Unknown';
			let last = groups[groups.length - 1];
			if (!last || last.day !== day) {
				last = { day, label: formatDayHeading(day), items: [] };
				groups.push(last);
			}
			last.items.push(rel);
		}
		return groups;
	});

	const feedAnimation = { duration: 200, easing: 'ease-out' };
	const title = `Releases · ${SITE_NAME}`;
	const description = `Latest firmware mods, apps, games and tool releases across the ${SITE_NAME} community catalog for the Akai MPC Sample.`;
</script>

<SeoHead
	{title}
	{description}
	url={absoluteUrl('/releases/', basePath())}
	image={defaultShareImage(basePath())}
/>

<section class="mpc-hero-band" aria-label="Release feed overview">
	<div class="mpc-hero-inner">
		<div class="hero-crumb">
			<a href={withBase('/')}>← Catalog</a>
		</div>
		<div class="mpc-hero-screen release-screen">
			<div class="release-rays" aria-hidden="true"></div>
			<div class="release-mascot-slot" aria-hidden="true">
				<div class="release-mascot-img mascot" style="aspect-ratio: 1489 / 980" {@attach padSweepOnView}>{@html releaseMascot}</div>
			</div>
			<p class="mpc-hero-kicker">RELEASE FEED</p>
			<h1 class="mpc-hero-title">Latest Releases</h1>
			<p class="mpc-hero-lead">
				Newest firmware mods, apps, games and companion tool updates across the catalog,
				ordered by release date.
			</p>
			<p class="page-rss">
				<a href={withBase('/releases.xml')}><RssIcon /> <span>RSS feed</span></a>
			</p>
		</div>
	</div>
</section>

<div class="wrap">
	<section class="filter-bar mpc-panel" aria-label="Filter releases by section">
		<div class="filter-group">
			<span class="silk-label">SECTION</span>
			<SectionFilterButtons
				sections={filterSections}
				selected={section}
				totalCount={releases.length}
				counts={sectionCounts}
				onSelect={selectSection}
				layout="grid"
			/>
		</div>
	</section>

	<div class="results-bar">
		<p class="results-count" role="status" aria-live="polite">
			Showing <strong>{Math.min(filtered.length, paging.limit)}</strong> of {filtered.length} releases
			{#if section}
				in <strong>{sectionLabel(section)}</strong>
			{/if}
		</p>
		{#if section}
			<button type="button" class="reset-link" onclick={() => selectSection('')}>
				Reset filter
			</button>
		{/if}
	</div>

	{#if grouped.length === 0}
		<div class="empty-state mpc-panel">
			<p class="empty-title">No releases found in this section.</p>
		</div>
	{:else}
		<div class="day-groups" bind:this={feed} {@attach fromAction(autoAnimate, () => feedAnimation)}>
			{#each grouped as group (group.day)}
				<section class="detail-section day-section" aria-label={group.label}>
					<h2 class="silk-heading day-heading">{group.label}</h2>
					<ul class="release-feed-list" {@attach fromAction(autoAnimate, () => feedAnimation)}>
						{#each group.items as rel (rel.key)}
							<li>
								<ReleaseRow {rel} />
							</li>
						{/each}
					</ul>
				</section>
			{/each}
		</div>
		<LoadMore
			{paging}
			total={filtered.length}
			noun="releases"
			linkAt={(index) => feed?.querySelectorAll('.release-entry-link')[index]}
		/>
	{/if}
</div>

<style>
	/* Same hero style as submit/404: rays from the mascot, record breaking out of the top. */
	.release-screen {
		position: relative;
		padding-right: 450px;
	}

	.release-screen > :not(.release-rays, .release-mascot-slot) {
		position: relative;
		z-index: 2;
	}

	.release-rays {
		position: absolute;
		inset: 0;
		background: repeating-conic-gradient(from 0deg at calc(100% - 225px) 100%, #000 0deg 8deg, #17191f 8deg 16deg);
		border-radius: 7px;
		z-index: 1;
		pointer-events: none;
	}

	.release-mascot-slot {
		position: absolute;
		z-index: 1;
		right: 10px;
		top: -22px;
		bottom: 0;
		width: 450px;
		overflow: hidden;
		pointer-events: none;
	}

	.release-mascot-img {
		position: absolute;
		right: 14px;
		top: 0;
		height: 297px;
		width: auto;
		max-width: none;
		filter: drop-shadow(10px 10px 0 #090a0d);
	}

	/* Narrower: the box gets taller, so sit him inside it, vertically centred. */
	@media (max-width: 900px) {
		.release-screen {
			padding-right: 230px;
		}

		.release-rays {
			background-image: repeating-conic-gradient(from 0deg at calc(100% - 113px) 50%, #000 0deg 8deg, #17191f 8deg 16deg);
		}

		.release-mascot-slot {
			right: 8px;
			top: 0;
			width: 210px;
			overflow: visible;
		}

		.release-mascot-img {
			right: 0;
			top: 50%;
			transform: translateY(-50%);
			height: auto;
			width: 210px;
		}
	}

	@media (max-width: 640px) {
		.release-screen {
			padding-right: 177px;
		}

		.release-rays {
			background-image: repeating-conic-gradient(from 0deg at calc(100% - 92px) 50%, #000 0deg 9deg, #17191f 9deg 18deg);
		}

		.release-mascot-slot {
			width: 167px;
		}

		.release-mascot-img {
			width: 167px;
			filter: drop-shadow(5px 5px 0 #090a0d);
		}
	}

	.page-rss {
		margin: 0.75rem 0 0;
		font-family: var(--font-mono);
		font-size: 0.78rem;
	}

	.page-rss a {
		display: inline-flex;
		align-items: center;
		gap: 0.35em;
		color: var(--mpc-screen-white);
		font-weight: 600;
		text-decoration: none;
	}

	.page-rss a span {
		text-decoration: underline;
		text-underline-offset: 0.15em;
	}

	.filter-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem 1.5rem;
		padding: 0.95rem 1.1rem;
		margin-bottom: 1.1rem;
	}

	.filter-group {
		display: grid;
		gap: 0.45rem;
		flex: 1 1 100%;
	}

	.results-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem 1rem;
		margin-bottom: 1.25rem;
		font-size: 0.82rem;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--mpc-silkscreen-muted);
	}

	.results-count {
		margin: 0;
	}

	.results-count strong {
		color: var(--mpc-silkscreen);
	}

	.reset-link {
		min-block-size: var(--target-size, 24px);
		min-inline-size: var(--target-size, 24px);
		padding: 0.2rem 0.35rem;
		margin: -0.2rem -0.35rem;
	}

	.day-groups {
		display: grid;
		gap: 1.5rem;
	}

	.day-heading {
		padding-bottom: 0.3rem;
		border-bottom: 1.5px solid var(--mpc-body-recess);
	}

	.release-feed-list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 0.75rem;
	}

	.empty-state {
		padding: 2rem 1.5rem;
		text-align: center;
	}

	.empty-title {
		margin: 0;
		font-weight: 700;
	}

	@media (max-width: 640px) {
		.filter-bar {
			padding: 0.65rem 0.75rem;
			margin-bottom: 0.65rem;
		}
	}
</style>
