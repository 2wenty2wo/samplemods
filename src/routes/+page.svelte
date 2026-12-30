<script>
	import { tick } from 'svelte';
	import { fromAction } from 'svelte/attachments';
	import autoAnimate from '@formkit/auto-animate';
	import { afterNavigate } from '$app/navigation';
	import { basePath } from '#lib/site-paths.js';
	import mods from '#lib/data.json';
	import catalogContributors from '../../data/contributors.json';
	import { SITE_NAME } from '#lib/site.js';
	import SeoHead from '#lib/SeoHead.svelte';
	import { absoluteUrl, defaultShareImage } from '#lib/seo.js';
	import {
		SECTIONS,
		sectionFromParam,
		sectionSingular,
		FIRMWARE_FILTERS,
		firmwareFromParam,
		firmwareFilterParam,
		matchesFirmwareFilter,
		CATALOG_PAGE_SIZE,
		sortEntries
	} from '#lib/categories.js';
	import HomeHero from '#lib/components/HomeHero.svelte';
	import LatestReleasesStrip from '#lib/components/LatestReleasesStrip.svelte';
	import { createPagination } from '#lib/pagination.svelte.js';
	import LoadMore from '#lib/components/LoadMore.svelte';
	import CatalogFilterBar from '#lib/components/CatalogFilterBar.svelte';
	import EntryCard from '#lib/components/EntryCard.svelte';
	import ContributorsBand from '#lib/components/ContributorsBand.svelte';
	import { hearts } from '#lib/hearts.svelte.js';
	import { createCatalogSort } from '#lib/catalog-sort.svelte.js';

	let { data } = $props();
	const latestReleases = $derived(data?.latestReleases ?? []);
	const newEntries = $derived(data?.newEntries ?? []);

	const homeTitle = `${SITE_NAME}: mods, apps, games & tools for the Akai MPC Sample`;
	const homeDescription = `${SITE_NAME}: community catalog of custom firmware mods, apps, games, tools, guides, and developer libraries for the Akai MPC Sample.`;

	const contributors = Array.isArray(catalogContributors)
		? catalogContributors
		: (catalogContributors?.contributors ?? []);
	const contributorCount = contributors.length;
	const contributorPeopleLabel =
		contributorCount === 1 ? '1 person who built this catalog' : `${contributorCount} people who built this catalog`;

	let query = $state('');
	let section = $state('');
	let firmware = $state('');
	const sort = createCatalogSort();
	// Prerendered HTML lists every project (no-JS, crawlers); afterNavigate trims to ?show= or 24.
	const paging = createPagination(CATALOG_PAGE_SIZE, Infinity);
	let ready = false;
	/** @type {HTMLUListElement | undefined} */
	let gridEl = $state();
	/** @type {import('@formkit/auto-animate').AnimationController | undefined} */
	let gridAnim;

	/** @param {HTMLElement} el */
	function animateGrid(el) {
		gridAnim = autoAnimate(el, { duration: 200, easing: 'ease-out' });
		if (!ready && gridAnim.isEnabled()) gridAnim.disable();
		return gridAnim;
	}

	/** Track image URLs whose naturalWidth <= 400 so 320×240 captures render pixelated */
	let pixelatedUrls = $state(/** @type {Record<string, boolean>} */ ({}));

	const totalMods = mods.length;
	const sectionCounts = Object.fromEntries(
		SECTIONS.map((s) => [s, mods.filter((m) => m.section === s).length])
	);
	const firmwareCounts = Object.fromEntries(
		FIRMWARE_FILTERS.map((fw) => [
			fw,
			mods.filter((m) => matchesFirmwareFilter(m, fw)).length
		])
	);

	/** Phone cards are rows; ?cards=stack shows the old tall card for comparison. */
	let cardLayout = $state(/** @type {'row' | 'stack'} */ ('row'));

	afterNavigate(async () => {
		if (typeof window === 'undefined') return;
		const params = new URLSearchParams(window.location.search);
		// Link navigation (e.g. footer section links) swaps the grid without animating:
		// auto-animate holds the old scroll position, which would beat SvelteKit's scroll-to-top.
		gridAnim?.disable();
		cardLayout = params.get('cards') === 'stack' ? 'stack' : 'row';
		section = sectionFromParam(params.get('section'));
		firmware = firmwareFromParam(params.get('fw'));
		query = params.get('q') ?? '';
		paging.restore(params);
		await tick();
		ready = true;
		if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			gridAnim?.enable();
		}
	});

	// Don't animate the re-rank when live counts arrive. Later user changes still animate.
	$effect.pre(() => {
		hearts.rankCounts;
		if (!hearts.available || !gridAnim?.isEnabled()) return;
		const controller = gridAnim;
		controller.disable();
		tick().then(() => controller.enable());
	});

	/** @param {string} next */
	function selectSection(next) {
		section = next;
		paging.setFilter('section', next ? sectionSingular(next) : '');
	}

	/** @param {string} next */
	function selectFirmware(next) {
		firmware = next;
		paging.setFilter('fw', next ? firmwareFilterParam(next) : '');
	}

	/** @param {string} next */
	function onQueryInput(next) {
		query = next;
		paging.setFilter('q', next.trim());
	}

	function resetFilters() {
		selectSection('');
		selectFirmware('');
		onQueryInput('');
	}

	const filtered = $derived.by(() => {
		const q = query.trim().toLowerCase();
		let list = mods.filter((mod) => {
			if (section && mod.section !== section) return false;
			if (firmware && !matchesFirmwareFilter(mod, firmware)) return false;
			if (!q) return true;
			const hay = [
				mod.name,
				mod.description,
				mod.author,
				mod.firmware ?? '',
				mod.firmware_label ?? '',
				...(mod.tags ?? [])
			]
				.join(' ')
				.toLowerCase();
			return hay.includes(q);
		});

		return sortEntries(list, sort.value, sort.value === 'loved' ? hearts.rankCounts : null);
	});

	const visible = $derived(filtered.slice(0, paging.limit));

	/** @param {Event} e @param {string | null} src */
	function onScreenImageLoad(e, src) {
		if (!src) return;
		const img = /** @type {HTMLImageElement} */ (e.currentTarget);
		if (img.naturalWidth > 0 && img.naturalWidth <= 400) {
			pixelatedUrls[src] = true;
		}
	}
</script>

<SeoHead
	title={homeTitle}
	description={homeDescription}
	url={absoluteUrl('/', basePath())}
	image={defaultShareImage(basePath())}
/>

<HomeHero />

<LatestReleasesStrip releases={latestReleases} {newEntries} />

<div class="wrap" id="catalog">
	<CatalogFilterBar
		{section}
		{firmware}
		bind:sort={sort.value}
		showLovedSort={hearts.available}
		{totalMods}
		{sectionCounts}
		{firmwareCounts}
		filteredCount={filtered.length}
		bind:query
		{selectSection}
		{selectFirmware}
		{onQueryInput}
		{resetFilters}
	/>

	{#if filtered.length === 0}
		<div class="empty-state mpc-panel">
			<p class="empty-title">No projects match those filters.</p>
			<div class="empty-actions">
				<button type="button" class="hw-btn" onclick={resetFilters}>Reset filters</button>
				{#if section && query.trim()}
					<button type="button" class="hw-btn" onclick={() => selectSection('')}>
						Search all sections
					</button>
				{/if}
			</div>
		</div>
	{:else}
		<ul class="card-grid" bind:this={gridEl} {@attach fromAction(animateGrid)}>
			{#each visible as mod (mod.id)}
				<li class="card-item">
					<EntryCard {mod} {pixelatedUrls} {onScreenImageLoad} layout={cardLayout} />
				</li>
			{/each}
		</ul>

		<LoadMore
			{paging}
			total={filtered.length}
			noun="projects"
			linkAt={(index) => gridEl?.children[index]?.querySelector('a.card-primary')}
		/>
	{/if}
</div>

{#if contributorCount > 0}
	<ContributorsBand {contributors} {contributorPeopleLabel} />
{/if}

<style>
.empty-state {
		padding: 2.5rem 1.5rem;
		text-align: center;
	}

.empty-title {
		margin: 0;
		font-weight: 700;
		font-size: 1.05rem;
	}

.empty-actions {
		margin-top: 1rem;
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.5rem;
	}

.card-grid {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 275px), 1fr));
		gap: 1.25rem;
		align-items: stretch;
	}

.card-item {
		display: flex;
	}

@media (max-width: 640px) {
	.card-grid {
		grid-template-columns: 1fr;
		gap: 0.65rem;
	}
}
</style>
