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
		showLimitFromParam,
		sortEntries
	} from '#lib/categories.js';
	import HomeHero from '#lib/components/HomeHero.svelte';
	import LatestReleasesStrip from '#lib/components/LatestReleasesStrip.svelte';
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
	let limit = $state(Infinity);
	let loadAnnouncement = $state('');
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
		limit = showLimitFromParam(params.get('show'));
		loadAnnouncement = '';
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

	/** @param {number} next */
	function syncShowParam(next) {
		if (typeof window === 'undefined') return;
		const url = new URL(window.location.href);
		if (next > CATALOG_PAGE_SIZE) {
			url.searchParams.set('show', String(next));
		} else {
			url.searchParams.delete('show');
		}
		window.history.replaceState(window.history.state, '', url);
	}

	/** @param {string} next */
	function selectSection(next) {
		section = next;
		limit = CATALOG_PAGE_SIZE;
		loadAnnouncement = '';
		if (typeof window !== 'undefined') {
			const url = new URL(window.location.href);
			if (next) {
				url.searchParams.set('section', sectionSingular(next));
			} else {
				url.searchParams.delete('section');
			}
			url.searchParams.delete('show');
			window.history.replaceState(window.history.state, '', url);
		}
	}

	/** @param {string} next */
	function selectFirmware(next) {
		firmware = next;
		limit = CATALOG_PAGE_SIZE;
		loadAnnouncement = '';
		if (typeof window !== 'undefined') {
			const url = new URL(window.location.href);
			if (next) {
				url.searchParams.set('fw', firmwareFilterParam(next));
			} else {
				url.searchParams.delete('fw');
			}
			url.searchParams.delete('show');
			window.history.replaceState(window.history.state, '', url);
		}
	}

	/** @param {string} next */
	function onQueryInput(next) {
		query = next;
		limit = CATALOG_PAGE_SIZE;
		loadAnnouncement = '';
		if (typeof window !== 'undefined') {
			const url = new URL(window.location.href);
			const trimmed = next.trim();
			if (trimmed) {
				url.searchParams.set('q', trimmed);
			} else {
				url.searchParams.delete('q');
			}
			url.searchParams.delete('show');
			window.history.replaceState(window.history.state, '', url);
		}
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

		return sortEntries(list, sort.value, hearts.available ? hearts.rankCounts : null);
	});

	const visible = $derived(filtered.slice(0, limit));
	const remaining = $derived(Math.max(0, filtered.length - visible.length));
	const nextBatch = $derived(Math.min(CATALOG_PAGE_SIZE, remaining));
	const progressPct = $derived(
		filtered.length > 0 ? Math.min(100, (visible.length / filtered.length) * 100) : 100
	);

	/** @param {number} nextLimit */
	async function revealMore(nextLimit) {
		const firstNewIndex = visible.length;
		limit = nextLimit;
		syncShowParam(limit);
		const nextShown = Math.min(filtered.length, limit);
		loadAnnouncement =
			nextShown >= filtered.length ? `Showing all ${filtered.length} projects.` : '';
		await tick();
		const nextLink = gridEl?.children[firstNewIndex]?.querySelector('a.card-primary');
		if (nextLink instanceof HTMLElement) {
			nextLink.focus({ preventScroll: true });
			const rect = nextLink.getBoundingClientRect();
			if (rect.top < 72 || rect.bottom > window.innerHeight) {
				nextLink.scrollIntoView({ block: 'nearest' });
			}
		}
	}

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

		{#if remaining > 0}
			<div class="load-more">
				<p class="load-more-count" aria-live="polite">
					Showing <strong>{visible.length}</strong> of {filtered.length} projects
				</p>
				<div class="load-more-track" aria-hidden="true">
					<div class="load-more-fill" style="width: {progressPct.toFixed(1)}%"></div>
				</div>
				<div class="load-more-actions">
					<button
						type="button"
						class="hw-action-btn orange"
						onclick={() => revealMore(limit + CATALOG_PAGE_SIZE)}
					>
						Load {nextBatch} more
					</button>
					{#if remaining > CATALOG_PAGE_SIZE}
						<button
							type="button"
							class="hw-btn"
							onclick={() => revealMore(filtered.length)}
						>
							Show all {filtered.length}
						</button>
					{/if}
				</div>
			</div>
		{/if}
		<p class="visually-hidden" role="status" aria-live="polite">{loadAnnouncement}</p>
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

.load-more {
		margin-top: 1.75rem;
		display: grid;
		justify-items: center;
		gap: 0.72rem;
		text-align: center;
	}

.load-more-count {
		margin: 0;
		font-family: var(--font-mono);
		font-size: 0.76rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--mpc-silkscreen-muted);
		font-variant-numeric: tabular-nums;
	}

.load-more-count strong {
		color: var(--mpc-silkscreen);
	}

.load-more-track {
		width: min(320px, 100%);
		height: 7px;
		border-radius: 3px;
		background: var(--mpc-body-mid);
		border: 1px solid var(--mpc-panel-border);
		box-shadow: inset 0 1px 2px rgb(0 0 0 / 0.2);
		overflow: hidden;
	}

.load-more-fill {
		height: 100%;
		background: var(--mpc-btn-orange);
		border-radius: 2px;
		transition: width 200ms var(--ease-out);
	}

.load-more-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: 0.65rem;
		margin-top: 0.1rem;
	}

.load-more-actions .hw-action-btn,
.load-more-actions .hw-btn {
		min-height: 40px;
		padding: 0.55rem 1.15rem;
		font-size: 0.78rem;
	}

@media (prefers-reduced-motion: reduce) {
	.load-more-fill {
		transition: none;
	}
}

@media (max-width: 640px) {
	.card-grid {
		grid-template-columns: 1fr;
		gap: 0.65rem;
	}

	.load-more {
		margin-top: 1.25rem;
		gap: 0.65rem;
	}

	.load-more-actions {
		width: 100%;
		display: grid;
		grid-template-columns: 1fr auto;
		gap: 0.5rem;
	}

	.load-more-actions:has(> :only-child) {
		grid-template-columns: 1fr;
	}

	.load-more-actions .hw-action-btn,
	.load-more-actions .hw-btn {
		min-height: 44px;
		padding: 0.55rem 0.85rem;
		font-size: 0.72rem;
	}
}
</style>
